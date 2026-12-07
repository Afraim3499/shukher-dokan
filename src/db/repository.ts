import crypto from 'crypto';
import { and, desc, eq, gte, ilike, inArray, or, sql } from 'drizzle-orm';
import { normalizeBangladeshPhone } from '../lib/metaCapi.ts';
import { db } from './index.ts';
import {
  checkoutDrafts,
  couponRedemptions,
  coupons,
  customers,
  orderEvents,
  orderItems,
  orders,
  products,
  reviews,
  storefrontEvents,
  storeSettings,
  users,
  type CheckoutDraftRecord,
  type CouponRecord,
  type CustomerRecord,
  type OrderEventRecord,
  type OrderItemRecord,
  type OrderRecord,
  type ProductRecord,
  type ReviewRecord,
  type StoreSettingsRecord,
} from './schema.ts';
import { DEFAULT_STORE_SETTINGS, SEED_PRODUCTS } from './seedData.ts';

let seededChecked = false;

export async function ensureSeeded(): Promise<void> {
  if (seededChecked) return;
  try {
    await db.insert(products).values(SEED_PRODUCTS).onConflictDoNothing();

    const existingSettings = await db
      .select({ id: storeSettings.id })
      .from(storeSettings)
      .limit(1);
    if (existingSettings.length === 0) {
      await db.insert(storeSettings).values(DEFAULT_STORE_SETTINGS);
    }
    seededChecked = true;
  } catch (error) {
    console.error('Database seeding failed:', error);
    throw new Error('Database initialization failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function getOrCreateUser(uid: string, email: string, name?: string) {
  try {
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);

    if (existing.length > 0) {
      const updated = await db
        .update(users)
        .set({
          email,
          name: name || existing[0].name,
        })
        .where(eq(users.uid, uid))
        .returning();
      return updated[0];
    }

    const inserted = await db
      .insert(users)
      .values({
        uid,
        email,
        name: name || email.split('@')[0] || 'Store Owner',
        role: 'admin',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email },
      })
      .returning();

    return inserted[0];
  } catch (error) {
    console.error('Failed to sync user profile:', error);
    throw new Error('Authentication profile sync failed.', { cause: error });
  }
}

export async function getStoreSettings(): Promise<StoreSettingsRecord> {
  try {
    await ensureSeeded();
    const rows = await db.select().from(storeSettings).limit(1);
    if (rows.length > 0) return rows[0];
    const inserted = await db
      .insert(storeSettings)
      .values(DEFAULT_STORE_SETTINGS)
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed to fetch store settings:', error);
    throw new Error('Unable to load store configuration.', { cause: error });
  }
}

export async function updateStoreSettings(
  patch: Partial<{
    bkashNumber: string;
    nagadNumber: string;
    whatsappNumber: string;
    helplineNumber: string;
    dhakaDeliveryFee: number;
    outsideDhakaDeliveryFee: number;
    freeDeliveryThreshold: number;
    autoBlockCancelThreshold: number;
    announcementEn: string;
    announcementBn: string;
  }>
): Promise<StoreSettingsRecord> {
  try {
    const current = await getStoreSettings();
    const updated = await db
      .update(storeSettings)
      .set({
        ...patch,
        updatedAt: new Date(),
      })
      .where(eq(storeSettings.id, current.id))
      .returning();
    return updated[0];
  } catch (error) {
    console.error('Failed to update store settings:', error);
    throw new Error('Unable to save store settings.', { cause: error });
  }
}

export async function listProducts(includeInactive = false): Promise<ProductRecord[]> {
  try {
    await ensureSeeded();
    if (includeInactive) {
      return await db
        .select()
        .from(products)
        .orderBy(desc(products.isFeatured), desc(products.id));
    }
    return await db
      .select()
      .from(products)
      .where(eq(products.isActive, true))
      .orderBy(desc(products.isFeatured), desc(products.id));
  } catch (error) {
    console.error('Failed to list products:', error);
    throw new Error('Unable to load products right now.', { cause: error });
  }
}

