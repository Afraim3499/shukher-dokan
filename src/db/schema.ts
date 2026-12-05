import { relations } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name').notNull().default('Store Manager'),
  role: text('role').notNull().default('staff'), // 'admin' | 'staff'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const products = pgTable(
  'products',
  {
    id: serial('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(), // Strictly English per storefront rule
    category: text('category').notNull(), // 'last-longer' | 'her-craving' | 'foreplay-touch' | 'fantasy-nights'
    price: integer('price').notNull(), // BDT
    compareAtPrice: integer('compare_at_price'),
    stock: integer('stock').notNull().default(0),
    imageUrl: text('image_url').notNull(),
    moodTagEn: text('mood_tag_en').notNull().default('Evening Ritual'),
    moodTagBn: text('mood_tag_bn').notNull().default('সন্ধ্যার প্রশান্তি'),
    subtitleEn: text('subtitle_en').notNull(),
    subtitleBn: text('subtitle_bn').notNull(),
    highlightsEn: text('highlights_en').notNull().default('[]'), // JSON string[]
    highlightsBn: text('highlights_bn').notNull().default('[]'), // JSON string[]
    descriptionEn: text('description_en').notNull(),
    descriptionBn: text('description_bn').notNull(),
    ingredientsEn: text('ingredients_en').notNull().default(''),
    ingredientsBn: text('ingredients_bn').notNull().default(''),
    usageEn: text('usage_en').notNull().default(''),
    usageBn: text('usage_bn').notNull().default(''),
    isFeatured: boolean('is_featured').notNull().default(false),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_products_category').on(table.category),
    index('idx_products_active_featured').on(table.isActive, table.isFeatured),
  ]
);

export const orders = pgTable(
  'orders',
  {
    id: serial('id').primaryKey(),
    orderCode: text('order_code').notNull().unique(),
    customerName: text('customer_name').notNull(),
    customerPhone: text('customer_phone').notNull(),
    deliveryZone: text('delivery_zone').notNull().default('dhaka'), // 'dhaka' | 'outside_dhaka'
    deliveryAddress: text('delivery_address').notNull(),
    discreetNote: text('discreet_note').notNull().default(''),
    subtotal: integer('subtotal').notNull(),
    deliveryFee: integer('delivery_fee').notNull(),
    totalAmount: integer('total_amount').notNull(),
    paymentMethod: text('payment_method').notNull().default('cod'), // 'cod' | 'bkash' | 'nagad' | 'whatsapp_followup'
    paymentStatus: text('payment_status').notNull().default('unpaid'), // 'unpaid' | 'trx_submitted' | 'verified'
    trxId: text('trx_id').notNull().default(''),
    orderStatus: text('order_status').notNull().default('pending'), // 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled'
    languageUsed: text('language_used').notNull().default('bn'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_orders_phone').on(table.customerPhone),
    index('idx_orders_status').on(table.orderStatus),
    index('idx_orders_payment_status').on(table.paymentStatus),
    index('idx_orders_created_at').on(table.createdAt),
  ]
);

export const orderItems = pgTable(
  'order_items',
  {
    id: serial('id').primaryKey(),
    orderId: integer('order_id')
      .references(() => orders.id, { onDelete: 'cascade' })
      .notNull(),
    productId: integer('product_id').references(() => products.id, {
      onDelete: 'set null',
    }),
    productName: text('product_name').notNull(),
    unitPrice: integer('unit_price').notNull(),
    quantity: integer('quantity').notNull(),
    imageUrl: text('image_url').notNull().default(''),
  },
  (table) => [
    index('idx_order_items_order_id').on(table.orderId),
    index('idx_order_items_product_id').on(table.productId),
  ]
);

export const storeSettings = pgTable('store_settings', {
  id: serial('id').primaryKey(),
  bkashNumber: text('bkash_number').notNull().default('01700-000000'),
  nagadNumber: text('nagad_number').notNull().default('01700-000000'),
  whatsappNumber: text('whatsapp_number').notNull().default('8801700000000'),
  helplineNumber: text('helpline_number').notNull().default('01700-000000'),
  dhakaDeliveryFee: integer('dhaka_delivery_fee').notNull().default(70),
  outsideDhakaDeliveryFee: integer('outside_dhaka_delivery_fee').notNull().default(130),
  freeDeliveryThreshold: integer('free_delivery_threshold').notNull().default(3000),
  announcementEn: text('announcement_en')
    .notNull()
    .default('100% Plain Discreet Packaging · Free Nationwide Delivery Over ৳3,000'),
  announcementBn: text('announcement_bn')
    .notNull()
    .default('১০০% গোপনীয় প্লেইন প্যাকিং · ৩,০০০৳+ অর্ডারে সারাদেশে ফ্রি ডেলিভারি'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const ordersRelations = relations(orders, ({ many }) => ({
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [orderItems.productId],
    references: [products.id],
  }),
}));

export type UserRecord = typeof users.$inferSelect;
export type ProductRecord = typeof products.$inferSelect;
export type OrderRecord = typeof orders.$inferSelect;
export type OrderItemRecord = typeof orderItems.$inferSelect;
export type StoreSettingsRecord = typeof storeSettings.$inferSelect;
