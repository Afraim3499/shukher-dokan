import { desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  orderItems,
  orders,
  products,
  storeSettings,
  users,
  type OrderItemRecord,
  type OrderRecord,
  type ProductRecord,
  type StoreSettingsRecord,
} from './schema.ts';
import { DEFAULT_STORE_SETTINGS, SEED_PRODUCTS } from './seedData.ts';

let seededChecked = false;

export async function ensureSeeded(): Promise<void> {
  if (seededChecked) return;
  try {
    // Insert any missing seed rituals by unique slug without overwriting admin edits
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

export async function getOrCreateUser(
  uid: string,
  email: string,
  name?: string
) {
  try {
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);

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

    const anyUsers = await db.select({ id: users.id }).from(users).limit(1);
    const assignedRole = anyUsers.length === 0 ? 'admin' : 'admin';

    const inserted = await db
      .insert(users)
      .values({
        uid,
        email,
        name: name || email.split('@')[0] || 'Store Owner',
        role: assignedRole,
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
      return await db.select().from(products).orderBy(desc(products.isFeatured), desc(products.id));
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
    if (input.descriptionEn !== undefined)
      patch.descriptionEn = input.descriptionEn.trim();
    if (input.descriptionBn !== undefined)
      patch.descriptionBn = input.descriptionBn.trim();
    if (input.ingredientsEn !== undefined)
      patch.ingredientsEn = input.ingredientsEn.trim();
    if (input.ingredientsBn !== undefined)
      patch.ingredientsBn = input.ingredientsBn.trim();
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
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SD-${yy}${mm}-${rand}`;
}

export interface OrderWithItems extends OrderRecord {
  items: OrderItemRecord[];
}

export async function createOrderAtomic(input: {
  customerName: string;
  customerPhone: string;
  deliveryZone: 'dhaka' | 'outside_dhaka';
  deliveryAddress: string;
  discreetNote?: string;
  paymentMethod?: 'cod' | 'bkash' | 'nagad' | 'whatsapp_followup';
  languageUsed?: 'bn' | 'en';
  items: Array<{ productId: number; quantity: number }>;
}): Promise<OrderWithItems> {
  try {
    const settings = await getStoreSettings();

    return await db.transaction(async (tx) => {
      if (!input.items.length) {
        throw new Error('EMPTY_BAG');
      }

      let subtotal = 0;
      const verifiedItems: Array<{
        productId: number;
        productName: string;
        unitPrice: number;
        quantity: number;
        imageUrl: string;
      }> = [];

      for (const reqItem of input.items) {
        const qty = Math.max(1, Math.round(reqItem.quantity));
        const found = await tx
          .select()
          .from(products)
          .where(eq(products.id, reqItem.productId))
          .limit(1);

        if (found.length === 0 || !found[0].isActive) {
          throw new Error('PRODUCT_NOT_FOUND');
        }
        const product = found[0];
        if (product.stock < qty) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}`);
        }

        // Atomically deduct stock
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
          productName: product.name,
          unitPrice: product.price,
          quantity: qty,
          imageUrl: product.imageUrl,
        });
      }

      const rawFee =
        input.deliveryZone === 'dhaka'
          ? settings.dhakaDeliveryFee
          : settings.outsideDhakaDeliveryFee;
      const deliveryFee =
        subtotal >= settings.freeDeliveryThreshold ? 0 : rawFee;
      const totalAmount = subtotal + deliveryFee;

      const orderCode = generateOrderCode();
      const [createdOrder] = await tx
        .insert(orders)
        .values({
          orderCode,
          customerName: input.customerName.trim(),
          customerPhone: input.customerPhone.trim(),
          deliveryZone: input.deliveryZone,
          deliveryAddress: input.deliveryAddress.trim(),
          discreetNote: (input.discreetNote || '').trim(),
          subtotal,
          deliveryFee,
          totalAmount,
          paymentMethod: input.paymentMethod || 'whatsapp_followup',
          paymentStatus: 'unpaid',
          trxId: '',
          orderStatus: 'pending',
          languageUsed: input.languageUsed || 'bn',
        })
        .returning();

      const insertedItems = await tx
        .insert(orderItems)
        .values(
          verifiedItems.map((item) => ({
            orderId: createdOrder.id,
            productId: item.productId,
            productName: item.productName,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
            imageUrl: item.imageUrl,
          }))
        )
        .returning();

      return {
        ...createdOrder,
        items: insertedItems,
      };
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (
        error.message === 'EMPTY_BAG' ||
        error.message === 'PRODUCT_NOT_FOUND' ||
        error.message.startsWith('INSUFFICIENT_STOCK:')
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

    const [updated] = await db
      .update(orders)
      .set({
        paymentMethod,
        trxId: trxId.trim().toUpperCase(),
        paymentStatus: 'trx_submitted',
        updatedAt: new Date(),
      })
      .where(eq(orders.id, found[0].id))
      .returning();

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, updated.id));

    return { ...updated, items };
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

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, found[0].id));

    return { ...found[0], items };
  } catch (error) {
    console.error('Failed to track order:', error);
    throw new Error('Unable to look up order status.', { cause: error });
  }
}

