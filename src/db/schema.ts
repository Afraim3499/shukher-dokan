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
  role: text('role').notNull().default('staff'), // 'admin' | 'manager' | 'packer' | 'support' | 'staff'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const customers = pgTable(
  'customers',
  {
    id: serial('id').primaryKey(),
    phoneE164: text('phone_e164').notNull().unique(), // Normalized '8801XXXXXXXXX'
    name: text('name').notNull().default(''),
    defaultZone: text('default_zone').notNull().default('dhaka'),
    defaultAddress: text('default_address').notNull().default(''),
    languagePref: text('language_pref').notNull().default('bn'),
    totalOrders: integer('total_orders').notNull().default(0),
    deliveredOrders: integer('delivered_orders').notNull().default(0),
    cancelledOrders: integer('cancelled_orders').notNull().default(0),
    totalSpent: integer('total_spent').notNull().default(0), // BDT active/delivered value
    rfmSegment: text('rfm_segment').notNull().default('new'), // 'new' | 'repeat' | 'vip' | 'refill_due' | 'high_risk' | 'blocked'
    isBlocked: boolean('is_blocked').notNull().default(false),
    notes: text('notes').notNull().default(''),
    lastOrderAt: timestamp('last_order_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_customers_segment').on(table.rfmSegment),
    index('idx_customers_last_order').on(table.lastOrderAt),
  ]
);

