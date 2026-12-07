import compression from 'compression';
import 'dotenv/config';
import express, { type Express } from 'express';
import fs from 'fs';
import path from 'path';
import { checkDatabaseHealth } from '../db/index.ts';
import {
  adjustProductStock,
  createOrderAtomic,
  createProduct,
  deleteProduct,
  getCrmMetrics,
  getOrCreateUser,
  getStoreSettings,
  listOrdersWithItems,
  listProducts,
  submitOrderTrxId,
  trackOrder,
  updateOrderStatus,
  updateProduct,
  updateStoreSettings,
} from '../db/repository.ts';
import { SEED_PRODUCTS } from '../db/seedData.ts';
import { issueAdminToken, verifyAdminCredentials } from '../lib/adminAuth.ts';
import { sendMetaCapiPurchase } from '../lib/metaCapi.ts';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  renderSeoHtml,
} from '../lib/ssrSeo.ts';
import { requireAdmin, type AuthRequest } from '../middleware/auth.ts';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol;
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host');
  return `${proto}://${host}`;
}

function loadSsrTemplate(distDir: string): string | null {
  const candidates = [
    path.join(distDir, '_ssr_template.html'),
    path.join(distDir, 'index.html'),
    path.resolve(process.cwd(), 'dist', '_ssr_template.html'),
    path.resolve(process.cwd(), 'dist', 'index.html'),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return fs.readFileSync(candidate, 'utf8');
    }
  }
  return null;
}

export interface CreateAppOptions {
  enableStatic?: boolean;
  enableSsrHtml?: boolean;
  distDir?: string;
}

