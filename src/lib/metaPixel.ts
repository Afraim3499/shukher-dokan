import type { Order, Product } from '../types/store';
import { createEventId, sendFirstPartyEvent } from './attribution';

export const META_PIXEL_ID = '29472183599090634';

type FbqFn = (
  command: 'init' | 'track' | 'trackCustom',
  eventName: string,
  params?: Record<string, unknown>,
  options?: { eventID?: string }
) => void;

declare global {
  interface Window {
    fbq?: FbqFn;
  }
}

function safeFbq(
  eventName: string,
  params?: Record<string, unknown>,
  options?: { eventID?: string }
) {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      if (options?.eventID) {
        window.fbq('track', eventName, params || {}, options);
      } else if (params) {
        window.fbq('track', eventName, params);
      } else {
        window.fbq('track', eventName);
      }
    }
  } catch {
    // Never break storefront checkout if ad-blockers block fbq
  }
}

export function trackMetaPageView() {
  const eventId = createEventId('pv');
  safeFbq('PageView', undefined, { eventID: eventId });
  sendFirstPartyEvent({ eventName: 'page_view', eventId });
}

export function trackMetaSearch(query: string) {
  const clean = query.trim();
  if (clean.length < 2) return;
  const eventId = createEventId('srch');
  safeFbq('Search', { search_string: clean }, { eventID: eventId });
  sendFirstPartyEvent({ eventName: 'search', eventId, searchQuery: clean });
}

export function trackMetaViewContent(product: Product) {
  const eventId = createEventId('vc');
  safeFbq(
    'ViewContent',
    {
      content_ids: [product.slug],
      content_name: product.name,
      content_category: product.category,
      content_type: 'product',
      value: product.price,
      currency: 'BDT',
    },
    { eventID: eventId }
  );
  sendFirstPartyEvent({
    eventName: 'view_content',
    eventId,
    productSlug: product.slug,
    productName: product.name,
    productCategory: product.category,
    valueAmount: product.price,
    contentIds: [product.slug],
    contents: [{ id: product.slug, quantity: 1, item_price: product.price }],
  });
}

export function trackMetaAddToCart(product: Product, quantity = 1) {
  const qty = Math.max(1, quantity);
  const eventId = createEventId('atc');
  const val = product.price * qty;
  safeFbq(
    'AddToCart',
    {
      content_ids: [product.slug],
      content_name: product.name,
      content_category: product.category,
      content_type: 'product',
      value: val,
      num_items: qty,
      currency: 'BDT',
    },
    { eventID: eventId }
  );
  sendFirstPartyEvent({
    eventName: 'add_to_cart',
    eventId,
    productSlug: product.slug,
    productName: product.name,
    productCategory: product.category,
    valueAmount: val,
    numItems: qty,
    contentIds: [product.slug],
    contents: [{ id: product.slug, quantity: qty, item_price: product.price }],
  });
}

export function trackMetaInitiateCheckout(
  items: Array<{ product: Product; quantity: number }>,
  subtotal: number
) {
  if (!items.length || subtotal <= 0) return;
  const eventId = createEventId('ic');
  const contentIds = items.map((i) => i.product.slug);
  const contents = items.map((i) => ({
    id: i.product.slug,
    quantity: i.quantity,
    item_price: i.product.price,
  }));
  const numItems = items.reduce((sum, i) => sum + i.quantity, 0);

  safeFbq(
    'InitiateCheckout',
    {
      content_ids: contentIds,
      contents,
      content_type: 'product',
      num_items: numItems,
      value: subtotal,
      currency: 'BDT',
    },
    { eventID: eventId }
  );
  sendFirstPartyEvent({
    eventName: 'initiate_checkout',
    eventId,
    productSlug: contentIds[0] || '',
    valueAmount: subtotal,
    numItems,
    contentIds,
    contents,
  });
}

/**
 * Unified Purchase event: uses productSlug (matching ViewContent/AddToCart/InitiateCheckout!)
 * and deduplicates with Server CAPI via matching `eventID = order.orderCode`.
 */
export function trackMetaPurchase(order: Order) {
  const items = order.items || [];
  const contentIds = items.map((i) => i.productSlug || String(i.productId || i.id));
  const contents = items.map((i) => ({
    id: i.productSlug || String(i.productId || i.id),
    quantity: i.quantity,
    item_price: i.unitPrice,
  }));
  safeFbq(
    'Purchase',
    {
      content_ids: contentIds,
      contents,
      content_type: 'product',
      num_items: items.reduce((sum, i) => sum + i.quantity, 0) || 1,
      value: order.totalAmount,
      currency: 'BDT',
    },
    { eventID: order.orderCode }
  );
}
