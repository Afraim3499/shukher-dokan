import compression from 'compression';
import 'dotenv/config';
import express, { type Express } from 'express';
import fs from 'fs';
import path from 'path';
import { checkDatabaseHealth } from '../db/index.ts';
import {
  adjustProductStock,
  createCoupon,
  createOrderAtomic,
  createProduct,
  deleteCoupon,
  deleteProduct,
  getCheckoutDraftByToken,
  getCrmAnalytics,
  getCrmMetrics,
  getOrCreateUser,
  getStoreSettings,
  listAllReviewsForCrm,
  listApprovedProductReviews,
  listCheckoutDrafts,
  listCoupons,
  listCustomers,
  listOrdersPaginated,
  listProducts,
  moderateReview,
  recordStorefrontEvent,
  submitCustomerReview,
  submitOrderTrxId,
  trackOrder,
  updateCheckoutDraftStatus,
  updateCoupon,
  updateCustomerProfile,
  updateOrderStatus,
  updateProduct,
  updateStoreSettings,
  upsertCheckoutDraft,
  validateCoupon,
} from '../db/repository.ts';
import { SEED_PRODUCTS } from '../db/seedData.ts';
import { issueAdminToken, verifyAdminCredentials } from '../lib/adminAuth.ts';
import {
  extractClientIp,
  isValidBangladeshPhone,
  sendMetaCapiFunnelEvent,
  sendMetaCapiPurchase,
} from '../lib/metaCapi.ts';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  renderSeoHtml,
} from '../lib/ssrSeo.ts';
import {
  ADMIN_COOKIE_NAME,
  checkLoginRateLimit,
  clearLoginFailures,
  recordLoginFailure,
  requireAdmin,
  type AuthRequest,
} from '../middleware/auth.ts';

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