export const products = pgTable(
  'products',
  {
    id: serial('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(), // Strictly English per storefront rule
    category: text('category').notNull(), // 'last-longer' | 'her-craving' | 'foreplay-touch' | 'fantasy-nights'
    price: integer('price').notNull(), // BDT
    compareAtPrice: integer('compare_at_price'),
    costPrice: integer('cost_price').notNull().default(0), // BDT COGS for live net profit
    refillCycleDays: integer('refill_cycle_days').notNull().default(35), // Days until refill reminder
    lowStockThreshold: integer('low_stock_threshold').notNull().default(10),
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
    avgRating: integer('avg_rating').notNull().default(0), // Rating x10 (e.g. 49 = 4.9)
    reviewCount: integer('review_count').notNull().default(0),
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
    customerId: integer('customer_id').references(() => customers.id, {
      onDelete: 'set null',
    }),
    customerName: text('customer_name').notNull(),
    customerPhone: text('customer_phone').notNull(),
    deliveryZone: text('delivery_zone').notNull().default('dhaka'), // 'dhaka' | 'outside_dhaka'
    deliveryAddress: text('delivery_address').notNull(),
    discreetNote: text('discreet_note').notNull().default(''),
    subtotal: integer('subtotal').notNull(),
    discountAmount: integer('discount_amount').notNull().default(0),
    couponCode: text('coupon_code').notNull().default(''),
    deliveryFee: integer('delivery_fee').notNull(),
    totalAmount: integer('total_amount').notNull(),
    paymentMethod: text('payment_method').notNull().default('cod'), // 'cod' | 'bkash' | 'nagad' | 'whatsapp_followup'
    paymentStatus: text('payment_status').notNull().default('unpaid'), // 'unpaid' | 'trx_submitted' | 'verified'
    trxId: text('trx_id').notNull().default(''),
    orderStatus: text('order_status').notNull().default('pending'), // 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled'
    riskLevel: text('risk_level').notNull().default('low'), // 'low' | 'medium' | 'high'
    riskReasons: text('risk_reasons').notNull().default('[]'), // JSON string[]
    courierProvider: text('courier_provider').notNull().default(''), // 'steadfast' | 'pathao' | ''
    trackingCode: text('tracking_code').notNull().default(''),
    internalNotes: text('internal_notes').notNull().default(''),
    utmSource: text('utm_source').notNull().default(''),
    utmMedium: text('utm_medium').notNull().default(''),
    utmCampaign: text('utm_campaign').notNull().default(''),
    utmContent: text('utm_content').notNull().default(''),
    fbclid: text('fbclid').notNull().default(''),
    landingPage: text('landing_page').notNull().default(''),
    clientIp: text('client_ip').notNull().default(''),
    languageUsed: text('language_used').notNull().default('bn'),
    confirmedAt: timestamp('confirmed_at'),
    shippedAt: timestamp('shipped_at'),
    deliveredAt: timestamp('delivered_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_orders_phone').on(table.customerPhone),
    index('idx_orders_customer_id').on(table.customerId),
    index('idx_orders_status').on(table.orderStatus),
    index('idx_orders_payment_status').on(table.paymentStatus),
    index('idx_orders_risk_level').on(table.riskLevel),
    index('idx_orders_utm_campaign').on(table.utmCampaign),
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
    productSlug: text('product_slug').notNull().default(''),
    productName: text('product_name').notNull(),
    unitPrice: integer('unit_price').notNull(),
    costPrice: integer('cost_price').notNull().default(0),
    refillCycleDays: integer('refill_cycle_days').notNull().default(35),
    quantity: integer('quantity').notNull(),
    imageUrl: text('image_url').notNull().default(''),
  },
  (table) => [
    index('idx_order_items_order_id').on(table.orderId),
    index('idx_order_items_product_id').on(table.productId),
  ]
);

export const orderEvents = pgTable(
  'order_events',
  {
    id: serial('id').primaryKey(),
    orderId: integer('order_id')
      .references(() => orders.id, { onDelete: 'cascade' })
      .notNull(),
    eventType: text('event_type').notNull(), // 'created' | 'status_changed' | 'payment_updated' | 'trx_submitted' | 'courier_updated' | 'note_added' | 'risk_flagged'
    actor: text('actor').notNull().default('system'),
    note: text('note').notNull().default(''),
    metadataJson: text('metadata_json').notNull().default('{}'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_order_events_order_id').on(table.orderId),
    index('idx_order_events_created_at').on(table.createdAt),
  ]
);

export const checkoutDrafts = pgTable(
  'checkout_drafts',
  {
    id: serial('id').primaryKey(),
    draftToken: text('draft_token').notNull().unique(),
    sessionId: text('session_id').notNull().default(''),
    customerPhone: text('customer_phone').notNull(),
    customerName: text('customer_name').notNull().default(''),
    deliveryZone: text('delivery_zone').notNull().default('dhaka'),
    deliveryAddress: text('delivery_address').notNull().default(''),
    cartJson: text('cart_json').notNull().default('[]'), // JSON Array<{ productId, quantity, name, price }>
    subtotal: integer('subtotal').notNull().default(0),
    utmSource: text('utm_source').notNull().default(''),
    utmCampaign: text('utm_campaign').notNull().default(''),
    languageUsed: text('language_used').notNull().default('bn'),
    recoveryStatus: text('recovery_status').notNull().default('open'), // 'open' | 'contacted' | 'recovered' | 'expired'
    recoveredOrderId: integer('recovered_order_id').references(() => orders.id, {
      onDelete: 'set null',
    }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_checkout_drafts_phone').on(table.customerPhone),
    index('idx_checkout_drafts_status').on(table.recoveryStatus),
    index('idx_checkout_drafts_updated').on(table.updatedAt),
  ]
);

export const coupons = pgTable(
  'coupons',
  {
    id: serial('id').primaryKey(),
    code: text('code').notNull().unique(), // Uppercase e.g. USHNOTA10
    type: text('type').notNull().default('fixed'), // 'percent' | 'fixed' | 'free_shipping'
    value: integer('value').notNull().default(0), // Percentage (1..90) or BDT amount
    minSubtotal: integer('min_subtotal').notNull().default(0),
    maxDiscount: integer('max_discount').notNull().default(0), // 0 = no cap
    usageLimit: integer('usage_limit').notNull().default(0), // 0 = unlimited
    perCustomerLimit: integer('per_customer_limit').notNull().default(1),
    usedCount: integer('used_count').notNull().default(0),
    campaignTag: text('campaign_tag').notNull().default(''),
    expiresAt: timestamp('expires_at'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [index('idx_coupons_active').on(table.isActive)]
);

export const couponRedemptions = pgTable(
  'coupon_redemptions',
  {
    id: serial('id').primaryKey(),
    couponId: integer('coupon_id')
      .references(() => coupons.id, { onDelete: 'cascade' })
      .notNull(),
    orderId: integer('order_id')
      .references(() => orders.id, { onDelete: 'cascade' })
      .notNull(),
    customerId: integer('customer_id').references(() => customers.id, {
      onDelete: 'set null',
    }),
    customerPhone: text('customer_phone').notNull().default(''),
    discountAmount: integer('discount_amount').notNull().default(0),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_coupon_redemptions_coupon').on(table.couponId),
    index('idx_coupon_redemptions_phone').on(table.customerPhone),
  ]
);

export const storefrontEvents = pgTable(
  'storefront_events',
  {
    id: serial('id').primaryKey(),
    sessionId: text('session_id').notNull().default(''),
    eventId: text('event_id').notNull().default(''),
    eventName: text('event_name').notNull(), // 'page_view' | 'search' | 'view_content' | 'add_to_cart' | 'initiate_checkout' | 'purchase'
    productSlug: text('product_slug').notNull().default(''),
    searchQuery: text('search_query').notNull().default(''),
    valueAmount: integer('value_amount').notNull().default(0),
    utmSource: text('utm_source').notNull().default(''),
    utmCampaign: text('utm_campaign').notNull().default(''),
    deviceType: text('device_type').notNull().default('mobile'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_storefront_events_name_time').on(table.eventName, table.createdAt),
    index('idx_storefront_events_session').on(table.sessionId),
  ]
);

export const reviews = pgTable(
  'reviews',
  {
    id: serial('id').primaryKey(),
    productId: integer('product_id')
      .references(() => products.id, { onDelete: 'cascade' })
      .notNull(),
    orderCode: text('order_code').notNull().default(''),
    customerPhone: text('customer_phone').notNull().default(''),
    displayAlias: text('display_alias').notNull().default('Verified Couple · Dhaka'),
    rating: integer('rating').notNull().default(5), // 1..5
    title: text('title').notNull().default(''),
    body: text('body').notNull(),
    isVerified: boolean('is_verified').notNull().default(false),
    isApproved: boolean('is_approved').notNull().default(false),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('idx_reviews_product_approved').on(table.productId, table.isApproved),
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
  autoBlockCancelThreshold: integer('auto_block_cancel_threshold').notNull().default(2),
  announcementEn: text('announcement_en')
    .notNull()
    .default('100% Plain Discreet Packaging · Free Nationwide Delivery Over ৳3,000'),
  announcementBn: text('announcement_bn')
    .notNull()
    .default('১০০% গোপনীয় প্লেইন প্যাকিং · ৩,০০০৳+ অর্ডারে সারাদেশে ফ্রি ডেলিভারি'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const customersRelations = relations(customers, ({ many }) => ({
  orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(customers, {
    fields: [orders.customerId],
    references: [customers.id],
  }),
  items: many(orderItems),
  events: many(orderEvents),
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

export const orderEventsRelations = relations(orderEvents, ({ one }) => ({
  order: one(orders, {
    fields: [orderEvents.orderId],
    references: [orders.id],
  }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  product: one(products, {
    fields: [reviews.productId],
    references: [products.id],
  }),
}));

export type UserRecord = typeof users.$inferSelect;
export type CustomerRecord = typeof customers.$inferSelect;
export type ProductRecord = typeof products.$inferSelect;
export type OrderRecord = typeof orders.$inferSelect;
export type OrderItemRecord = typeof orderItems.$inferSelect;
export type OrderEventRecord = typeof orderEvents.$inferSelect;
export type CheckoutDraftRecord = typeof checkoutDrafts.$inferSelect;
export type CouponRecord = typeof coupons.$inferSelect;
export type StorefrontEventRecord = typeof storefrontEvents.$inferSelect;
export type ReviewRecord = typeof reviews.$inferSelect;
export type StoreSettingsRecord = typeof storeSettings.$inferSelect;
