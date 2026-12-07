import type { Order, Product } from '../types/store';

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
  safeFbq('PageView');
}

export function trackMetaViewContent(product: Product) {
  safeFbq('ViewContent', {
    content_ids: [product.slug],
    content_name: product.name,
    content_category: product.category,
    content_type: 'product',
    value: product.price,
    currency: 'BDT',
  });
}

export function trackMetaAddToCart(product: Product, quantity = 1) {
  const qty = Math.max(1, quantity);
  safeFbq('AddToCart', {
    content_ids: [product.slug],
    content_name: product.name,
    content_category: product.category,
    content_type: 'product',
    value: product.price * qty,
    num_items: qty,
    currency: 'BDT',
  });
}

export function trackMetaInitiateCheckout(
  items: Array<{ product: Product; quantity: number }>,
  subtotal: number
) {
  if (!items.length || subtotal <= 0) return;
  safeFbq('InitiateCheckout', {
    content_ids: items.map((i) => i.product.slug),
    contents: items.map((i) => ({
      id: i.product.slug,
      quantity: i.quantity,
      item_price: i.product.price,
    })),
    content_type: 'product',
    num_items: items.reduce((sum, i) => sum + i.quantity, 0),
    value: subtotal,
    currency: 'BDT',
  });
}

export function trackMetaPurchase(order: Order) {
  const items = order.items || [];
  safeFbq(
    'Purchase',
    {
      content_ids: items.map((i) => String(i.productId)),
      content_type: 'product',
      num_items: items.reduce((sum, i) => sum + i.quantity, 0) || 1,
      value: order.totalAmount,
      currency: 'BDT',
    },
    { eventID: order.orderCode }
  );
}
