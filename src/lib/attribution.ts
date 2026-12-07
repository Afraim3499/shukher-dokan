export interface AttributionData {
  sessionId: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  fbclid: string;
  landingPage: string;
  capturedAt: string;
}

const ATTR_KEY = 'sd_attribution_v1';
const AUTO_COUPON_KEY = 'sd_auto_coupon_v1';
const ATTR_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days

function generateId(prefix: string): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
    }
  } catch {
    // Fallback
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function createEventId(prefix = 'evt'): string {
  return generateId(prefix);
}

export function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'mobile';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export function getStoredAttribution(): AttributionData {
  const fallback: AttributionData = {
    sessionId: generateId('ses'),
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmContent: '',
    fbclid: '',
    landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
    capturedAt: new Date().toISOString(),
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(ATTR_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AttributionData;
      const age = Date.now() - new Date(parsed.capturedAt || 0).getTime();
      if (parsed.sessionId && age < ATTR_TTL_MS) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }

  try {
    window.localStorage.setItem(ATTR_KEY, JSON.stringify(fallback));
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

/**
 * Captures UTM parameters, fbclid, referrer, ?code= auto-coupon, and ?restore= abandoned bag token.
 * Safe to invoke once on app boot; updates attribution whenever fresh campaign params arrive.
 */
export function captureInitialAttribution(): {
  attribution: AttributionData;
  autoCouponCode: string | null;
  restoreDraftToken: string | null;
  trackCodeParam: string | null;
} {
  const existing = getStoredAttribution();
  if (typeof window === 'undefined') {
    return {
      attribution: existing,
      autoCouponCode: null,
      restoreDraftToken: null,
      trackCodeParam: null,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const utmSource = (params.get('utm_source') || '').trim().slice(0, 80);
  const utmMedium = (params.get('utm_medium') || '').trim().slice(0, 80);
  const utmCampaign = (params.get('utm_campaign') || '').trim().slice(0, 120);
  const utmContent = (params.get('utm_content') || '').trim().slice(0, 120);
  const fbclid = (params.get('fbclid') || '').trim().slice(0, 140);

  let autoSource = utmSource;
  if (!autoSource && fbclid) autoSource = 'facebook';
  if (!autoSource && document.referrer) {
    try {
      const refHost = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (refHost && !refHost.includes(window.location.hostname)) {
        autoSource = refHost.slice(0, 60);
      }
    } catch {
      // Ignore malformed referrer
    }
  }

  let next = existing;
  if (autoSource || utmCampaign || fbclid) {
    next = {
      sessionId: existing.sessionId || generateId('ses'),
      utmSource: autoSource || existing.utmSource,
      utmMedium: utmMedium || existing.utmMedium,
      utmCampaign: utmCampaign || existing.utmCampaign,
      utmContent: utmContent || existing.utmContent,
      fbclid: fbclid || existing.fbclid,
      landingPage: window.location.pathname || '/',
      capturedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(ATTR_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  const codeParam = (params.get('code') || params.get('coupon') || '').trim().toUpperCase().slice(0, 32);
  if (codeParam) {
    try {
      window.localStorage.setItem(AUTO_COUPON_KEY, codeParam);
    } catch {
      // Ignore
    }
  }

  const restoreDraftToken = (params.get('restore') || '').trim().slice(0, 64) || null;
  const trackCodeParam = (params.get('c') || params.get('code_order') || '').trim().toUpperCase() || null;

  return {
    attribution: next,
    autoCouponCode: codeParam || getStoredAutoCoupon(),
    restoreDraftToken,
    trackCodeParam,
  };
}

export function getStoredAutoCoupon(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(AUTO_COUPON_KEY) || null;
  } catch {
    return null;
  }
}

export function clearStoredAutoCoupon(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(AUTO_COUPON_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Lightweight fire-and-forget first-party funnel & Server CAPI telemetry dispatcher.
 */
export function sendFirstPartyEvent(payload: {
  eventName: 'page_view' | 'search' | 'view_content' | 'add_to_cart' | 'initiate_checkout' | 'purchase';
  eventId?: string;
  productSlug?: string;
  productName?: string;
  productCategory?: string;
  searchQuery?: string;
  valueAmount?: number;
  numItems?: number;
  contentIds?: string[];
  contents?: Array<{ id: string; quantity: number; item_price: number }>;
}): void {
  if (typeof window === 'undefined') return;
  const attr = getStoredAttribution();
  const body = JSON.stringify({
    sessionId: attr.sessionId,
    eventId: payload.eventId || createEventId(payload.eventName),
    eventName: payload.eventName,
    productSlug: payload.productSlug || '',
    productName: payload.productName || '',
    productCategory: payload.productCategory || '',
    searchQuery: payload.searchQuery || '',
    valueAmount: Math.max(0, Math.round(payload.valueAmount || 0)),
    numItems: payload.numItems || 1,
    contentIds: payload.contentIds || (payload.productSlug ? [payload.productSlug] : []),
    contents: payload.contents || [],
    utmSource: attr.utmSource,
    utmCampaign: attr.utmCampaign,
    deviceType: detectDeviceType(),
    pageUrl: window.location.href,
  });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon('/api/events/track', blob);
      return;
    }
    void fetch('/api/events/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
  } catch {
    // Telemetry must never break UX
  }
}