function csvCell(val: unknown): string {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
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

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Short 15s catalog cache for SSR/sitemap TTFB (minimizes multi-instance drift)
  let cachedProducts: Awaited<ReturnType<typeof listProducts>> | null = null;
  let cachedAt = 0;

  const getCachedProducts = async () => {
    const now = Date.now();
    if (cachedProducts && now - cachedAt < 15_000) return cachedProducts;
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

  // --- SEO Sitemap, Robots & AI Search Knowledge Endpoints ---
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
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=15, stale-while-revalidate=60');
      res.json({ products: productsList, settings });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load storefront data.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/products', async (_req, res) => {
    try {
      const productsList = await listProducts(false);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=15, stale-while-revalidate=60');
      res.json(productsList);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load products.';
      res.status(500).json({ error: message });
    }
  });

  // First-Party Funnel Telemetry + Full-Funnel Server Meta CAPI Deduplication
  app.post('/api/events/track', async (req, res) => {
    const b = req.body || {};
    const eventName = String(b.eventName || '').trim();
    const allowed = new Set([
      'page_view',
      'search',
      'view_content',
      'add_to_cart',
      'initiate_checkout',
      'purchase',
    ]);
    if (!allowed.has(eventName)) {
      return res.status(204).end();
    }

    const tasks: Array<Promise<unknown>> = [
      recordStorefrontEvent({
        sessionId: String(b.sessionId || ''),
        eventId: String(b.eventId || ''),
        eventName,
        productSlug: String(b.productSlug || ''),
        searchQuery: String(b.searchQuery || ''),
        valueAmount: Number(b.valueAmount || 0),
        utmSource: String(b.utmSource || ''),
        utmCampaign: String(b.utmCampaign || ''),
        deviceType: String(b.deviceType || 'mobile'),
      }),
    ];

    const capiMap: Record<string, 'ViewContent' | 'AddToCart' | 'InitiateCheckout' | 'Search'> = {
      view_content: 'ViewContent',
      add_to_cart: 'AddToCart',
      initiate_checkout: 'InitiateCheckout',
      search: 'Search',
    };
    const capiEvent = capiMap[eventName];
    if (capiEvent && b.eventId) {
      tasks.push(
        sendMetaCapiFunnelEvent(req, {
          eventName: capiEvent,
          eventId: String(b.eventId),
          pageUrl: String(b.pageUrl || `${getBaseUrl(req)}/`),
          contentIds: Array.isArray(b.contentIds) ? b.contentIds.map(String) : undefined,
          contentName: b.productName ? String(b.productName) : undefined,
          contentCategory: b.productCategory ? String(b.productCategory) : undefined,
          searchQuery: b.searchQuery ? String(b.searchQuery) : undefined,
          value: Number(b.valueAmount || 0),
          numItems: Number(b.numItems || 1),
          contents: Array.isArray(b.contents) ? b.contents : undefined,
        })
      );
    }

    await Promise.allSettled(tasks);
    res.status(204).end();
  });

  // Silent Abandoned Checkout Lead Capture & 1-Tap Bag Restore
  app.post('/api/checkout/draft', async (req, res) => {
    try {
      const b = req.body || {};
      const phone = String(b.customerPhone || '').trim();
      if (!isValidBangladeshPhone(phone)) {
        return res.status(400).json({ error: 'Valid BD mobile number required.' });
      }
      if (!Array.isArray(b.cart) || b.cart.length === 0) {
        return res.status(400).json({ error: 'Bag is empty.' });
      }

      const saved = await upsertCheckoutDraft({
        draftToken: b.draftToken ? String(b.draftToken) : undefined,
        sessionId: b.sessionId ? String(b.sessionId) : '',
        customerPhone: phone,
        customerName: b.customerName ? String(b.customerName) : '',
        deliveryZone: b.deliveryZone === 'outside_dhaka' ? 'outside_dhaka' : 'dhaka',
        deliveryAddress: b.deliveryAddress ? String(b.deliveryAddress) : '',
        cart: b.cart.slice(0, 20),
        subtotal: Number(b.subtotal || 0),
        utmSource: b.utmSource ? String(b.utmSource) : '',
        utmCampaign: b.utmCampaign ? String(b.utmCampaign) : '',
        languageUsed: b.languageUsed === 'en' ? 'en' : 'bn',
      });
      res.setHeader('Cache-Control', 'no-store');
      res.json({ draftToken: saved.draftToken });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to save draft.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/checkout/draft/:token', async (req, res) => {
    try {
      const draft = await getCheckoutDraftByToken(req.params.token);
      if (!draft || draft.recoveryStatus === 'expired') {
        return res.status(404).json({ error: 'Saved bag not found.' });
      }
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        draftToken: draft.draftToken,
        customerName: draft.customerName,
        deliveryZone: draft.deliveryZone,
        cart: JSON.parse(draft.cartJson || '[]'),
      });
    } catch {
      res.status(500).json({ error: 'Could not restore bag.' });
    }
  });

  // Live Promo / Coupon Validation
  app.post('/api/coupons/validate', async (req, res) => {
    try {
      const { code, subtotal, customerPhone } = req.body || {};
      const result = await validateCoupon({
        code: String(code || ''),
        subtotal: Math.max(0, Math.round(Number(subtotal || 0))),
        customerPhone: customerPhone ? String(customerPhone) : undefined,
      });
      res.setHeader('Cache-Control', 'no-store');
      if (!result.valid) {
        return res.status(400).json({ valid: false, error: result.error });
      }
      res.json({
        valid: true,
        code: result.coupon?.code,
        type: result.coupon?.type,
        discountAmount: result.discountAmount,
        freeShipping: result.freeShipping,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Could not validate coupon.';
      res.status(500).json({ error: message });
    }
  });

  // Verified Anonymous Product Reviews
  app.get('/api/products/:slug/reviews', async (req, res) => {
    try {
      const list = await listApprovedProductReviews(req.params.slug);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=120');
      res.json(
        list.map((r) => ({
          id: r.id,
          productId: r.productId,
          displayAlias: r.displayAlias,
          rating: r.rating,
          title: r.title,
          body: r.body,
          isVerified: r.isVerified,
          createdAt: r.createdAt,
        }))
      );
    } catch {
      res.status(500).json({ error: 'Failed to load reviews.' });
    }
  });

  app.post('/api/reviews', async (req, res) => {
    try {
      const b = req.body || {};
      const productId = Number(b.productId);
      if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ error: 'Invalid product.' });
      }
      if (!b.body || typeof b.body !== 'string' || b.body.trim().length < 8) {
        return res.status(400).json({ error: 'Please write at least a short sentence.' });
      }

      const saved = await submitCustomerReview({
        productId,
        orderCode: b.orderCode ? String(b.orderCode) : '',
        customerPhone: b.customerPhone ? String(b.customerPhone) : '',
        displayAlias: b.displayAlias ? String(b.displayAlias) : 'Verified Couple · Dhaka',
        rating: Number(b.rating || 5),
        title: b.title ? String(b.title) : '',
        body: b.body,
      });
      res.status(201).json({
        id: saved.id,
        isVerified: saved.isVerified,
        message: 'Thank you! Your anonymous review has been submitted for quick approval.',
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Could not submit review.';
      res.status(500).json({ error: message });
    }
  });

  // Guest Express Order Creation (Atomic FOR UPDATE Stock Lock + Customer Upsert + Fraud Shield + Coupon)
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
        couponCode,
        draftToken,
        utmSource,
        utmMedium,
        utmCampaign,
        utmContent,
        fbclid,
        landingPage,
        items,
      } = req.body || {};

      if (!customerName || typeof customerName !== 'string' || customerName.trim().length < 2) {
        return res.status(400).json({ error: 'Please enter your full name.' });
      }
      if (!isValidBangladeshPhone(String(customerPhone || ''))) {
        return res.status(400).json({
          error: 'Please enter a valid 11-digit Bangladesh mobile number (e.g. 017XXXXXXXX).',
        });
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
        couponCode: typeof couponCode === 'string' ? couponCode : '',
        draftToken: typeof draftToken === 'string' ? draftToken : '',
        utmSource: typeof utmSource === 'string' ? utmSource : '',
        utmMedium: typeof utmMedium === 'string' ? utmMedium : '',
        utmCampaign: typeof utmCampaign === 'string' ? utmCampaign : '',
        utmContent: typeof utmContent === 'string' ? utmContent : '',
        fbclid: typeof fbclid === 'string' ? fbclid : '',
        landingPage: typeof landingPage === 'string' ? landingPage : '',
        clientIp: extractClientIp(req) || '',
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
          productSlug: i.productSlug || undefined,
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
        if (error.message === 'CUSTOMER_BLOCKED') {
          return res.status(403).json({
            error: 'Please message our WhatsApp care team to place this order.',
          });
        }
        if (error.message.startsWith('INVALID_COUPON:')) {
          return res.status(400).json({ error: error.message.slice('INVALID_COUPON:'.length) });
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

  // Self-service Order Tracker (includes live milestone timeline)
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

  // --- Protected Website CRM Auth (HttpOnly Cookie + Brute-Force Rate Limit) ---
  app.post('/api/crm/login', async (req, res) => {
    try {
      const clientIp = extractClientIp(req) || 'unknown';
      const rate = checkLoginRateLimit(clientIp);
      if (!rate.allowed) {
        return res.status(429).json({
          error: `Too many login attempts. Please wait ${Math.ceil(rate.retryAfterSec / 60)} minutes.`,
        });
      }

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
        recordLoginFailure(clientIp);
        return res.status(401).json({ error: 'Invalid admin email or password.' });
      }

      clearLoginFailures(clientIp);
      const dbUser = await getOrCreateUser('owner-admin', email.toLowerCase(), 'Store Owner');
      const token = issueAdminToken(dbUser.email);
      const isSecure = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
      res.setHeader(
        'Set-Cookie',
        `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${60 * 60 * 24 * 7}${isSecure ? '; Secure' : ''}`
      );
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

  app.post('/api/crm/logout', (_req, res) => {
    res.setHeader('Set-Cookie', `${ADMIN_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`);
    res.json({ ok: true });
  });

  app.get('/api/crm/session', requireAdmin, (req: AuthRequest, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      user: req.dbUser
        ? { email: req.dbUser.email, name: req.dbUser.name, role: req.dbUser.role }
        : null,
    });
  });

  // --- Super CRM Command Center APIs ---
  app.get('/api/crm/overview', requireAdmin, async (req: AuthRequest, res) => {
    try {
      const [
        metrics,
        analytics,
        productsList,
        ordersPage,
        customersList,
        draftsList,
        couponsList,
        reviewsList,
        settings,
      ] = await Promise.all([
        getCrmMetrics(),
        getCrmAnalytics(),
        listProducts(true),
        listOrdersPaginated({ page: 1, limit: 30 }),
        listCustomers({ limit: 80 }),
        listCheckoutDrafts(60),
        listCoupons(),
        listAllReviewsForCrm(),
        getStoreSettings(),
      ]);
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({
        user: req.dbUser,
        metrics,
        analytics,
        products: productsList,
        orders: ordersPage.orders,
        ordersTotal: ordersPage.total,
        customers: customersList,
        drafts: draftsList,
        coupons: couponsList,
        reviews: reviewsList,
        settings,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load CRM workspace.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/crm/orders', requireAdmin, async (req, res) => {
    try {
      const result = await listOrdersPaginated({
        page: Number(req.query.page || 1),
        limit: Number(req.query.limit || 25),
        status: req.query.status ? String(req.query.status) : 'all',
        riskLevel: req.query.risk ? String(req.query.risk) : 'all',
        search: req.query.search ? String(req.query.search) : '',
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(result);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load orders.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/crm/export/orders.csv', requireAdmin, async (req, res) => {
    try {
      const result = await listOrdersPaginated({
        page: 1,
        limit: 500,
        status: req.query.status ? String(req.query.status) : 'all',
      });
      const header = [
        'Order Code',
        'Date',
        'Customer Name',
        'Phone',
        'Zone',
        'Address',
        'Items',
        'Subtotal',
        'Discount',
        'Coupon',
        'Delivery Fee',
        'Total (BDT)',
        'Payment Method',
        'Payment Status',
        'Order Status',
        'Risk Level',
        'Courier',
        'Tracking Code',
        'UTM Source',
        'UTM Campaign',
      ];
      const rows = result.orders.map((o) => [
        o.orderCode,
        new Date(o.createdAt).toISOString(),
        o.customerName,
        o.customerPhone,
        o.deliveryZone,
        o.deliveryAddress,
        o.items.map((i) => `${i.productName} x${i.quantity}`).join(' | '),
        o.subtotal,
        o.discountAmount,
        o.couponCode,
        o.deliveryFee,
        o.totalAmount,
        o.paymentMethod,
        o.paymentStatus,
        o.orderStatus,
        o.riskLevel,
        o.courierProvider,
        o.trackingCode,
        o.utmSource,
        o.utmCampaign,
      ]);
      const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="shukher-dokan-orders-${new Date().toISOString().slice(0, 10)}.csv"`
      );
      res.send(csv);
    } catch {
      res.status(500).json({ error: 'Failed to export orders CSV.' });
    }
  });

  app.patch('/api/crm/orders/:id', requireAdmin, async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid order ID.' });
      }
      const { orderStatus, paymentStatus, courierProvider, trackingCode, internalNotes } =
        req.body || {};
      const allowedOrderStatuses = [
        'pending',
        'confirmed',
        'packed',
        'shipped',
        'delivered',
        'cancelled',
      ];
      const allowedPaymentStatuses = ['unpaid', 'trx_submitted', 'verified'];

      const patch: {
        orderStatus?: string;
        paymentStatus?: string;
        courierProvider?: string;
        trackingCode?: string;
        internalNotes?: string;
        actorEmail?: string;
      } = { actorEmail: req.dbUser?.email };

      if (orderStatus && allowedOrderStatuses.includes(orderStatus)) {
        patch.orderStatus = orderStatus;
      }
      if (paymentStatus && allowedPaymentStatuses.includes(paymentStatus)) {
        patch.paymentStatus = paymentStatus;
      }
      if (courierProvider !== undefined) patch.courierProvider = String(courierProvider);
      if (trackingCode !== undefined) patch.trackingCode = String(trackingCode);
      if (internalNotes !== undefined) patch.internalNotes = String(internalNotes);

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

  // Customers 360°
  app.get('/api/crm/customers', requireAdmin, async (req, res) => {
    try {
      const list = await listCustomers({
        segment: req.query.segment ? String(req.query.segment) : 'all',
        search: req.query.search ? String(req.query.search) : '',
      });
      res.json(list);
    } catch {
      res.status(500).json({ error: 'Failed to load customers.' });
    }
  });

  app.patch('/api/crm/customers/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updated = await updateCustomerProfile(id, {
        ...(req.body?.isBlocked !== undefined && { isBlocked: Boolean(req.body.isBlocked) }),
        ...(req.body?.notes !== undefined && { notes: String(req.body.notes) }),
        ...(req.body?.rfmSegment !== undefined && { rfmSegment: String(req.body.rfmSegment) }),
      });
      if (!updated) return res.status(404).json({ error: 'Customer not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Failed to update customer.' });
    }
  });

  // Abandoned Checkout Drafts
  app.patch('/api/crm/drafts/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const status = String(req.body?.recoveryStatus || '');
      if (!['open', 'contacted', 'recovered', 'expired'].includes(status)) {
        return res.status(400).json({ error: 'Invalid draft status.' });
      }
      const updated = await updateCheckoutDraftStatus(id, status);
      if (!updated) return res.status(404).json({ error: 'Draft not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Failed to update draft.' });
    }
  });

  // Coupons CRUD
  app.post('/api/crm/coupons', requireAdmin, async (req, res) => {
    try {
      const b = req.body || {};
      if (!b.code || String(b.code).trim().length < 3) {
        return res.status(400).json({ error: 'Coupon code must be at least 3 characters.' });
      }
      const type =
        b.type === 'percent' || b.type === 'free_shipping' ? b.type : 'fixed';
      const created = await createCoupon({
        code: String(b.code),
        type,
        value: Number(b.value || 0),
        minSubtotal: Number(b.minSubtotal || 0),
        maxDiscount: Number(b.maxDiscount || 0),
        usageLimit: Number(b.usageLimit || 0),
        perCustomerLimit: Number(b.perCustomerLimit ?? 1),
        campaignTag: String(b.campaignTag || ''),
        expiresAt: b.expiresAt ? String(b.expiresAt) : null,
        isActive: b.isActive !== false,
      });
      res.status(201).json(created);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Could not create coupon (code may already exist).';
      res.status(400).json({ error: message });
    }
  });

  app.patch('/api/crm/coupons/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updated = await updateCoupon(id, {
        ...(req.body?.isActive !== undefined && { isActive: Boolean(req.body.isActive) }),
        ...(req.body?.usageLimit !== undefined && { usageLimit: Number(req.body.usageLimit) }),
        ...(req.body?.value !== undefined && { value: Number(req.body.value) }),
      });
      if (!updated) return res.status(404).json({ error: 'Coupon not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Failed to update coupon.' });
    }
  });

  app.delete('/api/crm/coupons/:id', requireAdmin, async (req, res) => {
    try {
      const ok = await deleteCoupon(Number(req.params.id));
      if (!ok) return res.status(404).json({ error: 'Coupon not found.' });
      res.json({ deleted: true });
    } catch {
      res.status(500).json({ error: 'Failed to delete coupon.' });
    }
  });

  // Reviews Moderation
  app.patch('/api/crm/reviews/:id', requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updated = await moderateReview(id, Boolean(req.body?.isApproved));
      if (!updated) return res.status(404).json({ error: 'Review not found.' });
      invalidateProductCache();
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Failed to update review.' });
    }
  });

  // Products CRUD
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
        costPrice: Number(body.costPrice ?? 0),
        refillCycleDays: Number(body.refillCycleDays ?? 35),
        lowStockThreshold: Number(body.lowStockThreshold ?? 10),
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

  app.patch('/api/crm/settings', requireAdmin, async (req, res) => {
    try {
      const body = req.body || {};
      const updated = await updateStoreSettings({
        ...(body.bkashNumber !== undefined && { bkashNumber: String(body.bkashNumber).trim() }),
        ...(body.nagadNumber !== undefined && { nagadNumber: String(body.nagadNumber).trim() }),
        ...(body.whatsappNumber !== undefined && {
          whatsappNumber: String(body.whatsappNumber).replace(/[^\d]/g, ''),
        }),
        ...(body.helplineNumber !== undefined && {
          helplineNumber: String(body.helplineNumber).trim(),
        }),
        ...(body.dhakaDeliveryFee !== undefined && {
          dhakaDeliveryFee: Math.max(0, Math.round(Number(body.dhakaDeliveryFee))),
        }),
        ...(body.outsideDhakaDeliveryFee !== undefined && {
          outsideDhakaDeliveryFee: Math.max(0, Math.round(Number(body.outsideDhakaDeliveryFee))),
        }),
        ...(body.freeDeliveryThreshold !== undefined && {
          freeDeliveryThreshold: Math.max(0, Math.round(Number(body.freeDeliveryThreshold))),
        }),
        ...(body.autoBlockCancelThreshold !== undefined && {
          autoBlockCancelThreshold: Math.max(1, Math.round(Number(body.autoBlockCancelThreshold))),
        }),
        ...(body.announcementEn !== undefined && {
          announcementEn: String(body.announcementEn).trim(),
        }),
        ...(body.announcementBn !== undefined && {
          announcementBn: String(body.announcementBn).trim(),
        }),
      });
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to save settings.';
      res.status(500).json({ error: message });
    }
  });

  // --- Optional Local / VPS Static Asset Serving ---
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