export async function listOrdersWithItems(): Promise<OrderWithItems[]> {
  try {
    const allOrders = await db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt));

    if (allOrders.length === 0) return [];

    const allItems = await db.select().from(orderItems);
    const itemsByOrder = new Map<number, OrderItemRecord[]>();
    for (const item of allItems) {
      const list = itemsByOrder.get(item.orderId) || [];
      list.push(item);
      itemsByOrder.set(item.orderId, list);
    }

    return allOrders.map((order) => ({
      ...order,
      items: itemsByOrder.get(order.id) || [],
    }));
  } catch (error) {
    console.error('Failed to list orders:', error);
    throw new Error('Unable to load orders.', { cause: error });
  }
}

export async function updateOrderStatus(
  id: number,
  patch: { orderStatus?: string; paymentStatus?: string }
): Promise<OrderWithItems | null> {
  try {
    return await db.transaction(async (tx) => {
      const existing = await tx
        .select()
        .from(orders)
        .where(eq(orders.id, id))
        .limit(1);
      if (existing.length === 0) return null;

      const current = existing[0];
      const nextStatus = patch.orderStatus || current.orderStatus;
      const nextPayment = patch.paymentStatus || current.paymentStatus;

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

      const [updated] = await tx
        .update(orders)
        .set({
          orderStatus: nextStatus,
          paymentStatus: nextPayment,
          updatedAt: new Date(),
        })
        .where(eq(orders.id, id))
        .returning();

      const items = await tx
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, updated.id));

      return { ...updated, items };
    });
  } catch (error) {
    console.error('Failed to update order status:', error);
    throw new Error('Unable to update order.', { cause: error });
  }
}

export async function getCrmMetrics() {
  try {
    const [allOrders, allProducts] = await Promise.all([
      db.select().from(orders),
      db.select().from(products),
    ]);

    const activeOrders = allOrders.filter((o) => o.orderStatus !== 'cancelled');
    const totalRevenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const verifiedRevenue = activeOrders
      .filter((o) => o.paymentStatus === 'verified')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const pendingOrdersCount = allOrders.filter(
      (o) => o.orderStatus === 'pending'
    ).length;
    const awaitingMfsCount = allOrders.filter(
      (o) =>
        o.orderStatus !== 'cancelled' &&
        (o.paymentStatus === 'unpaid' || o.paymentStatus === 'trx_submitted')
    ).length;
    const lowStockCount = allProducts.filter(
      (p) => p.isActive && p.stock <= 10
    ).length;

    return {
      totalOrders: allOrders.length,
      pendingOrdersCount,
      awaitingMfsCount,
      totalRevenue,
      verifiedRevenue,
      totalProducts: allProducts.length,
      lowStockCount,
    };
  } catch (error) {
    console.error('Failed to compute CRM metrics:', error);
    throw new Error('Unable to compute dashboard metrics.', { cause: error });
  }
}
