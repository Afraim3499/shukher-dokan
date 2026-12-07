import crypto from 'crypto';
import type { Request } from 'express';

const DEFAULT_PIXEL_ID = '29472183599090634';

function sha256Normalized(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase()).digest('hex');
}

export function normalizeBangladeshPhone(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('8801') && digits.length === 13) return digits;
  if (digits.startsWith('01') && digits.length === 11) return `88${digits}`;
  if (digits.startsWith('1') && digits.length === 10) return `880${digits}`;
  return digits;
}

export function isValidBangladeshPhone(raw: string): boolean {
  const e164 = normalizeBangladeshPhone(raw);
  return /^8801[3-9]\d{8}$/.test(e164);
}

function parseCookie(cookieHeader: string | undefined, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return undefined;
}

export function extractClientIp(req: Request): string | undefined {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || undefined;
}

async function dispatchMetaCapiPayload(eventPayload: Record<string, unknown>): Promise<void> {
  const accessToken = (process.env.META_CAPI_ACCESS_TOKEN || '').trim();
  if (!accessToken) return;

  const pixelId = (process.env.META_PIXEL_ID || DEFAULT_PIXEL_ID).trim();
  const testEventCode = (process.env.META_TEST_EVENT_CODE || '').trim();

  const body: Record<string, unknown> = { data: [eventPayload] };
  if (testEventCode) {
    body.test_event_code = testEventCode;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      console.warn(`Meta CAPI non-200 (${resp.status}):`, errText.slice(0, 200));
    }
  } catch (err) {
    console.warn('Meta CAPI skipped:', err instanceof Error ? err.message : err);
  } finally {
    clearTimeout(timer);
  }
}

function buildBaseUserData(req: Request): Record<string, unknown> {
  const fbp = parseCookie(req.headers.cookie, '_fbp');
  const fbc = parseCookie(req.headers.cookie, '_fbc');
  const clientIp = extractClientIp(req);
  const userAgent =
    typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : undefined;

  const userData: Record<string, unknown> = {
    country: [sha256Normalized('bd')],
  };
  if (clientIp) userData.client_ip_address = clientIp;
  if (userAgent) userData.client_user_agent = userAgent;
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;
  return userData;
}

export interface CapiFunnelEventInput {
  eventName: 'ViewContent' | 'AddToCart' | 'InitiateCheckout' | 'Search';
  eventId: string;
  pageUrl: string;
  contentIds?: string[];
  contentName?: string;
  contentCategory?: string;
  searchQuery?: string;
  value?: number;
  numItems?: number;
  contents?: Array<{ id: string; quantity: number; item_price: number }>;
}

/**
 * Fires upper-funnel Server CAPI events (`ViewContent`, `AddToCart`, `InitiateCheckout`, `Search`)
 * deduplicated with browser Meta Pixel via matching `event_id` and unified `product.slug` IDs.
 */
export async function sendMetaCapiFunnelEvent(
  req: Request,
  input: CapiFunnelEventInput
): Promise<void> {
  const customData: Record<string, unknown> = {};
  if (input.eventName === 'Search') {
    if (input.searchQuery) customData.search_string = input.searchQuery;
  } else {
    customData.currency = 'BDT';
    customData.value = Math.max(0, Number(input.value || 0));
    customData.content_type = 'product';
    if (input.contentIds?.length) customData.content_ids = input.contentIds;
    if (input.contentName) customData.content_name = input.contentName;
    if (input.contentCategory) customData.content_category = input.contentCategory;
    if (input.numItems) customData.num_items = input.numItems;
    if (input.contents?.length) customData.contents = input.contents;
  }

  await dispatchMetaCapiPayload({
    event_name: input.eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    action_source: 'website',
    event_source_url: input.pageUrl,
    user_data: buildBaseUserData(req),
    custom_data: customData,
  });
}

export interface CapiPurchaseInput {
  orderCode: string;
  totalAmount: number;
  customerName: string;
  customerPhone: string;
  deliveryZone: string;
  items: Array<{ productId: number; productSlug?: string; quantity: number; unitPrice: number }>;
}

/**
 * Fires a server-side Meta Conversions API (CAPI) Purchase event.
 * Uses unified `productSlug` (matching browser ViewContent/AddToCart/InitiateCheckout!)
 * and deduplicates automatically with browser Meta Pixel via `event_id = orderCode`.
 */
export async function sendMetaCapiPurchase(
  req: Request,
  baseUrl: string,
  order: CapiPurchaseInput
): Promise<void> {
  const nameParts = order.customerName.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';
  const normalizedPhone = normalizeBangladeshPhone(order.customerPhone);

  const userData = buildBaseUserData(req);
  if (normalizedPhone) userData.ph = [sha256Normalized(normalizedPhone)];
  if (firstName) userData.fn = [sha256Normalized(firstName)];
  if (lastName) userData.ln = [sha256Normalized(lastName)];
  if (order.deliveryZone === 'dhaka') userData.ct = [sha256Normalized('dhaka')];

  await dispatchMetaCapiPayload({
    event_name: 'Purchase',
    event_time: Math.floor(Date.now() / 1000),
    event_id: order.orderCode,
    action_source: 'website',
    event_source_url: `${baseUrl}/`,
    user_data: userData,
    custom_data: {
      currency: 'BDT',
      value: order.totalAmount,
      content_type: 'product',
      content_ids: order.items.map((i) => i.productSlug || String(i.productId)),
      num_items: order.items.reduce((sum, i) => sum + i.quantity, 0) || 1,
      contents: order.items.map((i) => ({
        id: i.productSlug || String(i.productId),
        quantity: i.quantity,
        item_price: i.unitPrice,
      })),
    },
  });
}
