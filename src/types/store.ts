export type Language = 'bn' | 'en';

export type ProductCategory =
  | 'all'
  | 'last-longer'
  | 'her-craving'
  | 'foreplay-touch'
  | 'fantasy-nights';

export type SeoCollectionSlug =
  | 'shilajit-honey-bangladesh'
  | 'mood-chocolate-her-craving'
  | 'foreplay-massage-oils'
  | 'couples-fantasy-gift-sets'
  | 'delay-spray-last-longer'
  | 'condoms-lubricants-bangladesh'
  | 'honeymoon-nightwear-bangladesh';

export type RouteView =
  | 'home'
  | 'shop'
  | 'collection'
  | 'product'
  | 'journal'
  | 'article'
  | 'legal'
  | 'track'
  | 'promise'
  | 'crm';

export interface Product {
  id: number;
  slug: string;
  name: string; // Strictly English editorial title
  category: Exclude<ProductCategory, 'all'> | string;
  price: number;
  compareAtPrice: number | null;
  costPrice?: number;
  refillCycleDays?: number;
  lowStockThreshold?: number;
  stock: number;
  imageUrl: string;
  moodTagEn: string;
  moodTagBn: string;
  subtitleEn: string;
  subtitleBn: string;
  highlightsEn: string; // JSON string[]
  highlightsBn: string; // JSON string[]
  descriptionEn: string;
  descriptionBn: string;
  ingredientsEn: string;
  ingredientsBn: string;
  usageEn: string;
  usageBn: string;
  avgRating?: number; // x10
  reviewCount?: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductSensoryProfile {
  audienceEn: string;
  audienceBn: string;
  onsetEn: string;
  onsetBn: string;
  sensationEn: string;
  sensationBn: string;
  intensity: number; // 1..5
  secondaryImageUrl: string;
  nightStepsEn: [string, string, string];
  nightStepsBn: [string, string, string];
  reviews: Array<{
    authorEn: string;
    authorBn: string;
    cityEn: string;
    cityBn: string;
    quoteEn: string;
    quoteBn: string;
  }>;
}

export interface SeoFaqItem {
  qEn: string;
  qBn: string;
  aEn: string;
  aBn: string;
}

export interface StoreSettings {
  id: number;
  bkashNumber: string;
  nagadNumber: string;
  whatsappNumber: string;
  helplineNumber: string;
  dhakaDeliveryFee: number;
  outsideDhakaDeliveryFee: number;
  freeDeliveryThreshold: number;
  autoBlockCancelThreshold?: number;
  announcementEn: string;
  announcementBn: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number | null;
  productSlug?: string;
  productName: string;
  unitPrice: number;
  costPrice?: number;
  refillCycleDays?: number;
  quantity: number;
  imageUrl: string;
}

export interface OrderEvent {
  id: number;
  orderId: number;
  eventType: string;
  actor: string;
  note: string;
  metadataJson: string;
  createdAt: string;
}

export interface Order {
  id: number;
  orderCode: string;
  customerId?: number | null;
  customerName: string;
  customerPhone: string;
  deliveryZone: 'dhaka' | 'outside_dhaka';
  deliveryAddress: string;
  discreetNote: string;
  subtotal: number;
  discountAmount?: number;
  couponCode?: string;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'whatsapp_followup';
  paymentStatus: 'unpaid' | 'trx_submitted' | 'verified';
  trxId: string;
  orderStatus: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  riskLevel?: 'low' | 'medium' | 'high';
  riskReasons?: string; // JSON string[]
  courierProvider?: string;
  trackingCode?: string;
  internalNotes?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  fbclid?: string;
  landingPage?: string;
  languageUsed: Language;
  confirmedAt?: string | null;
  shippedAt?: string | null;
  deliveredAt?: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  events?: OrderEvent[];
}

export interface CustomerProfile {
  id: number;
  phoneE164: string;
  name: string;
  defaultZone: string;
  defaultAddress: string;
  languagePref: string;
  totalOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  totalSpent: number;
  rfmSegment: 'new' | 'repeat' | 'vip' | 'refill_due' | 'high_risk' | 'blocked' | string;
  isBlocked: boolean;
  notes: string;
  lastOrderAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CheckoutDraft {
  id: number;
  draftToken: string;
  sessionId: string;
  customerPhone: string;
  customerName: string;
  deliveryZone: string;
  deliveryAddress: string;
  cartJson: string;
  subtotal: number;
  utmSource: string;
  utmCampaign: string;
  languageUsed: string;
  recoveryStatus: 'open' | 'contacted' | 'recovered' | 'expired' | string;
  recoveredOrderId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: number;
  code: string;
  type: 'percent' | 'fixed' | 'free_shipping' | string;
  value: number;
  minSubtotal: number;
  maxDiscount: number;
  usageLimit: number;
  perCustomerLimit: number;
  usedCount: number;
  campaignTag: string;
  expiresAt: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface ProductReview {
  id: number;
  productId: number;
  productName?: string;
  orderCode: string;
  customerPhone?: string;
  displayAlias: string;
  rating: number;
  title: string;
  body: string;
  isVerified: boolean;
  isApproved: boolean;
  createdAt: string;
}

export interface CrmMetrics {
  totalOrders: number;
  pendingOrdersCount: number;
  awaitingMfsCount: number;
  totalRevenue: number;
  verifiedRevenue: number;
  estimatedNetProfit: number;
  totalDiscounts: number;
  totalProducts: number;
  lowStockCount: number;
  totalCustomers: number;
  repeatCustomers: number;
  openDraftsCount: number;
  highRiskOrdersCount: number;
  pendingReviewsCount: number;
}

export interface CrmAnalytics {
  funnel30d: {
    pageViews: number;
    viewContent: number;
    addToCart: number;
    initiateCheckout: number;
    purchases: number;
  };
  utmBreakdown: Array<{
    source: string;
    campaign: string;
    orders: number;
    revenue: number;
  }>;
  topSearches: Array<{
    query: string;
    count: number;
  }>;
  refillDueCustomers: Array<{
    customerId: number;
    name: string;
    phoneE164: string;
    lastProductName: string;
    daysSinceOrder: number;
    refillCycleDays: number;
  }>;
}

export function normalizeCategory(raw: string): Exclude<ProductCategory, 'all'> {
  if (
    raw === 'last-longer' ||
    raw === 'her-craving' ||
    raw === 'foreplay-touch' ||
    raw === 'fantasy-nights'
  ) {
    return raw;
  }
  if (raw === 'shilajit-honey') return 'last-longer';
  if (raw === 'chocolates') return 'her-craving';
  if (raw === 'massage-oils') return 'foreplay-touch';
  return 'fantasy-nights';
}

export function categoryToCollectionSlug(cat: ProductCategory): SeoCollectionSlug | null {
  if (cat === 'last-longer') return 'shilajit-honey-bangladesh';
  if (cat === 'her-craving') return 'mood-chocolate-her-craving';
  if (cat === 'foreplay-touch') return 'foreplay-massage-oils';
  if (cat === 'fantasy-nights') return 'couples-fantasy-gift-sets';
  return null;
}

export function parseHighlights(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return raw ? [raw] : [];
  }
}