export async function createProduct(input: {
  name: string;
  slug: string;
  category: string;
  price: number;
  compareAtPrice?: number | null;
  costPrice?: number;
  refillCycleDays?: number;
  lowStockThreshold?: number;
  stock: number;
  imageUrl: string;
  moodTagEn: string;
  moodTagBn: string;
  subtitleEn: string;
  subtitleBn: string;
  highlightsEn: string[];
  highlightsBn: string[];
  descriptionEn: string;
  descriptionBn: string;
  ingredientsEn: string;
  ingredientsBn: string;
  usageEn: string;
  usageBn: string;
  isFeatured: boolean;
  isActive: boolean;
}): Promise<ProductRecord> {
  try {
    const inserted = await db
      .insert(products)
      .values({
        name: input.name.trim(),
        slug: input.slug.trim(),
        category: input.category,
        price: Math.max(1, Math.round(input.price)),
        compareAtPrice:
          input.compareAtPrice && input.compareAtPrice > input.price
            ? Math.round(input.compareAtPrice)
            : null,
        costPrice: Math.max(0, Math.round(input.costPrice ?? 0)),
        refillCycleDays: Math.max(7, Math.round(input.refillCycleDays ?? 35)),
        lowStockThreshold: Math.max(1, Math.round(input.lowStockThreshold ?? 10)),
        stock: Math.max(0, Math.round(input.stock)),
        imageUrl: input.imageUrl.trim(),
        moodTagEn: input.moodTagEn.trim() || 'Evening Ritual',
        moodTagBn: input.moodTagBn.trim() || 'সন্ধ্যার প্রশান্তি',
        subtitleEn: input.subtitleEn.trim(),
        subtitleBn: input.subtitleBn.trim(),
        highlightsEn: JSON.stringify(input.highlightsEn),
        highlightsBn: JSON.stringify(input.highlightsBn),
        descriptionEn: input.descriptionEn.trim(),
        descriptionBn: input.descriptionBn.trim(),
        ingredientsEn: input.ingredientsEn.trim(),
        ingredientsBn: input.ingredientsBn.trim(),
        usageEn: input.usageEn.trim(),
        usageBn: input.usageBn.trim(),
        isFeatured: input.isFeatured,
        isActive: input.isActive,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('Failed to create product:', error);
    throw new Error('Unable to create product. Ensure slug is unique.', {
      cause: error,
    });
  }
}

export async function updateProduct(
  id: number,
  input: Partial<{
    name: string;
    slug: string;
    category: string;
    price: number;
    compareAtPrice: number | null;
    costPrice: number;
    refillCycleDays: number;
    lowStockThreshold: number;
    stock: number;
    imageUrl: string;
    moodTagEn: string;
    moodTagBn: string;
    subtitleEn: string;
    subtitleBn: string;
    highlightsEn: string[];
    highlightsBn: string[];
    descriptionEn: string;
    descriptionBn: string;
    ingredientsEn: string;
    ingredientsBn: string;
    usageEn: string;
    usageBn: string;
    isFeatured: boolean;
    isActive: boolean;
  }>
): Promise<ProductRecord | null> {
  try {
    const patch: Record<string, unknown> = { updatedAt: new Date() };
    if (input.name !== undefined) patch.name = input.name.trim();
    if (input.slug !== undefined) patch.slug = input.slug.trim();
    if (input.category !== undefined) patch.category = input.category;
    if (input.price !== undefined) patch.price = Math.max(1, Math.round(input.price));
    if (input.compareAtPrice !== undefined) {
      patch.compareAtPrice =
        input.compareAtPrice && input.compareAtPrice > 0
          ? Math.round(input.compareAtPrice)
          : null;
    }
    if (input.costPrice !== undefined) patch.costPrice = Math.max(0, Math.round(input.costPrice));
    if (input.refillCycleDays !== undefined)
      patch.refillCycleDays = Math.max(7, Math.round(input.refillCycleDays));
    if (input.lowStockThreshold !== undefined)
      patch.lowStockThreshold = Math.max(1, Math.round(input.lowStockThreshold));
    if (input.stock !== undefined) patch.stock = Math.max(0, Math.round(input.stock));
    if (input.imageUrl !== undefined) patch.imageUrl = input.imageUrl.trim();
    if (input.moodTagEn !== undefined) patch.moodTagEn = input.moodTagEn.trim();
    if (input.moodTagBn !== undefined) patch.moodTagBn = input.moodTagBn.trim();
    if (input.subtitleEn !== undefined) patch.subtitleEn = input.subtitleEn.trim();
    if (input.subtitleBn !== undefined) patch.subtitleBn = input.subtitleBn.trim();
    if (input.highlightsEn !== undefined)
      patch.highlightsEn = JSON.stringify(input.highlightsEn);
    if (input.highlightsBn !== undefined)
      patch.highlightsBn = JSON.stringify(input.highlightsBn);
    if (input.descriptionEn !== undefined) patch.descriptionEn = input.descriptionEn.trim();
    if (input.descriptionBn !== undefined) patch.descriptionBn = input.descriptionBn.trim();
    if (input.ingredientsEn !== undefined) patch.ingredientsEn = input.ingredientsEn.trim();
    if (input.ingredientsBn !== undefined) patch.ingredientsBn = input.ingredientsBn.trim();
    if (input.usageEn !== undefined) patch.usageEn = input.usageEn.trim();
    if (input.usageBn !== undefined) patch.usageBn = input.usageBn.trim();
    if (input.isFeatured !== undefined) patch.isFeatured = input.isFeatured;
    if (input.isActive !== undefined) patch.isActive = input.isActive;

    const updated = await db
      .update(products)
      .set(patch)
      .where(eq(products.id, id))
      .returning();
    return updated[0] || null;
  } catch (error) {
    console.error('Failed to update product:', error);
    throw new Error('Unable to update product.', { cause: error });
  }
}

export async function adjustProductStock(
  id: number,
  delta: number
): Promise<ProductRecord | null> {
  try {
    const updated = await db
      .update(products)
      .set({
        stock: sql`GREATEST(0, ${products.stock} + ${Math.round(delta)})`,
        updatedAt: new Date(),
      })
      .where(eq(products.id, id))
      .returning();
    return updated[0] || null;
  } catch (error) {
    console.error('Failed to adjust product stock:', error);
    throw new Error('Unable to adjust inventory stock.', { cause: error });
  }
}

export async function deleteProduct(id: number): Promise<boolean> {
  try {
    const deleted = await db
      .delete(products)
      .where(eq(products.id, id))
      .returning({ id: products.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Failed to delete product:', error);
    throw new Error('Unable to delete product.', { cause: error });
  }
}

function generateOrderCode(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const rand = crypto.randomInt(1000, 9999);
  return `SD-${yy}${mm}-${rand}`;
}

function computeRfmSegment(stats: {
  isBlocked: boolean;
  totalOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  totalSpent: number;
  cancelThreshold: number;
}): string {
  if (stats.isBlocked) return 'blocked';
  if (stats.cancelledOrders >= stats.cancelThreshold && stats.deliveredOrders === 0) {
    return 'high_risk';
  }
  if (stats.totalSpent >= 5000 || stats.deliveredOrders >= 2) return 'vip';
  if (stats.totalOrders >= 2) return 'repeat';
  return 'new';
}

export interface OrderWithItems extends OrderRecord {
  items: OrderItemRecord[];
  events?: OrderEventRecord[];
}

export interface CouponValidationResult {
  valid: boolean;
  error?: string;
  coupon?: CouponRecord;
  discountAmount: number;
  freeShipping: boolean;
}

export async function validateCoupon(input: {
  code: string;
  subtotal: number;
  customerPhone?: string;
}): Promise<CouponValidationResult> {
  const cleanCode = input.code.trim().toUpperCase();
  if (!cleanCode) {
    return { valid: false, error: 'Enter a promo code.', discountAmount: 0, freeShipping: false };
  }

  const found = await db
    .select()
    .from(coupons)
    .where(eq(coupons.code, cleanCode))
    .limit(1);

  if (found.length === 0 || !found[0].isActive) {
    return {
      valid: false,
      error: 'Invalid or expired promo code.',
      discountAmount: 0,
      freeShipping: false,
    };
  }

  const c = found[0];
  if (c.expiresAt && new Date(c.expiresAt).getTime() < Date.now()) {
    return {
      valid: false,
      error: 'This promo code has expired.',
      discountAmount: 0,
      freeShipping: false,
    };
  }
  if (c.usageLimit > 0 && c.usedCount >= c.usageLimit) {
    return {
      valid: false,
      error: 'This promo code has reached its usage limit.',
      discountAmount: 0,
      freeShipping: false,
    };
  }
  if (c.minSubtotal > 0 && input.subtotal < c.minSubtotal) {
    return {
      valid: false,
      error: `Minimum order of ৳${c.minSubtotal.toLocaleString('en-US')} required for ${c.code}.`,
      discountAmount: 0,
      freeShipping: false,
    };
  }

  if (input.customerPhone && c.perCustomerLimit > 0) {
    const phoneE164 = normalizeBangladeshPhone(input.customerPhone);
    if (phoneE164) {
      const [{ count }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(couponRedemptions)
        .where(
          and(
            eq(couponRedemptions.couponId, c.id),
            eq(couponRedemptions.customerPhone, phoneE164)
          )
        );
      if (count >= c.perCustomerLimit) {
        return {
          valid: false,
          error: 'You have already used this promo code.',
          discountAmount: 0,
          freeShipping: false,
        };
      }
    }
  }

  let discountAmount = 0;
  let freeShipping = false;
  if (c.type === 'free_shipping') {
    freeShipping = true;
  } else if (c.type === 'percent') {
    const pct = Math.min(90, Math.max(0, c.value));
    discountAmount = Math.round((input.subtotal * pct) / 100);
    if (c.maxDiscount > 0) {
      discountAmount = Math.min(discountAmount, c.maxDiscount);
    }
  } else {
    discountAmount = Math.min(input.subtotal, Math.max(0, c.value));
  }

  return { valid: true, coupon: c, discountAmount, freeShipping };
}

export async function createOrderAtomic(input: {
  customerName: string;
  customerPhone: string;
  deliveryZone: 'dhaka' | 'outside_dhaka';
  deliveryAddress: string;
  discreetNote?: string;
  paymentMethod?: 'cod' | 'bkash' | 'nagad' | 'whatsapp_followup';
  languageUsed?: 'bn' | 'en';
  couponCode?: string;
  draftToken?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  fbclid?: string;
  landingPage?: string;
  clientIp?: string;
  items: Array<{ productId: number; quantity: number }>;
}): Promise<OrderWithItems> {
  try {
    const settings = await getStoreSettings();
    const phoneE164 = normalizeBangladeshPhone(input.customerPhone);

    return await db.transaction(async (tx) => {
      if (!input.items.length) {
        throw new Error('EMPTY_BAG');
      }

      // 1. Check / upsert customer profile + compute internal COD risk score
      const existingCustomers = phoneE164
        ? await tx
            .select()
            .from(customers)
            .where(eq(customers.phoneE164, phoneE164))
            .limit(1)
        : [];

      const existingCustomer = existingCustomers[0] || null;
      if (existingCustomer?.isBlocked) {
        throw new Error('CUSTOMER_BLOCKED');
      }

      // Check duplicate order velocity within last 3 minutes for same phone
      const threeMinsAgo = new Date(Date.now() - 3 * 60 * 1000);
      const recentSamePhone = await tx
        .select({ id: orders.id, subtotal: orders.subtotal })
        .from(orders)
        .where(
          and(
            eq(orders.customerPhone, input.customerPhone.trim()),
            gte(orders.createdAt, threeMinsAgo)
          )
        )
        .limit(3);

      const riskReasons: string[] = [];
      let riskLevel: 'low' | 'medium' | 'high' = 'low';

      if (existingCustomer) {
        const cancelThreshold = settings.autoBlockCancelThreshold ?? 2;
        if (
          existingCustomer.cancelledOrders >= cancelThreshold &&
          existingCustomer.deliveredOrders === 0
        ) {
          riskLevel = 'high';
          riskReasons.push(
            `${existingCustomer.cancelledOrders} previous cancelled orders with 0 delivered`
          );
        } else if (existingCustomer.cancelledOrders >= 1 && existingCustomer.deliveredOrders === 0) {
          riskLevel = 'medium';
          riskReasons.push('1 prior cancelled order on this number');
        }
      }
      if (recentSamePhone.length > 0) {
        riskLevel = riskLevel === 'high' ? 'high' : 'medium';
        riskReasons.push('Multiple rapid orders within 3 minutes');
      }
      if (input.deliveryAddress.trim().length < 12) {
        if (riskLevel === 'low') riskLevel = 'medium';
        riskReasons.push('Short delivery address — verify landmark');
      }

      // 2. Lock product rows with FOR UPDATE to eliminate race conditions
      let subtotal = 0;
      const verifiedItems: Array<{
        productId: number;
        productSlug: string;
        productName: string;
        unitPrice: number;
        costPrice: number;
        refillCycleDays: number;
        quantity: number;
        imageUrl: string;
      }> = [];

      // Sort product IDs to avoid deadlocks under concurrent checkouts
      const sortedReqItems = [...input.items].sort((a, b) => a.productId - b.productId);

      for (const reqItem of sortedReqItems) {
        const qty = Math.max(1, Math.round(reqItem.quantity));
        const found = await tx
          .select()
          .from(products)
          .where(eq(products.id, reqItem.productId))
          .for('update')
          .limit(1);

        if (found.length === 0 || !found[0].isActive) {
          throw new Error('PRODUCT_NOT_FOUND');
        }
        const product = found[0];
        if (product.stock < qty) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}`);
        }

        await tx
          .update(products)
          .set({
            stock: product.stock - qty,
            updatedAt: new Date(),
          })
          .where(eq(products.id, product.id));

        subtotal += product.price * qty;
        verifiedItems.push({
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          unitPrice: product.price,
          costPrice: product.costPrice ?? 0,
          refillCycleDays: product.refillCycleDays ?? 35,
          quantity: qty,
          imageUrl: product.imageUrl,
        });
      }

      // 3. Validate & apply optional coupon atomically
      let appliedCoupon: CouponRecord | null = null;
      let discountAmount = 0;
      let couponFreeShipping = false;
      const cleanCoupon = (input.couponCode || '').trim().toUpperCase();

      if (cleanCoupon) {
        const couponRes = await validateCoupon({
          code: cleanCoupon,
          subtotal,
          customerPhone: input.customerPhone,
        });
        if (!couponRes.valid || !couponRes.coupon) {
          throw new Error(`INVALID_COUPON:${couponRes.error || 'Invalid promo code.'}`);
        }
        appliedCoupon = couponRes.coupon;
        discountAmount = couponRes.discountAmount;
        couponFreeShipping = couponRes.freeShipping;
      }

      const rawFee =
        input.deliveryZone === 'dhaka'
          ? settings.dhakaDeliveryFee
          : settings.outsideDhakaDeliveryFee;
      const effectiveSubtotal = Math.max(0, subtotal - discountAmount);
      const deliveryFee =
        couponFreeShipping || subtotal >= settings.freeDeliveryThreshold ? 0 : rawFee;
      const totalAmount = effectiveSubtotal + deliveryFee;

      // 4. Upsert customer profile
      let customerRecord: CustomerRecord | null = existingCustomer;
      if (phoneE164) {
        if (existingCustomer) {
          const nextTotalOrders = existingCustomer.totalOrders + 1;
          const nextTotalSpent = existingCustomer.totalSpent + totalAmount;
          const nextSegment = computeRfmSegment({
            isBlocked: existingCustomer.isBlocked,
            totalOrders: nextTotalOrders,
            deliveredOrders: existingCustomer.deliveredOrders,
            cancelledOrders: existingCustomer.cancelledOrders,
            totalSpent: nextTotalSpent,
            cancelThreshold: settings.autoBlockCancelThreshold ?? 2,
          });
          const [updCust] = await tx
            .update(customers)
            .set({
              name: input.customerName.trim() || existingCustomer.name,
              defaultZone: input.deliveryZone,
              defaultAddress: input.deliveryAddress.trim(),
              languagePref: input.languageUsed || existingCustomer.languagePref,
              totalOrders: nextTotalOrders,
              totalSpent: nextTotalSpent,
              rfmSegment: nextSegment,
              lastOrderAt: new Date(),
              updatedAt: new Date(),
            })
            .where(eq(customers.id, existingCustomer.id))
            .returning();
          customerRecord = updCust;
        } else {
          const [newCust] = await tx
            .insert(customers)
            .values({
              phoneE164,
              name: input.customerName.trim(),
              defaultZone: input.deliveryZone,
              defaultAddress: input.deliveryAddress.trim(),
              languagePref: input.languageUsed || 'bn',
              totalOrders: 1,
              deliveredOrders: 0,
              cancelledOrders: 0,
              totalSpent: totalAmount,
              rfmSegment: totalAmount >= 5000 ? 'vip' : 'new',
              lastOrderAt: new Date(),
            })
            .returning();
          customerRecord = newCust;
        }
      }

      // 5. Create order + items + coupon redemption + audit event
      const orderCode = generateOrderCode();
      const [createdOrder] = await tx
        .insert(orders)
        .values({
          orderCode,
          customerId: customerRecord?.id ?? null,
          customerName: input.customerName.trim(),
          customerPhone: input.customerPhone.trim(),
          deliveryZone: input.deliveryZone,
          deliveryAddress: input.deliveryAddress.trim(),
          discreetNote: (input.discreetNote || '').trim(),
          subtotal,
          discountAmount,
          couponCode: appliedCoupon ? appliedCoupon.code : '',
          deliveryFee,
          totalAmount,
          paymentMethod: input.paymentMethod || 'cod',
          paymentStatus: 'unpaid',
          trxId: '',
          orderStatus: 'pending',
          riskLevel,
          riskReasons: JSON.stringify(riskReasons),
          utmSource: (input.utmSource || '').slice(0, 80),
          utmMedium: (input.utmMedium || '').slice(0, 80),
          utmCampaign: (input.utmCampaign || '').slice(0, 120),
          utmContent: (input.utmContent || '').slice(0, 120),
          fbclid: (input.fbclid || '').slice(0, 140),
          landingPage: (input.landingPage || '').slice(0, 200),
          clientIp: (input.clientIp || '').slice(0, 64),
          languageUsed: input.languageUsed || 'bn',
        })
        .returning();

      const insertedItems = await tx
        .insert(orderItems)
        .values(
          verifiedItems.map((item) => ({
            orderId: createdOrder.id,
            productId: item.productId,
            productSlug: item.productSlug,
            productName: item.productName,
            unitPrice: item.unitPrice,
            costPrice: item.costPrice,
            refillCycleDays: item.refillCycleDays,
            quantity: item.quantity,
            imageUrl: item.imageUrl,
          }))
        )
        .returning();

      if (appliedCoupon) {
        await tx
          .update(coupons)
          .set({
            usedCount: sql`${coupons.usedCount} + 1`,
            updatedAt: new Date(),
          })
          .where(eq(coupons.id, appliedCoupon.id));

        await tx.insert(couponRedemptions).values({
          couponId: appliedCoupon.id,
          orderId: createdOrder.id,
          customerId: customerRecord?.id ?? null,
          customerPhone: phoneE164 || input.customerPhone.trim(),
          discountAmount,
        });
      }

      const initialEvents: Array<{
        orderId: number;
        eventType: string;
        actor: string;
        note: string;
        metadataJson: string;
      }> = [
        {
          orderId: createdOrder.id,
          eventType: 'created',
          actor: 'web_storefront',
          note: appliedCoupon
            ? `Web order placed with coupon ${appliedCoupon.code} (-৳${discountAmount}).`
            : 'Web order placed via express checkout.',
          metadataJson: JSON.stringify({
            paymentMethod: createdOrder.paymentMethod,
            utmSource: createdOrder.utmSource,
            utmCampaign: createdOrder.utmCampaign,
          }),
        },
      ];

      if (riskLevel !== 'low') {
        initialEvents.push({
          orderId: createdOrder.id,
          eventType: 'risk_flagged',
          actor: 'fraud_shield',
          note: `Auto-flagged ${riskLevel.toUpperCase()} risk: ${riskReasons.join('; ')}`,
          metadataJson: JSON.stringify({ riskLevel, riskReasons }),
        });
      }

      const insertedEvents = await tx
        .insert(orderEvents)
        .values(initialEvents)
        .returning();

      // 6. Mark any open abandoned checkout drafts for this token/phone as recovered
      if (input.draftToken) {
        await tx
          .update(checkoutDrafts)
          .set({
            recoveryStatus: 'recovered',
            recoveredOrderId: createdOrder.id,
            updatedAt: new Date(),
          })
          .where(eq(checkoutDrafts.draftToken, input.draftToken));
      } else if (phoneE164) {
        await tx
          .update(checkoutDrafts)
          .set({
            recoveryStatus: 'recovered',
            recoveredOrderId: createdOrder.id,
            updatedAt: new Date(),
          })
          .where(
            and(
              eq(checkoutDrafts.customerPhone, phoneE164),
              inArray(checkoutDrafts.recoveryStatus, ['open', 'contacted'])
            )
          );
      }

      return {
        ...createdOrder,
        items: insertedItems,
        events: insertedEvents,
      };
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (
        error.message === 'EMPTY_BAG' ||
        error.message === 'PRODUCT_NOT_FOUND' ||
        error.message === 'CUSTOMER_BLOCKED' ||
        error.message.startsWith('INSUFFICIENT_STOCK:') ||
        error.message.startsWith('INVALID_COUPON:')
      ) {
        throw error;
      }
    }
    console.error('Order transaction failed:', error);
    throw new Error('Could not complete your order right now. Please try again.', {
      cause: error,
    });
  }
}

export async function submitOrderTrxId(
  orderCode: string,
  phone: string,
  paymentMethod: 'bkash' | 'nagad',
  trxId: string
): Promise<OrderWithItems | null> {
  try {
    const found = await db
      .select()
      .from(orders)
      .where(eq(orders.orderCode, orderCode.trim().toUpperCase()))
      .limit(1);

    if (found.length === 0) return null;
    const normalizedDbPhone = found[0].customerPhone.replace(/\D/g, '').slice(-10);
    const normalizedInputPhone = phone.replace(/\D/g, '').slice(-10);
    if (normalizedDbPhone !== normalizedInputPhone) return null;

    const cleanTrx = trxId.trim().toUpperCase();
    const [updated] = await db
      .update(orders)
      .set({
        paymentMethod,
        trxId: cleanTrx,
        paymentStatus: 'trx_submitted',
        updatedAt: new Date(),
      })
      .where(eq(orders.id, found[0].id))
      .returning();

    await db.insert(orderEvents).values({
      orderId: updated.id,
      eventType: 'trx_submitted',
      actor: 'customer',
      note: `Submitted ${paymentMethod.toUpperCase()} TrxID ${cleanTrx}`,
      metadataJson: JSON.stringify({ paymentMethod, trxId: cleanTrx }),
    });

    const [items, events] = await Promise.all([
      db.select().from(orderItems).where(eq(orderItems.orderId, updated.id)),
      db
        .select()
        .from(orderEvents)
        .where(eq(orderEvents.orderId, updated.id))
        .orderBy(desc(orderEvents.createdAt)),
    ]);

    return { ...updated, items, events };
  } catch (error) {
    console.error('Failed to attach TrxID:', error);
    throw new Error('Unable to record payment transaction ID.', { cause: error });
  }
}

export async function trackOrder(
  orderCode: string,
  phone: string
): Promise<OrderWithItems | null> {
  try {
    const found = await db
      .select()
      .from(orders)
      .where(eq(orders.orderCode, orderCode.trim().toUpperCase()))
      .limit(1);

    if (found.length === 0) return null;
    const normalizedDbPhone = found[0].customerPhone.replace(/\D/g, '').slice(-10);
    const normalizedInputPhone = phone.replace(/\D/g, '').slice(-10);
    if (normalizedDbPhone !== normalizedInputPhone) return null;

    const [items, events] = await Promise.all([
      db.select().from(orderItems).where(eq(orderItems.orderId, found[0].id)),
      db
        .select()
        .from(orderEvents)
        .where(eq(orderEvents.orderId, found[0].id))
        .orderBy(desc(orderEvents.createdAt)),
    ]);

    // Filter out internal risk/admin notes from public tracking view
    const publicEvents = events.filter(
      (ev) => ev.eventType !== 'risk_flagged' && ev.eventType !== 'note_added'
    );

    return { ...found[0], items, events: publicEvents };
  } catch (error) {
    console.error('Failed to track order:', error);
    throw new Error('Unable to look up order status.', { cause: error });
  }
}

export async function listOrdersPaginated(params: {
  page?: number;
  limit?: number;
  status?: string;
  riskLevel?: string;
  search?: string;
}): Promise<{
  orders: OrderWithItems[];
  total: number;
  page: number;
  limit: number;
}> {
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(100, Math.max(1, params.limit || 25));
  const offset = (page - 1) * limit;

  const conditions = [];
  if (params.status && params.status !== 'all') {
    conditions.push(eq(orders.orderStatus, params.status));
  }
  if (params.riskLevel && params.riskLevel !== 'all') {
    conditions.push(eq(orders.riskLevel, params.riskLevel));
  }
  if (params.search && params.search.trim()) {
    const q = `%${params.search.trim()}%`;
    conditions.push(
      or(
        ilike(orders.orderCode, q),
        ilike(orders.customerName, q),
        ilike(orders.customerPhone, q),
        ilike(orders.trackingCode, q)
      )
    );
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const [{ total }] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(orders)
    .where(whereClause);

  const pageOrders = await db
    .select()
    .from(orders)
    .where(whereClause)
    .orderBy(desc(orders.createdAt))
    .limit(limit)
    .offset(offset);

  if (pageOrders.length === 0) {
    return { orders: [], total, page, limit };
  }

  const orderIds = pageOrders.map((o) => o.id);
  const [items, events] = await Promise.all([
    db.select().from(orderItems).where(inArray(orderItems.orderId, orderIds)),
    db
      .select()
      .from(orderEvents)
      .where(inArray(orderEvents.orderId, orderIds))
      .orderBy(desc(orderEvents.createdAt)),
  ]);

  const itemsByOrder = new Map<number, OrderItemRecord[]>();
  for (const item of items) {
    const list = itemsByOrder.get(item.orderId) || [];
    list.push(item);
    itemsByOrder.set(item.orderId, list);
  }

  const eventsByOrder = new Map<number, OrderEventRecord[]>();
  for (const ev of events) {
    const list = eventsByOrder.get(ev.orderId) || [];
    list.push(ev);
    eventsByOrder.set(ev.orderId, list);
  }

  return {
    orders: pageOrders.map((o) => ({
      ...o,
      items: itemsByOrder.get(o.id) || [],
      events: eventsByOrder.get(o.id) || [],
    })),
    total,
    page,
    limit,
  };
}

export async function listOrdersWithItems(): Promise<OrderWithItems[]> {
  const res = await listOrdersPaginated({ page: 1, limit: 100 });
  return res.orders;
}

export async function updateOrderStatus(
  id: number,
  patch: {
    orderStatus?: string;
    paymentStatus?: string;
    courierProvider?: string;
    trackingCode?: string;
    internalNotes?: string;
    actorEmail?: string;
  }
): Promise<OrderWithItems | null> {
  try {
    const settings = await getStoreSettings();
    return await db.transaction(async (tx) => {
      const existing = await tx.select().from(orders).where(eq(orders.id, id)).limit(1);
      if (existing.length === 0) return null;

      const current = existing[0];
      const nextStatus = patch.orderStatus || current.orderStatus;
      const nextPayment = patch.paymentStatus || current.paymentStatus;
      const actor = patch.actorEmail ? `staff:${patch.actorEmail}` : 'admin';

      // Auto-restore stock when transitioning into cancelled for the first time
      if (current.orderStatus !== 'cancelled' && nextStatus === 'cancelled') {
        const itemsToRestore = await tx
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, current.id));

        for (const item of itemsToRestore) {
          if (item.productId) {
            await tx
              .update(products)
              .set({
                stock: sql`${products.stock} + ${item.quantity}`,
                updatedAt: new Date(),
              })
              .where(eq(products.id, item.productId));
          }
        }
      }

      const now = new Date();
      const setPayload: Record<string, unknown> = {
        orderStatus: nextStatus,
        paymentStatus: nextPayment,
        updatedAt: now,
      };
      if (patch.courierProvider !== undefined)
        setPayload.courierProvider = patch.courierProvider.trim();
      if (patch.trackingCode !== undefined) setPayload.trackingCode = patch.trackingCode.trim();
      if (patch.internalNotes !== undefined) setPayload.internalNotes = patch.internalNotes.trim();
      if (nextStatus === 'confirmed' && !current.confirmedAt) setPayload.confirmedAt = now;
      if (nextStatus === 'shipped' && !current.shippedAt) setPayload.shippedAt = now;
      if (nextStatus === 'delivered' && !current.deliveredAt) setPayload.deliveredAt = now;

      const [updated] = await tx
        .update(orders)
        .set(setPayload)
        .where(eq(orders.id, id))
        .returning();

      // Log audit events
      const newEvents: Array<{
        orderId: number;
        eventType: string;
        actor: string;
        note: string;
        metadataJson: string;
      }> = [];
      if (nextStatus !== current.orderStatus) {
        newEvents.push({
          orderId: id,
          eventType: 'status_changed',
          actor,
          note: `Order status changed: ${current.orderStatus} → ${nextStatus}`,
          metadataJson: JSON.stringify({ from: current.orderStatus, to: nextStatus }),
        });
      }
      if (nextPayment !== current.paymentStatus) {
        newEvents.push({
          orderId: id,
          eventType: 'payment_updated',
          actor,
          note: `Payment status changed: ${current.paymentStatus} → ${nextPayment}`,
          metadataJson: JSON.stringify({ from: current.paymentStatus, to: nextPayment }),
        });
      }
      if (
        patch.trackingCode !== undefined &&
        patch.trackingCode.trim() !== current.trackingCode
      ) {
        newEvents.push({
          orderId: id,
          eventType: 'courier_updated',
          actor,
          note: `Courier tracking updated (${patch.courierProvider || current.courierProvider || 'Courier'}): ${patch.trackingCode.trim()}`,
          metadataJson: JSON.stringify({
            courierProvider: patch.courierProvider || current.courierProvider,
            trackingCode: patch.trackingCode.trim(),
          }),
        });
      }
      if (
        patch.internalNotes !== undefined &&
        patch.internalNotes.trim() !== current.internalNotes
      ) {
        newEvents.push({
          orderId: id,
          eventType: 'note_added',
          actor,
          note: patch.internalNotes.trim(),
          metadataJson: '{}',
        });
      }
      if (newEvents.length > 0) {
        await tx.insert(orderEvents).values(newEvents);
      }

      // Sync customer lifetime stats when order transitions to/from delivered or cancelled
      if (current.customerId && nextStatus !== current.orderStatus) {
        const custOrders = await tx
          .select({
            status: orders.orderStatus,
            total: orders.totalAmount,
          })
          .from(orders)
          .where(eq(orders.customerId, current.customerId));

        const custRows = await tx
          .select()
          .from(customers)
          .where(eq(customers.id, current.customerId))
          .limit(1);

        if (custRows[0]) {
          const totalOrders = custOrders.length;
          const deliveredOrders = custOrders.filter((o) => o.status === 'delivered').length;
          const cancelledOrders = custOrders.filter((o) => o.status === 'cancelled').length;
          const totalSpent = custOrders
            .filter((o) => o.status !== 'cancelled')
            .reduce((sum, o) => sum + o.total, 0);

          const rfmSegment = computeRfmSegment({
            isBlocked: custRows[0].isBlocked,
            totalOrders,
            deliveredOrders,
            cancelledOrders,
            totalSpent,
            cancelThreshold: settings.autoBlockCancelThreshold ?? 2,
          });

          await tx
            .update(customers)
            .set({
              totalOrders,
              deliveredOrders,
              cancelledOrders,
              totalSpent,
              rfmSegment,
              updatedAt: now,
            })
            .where(eq(customers.id, current.customerId));
        }
      }

      const [items, events] = await Promise.all([
        tx.select().from(orderItems).where(eq(orderItems.orderId, updated.id)),
        tx
          .select()
          .from(orderEvents)
          .where(eq(orderEvents.orderId, updated.id))
          .orderBy(desc(orderEvents.createdAt)),
      ]);

      return { ...updated, items, events };
    });
  } catch (error) {
    console.error('Failed to update order status:', error);
    throw new Error('Unable to update order.', { cause: error });
  }
}

// ── ABANDONED CHECKOUT DRAFTS ─────────────────────────────────────────────────

export async function upsertCheckoutDraft(input: {
  draftToken?: string;
  sessionId?: string;
  customerPhone: string;
  customerName?: string;
  deliveryZone?: string;
  deliveryAddress?: string;
  cart: Array<{ productId: number; quantity: number; name?: string; price?: number }>;
  subtotal: number;
  utmSource?: string;
  utmCampaign?: string;
  languageUsed?: string;
}): Promise<CheckoutDraftRecord> {
  const phoneE164 = normalizeBangladeshPhone(input.customerPhone) || input.customerPhone.trim();
  const cleanToken = (input.draftToken || '').trim();

  if (cleanToken) {
    const existing = await db
      .select()
      .from(checkoutDrafts)
      .where(eq(checkoutDrafts.draftToken, cleanToken))
      .limit(1);
    if (existing[0] && existing[0].recoveryStatus !== 'recovered') {
      const [updated] = await db
        .update(checkoutDrafts)
        .set({
          customerPhone: phoneE164,
          customerName: (input.customerName || existing[0].customerName).trim(),
          deliveryZone: input.deliveryZone || existing[0].deliveryZone,
          deliveryAddress: (input.deliveryAddress || existing[0].deliveryAddress).trim(),
          cartJson: JSON.stringify(input.cart),
          subtotal: Math.max(0, Math.round(input.subtotal)),
          updatedAt: new Date(),
        })
        .where(eq(checkoutDrafts.id, existing[0].id))
        .returning();
      return updated;
    }
  }

  // Reuse recent open draft for same phone within 24h
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const recentOpen = await db
    .select()
    .from(checkoutDrafts)
    .where(
      and(
        eq(checkoutDrafts.customerPhone, phoneE164),
        eq(checkoutDrafts.recoveryStatus, 'open'),
        gte(checkoutDrafts.updatedAt, oneDayAgo)
      )
    )
    .limit(1);

  if (recentOpen[0]) {
    const [updated] = await db
      .update(checkoutDrafts)
      .set({
        customerName: (input.customerName || recentOpen[0].customerName).trim(),
        deliveryZone: input.deliveryZone || recentOpen[0].deliveryZone,
        deliveryAddress: (input.deliveryAddress || recentOpen[0].deliveryAddress).trim(),
        cartJson: JSON.stringify(input.cart),
        subtotal: Math.max(0, Math.round(input.subtotal)),
        updatedAt: new Date(),
      })
      .where(eq(checkoutDrafts.id, recentOpen[0].id))
      .returning();
    return updated;
  }

  const token = `drf_${crypto.randomBytes(6).toString('hex')}`;
  const [created] = await db
    .insert(checkoutDrafts)
    .values({
      draftToken: token,
      sessionId: (input.sessionId || '').slice(0, 64),
      customerPhone: phoneE164,
      customerName: (input.customerName || '').trim(),
      deliveryZone: input.deliveryZone === 'outside_dhaka' ? 'outside_dhaka' : 'dhaka',
      deliveryAddress: (input.deliveryAddress || '').trim(),
      cartJson: JSON.stringify(input.cart),
      subtotal: Math.max(0, Math.round(input.subtotal)),
      utmSource: (input.utmSource || '').slice(0, 80),
      utmCampaign: (input.utmCampaign || '').slice(0, 120),
      languageUsed: input.languageUsed === 'en' ? 'en' : 'bn',
      recoveryStatus: 'open',
    })
    .returning();
  return created;
}

export async function getCheckoutDraftByToken(token: string): Promise<CheckoutDraftRecord | null> {
  const rows = await db
    .select()
    .from(checkoutDrafts)
    .where(eq(checkoutDrafts.draftToken, token.trim()))
    .limit(1);
  return rows[0] || null;
}

export async function listCheckoutDrafts(limit = 60): Promise<CheckoutDraftRecord[]> {
  return await db
    .select()
    .from(checkoutDrafts)
    .orderBy(desc(checkoutDrafts.updatedAt))
    .limit(limit);
}

export async function updateCheckoutDraftStatus(
  id: number,
  recoveryStatus: string
): Promise<CheckoutDraftRecord | null> {
  const [updated] = await db
    .update(checkoutDrafts)
    .set({ recoveryStatus, updatedAt: new Date() })
    .where(eq(checkoutDrafts.id, id))
    .returning();
  return updated || null;
}

// ── CUSTOMERS 360° ────────────────────────────────────────────────────────────

export async function listCustomers(params: {
  segment?: string;
  search?: string;
  limit?: number;
}): Promise<CustomerRecord[]> {
  const conditions = [];
  if (params.segment && params.segment !== 'all') {
    conditions.push(eq(customers.rfmSegment, params.segment));
  }
  if (params.search && params.search.trim()) {
    const q = `%${params.search.trim()}%`;
    conditions.push(or(ilike(customers.name, q), ilike(customers.phoneE164, q)));
  }
  return await db
    .select()
    .from(customers)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(customers.lastOrderAt), desc(customers.id))
    .limit(Math.min(200, params.limit || 100));
}

export async function updateCustomerProfile(
  id: number,
  patch: Partial<{ isBlocked: boolean; notes: string; rfmSegment: string }>
): Promise<CustomerRecord | null> {
  const existing = await db.select().from(customers).where(eq(customers.id, id)).limit(1);
  if (!existing[0]) return null;

  const isBlocked = patch.isBlocked !== undefined ? patch.isBlocked : existing[0].isBlocked;
  const rfmSegment = isBlocked
    ? 'blocked'
    : patch.rfmSegment ||
      (existing[0].rfmSegment === 'blocked' ? 'new' : existing[0].rfmSegment);

  const [updated] = await db
    .update(customers)
    .set({
      isBlocked,
      rfmSegment,
      ...(patch.notes !== undefined && { notes: patch.notes.trim() }),
      updatedAt: new Date(),
    })
    .where(eq(customers.id, id))
    .returning();
  return updated || null;
}

// ── COUPONS ───────────────────────────────────────────────────────────────────

export async function listCoupons(): Promise<CouponRecord[]> {
  return await db.select().from(coupons).orderBy(desc(coupons.createdAt));
}

export async function createCoupon(input: {
  code: string;
  type: 'percent' | 'fixed' | 'free_shipping';
  value: number;
  minSubtotal?: number;
  maxDiscount?: number;
  usageLimit?: number;
  perCustomerLimit?: number;
  campaignTag?: string;
  expiresAt?: string | null;
  isActive?: boolean;
}): Promise<CouponRecord> {
  const [created] = await db
    .insert(coupons)
    .values({
      code: input.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, ''),
      type: input.type,
      value: Math.max(0, Math.round(input.value)),
      minSubtotal: Math.max(0, Math.round(input.minSubtotal ?? 0)),
      maxDiscount: Math.max(0, Math.round(input.maxDiscount ?? 0)),
      usageLimit: Math.max(0, Math.round(input.usageLimit ?? 0)),
      perCustomerLimit: Math.max(0, Math.round(input.perCustomerLimit ?? 1)),
      campaignTag: (input.campaignTag || '').trim(),
      expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
      isActive: input.isActive !== false,
    })
    .returning();
  return created;
}

export async function updateCoupon(
  id: number,
  patch: Partial<{ isActive: boolean; usageLimit: number; value: number }>
): Promise<CouponRecord | null> {
  const [updated] = await db
    .update(coupons)
    .set({ ...patch, updatedAt: new Date() })
    .where(eq(coupons.id, id))
    .returning();
  return updated || null;
}

export async function deleteCoupon(id: number): Promise<boolean> {
  const deleted = await db
    .delete(coupons)
    .where(eq(coupons.id, id))
    .returning({ id: coupons.id });
  return deleted.length > 0;
}

// ── VERIFIED ANONYMOUS REVIEWS ────────────────────────────────────────────────

export async function listApprovedProductReviews(productSlug: string): Promise<ReviewRecord[]> {
  const prod = await db
    .select({ id: products.id })
    .from(products)
    .where(eq(products.slug, productSlug))
    .limit(1);
  if (!prod[0]) return [];

  return await db
    .select()
    .from(reviews)
    .where(and(eq(reviews.productId, prod[0].id), eq(reviews.isApproved, true)))
    .orderBy(desc(reviews.createdAt))
    .limit(30);
}

export async function submitCustomerReview(input: {
  productId: number;
  orderCode?: string;
  customerPhone?: string;
  displayAlias: string;
  rating: number;
  title?: string;
  body: string;
}): Promise<ReviewRecord> {
  let isVerified = false;
  const cleanCode = (input.orderCode || '').trim().toUpperCase();
  const cleanPhone = (input.customerPhone || '').replace(/\D/g, '').slice(-10);

  if (cleanCode && cleanPhone.length === 10) {
    const matched = await db
      .select({ id: orders.id, customerPhone: orders.customerPhone })
      .from(orders)
      .where(eq(orders.orderCode, cleanCode))
      .limit(1);
    if (
      matched[0] &&
      matched[0].customerPhone.replace(/\D/g, '').slice(-10) === cleanPhone
    ) {
      isVerified = true;
    }
  }

  const [created] = await db
    .insert(reviews)
    .values({
      productId: input.productId,
      orderCode: cleanCode,
      customerPhone: cleanPhone ? normalizeBangladeshPhone(input.customerPhone || '') : '',
      displayAlias: input.displayAlias.trim().slice(0, 60) || 'Verified Couple · Dhaka',
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      title: (input.title || '').trim().slice(0, 100),
      body: input.body.trim().slice(0, 800),
      isVerified,
      isApproved: false, // Moderated in CRM before public publish
    })
    .returning();
  return created;
}

export async function listAllReviewsForCrm(): Promise<
  Array<ReviewRecord & { productName: string }>
> {
  const rows = await db
    .select({
      review: reviews,
      productName: products.name,
    })
    .from(reviews)
    .leftJoin(products, eq(reviews.productId, products.id))
    .orderBy(desc(reviews.createdAt))
    .limit(100);

  return rows.map((r) => ({
    ...r.review,
    productName: r.productName || 'Product',
  }));
}

export async function moderateReview(
  id: number,
  isApproved: boolean
): Promise<ReviewRecord | null> {
  const [updated] = await db
    .update(reviews)
    .set({ isApproved })
    .where(eq(reviews.id, id))
    .returning();
  if (!updated) return null;

  // Recompute product rating cache
  const [{ avgRating, count }] = await db
    .select({
      avgRating: sql<number>`COALESCE(ROUND(AVG(${reviews.rating}) * 10), 0)::int`,
      count: sql<number>`count(*)::int`,
    })
    .from(reviews)
    .where(and(eq(reviews.productId, updated.productId), eq(reviews.isApproved, true)));

  await db
    .update(products)
    .set({ avgRating, reviewCount: count, updatedAt: new Date() })
    .where(eq(products.id, updated.productId));

  return updated;
}

// ── FIRST-PARTY STOREFRONT TELEMETRY ──────────────────────────────────────────

export async function recordStorefrontEvent(input: {
  sessionId?: string;
  eventId?: string;
  eventName: string;
  productSlug?: string;
  searchQuery?: string;
  valueAmount?: number;
  utmSource?: string;
  utmCampaign?: string;
  deviceType?: string;
}): Promise<void> {
  try {
    await db.insert(storefrontEvents).values({
      sessionId: (input.sessionId || '').slice(0, 64),
      eventId: (input.eventId || '').slice(0, 64),
      eventName: input.eventName.slice(0, 40),
      productSlug: (input.productSlug || '').slice(0, 100),
      searchQuery: (input.searchQuery || '').slice(0, 120),
      valueAmount: Math.max(0, Math.round(input.valueAmount || 0)),
      utmSource: (input.utmSource || '').slice(0, 80),
      utmCampaign: (input.utmCampaign || '').slice(0, 120),
      deviceType: (input.deviceType || 'mobile').slice(0, 20),
    });
  } catch (err) {
    console.warn('Storefront event insert skipped:', err instanceof Error ? err.message : err);
  }
}

// ── SQL-AGGREGATED CRM METRICS & ANALYTICS ────────────────────────────────────

export async function getCrmMetrics() {
  try {
    const [
      orderStats,
      cogsStats,
      productStats,
      customerStats,
      draftStats,
      reviewStats,
    ] = await Promise.all([
      db
        .select({
          totalOrders: sql<number>`count(*)::int`,
          pendingOrdersCount: sql<number>`count(*) FILTER (WHERE ${orders.orderStatus} = 'pending')::int`,
          awaitingMfsCount: sql<number>`count(*) FILTER (WHERE ${orders.orderStatus} != 'cancelled' AND ${orders.paymentStatus} IN ('unpaid', 'trx_submitted'))::int`,
          totalRevenue: sql<number>`COALESCE(SUM(${orders.totalAmount}) FILTER (WHERE ${orders.orderStatus} != 'cancelled'), 0)::int`,
          verifiedRevenue: sql<number>`COALESCE(SUM(${orders.totalAmount}) FILTER (WHERE ${orders.orderStatus} != 'cancelled' AND ${orders.paymentStatus} = 'verified'), 0)::int`,
          totalDiscounts: sql<number>`COALESCE(SUM(${orders.discountAmount}) FILTER (WHERE ${orders.orderStatus} != 'cancelled'), 0)::int`,
          highRiskOrdersCount: sql<number>`count(*) FILTER (WHERE ${orders.orderStatus} != 'cancelled' AND ${orders.riskLevel} = 'high')::int`,
        })
        .from(orders),
      db
        .select({
          totalCogs: sql<number>`COALESCE(SUM(${orderItems.costPrice} * ${orderItems.quantity}), 0)::int`,
          totalDelivery: sql<number>`COALESCE(SUM(0), 0)::int`,
        })
        .from(orderItems)
        .innerJoin(orders, eq(orderItems.orderId, orders.id))
        .where(sql`${orders.orderStatus} != 'cancelled'`),
      db
        .select({
          totalProducts: sql<number>`count(*)::int`,
          lowStockCount: sql<number>`count(*) FILTER (WHERE ${products.isActive} = true AND ${products.stock} <= ${products.lowStockThreshold})::int`,
        })
        .from(products),
      db
        .select({
          totalCustomers: sql<number>`count(*)::int`,
          repeatCustomers: sql<number>`count(*) FILTER (WHERE ${customers.totalOrders} >= 2)::int`,
        })
        .from(customers),
      db
        .select({
          openDraftsCount: sql<number>`count(*) FILTER (WHERE ${checkoutDrafts.recoveryStatus} IN ('open', 'contacted'))::int`,
        })
        .from(checkoutDrafts),
      db
        .select({
          pendingReviewsCount: sql<number>`count(*) FILTER (WHERE ${reviews.isApproved} = false)::int`,
        })
        .from(reviews),
    ]);

    const o = orderStats[0];
    const c = cogsStats[0];
    const p = productStats[0];
    const cust = customerStats[0];
    const d = draftStats[0];
    const r = reviewStats[0];

    return {
      totalOrders: o?.totalOrders ?? 0,
      pendingOrdersCount: o?.pendingOrdersCount ?? 0,
      awaitingMfsCount: o?.awaitingMfsCount ?? 0,
      totalRevenue: o?.totalRevenue ?? 0,
      verifiedRevenue: o?.verifiedRevenue ?? 0,
      estimatedNetProfit: Math.max(0, (o?.totalRevenue ?? 0) - (c?.totalCogs ?? 0)),
      totalDiscounts: o?.totalDiscounts ?? 0,
      totalProducts: p?.totalProducts ?? 0,
      lowStockCount: p?.lowStockCount ?? 0,
      totalCustomers: cust?.totalCustomers ?? 0,
      repeatCustomers: cust?.repeatCustomers ?? 0,
      openDraftsCount: d?.openDraftsCount ?? 0,
      highRiskOrdersCount: o?.highRiskOrdersCount ?? 0,
      pendingReviewsCount: r?.pendingReviewsCount ?? 0,
    };
  } catch (error) {
    console.error('Failed to compute CRM metrics:', error);
    throw new Error('Unable to compute dashboard metrics.', { cause: error });
  }
}

export async function getCrmAnalytics() {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [funnelRows, purchaseCountRow, utmRows, searchRows, deliveredItems] = await Promise.all([
    db
      .select({
        eventName: storefrontEvents.eventName,
        count: sql<number>`count(*)::int`,
      })
      .from(storefrontEvents)
      .where(gte(storefrontEvents.createdAt, thirtyDaysAgo))
      .groupBy(storefrontEvents.eventName),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(orders)
      .where(and(gte(orders.createdAt, thirtyDaysAgo), sql`${orders.orderStatus} != 'cancelled'`)),
    db
      .select({
        source: sql<string>`COALESCE(NULLIF(${orders.utmSource}, ''), 'direct')`,
        campaign: sql<string>`COALESCE(NULLIF(${orders.utmCampaign}, ''), '(organic)')`,
        ordersCount: sql<number>`count(*)::int`,
        revenue: sql<number>`COALESCE(SUM(${orders.totalAmount}), 0)::int`,
      })
      .from(orders)
      .where(sql`${orders.orderStatus} != 'cancelled'`)
      .groupBy(orders.utmSource, orders.utmCampaign)
      .orderBy(desc(sql`SUM(${orders.totalAmount})`))
      .limit(12),
    db
      .select({
        query: storefrontEvents.searchQuery,
        count: sql<number>`count(*)::int`,
      })
      .from(storefrontEvents)
      .where(
        and(
          eq(storefrontEvents.eventName, 'search'),
          gte(storefrontEvents.createdAt, thirtyDaysAgo),
          sql`length(${storefrontEvents.searchQuery}) >= 2`
        )
      )
      .groupBy(storefrontEvents.searchQuery)
      .orderBy(desc(sql`count(*)`))
      .limit(10),
    db
      .select({
        customerId: customers.id,
        name: customers.name,
        phoneE164: customers.phoneE164,
        lastOrderAt: customers.lastOrderAt,
        productName: orderItems.productName,
        refillCycleDays: orderItems.refillCycleDays,
      })
      .from(customers)
      .innerJoin(orders, eq(orders.customerId, customers.id))
      .innerJoin(orderItems, eq(orderItems.orderId, orders.id))
      .where(and(eq(orders.orderStatus, 'delivered'), eq(customers.isBlocked, false)))
      .orderBy(desc(orders.createdAt))
      .limit(100),
  ]);

  const funnelMap = new Map(funnelRows.map((r) => [r.eventName, r.count]));

  // Deduplicate refill-due customers (whose last delivered order exceeded refillCycleDays - 5)
  const seenCust = new Set<number>();
  const refillDueCustomers: Array<{
    customerId: number;
    name: string;
    phoneE164: string;
    lastProductName: string;
    daysSinceOrder: number;
    refillCycleDays: number;
  }> = [];
  const nowMs = Date.now();
  for (const row of deliveredItems) {
    if (seenCust.has(row.customerId) || !row.lastOrderAt) continue;
    seenCust.add(row.customerId);
    const days = Math.floor((nowMs - new Date(row.lastOrderAt).getTime()) / (1000 * 60 * 60 * 24));
    const cycle = row.refillCycleDays || 35;
    if (days >= Math.max(14, cycle - 5)) {
      refillDueCustomers.push({
        customerId: row.customerId,
        name: row.name,
        phoneE164: row.phoneE164,
        lastProductName: row.productName,
        daysSinceOrder: days,
        refillCycleDays: cycle,
      });
    }
  }

  return {
    funnel30d: {
      pageViews: funnelMap.get('page_view') ?? 0,
      viewContent: funnelMap.get('view_content') ?? 0,
      addToCart: funnelMap.get('add_to_cart') ?? 0,
      initiateCheckout: funnelMap.get('initiate_checkout') ?? 0,
      purchases: purchaseCountRow[0]?.count ?? 0,
    },
    utmBreakdown: utmRows.map((r) => ({
      source: r.source,
      campaign: r.campaign,
      orders: r.ordersCount,
      revenue: r.revenue,
    })),
    topSearches: searchRows,
    refillDueCustomers: refillDueCustomers.slice(0, 20),
  };
}
