import compression from 'compression';
import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { checkDatabaseHealth, closeDatabasePool } from './src/db/index.ts';
import {
  adjustProductStock,
  createOrderAtomic,
  createProduct,
  deleteProduct,
  getCrmMetrics,
  getStoreSettings,
  listOrdersWithItems,
  listProducts,
  submitOrderTrxId,
  trackOrder,
  updateOrderStatus,
  updateProduct,
  updateStoreSettings,
} from './src/db/repository.ts';
import { SEED_PRODUCTS } from './src/db/seedData.ts';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  renderSeoHtml,
} from './src/lib/ssrSeo.ts';
import { requireAdmin, type AuthRequest } from './src/middleware/auth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function startServer() {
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

  // Health Check (Verifies Supabase PostgreSQL connectivity)
  app.get('/api/health', async (_req, res) => {
    const dbOk = await checkDatabaseHealth();
    res.status(dbOk ? 200 : 503).json({
      status: dbOk ? 'ok' : 'degraded',
      database: dbOk ? 'connected' : 'offline',
      timestamp: new Date().toISOString(),
    });
  });

  // Lightweight in-memory cache (60s TTL) so SSR HTML / sitemap / llms.txt serve in <3ms TTFB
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
      // fall through to seed
    }
    return cachedProducts || (SEED_PRODUCTS as Awaited<ReturnType<typeof listProducts>>);
  };
  const invalidateProductCache = () => {
    cachedProducts = null;
    cachedAt = 0;
  };
  // Pre-warm cache on startup
  void getCachedProducts();

  // --- SEO Sitemap, Robots & AI Search Knowledge Endpoints (llms.txt / llms-full.txt) ---
  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('text/plain; charset=utf-8').send(buildRobotsTxt(baseUrl));
  });

  app.get('/sitemap.xml', async (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const dbProducts = await getCachedProducts();
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('application/xml; charset=utf-8').send(buildSitemapXml(baseUrl, dbProducts));
  });

  app.get('/llms.txt', async (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const dbProducts = await getCachedProducts();
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('text/markdown; charset=utf-8').send(buildLlmsTxt(baseUrl, dbProducts));
  });

  app.get('/llms-full.txt', async (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const dbProducts = await getCachedProducts();
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('text/markdown; charset=utf-8').send(buildLlmsFullTxt(baseUrl, dbProducts));
  });

  // --- Public Storefront API ---

  // Single-payload fast bootstrap for instant SPA hydration
  app.get('/api/bootstrap', async (_req, res) => {
    try {
      const [productsList, settings] = await Promise.all([
        listProducts(false),
        getStoreSettings(),
      ]);
      res.setHeader('Cache-Control', 'no-cache');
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
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to save transaction ID.';
      res.status(500).json({ error: message });
    }
  });

  // Self-service Order Tracker (Star Tech trust pattern)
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
      res.json(found);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to track order.';
      res.status(500).json({ error: message });
    }
  });

  // --- Protected Website CRM API (Firebase Auth + Admin Role) ---

  app.get('/api/crm/overview', requireAdmin, async (req: AuthRequest, res) => {
    try {
      const [metrics, productsList, ordersList, settings] = await Promise.all([
        getCrmMetrics(),
        listProducts(true),
        listOrdersWithItems(),
        getStoreSettings(),
      ]);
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
        category: body.category || 'gift-sets',
        price: Number(body.price),
        compareAtPrice: body.compareAtPrice ? Number(body.compareAtPrice) : null,
        stock: Number(body.stock ?? 0),
        imageUrl:
          typeof body.imageUrl === 'string' && body.imageUrl.trim()
            ? body.imageUrl.trim()
            : '/src/assets/images/ritual_evening_giftbox_1796469283288.jpg',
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

  // --- Vite Dev / Production Static Serving ---
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const indexHtmlTemplate = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');

    // Transparent WebP content-negotiation fallback if any legacy .jpg URL is requested
    app.use('/src/assets/images', (req, _res, next) => {
      if (/\.jpg$/i.test(req.path) && (req.headers.accept || '').includes('image/webp')) {
        const webpPath = path.join(distPath, 'src/assets/images', req.path.replace(/\.jpg$/i, '.webp'));
        if (fs.existsSync(webpPath)) {
          req.url = req.url.replace(/\.jpg(\?|$)/i, '.webp$1');
        }
      }
      next();
    });

    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      '/hero',
      express.static(path.join(distPath, 'hero'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      '/src/assets',
      express.static(path.join(distPath, 'src/assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      express.static(distPath, {
        index: false,
        maxAge: '7d',
      })
    );

    // Dynamic Per-Route SEO Meta, JSON-LD & Semantic Crawlability Injection for Search & AI Bots
    app.get('*', async (req, res) => {
      const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
      const dbProducts = await getCachedProducts();
      const html = renderSeoHtml(indexHtmlTemplate, req.path, baseUrl, dbProducts);
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.type('text/html; charset=utf-8').send(html);
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shukher Dokan server running on http://0.0.0.0:${PORT}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await closeDatabasePool();
      process.exit(0);
    });
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer();
