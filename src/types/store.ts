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
  productName: string;
  unitPrice: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: number;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  deliveryZone: 'dhaka' | 'outside_dhaka';
  deliveryAddress: string;
  discreetNote: string;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'whatsapp_followup';
  paymentStatus: 'unpaid' | 'trx_submitted' | 'verified';
  trxId: string;
  orderStatus: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  languageUsed: Language;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface CrmMetrics {
  totalOrders: number;
  pendingOrdersCount: number;
  awaitingMfsCount: number;
  totalRevenue: number;
  verifiedRevenue: number;
  totalProducts: number;
  lowStockCount: number;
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