export function createApp(options: CreateAppOptions = {}): Express {
  const {
    enableStatic = false,
    enableSsrHtml = false,
    distDir = path.resolve(process.cwd(), 'dist'),
  } = options;

  const app = express();
  app.set('trust proxy', 1);
  app.use(compression({ threshold: 512 }));
  app.use(express.json({ limit: '4mb' }));

  // Lightweight security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // In-memory 60s catalog cache for <3ms SSR HTML, sitemap & llms.txt TTFB
  let cachedProducts: Awaited<ReturnType<typeof listProducts>> | null = null;
  let cachedAt = 0;

  const getCachedProducts = async () => {
    const now = Date.now();
    if (cachedProducts && now - cachedAt < 60_000) return cachedProducts;
    try {
      const live = await listProducts(false);
      if (live.length > 0) {
        cachedProducts = live;
        cachedAt = now;
        return live;
      }
    } catch {
      // Fallback to seed catalog if DB is unreachable
    }
    return cachedProducts || (SEED_PRODUCTS as Awaited<ReturnType<typeof listProducts>>);
  };

  const invalidateProductCache = () => {
    cachedProducts = null;
    cachedAt = 0;
  };

  // --- Health Check ---
  app.get('/api/health', async (_req, res) => {
    const dbOk = await checkDatabaseHealth();
    res.setHeader('Cache-Control', 'no-store');
    res.status(dbOk ? 200 : 503).json({
      status: dbOk ? 'ok' : 'degraded',
      database: dbOk ? 'connected' : 'offline',
      runtime: process.env.VERCEL ? 'vercel-fluid' : 'node-express',
      region: process.env.VERCEL_REGION || 'local',
      timestamp: new Date().toISOString(),
    });
  });

  // --- SEO Sitemap, Robots & AI Search Knowledge Endpoints (llms.txt / llms-full.txt) ---
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    res.type('text/plain; charset=utf-8').send(buildRobotsTxt(baseUrl));
  });

  app.get('/sitemap.xml', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const dbProducts = await getCachedProducts();
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    res.type('application/xml; charset=utf-8').send(buildSitemapXml(baseUrl, dbProducts));
  });

  app.get('/llms.txt', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const dbProducts = await getCachedProducts();
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    res.type('text/markdown; charset=utf-8').send(buildLlmsTxt(baseUrl, dbProducts));
  });

  app.get('/llms-full.txt', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const dbProducts = await getCachedProducts();
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    res.type('text/markdown; charset=utf-8').send(buildLlmsFullTxt(baseUrl, dbProducts));
  });

  // --- Public Storefront API ---
  app.get('/api/bootstrap', async (_req, res) => {
    try {
      const [productsList, settings] = await Promise.all([
        listProducts(false),
        getStoreSettings(),
      ]);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=120');
      res.json({ products: productsList, settings });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to load storefront data.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/products', async (_req, res) => {
    try {
      const productsList = await listProducts(false);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=120');
      res.json(productsList);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to load products.';
      res.status(500).json({ error: message });
    }
  });

  // Guest Express Order creation (atomic stock deduction)
  app.post('/api/orders', async (req, res) => {
    try {
      const {
        customerName,
        customerPhone,
        deliveryZone,
        deliveryAddress,
        discreetNote,
        paymentMethod,
        languageUsed,
        items,
      } = req.body || {};

      if (!customerName || typeof customerName !== 'string' || customerName.trim().length < 2) {
        return res.status(400).json({ error: 'Please enter your full name.' });
      }
      const digitsOnly = String(customerPhone || '').replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return res.status(400).json({ error: 'Please enter a valid Bangladesh mobile number.' });
      }
      if (!deliveryAddress || typeof deliveryAddress !== 'string' || deliveryAddress.trim().length < 6) {
        return res.status(400).json({ error: 'Please provide your complete delivery address.' });
      }
      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Your shopping bag is empty.' });
      }

      const validZone = deliveryZone === 'outside_dhaka' ? 'outside_dhaka' : 'dhaka';
      const validPayment =
        paymentMethod === 'cod' || paymentMethod === 'bkash' || paymentMethod === 'nagad'
          ? paymentMethod
          : 'whatsapp_followup';

      const order = await createOrderAtomic({
        customerName,
        customerPhone: String(customerPhone).trim(),
        deliveryZone: validZone,
        deliveryAddress,
        discreetNote: typeof discreetNote === 'string' ? discreetNote : '',
        paymentMethod: validPayment,
        languageUsed: languageUsed === 'en' ? 'en' : 'bn',
        items: items.map((item: { productId: number; quantity: number }) => ({
          productId: Number(item.productId),
          quantity: Number(item.quantity),
        })),
      });

      invalidateProductCache();
      await sendMetaCapiPurchase(req, getBaseUrl(req), {
        orderCode: order.orderCode,
        totalAmount: order.totalAmount,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        deliveryZone: order.deliveryZone,
        items: order.items.map((i) => ({
          productId: i.productId ?? 0,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
        })),
      });
      res.setHeader('Cache-Control', 'no-store');
      res.status(201).json(order);
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message.startsWith('INSUFFICIENT_STOCK:')) {
          const itemName = error.message.split(':')[1] || 'Item';
          return res.status(409).json({
            error: `Sorry, "${itemName}" does not have enough stock available.`,
          });
        }
        if (error.message === 'PRODUCT_NOT_FOUND') {
          return res.status(404).json({ error: 'One of the selected items is no longer available.' });
        }
      }
      const message = error instanceof Error ? error.message : 'Order creation failed.';
      res.status(500).json({ error: message });
    }
  });

  // Optional bKash/Nagad TrxID attachment right after order placement
  app.patch('/api/orders/:orderCode/trx', async (req, res) => {
    try {
      const { orderCode } = req.params;
      const { customerPhone, paymentMethod, trxId } = req.body || {};

      if (!trxId || typeof trxId !== 'string' || trxId.trim().length < 5) {
        return res.status(400).json({ error: 'Please enter a valid bKash or Nagad Transaction ID.' });
      }
      if (!customerPhone || typeof customerPhone !== 'string') {
        return res.status(400).json({ error: 'Phone number verification is required.' });
      }

      const method = paymentMethod === 'nagad' ? 'nagad' : 'bkash';
      const updated = await submitOrderTrxId(orderCode, customerPhone, method, trxId);
      if (!updated) {
        return res.status(404).json({ error: 'Order not found or phone number did not match.' });
      }
      res.setHeader('Cache-Control', 'no-store');
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to save transaction ID.';
      res.status(500).json({ error: message });
    }
  });

  // Self-service Order Tracker
  app.get('/api/orders/track', async (req, res) => {
    try {
      const code = String(req.query.code || '').trim();
      const phone = String(req.query.phone || '').trim();
      if (!code || !phone) {
        return res.status(400).json({ error: 'Order code and phone number are both required.' });
      }
      const found = await trackOrder(code, phone);
      if (!found) {
        return res.status(404).json({ error: 'No matching order found for that code and mobile number.' });
      }
      res.setHeader('Cache-Control', 'no-store');
      res.json(found);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to track order.';
      res.status(500).json({ error: message });
    }
  });

  // --- Protected Website CRM Auth & API (Native Supabase-Backed HMAC Admin Session) ---
  app.post('/api/crm/login', async (req, res) => {
    try {
      const email = String(req.body?.email || '').trim();
      const password = String(req.body?.password || '');

      if (!email || !password) {
        return res.status(400).json({ error: 'Please enter both admin email and password.' });
      }
      if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
        return res.status(503).json({
          error: 'Admin login is not configured yet. Set ADMIN_EMAIL and ADMIN_PASSWORD in environment variables.',
        });
      }
      if (!verifyAdminCredentials(email, password)) {
        return res.status(401).json({ error: 'Invalid admin email or password.' });
      }

      const dbUser = await getOrCreateUser('owner-admin', email.toLowerCase(), 'Store Owner');
      const token = issueAdminToken(dbUser.email);
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        token,
        user: { email: dbUser.email, name: dbUser.name, role: dbUser.role },
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Admin sign-in failed.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/crm/session', requireAdmin, (req: AuthRequest, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      user: req.dbUser
        ? { email: req.dbUser.email, name: req.dbUser.name, role: req.dbUser.role }
        : null,
    });
  });

  app.get('/api/crm/overview', requireAdmin, async (req: AuthRequest, res) => {
    try {
      const [metrics, productsList, ordersList, settings] = await Promise.all([
        getCrmMetrics(),
        listProducts(true),
        listOrdersWithItems(),
        getStoreSettings(),
      ]);
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({
        user: req.dbUser,
        metrics,
        products: productsList,
        orders: ordersList,
        settings,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load CRM workspace.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/crm/products', requireAdmin, async (req, res) => {
    try {
      const body = req.body || {};
      if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
        return res.status(400).json({ error: 'Product name (English) is required.' });
      }
      if (!body.price || Number(body.price) <= 0) {
        return res.status(400).json({ error: 'Valid BDT price is required.' });
      }

      const slug =
        body.slug && typeof body.slug === 'string' && body.slug.trim()
          ? slugify(body.slug)
          : `${slugify(body.name)}-${Date.now().toString().slice(-4)}`;

      const created = await createProduct({
        name: body.name,
        slug,
        category: body.category || 'fantasy-nights',
        price: Number(body.price),
        compareAtPrice: body.compareAtPrice ? Number(body.compareAtPrice) : null,
        stock: Number(body.stock ?? 0),
        imageUrl:
          typeof body.imageUrl === 'string' && body.imageUrl.trim()
            ? body.imageUrl.trim()
            : '/src/assets/images/ritual_evening_giftbox_1796469283288.webp',
        moodTagEn: String(body.moodTagEn || 'Evening Ritual'),
        moodTagBn: String(body.moodTagBn || 'সন্ধ্যার প্রশান্তি'),
        subtitleEn: String(body.subtitleEn || ''),
        subtitleBn: String(body.subtitleBn || ''),
        highlightsEn: Array.isArray(body.highlightsEn) ? body.highlightsEn : [],
        highlightsBn: Array.isArray(body.highlightsBn) ? body.highlightsBn : [],
        descriptionEn: String(body.descriptionEn || ''),
        descriptionBn: String(body.descriptionBn || ''),
        ingredientsEn: String(body.ingredientsEn || ''),
        ingredientsBn: String(body.ingredientsBn || ''),
        usageEn: String(body.usageEn || ''),
        usageBn: String(body.usageBn || ''),
        isFeatured: Boolean(body.isFeatured),
        isActive: body.isActive !== false,
      });

      invalidateProductCache();
      res.status(201).json(created);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to create product.';
      res.status(500).json({ error: message });
    }
  });

  app.patch('/api/crm/products/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid product ID.' });
      }
      const updated = await updateProduct(id, req.body || {});
      if (!updated) {
        return res.status(404).json({ error: 'Product not found.' });
      }
      invalidateProductCache();
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to update product.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/crm/products/:id/stock', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const delta = Number(req.body?.delta);
      if (!Number.isInteger(id) || id <= 0 || !Number.isFinite(delta)) {
        return res.status(400).json({ error: 'Invalid stock adjustment request.' });
      }
      const updated = await adjustProductStock(id, delta);
      if (!updated) {
        return res.status(404).json({ error: 'Product not found.' });
      }
      invalidateProductCache();
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to adjust stock.';
      res.status(500).json({ error: message });
    }
  });

  app.delete('/api/crm/products/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid product ID.' });
      }
      const ok = await deleteProduct(id);
      if (!ok) {
        return res.status(404).json({ error: 'Product not found.' });
      }
      invalidateProductCache();
      res.json({ deleted: true, id });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to delete product.';
      res.status(500).json({ error: message });
    }
  });

  app.patch('/api/crm/orders/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid order ID.' });
      }
      const { orderStatus, paymentStatus } = req.body || {};
      const allowedOrderStatuses = [
        'pending',
        'confirmed',
        'packed',
        'shipped',
        'delivered',
        'cancelled',
      ];
      const allowedPaymentStatuses = ['unpaid', 'trx_submitted', 'verified'];

      const patch: { orderStatus?: string; paymentStatus?: string } = {};
      if (orderStatus && allowedOrderStatuses.includes(orderStatus)) {
        patch.orderStatus = orderStatus;
      }
      if (paymentStatus && allowedPaymentStatuses.includes(paymentStatus)) {
        patch.paymentStatus = paymentStatus;
      }

      const updated = await updateOrderStatus(id, patch);
      if (!updated) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to update order.';
      res.status(500).json({ error: message });
    }
  });

  app.patch('/api/crm/settings', requireAdmin, async (req, res) => {
    try {
      const body = req.body || {};
      const updated = await updateStoreSettings({
        ...(body.bkashNumber !== undefined && { bkashNumber: String(body.bkashNumber).trim() }),
        ...(body.nagadNumber !== undefined && { nagadNumber: String(body.nagadNumber).trim() }),
        ...(body.whatsappNumber !== undefined && {
          whatsappNumber: String(body.whatsappNumber).replace(/[^\d]/g, ''),
        }),
        ...(body.helplineNumber !== undefined && { helplineNumber: String(body.helplineNumber).trim() }),
        ...(body.dhakaDeliveryFee !== undefined && {
          dhakaDeliveryFee: Math.max(0, Math.round(Number(body.dhakaDeliveryFee))),
        }),
        ...(body.outsideDhakaDeliveryFee !== undefined && {
          outsideDhakaDeliveryFee: Math.max(0, Math.round(Number(body.outsideDhakaDeliveryFee))),
        }),
        ...(body.freeDeliveryThreshold !== undefined && {
          freeDeliveryThreshold: Math.max(0, Math.round(Number(body.freeDeliveryThreshold))),
        }),
        ...(body.announcementEn !== undefined && { announcementEn: String(body.announcementEn).trim() }),
        ...(body.announcementBn !== undefined && { announcementBn: String(body.announcementBn).trim() }),
      });
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to save settings.';
      res.status(500).json({ error: message });
    }
  });

  // --- Optional Local / VPS Static Asset Serving (Vercel serves static files via Edge CDN directly) ---
  if (enableStatic) {
    app.use('/src/assets/images', (req, _res, next) => {
      if (/\.jpg$/i.test(req.path) && (req.headers.accept || '').includes('image/webp')) {
        const webpPath = path.join(distDir, 'src/assets/images', req.path.replace(/\.jpg$/i, '.webp'));
        if (fs.existsSync(webpPath)) {
          req.url = req.url.replace(/\.jpg(\?|$)/i, '.webp$1');
        }
      }
      next();
    });

    app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true }));
    app.use('/hero', express.static(path.join(distDir, 'hero'), { maxAge: '1y', immutable: true }));
    app.use('/src/assets', express.static(path.join(distDir, 'src/assets'), { maxAge: '1y', immutable: true }));
    app.use(express.static(distDir, { index: false, maxAge: '7d' }));
  }

  // --- Dynamic Per-Route SEO Meta, JSON-LD & Semantic Crawlability Injection ---
  if (enableSsrHtml) {
    let cachedTemplate: string | null = null;
    app.get('*', async (req, res) => {
      if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'API route not found.' });
      }
      if (!cachedTemplate) {
        cachedTemplate = loadSsrTemplate(distDir);
      }
      if (!cachedTemplate) {
        return res.status(500).send('Storefront build template missing. Run npm run build.');
      }
      const baseUrl = getBaseUrl(req);
      const dbProducts = await getCachedProducts();
      const html = renderSeoHtml(cachedTemplate, req.path, baseUrl, dbProducts);
      if (req.path.startsWith('/crm') || req.path.startsWith('/track')) {
        res.setHeader('Cache-Control', 'private, no-store');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
      }
      res.type('text/html; charset=utf-8').send(html);
    });
  }

  return app;
}
