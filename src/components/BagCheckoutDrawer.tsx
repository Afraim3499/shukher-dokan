import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  buildWhatsAppOrderUrl,
  COPY,
  formatBDT,
} from '../i18n/translations';
import {
  clearStoredAutoCoupon,
  getStoredAttribution,
  getStoredAutoCoupon,
} from '../lib/attribution';
import { trackMetaInitiateCheckout } from '../lib/metaPixel';
import type {
  CartItem,
  Language,
  Order,
  Product,
  StoreSettings,
} from '../types/store';
import { BrandLogo } from './BrandLogo';
import { ResilientImage } from './ResilientImage';

export interface SavedRecentOrder {
  orderCode: string;
  customerPhone: string;
  totalAmount: number;
  createdAt: string;
}

export const RECENT_ORDERS_KEY = 'sd_recent_orders';

function persistRecentOrder(order: Order) {
  try {
    const raw = localStorage.getItem(RECENT_ORDERS_KEY);
    const existing: SavedRecentOrder[] = raw ? JSON.parse(raw) : [];
    const entry: SavedRecentOrder = {
      orderCode: order.orderCode,
      customerPhone: order.customerPhone,
      totalAmount: order.totalAmount,
      createdAt: order.createdAt || new Date().toISOString(),
    };
    const next = [entry, ...existing.filter((o) => o.orderCode !== order.orderCode)].slice(0, 4);
    localStorage.setItem(RECENT_ORDERS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

interface BagCheckoutDrawerProps {
  open: boolean;
  initialStep: 'bag' | 'checkout';
  onClose: () => void;
  lang: Language;
  products: Product[];
  cart: CartItem[];
  settings: StoreSettings | null;
  onUpdateQty: (productId: number, qty: number) => void;
  onRemoveItem: (productId: number) => void;
  onQuickAdd?: (product: Product) => void;
  onExploreShop?: () => void;
  onOrderCreated: (order: Order) => void;
  onTrackOrder: (orderCode: string, phone: string) => void;
  restoredDraftToken?: string | null;
}

export function BagCheckoutDrawer({
  open,
  initialStep,
  onClose,
  lang,
  products,
  cart,
  settings,
  onUpdateQty,
  onRemoveItem,
  onQuickAdd,
  onExploreShop,
  onOrderCreated,
  onTrackOrder,
  restoredDraftToken,
}: BagCheckoutDrawerProps) {
  const t = COPY[lang];
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>(initialStep);
  const [deliveryZone, setDeliveryZone] = useState<'dhaka' | 'outside_dhaka'>('dhaka');
  const [paymentChoice, setPaymentChoice] = useState<'cod' | 'bkash' | 'whatsapp_followup'>('cod');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [discreetNote, setDiscreetNote] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [networkFallbackReady, setNetworkFallbackReady] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Post-order manual MFS helpers
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [trxMethod, setTrxMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [trxId, setTrxId] = useState('');
  const [trxSaving, setTrxSaving] = useState(false);
  const [trxSaved, setTrxSaved] = useState(false);
  const [trxError, setTrxError] = useState('');

  // Dynamic promo code + silent abandoned-checkout draft token
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
    freeShipping: boolean;
  } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponChecking, setCouponChecking] = useState(false);
  const [draftToken, setDraftToken] = useState<string>(restoredDraftToken || '');

  useEffect(() => {
    if (restoredDraftToken) setDraftToken(restoredDraftToken);
  }, [restoredDraftToken]);

  useEffect(() => {
    if (open) {
      setStep(initialStep);
      setConfirmedOrder(null);
      setErrorMsg('');
      setNetworkFallbackReady(false);
      const autoCode = getStoredAutoCoupon();
      if (autoCode && !couponInput && !appliedCoupon) {
        setCouponInput(autoCode);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialStep]);

  useEffect(() => {
    if (!open || step !== 'checkout') return;
    const items = cart
      .map((ci) => {
        const product = products.find((p) => p.id === ci.productId);
        return product ? { product, quantity: ci.quantity } : null;
      })
      .filter((x): x is { product: Product; quantity: number } => x !== null);
    const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    trackMetaInitiateCheckout(items, total);
  }, [open, step]);

  const resolvedItems = cart
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is { productId: number; quantity: number; product: Product } => x !== null);

  const subtotal = resolvedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Silent partial checkout lead capture (debounced 1.2s once valid 11-digit BD phone is entered)
  useEffect(() => {
    if (!open || step !== 'checkout' || resolvedItems.length === 0) return;
    const digits = customerPhone.replace(/\D/g, '');
    const validBd = /^(?:88)?01[3-9]\d{8}$/.test(digits);
    if (!validBd) return;

    const timer = setTimeout(async () => {
      try {
        const attr = getStoredAttribution();
        const res = await fetch('/api/checkout/draft', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            draftToken: draftToken || undefined,
            sessionId: attr.sessionId,
            customerPhone,
            customerName,
            deliveryZone,
            deliveryAddress,
            subtotal,
            utmSource: attr.utmSource,
            utmCampaign: attr.utmCampaign,
            languageUsed: lang,
            cart: resolvedItems.map((i) => ({
              productId: i.productId,
              quantity: i.quantity,
              name: i.product.name,
              price: i.product.price,
            })),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.draftToken) setDraftToken(data.draftToken);
        }
      } catch {
        // Silent capture must never interrupt checkout
      }
    }, 1200);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, step, customerPhone, customerName, deliveryZone, deliveryAddress, subtotal]);

  const effectiveStep = step;

  if (!open) return null;

  const dhakaFee = settings?.dhakaDeliveryFee ?? 70;
  const outsideFee = settings?.outsideDhakaDeliveryFee ?? 130;
  const freeThreshold = settings?.freeDeliveryThreshold ?? 3000;
  const bkashNumber = settings?.bkashNumber ?? '01711-000000';
  const nagadNumber = settings?.nagadNumber ?? '01711-000000';
  const whatsappNumber = settings?.whatsappNumber ?? '8801711000000';

  const discountAmount = appliedCoupon ? Math.min(subtotal, appliedCoupon.discountAmount) : 0;
  const qualifiesFree =
    (subtotal >= freeThreshold && subtotal > 0) || Boolean(appliedCoupon?.freeShipping);
  const deliveryFee =
    subtotal === 0 ? 0 : qualifiesFree ? 0 : deliveryZone === 'dhaka' ? dhakaFee : outsideFee;
  const totalAmount = Math.max(0, subtotal - discountAmount) + deliveryFee;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);
  const freeProgressPct = Math.min(100, Math.round((subtotal / Math.max(1, freeThreshold)) * 100));

  const handleApplyCoupon = async (overrideCode?: string) => {
    const codeToCheck = (overrideCode ?? couponInput).trim().toUpperCase();
    if (!codeToCheck) return;
    setCouponError('');
    setCouponChecking(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: codeToCheck,
          subtotal,
          customerPhone: customerPhone || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setAppliedCoupon(null);
        setCouponError(data.error || 'Invalid promo code.');
        return;
      }
      setAppliedCoupon({
        code: data.code,
        discountAmount: data.discountAmount || 0,
        freeShipping: Boolean(data.freeShipping),
      });
      setCouponInput(data.code);
    } catch {
      setCouponError('Unable to verify promo code right now.');
    } finally {
      setCouponChecking(false);
    }
  };

  // Empty-bag rescue bestsellers
  const rescueProducts = [
    products.find((p) => p.slug === 'himalayan-gold-shilajit-resin'),
    products.find((p) => p.slug === 'couple-mood-dark-chocolate'),
  ].filter((p): p is Product => Boolean(p && p.stock > 0));
  const emptyRescueList =
    rescueProducts.length > 0 ? rescueProducts : products.filter((p) => p.stock > 0).slice(0, 2);

  // Smart 1-tap upsell to unlock free delivery
  const cartIds = new Set(resolvedItems.map((i) => i.productId));
  const upsellCandidates = products.filter((p) => p.isActive && p.stock > 0 && !cartIds.has(p.id));
  const smartUpsell =
    remainingForFree > 0
      ? upsellCandidates.find((p) => p.price >= remainingForFree && p.price <= remainingForFree + 900) ||
        upsellCandidates[0] ||
        null
      : null;

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const buildCombinedNote = () => {
    const parts: string[] = [];
    if (discreetNote.trim()) parts.push(discreetNote.trim());
    if (isGift && giftMessage.trim()) parts.push(`[Gift Card]: ${giftMessage.trim()}`);
    else if (isGift) parts.push('[Gift Wrap]: Partner surprise gift');
    return parts.join(' | ');
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setNetworkFallbackReady(false);

    const digits = customerPhone.replace(/\D/g, '');
    if (customerName.trim().length < 2) {
      setErrorMsg(lang === 'bn' ? 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।' : 'Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setErrorMsg(
        lang === 'bn'
          ? 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।'
          : 'Please enter a valid Bangladesh mobile number.'
      );
      return;
    }
    if (deliveryAddress.trim().length < 6) {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।'
          : 'Please provide your complete delivery address.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const attr = getStoredAttribution();
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          deliveryZone,
          deliveryAddress,
          discreetNote: buildCombinedNote(),
          paymentMethod: paymentChoice,
          languageUsed: lang,
          couponCode: appliedCoupon?.code || '',
          draftToken: draftToken || '',
          utmSource: attr.utmSource,
          utmMedium: attr.utmMedium,
          utmCampaign: attr.utmCampaign,
          utmContent: attr.utmContent,
          fbclid: attr.fbclid,
          landingPage: attr.landingPage,
          items: resolvedItems.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not place order.');
        setNetworkFallbackReady(true);
        return;
      }
      persistRecentOrder(data);
      clearStoredAutoCoupon();
      setAppliedCoupon(null);
      setCouponInput('');
      setDraftToken('');
      setConfirmedOrder(data);
      setTrxSaved(false);
      setTrxId('');
      setStep('confirmed');
      onOrderCreated(data);
    } catch {
      setErrorMsg(
        lang === 'bn'
          ? 'সার্ভারের সাথে সংযোগ পাওয়া যাচ্ছে না — নিচের বাটনে ট্যাপ করে সরাসরি হোয়াটসঅ্যাপে ১ ক্লিকে অর্ডার পাঠাতে পারেন।'
          : 'Could not reach order server right now — tap below to send your order directly on WhatsApp in 1 click.'
      );
      setNetworkFallbackReady(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveTrx = async (e: FormEvent) => {
    e.preventDefault();
    if (!confirmedOrder) return;
    setTrxError('');
    if (trxId.trim().length < 5) {
      setTrxError(
        lang === 'bn'
          ? 'অনুগ্রহ করে সঠিক TrxID লিখুন।'
          : 'Please enter a valid Transaction ID.'
      );
      return;
    }
    setTrxSaving(true);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(confirmedOrder.orderCode)}/trx`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerPhone: confirmedOrder.customerPhone,
          paymentMethod: trxMethod,
          trxId: trxId.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTrxError(data.error || 'Failed to save TrxID.');
        return;
      }
      setConfirmedOrder(data);
      setTrxSaved(true);
    } catch {
      setTrxError('Network error saving TrxID.');
    } finally {
      setTrxSaving(false);
    }
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setConfirmedOrder(null);
      setStep('bag');
    }
    onClose();
  };

  const fallbackWhatsappUrl = buildWhatsAppOrderUrl({
    whatsappNumber,
    orderCode: 'DIRECT-WA',
    customerName: customerName || 'Guest',
    customerPhone: customerPhone || '',
    deliveryAddress: `${deliveryAddress}${buildCombinedNote() ? ` (${buildCombinedNote()})` : ''}`,
    totalAmount,
    items: resolvedItems.map((i) => ({
      productName: i.product.name,
      quantity: i.quantity,
      unitPrice: i.product.price,
    })),
    lang,
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Warm Rosewood-Silk Frosted Backdrop (ZERO BLACK) */}
      <div
        onClick={handleCloseDrawer}
        className="fixed inset-0 bg-[#421422]/32 backdrop-blur-[3px]"
        aria-hidden="true"
      />

      {/* Unified Golden-Silk Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.bagTitle}
        className="relative z-10 w-full max-w-lg bg-[#FBF2EA] h-full flex flex-col border-l border-[#E6CFC2] shadow-[0_24px_64px_-16px_rgba(66,20,34,0.28)]"
      >
        {/* Warm Blush-Silk Header with Official Brand Emblem */}
        <div className="px-6 py-4 bg-[#F4E3D7] border-b border-[#E6CFC2] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {effectiveStep === 'checkout' ? (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 rounded-full hover:bg-[#FFF9F4] text-[#421422]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <BrandLogo variant="emblem" className="h-7 w-auto shrink-0" />
            )}
            <h2 className="font-editorial text-2xl font-bold text-[#421422]">
              {effectiveStep === 'confirmed'
                ? t.confirmedTitle
                : effectiveStep === 'checkout'
                ? t.checkoutTitle
                : t.bagTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close drawer"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#FFF9F4] text-[#5D303E] hover:text-[#421422]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unified Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* STEP 1: BAG */}
          {effectiveStep === 'bag' && (
            <>
              {resolvedItems.length === 0 ? (
                <div className="py-10 space-y-8">
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-[#F4E3D7] border border-[#E6CFC2] mx-auto mb-4 inline-flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-[#B31E43]" />
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-[#421422]">
                      {t.bagEmptyTitle}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#5D303E] max-w-xs mx-auto leading-relaxed">
                      {t.bagEmptyBody}
                    </p>
                  </div>

                  {/* Empty Bag Rescue: 2 Iconic Quick-Add Bestsellers */}
                  {onQuickAdd && emptyRescueList.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-[#E6CFC2]">
                      <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A4F14] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#B31E43]" />
                        <span>
                          {lang === 'bn'
                            ? 'আজ রাতের সবচেয়ে জনপ্রিয় শুরু'
                            : 'Most-Loved Ways to Begin Tonight'}
                        </span>
                      </p>
                      <div className="space-y-2.5">
                        {emptyRescueList.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-3 flex items-center gap-3.5"
                          >
                            <div className="w-14 h-16 rounded-xl overflow-hidden bg-[#F4E3D7] shrink-0">
                              <ResilientImage
                                src={item.imageUrl}
                                alt={item.name}
                                className="sensual-media w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="en-title text-[18px] text-[#421422] truncate">
                                {item.name}
                              </h4>
                              <p className="text-[12.5px] text-[#5D303E] truncate">
                                {lang === 'bn' ? item.moodTagBn : item.moodTagEn}
                              </p>
                              <p className="text-[14.5px] font-bold text-[#B31E43] tabular-nums mt-0.5">
                                {formatBDT(item.price)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onQuickAdd(item)}
                              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[13px] font-semibold shrink-0"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>{t.quickAdd}</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {onExploreShop && (
                    <button
                      type="button"
                      onClick={() => {
                        handleCloseDrawer();
                        onExploreShop();
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] hover:border-[#B31E43] text-[14.5px] font-semibold text-[#B31E43] transition-colors"
                    >
                      <span>{t.heroPrimaryCta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Visual Free-Delivery Progress Bar */}
                  <div
                    className={`rounded-2xl border p-4 space-y-2.5 ${
                      remainingForFree > 0
                        ? 'bg-[#FFF9F4] border-[#E6CFC2]'
                        : 'bg-[#EEF6F0] border-[#CBE2D2]'
                    }`}
                  >
                    <p
                      className={`text-[13.5px] font-semibold ${
                        remainingForFree > 0 ? 'text-[#421422]' : 'text-[#236348]'
                      }`}
                    >
                      {remainingForFree > 0
                        ? t.bagFreeProgress.replace('{amount}', formatBDT(remainingForFree))
                        : lang === 'bn'
                        ? 'অভিনন্দন! আপনার অর্ডারে সারাদেশে ফ্রি প্লেইন ডেলিভারি আনলক হয়েছে।'
                        : 'Unlocked: FREE plain discreet nationwide delivery!'}
                    </p>
                    <div className="h-2 w-full rounded-full bg-[#F4E3D7] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${freeProgressPct}%`,
                          background:
                            remainingForFree === 0
                              ? '#236348'
                              : 'linear-gradient(90deg, #B31E43 0%, #B9722A 100%)',
                        }}
                      />
                    </div>
                  </div>

                  <ul className="divide-y divide-[#E6CFC2]">
                    {resolvedItems.map(({ product, quantity }) => (
                      <li key={product.id} className="py-4 flex gap-4">
                        <div className="w-20 h-24 rounded-2xl overflow-hidden border border-[#E6CFC2] bg-[#F4E3D7] shrink-0">
                          <ResilientImage
                            src={product.imageUrl}
                            alt={product.name}
                            className="sensual-media w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="en-title text-[19px] text-[#421422] leading-snug">
                              {product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="p-1 text-[#683B49] hover:text-[#B31E43] transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[15px] font-bold text-[#B31E43] tabular-nums mt-0.5">
                            {formatBDT(product.price * quantity)}
                          </p>
                          <div className="mt-2.5 inline-flex items-center border border-[#E6CFC2] rounded-full bg-[#FFF9F4]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#421422] hover:bg-[#F4E3D7] rounded-l-full"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-9 text-center text-xs font-bold tabular-nums text-[#421422]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              disabled={quantity >= product.stock}
                              onClick={() => onUpdateQty(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#421422] hover:bg-[#F4E3D7] disabled:opacity-40 rounded-r-full"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* 1-Tap Smart Upsell to Unlock Free Delivery */}
                  {smartUpsell && onQuickAdd && (
                    <div className="rounded-2xl bg-[#F4E3D7]/80 border border-[#E6CFC2] p-3.5 space-y-2.5">
                      <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A4F14] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#B31E43]" />
                        <span>
                          {lang === 'bn'
                            ? 'ফ্রি ডেলিভারি পেতে সাথে যোগ করুন'
                            : 'Add 1 More to Unlock Free Delivery'}
                        </span>
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-14 rounded-xl overflow-hidden bg-[#FFF9F4] border border-[#E6CFC2] shrink-0">
                          <ResilientImage
                            src={smartUpsell.imageUrl}
                            alt={smartUpsell.name}
                            className="sensual-media w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="en-title text-[16px] text-[#421422] truncate">
                            {smartUpsell.name}
                          </p>
                          <p className="text-[13.5px] font-bold text-[#B31E43] tabular-nums">
                            {formatBDT(smartUpsell.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(smartUpsell)}
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[12.5px] font-semibold shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.quickAdd}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Delivery Zone Selector */}
                  <div className="pt-1">
                    <p className="text-[13px] font-bold text-[#421422] mb-2">
                      {t.fieldZone}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDeliveryZone('dhaka')}
                        className={`px-3.5 py-2.5 rounded-2xl border text-left text-[13.5px] transition-colors ${
                          deliveryZone === 'dhaka'
                            ? 'border-[#B31E43] bg-[#FFF9F4] text-[#B31E43] font-bold'
                            : 'border-[#E6CFC2] bg-[#F4E3D7]/60 text-[#5D303E]'
                        }`}
                      >
                        <div>{t.zoneDhaka}</div>
                        <div className="text-xs opacity-85 tabular-nums mt-0.5">
                          {qualifiesFree ? t.bagFreeDelivery : formatBDT(dhakaFee)}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryZone('outside_dhaka')}
                        className={`px-3.5 py-2.5 rounded-2xl border text-left text-[13.5px] transition-colors ${
                          deliveryZone === 'outside_dhaka'
                            ? 'border-[#B31E43] bg-[#FFF9F4] text-[#B31E43] font-bold'
                            : 'border-[#E6CFC2] bg-[#F4E3D7]/60 text-[#5D303E]'
                        }`}
                      >
                        <div>{t.zoneOutside}</div>
                        <div className="text-xs opacity-85 tabular-nums mt-0.5">
                          {qualifiesFree ? t.bagFreeDelivery : formatBDT(outsideFee)}
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* STEP 2: 20-SECOND GUEST CHECKOUT WITH COD + BKASH + GIFT TOGGLE */}
          {effectiveStep === 'checkout' && (
            <form id="express-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] px-4 py-3 flex items-center gap-2.5 text-[13.5px] text-[#236348] font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'bn'
                    ? 'কোনো লগইন নেই · বাইরে শুধু "Lifestyle Gift" লেখা প্লেইন বক্স'
                    : 'Zero login required · Arrives in a plain "Lifestyle Gift" box'}
                </span>
              </div>

              {errorMsg && (
                <div className="rounded-2xl bg-[#FFF3F5] border border-[#F0B8C7] p-4 space-y-3 text-[13.5px] text-[#B31E43]">
                  <p className="font-medium">{errorMsg}</p>
                  {networkFallbackReady && (
                    <a
                      href={fallbackWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#236348] hover:bg-[#1B4E38] text-[#FFF9F4] text-[13.5px] font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'সরাসরি হোয়াটসঅ্যাপে অর্ডার পাঠান'
                          : 'Send Order Directly on WhatsApp'}
                      </span>
                    </a>
                  )}
                </div>
              )}

              <div>
                <label className="block text-[13px] font-bold text-[#421422] mb-1.5">
                  {t.fieldName} *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.fieldNamePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6CFC2] bg-[#FFF9F4] text-[14.5px] text-[#421422] focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43] min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#421422] mb-1.5">
                  {t.fieldPhone} *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={t.fieldPhonePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6CFC2] bg-[#FFF9F4] text-[14.5px] text-[#421422] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43] min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#421422] mb-1.5">
                  {t.fieldZone}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryZone('dhaka')}
                    className={`px-3.5 py-2.5 rounded-2xl border text-left text-[13px] ${
                      deliveryZone === 'dhaka'
                        ? 'border-[#B31E43] bg-[#FFF9F4] text-[#B31E43] font-bold'
                        : 'border-[#E6CFC2] bg-[#F4E3D7]/60 text-[#5D303E]'
                    }`}
                  >
                    {t.zoneDhaka} ({qualifiesFree ? t.bagFreeDelivery : formatBDT(dhakaFee)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryZone('outside_dhaka')}
                    className={`px-3.5 py-2.5 rounded-2xl border text-left text-[13px] ${
                      deliveryZone === 'outside_dhaka'
                        ? 'border-[#B31E43] bg-[#FFF9F4] text-[#B31E43] font-bold'
                        : 'border-[#E6CFC2] bg-[#F4E3D7]/60 text-[#5D303E]'
                    }`}
                  >
                    {t.zoneOutside} ({qualifiesFree ? t.bagFreeDelivery : formatBDT(outsideFee)})
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#421422] mb-1.5">
                  {t.fieldAddress} *
                </label>
                <textarea
                  required
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder={t.fieldAddressPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6CFC2] bg-[#FFF9F4] text-[14.5px] text-[#421422] focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43]"
                />
              </div>

              {/* Payment Method Selector (COD Default for BD Buyer Trust) */}
              <div>
                <label className="block text-[13px] font-bold text-[#421422] mb-2">
                  {lang === 'bn' ? 'পেমেন্ট মাধ্যম বেছে নিন' : 'Choose Payment Method'}
                </label>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setPaymentChoice('cod')}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors ${
                      paymentChoice === 'cod'
                        ? 'border-[#B31E43] bg-[#FFF9F4] shadow-xs'
                        : 'border-[#E6CFC2] bg-[#F4E3D7]/45 hover:bg-[#FFF9F4]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Banknote className="w-5 h-5 text-[#236348] shrink-0" />
                      <div>
                        <p className="text-[14px] font-bold text-[#421422]">
                          {lang === 'bn' ? 'ক্যাশ অন ডেলিভারি (COD)' : 'Cash on Delivery (COD)'}
                        </p>
                        <p className="text-[12.5px] text-[#5D303E]">
                          {lang === 'bn'
                            ? 'প্লেইন বক্স হাতে পেয়ে নগদ পরিশোধ করুন'
                            : 'Pay cash at your door on plain box arrival'}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEF6F0] text-[#236348] text-[11px] font-bold shrink-0">
                      {lang === 'bn' ? 'সবচেয়ে জনপ্রিয়' : 'Popular'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentChoice('bkash')}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
                      paymentChoice === 'bkash'
                        ? 'border-[#B31E43] bg-[#FFF9F4] shadow-xs'
                        : 'border-[#E6CFC2] bg-[#F4E3D7]/45 hover:bg-[#FFF9F4]'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-[#B31E43] shrink-0" />
                    <div>
                      <p className="text-[14px] font-bold text-[#421422]">
                        {lang === 'bn'
                          ? 'বিকাশ / নগদ (Send Money)'
                          : 'bKash / Nagad (Send Money)'}
                      </p>
                      <p className="text-[12.5px] text-[#5D303E]">
                        {lang === 'bn'
                          ? 'অর্ডার শেষে TrxID দিন · অগ্রাধিকার ডিসপ্যাচ'
                          : 'Submit TrxID after order · Priority dispatch'}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentChoice('whatsapp_followup')}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
                      paymentChoice === 'whatsapp_followup'
                        ? 'border-[#B31E43] bg-[#FFF9F4] shadow-xs'
                        : 'border-[#E6CFC2] bg-[#F4E3D7]/45 hover:bg-[#FFF9F4]'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 text-[#8A4F14] shrink-0" />
                    <div>
                      <p className="text-[14px] font-bold text-[#421422]">
                        {lang === 'bn'
                          ? 'হোয়াটসঅ্যাপে গোপনে কনফার্ম করুন'
                          : 'Confirm Privately on WhatsApp'}
                      </p>
                      <p className="text-[12.5px] text-[#5D303E]">
                        {lang === 'bn'
                          ? 'আমাদের কনসিয়ার্জ চ্যাটে সময় ও পেমেন্ট ঠিক করুন'
                          : 'Arrange delivery window & payment in private chat'}
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Optional Partner Surprise Gift Toggle */}
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-3.5 space-y-2.5">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#421422]">
                    <Gift className="w-4 h-4 text-[#B31E43]" />
                    <span>
                      {lang === 'bn'
                        ? 'সঙ্গীর জন্য সারপ্রাইজ গিফট নোট যোগ করবেন?'
                        : 'Sending as a surprise gift for your partner?'}
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="w-4 h-4 accent-[#B31E43] rounded"
                  />
                </label>
                {isGift && (
                  <input
                    type="text"
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'ভেতরের খামে ছোট্ট ভালোবাসার বার্তা লিখুন (বাইরে দেখা যাবে না)...'
                        : 'Private note for the sealed inner card (never shown outside)...'
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-[13.5px] text-[#421422] focus:outline-none focus:border-[#B31E43]"
                  />
                )}
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#421422] mb-1.5">
                  {t.fieldNote}
                </label>
                <input
                  type="text"
                  value={discreetNote}
                  onChange={(e) => setDiscreetNote(e.target.value)}
                  placeholder={t.fieldNotePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6CFC2] bg-[#FFF9F4] text-[14px] text-[#421422] focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43] min-h-[44px]"
                />
              </div>

              {/* Dynamic Promo Code Input */}
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-3.5 space-y-2">
                <label className="block text-[12.5px] font-bold uppercase tracking-wider text-[#8A4F14]">
                  {lang === 'bn' ? 'প্রোমো কোড (যদি থাকে)' : 'Promo Code (Optional)'}
                </label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-[#EEF6F0] border border-[#CBE2D2] px-3.5 py-2 text-[13px] text-[#236348] font-semibold">
                    <span>
                      ✓ {appliedCoupon.code}
                      {appliedCoupon.discountAmount > 0
                        ? ` (-${formatBDT(appliedCoupon.discountAmount)})`
                        : ' (Free Delivery)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedCoupon(null);
                        setCouponInput('');
                        setCouponError('');
                      }}
                      className="text-xs underline hover:text-[#421422]"
                    >
                      {lang === 'bn' ? 'সরান' : 'Remove'}
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder={lang === 'bn' ? 'কোড লিখুন (যেমন: USHNOTA10)' : 'Enter code (e.g. USHNOTA10)'}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-[13.5px] uppercase font-mono text-[#421422] focus:outline-none focus:border-[#B31E43]"
                    />
                    <button
                      type="button"
                      disabled={couponChecking || !couponInput.trim()}
                      onClick={() => handleApplyCoupon()}
                      className="px-4 py-2 rounded-xl bg-[#421422] hover:bg-[#B31E43] text-[#FFF9F4] text-xs font-bold disabled:opacity-45"
                    >
                      {couponChecking ? '...' : lang === 'bn' ? 'প্রয়োগ' : 'Apply'}
                    </button>
                  </div>
                )}
                {couponError && <p className="text-xs text-[#B31E43] font-medium">{couponError}</p>}
              </div>

              {/* Compact Order Summary */}
              <div className="rounded-2xl bg-[#F4E3D7]/80 border border-[#E6CFC2] p-4 space-y-2 text-[14px]">
                {resolvedItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between gap-2 text-[#5D303E]">
                    <span className="truncate">
                      {product.name} × {quantity}
                    </span>
                    <span className="tabular-nums font-semibold text-[#421422] shrink-0">
                      {formatBDT(product.price * quantity)}
                    </span>
                  </div>
                ))}
                {discountAmount > 0 && (
                  <div className="flex justify-between gap-2 text-[#236348] font-semibold">
                    <span>
                      {lang === 'bn' ? 'প্রোমো ছাড়' : 'Promo Savings'} ({appliedCoupon?.code})
                    </span>
                    <span className="tabular-nums">-{formatBDT(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between gap-2 text-[#5D303E]">
                  <span>{t.bagDelivery}</span>
                  <span className="tabular-nums font-semibold text-[#421422]">
                    {qualifiesFree ? t.bagFreeDelivery : formatBDT(deliveryFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E6CFC2] flex justify-between font-bold text-[#421422]">
                  <span>{t.bagTotal}</span>
                  <span className="tabular-nums text-[#B31E43]">{formatBDT(totalAmount)}</span>
                </div>
              </div>
            </form>
          )}

          {/* STEP 3: INSTANT CONFIRMATION + 1-TAP COPY CODE + COD / WHATSAPP / MFS */}
          {effectiveStep === 'confirmed' && confirmedOrder && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#CBE2D2] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#236348] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[14px] font-bold text-[#236348]">
                        {t.confirmedOrderCode}:{' '}
                        <span className="font-mono tracking-wide text-[#421422]">
                          {confirmedOrder.orderCode}
                        </span>
                      </p>
                      <p className="text-[13.5px] text-[#5D303E] mt-1 leading-relaxed">
                        {confirmedOrder.paymentMethod === 'cod'
                          ? lang === 'bn'
                            ? 'আপনার ক্যাশ অন ডেলিভারি অর্ডার নিশ্চিত হয়েছে! প্লেইন বক্স হাতে পেয়ে নগদ পরিশোধ করবেন।'
                            : 'Your Cash on Delivery order is confirmed! Simply pay cash at your door on plain box arrival.'
                          : t.confirmedSubtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('code', confirmedOrder.orderCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FBF2EA] border border-[#E6CFC2] text-xs font-semibold text-[#421422] hover:bg-[#F4E3D7] shrink-0"
                  >
                    {copiedKey === 'code' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#236348]" />
                        <span>{t.copiedNumber}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'কপি' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6CFC2] flex justify-between text-[14.5px]">
                  <span className="text-[#5D303E] font-medium">{t.bagTotal}</span>
                  <span className="font-bold text-[#B31E43] tabular-nums text-base">
                    {formatBDT(confirmedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              {/* WhatsApp Priority Dispatch Confirmation */}
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-5 space-y-3">
                <h3 className="font-sans text-[15px] font-bold text-[#421422]">
                  {t.confirmedWhatsappTitle}
                </h3>
                <p className="text-[13.5px] text-[#5D303E] leading-relaxed">
                  {t.confirmedWhatsappBody}
                </p>
                <a
                  href={buildWhatsAppOrderUrl({
                    whatsappNumber,
                    orderCode: confirmedOrder.orderCode,
                    customerName: confirmedOrder.customerName,
                    customerPhone: confirmedOrder.customerPhone,
                    deliveryAddress: confirmedOrder.deliveryAddress,
                    totalAmount: confirmedOrder.totalAmount,
                    items: confirmedOrder.items,
                    lang,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#236348] hover:bg-[#1B4E38] text-[#FFF9F4] text-sm font-semibold transition-colors min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{t.confirmedWhatsappCta}</span>
                </a>
              </div>

              {/* Manual bKash / Nagad Payment Section */}
              <div className="rounded-2xl bg-[#F4E3D7]/80 border border-[#E6CFC2] p-5 space-y-4">
                <div>
                  <h3 className="font-sans text-[15px] font-bold text-[#421422]">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? lang === 'bn'
                        ? 'চাইলে অগ্রিম বিকাশ / নগদ করতে পারেন (ঐচ্ছিক)'
                        : 'Optional: Prepay via bKash / Nagad for Express Dispatch'
                      : t.confirmedMfsTitle}
                  </h3>
                  <p className="text-[13.5px] text-[#5D303E] mt-1 leading-relaxed">
                    {t.confirmedMfsBody}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#FFF9F4] border border-[#E6CFC2] p-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#B31E43]">bKash (Send Money)</p>
                      <p className="text-sm font-bold text-[#421422] tabular-nums">
                        {bkashNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('bkash', bkashNumber)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FBF2EA] border border-[#E6CFC2] text-xs font-semibold text-[#421422] hover:bg-[#F4E3D7]"
                    >
                      {copiedKey === 'bkash' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#236348]" />
                          <span>{t.copiedNumber}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyNumber}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-xl bg-[#FFF9F4] border border-[#E6CFC2] p-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#8A4F14]">Nagad (Send Money)</p>
                      <p className="text-sm font-bold text-[#421422] tabular-nums">
                        {nagadNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('nagad', nagadNumber)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FBF2EA] border border-[#E6CFC2] text-xs font-semibold text-[#421422] hover:bg-[#F4E3D7]"
                    >
                      {copiedKey === 'nagad' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#236348]" />
                          <span>{t.copiedNumber}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyNumber}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {trxSaved ? (
                  <div className="rounded-xl bg-[#EEF6F0] border border-[#CBE2D2] p-3.5 text-[13.5px] text-[#236348] font-semibold">
                    {t.trxSavedSuccess}
                  </div>
                ) : (
                  <form onSubmit={handleSaveTrx} className="space-y-2.5 pt-2 border-t border-[#E6CFC2]">
                    <label className="block text-[13px] font-bold text-[#421422]">
                      {t.trxLabel}
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={trxMethod}
                        onChange={(e) => setTrxMethod(e.target.value as 'bkash' | 'nagad')}
                        className="rounded-lg border border-[#E6CFC2] bg-[#FFF9F4] px-2.5 py-2 text-xs font-semibold text-[#421422]"
                      >
                        <option value="bkash">bKash</option>
                        <option value="nagad">Nagad</option>
                      </select>
                      <input
                        type="text"
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder={t.trxPlaceholder}
                        className="flex-1 rounded-lg border border-[#E6CFC2] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm uppercase text-[#421422]"
                      />
                      <button
                        type="submit"
                        disabled={trxSaving}
                        className="px-4 py-2 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-xs font-semibold whitespace-nowrap disabled:opacity-50"
                      >
                        {t.trxSubmitBtn}
                      </button>
                    </div>
                    {trxError && <p className="text-xs text-[#B31E43]">{trxError}</p>}
                  </form>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const code = confirmedOrder.orderCode;
                  const phone = confirmedOrder.customerPhone;
                  handleCloseDrawer();
                  onTrackOrder(code, phone);
                }}
                className="w-full py-3.5 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] hover:bg-[#F4E3D7] text-sm font-bold text-[#421422] transition-colors"
              >
                {t.navTrack} ({confirmedOrder.orderCode})
              </button>
            </div>
          )}
        </div>

        {/* Sticky Warm Satin Footer */}
        {effectiveStep === 'bag' && resolvedItems.length > 0 && (
          <div className="px-6 py-4 bg-[#FFF9F4] border-t border-[#E6CFC2] space-y-3">
            <div className="space-y-1.5 text-[14.5px]">
              <div className="flex justify-between text-[#5D303E]">
                <span>{t.bagSubtotal}</span>
                <span className="tabular-nums font-semibold text-[#421422]">
                  {formatBDT(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5D303E]">
                <span>{t.bagDelivery}</span>
                <span className="tabular-nums font-semibold text-[#421422]">
                  {qualifiesFree ? t.bagFreeDelivery : formatBDT(deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E6CFC2] flex justify-between text-base font-bold text-[#421422]">
                <span>{t.bagTotal}</span>
                <span className="tabular-nums text-[#B31E43]">{formatBDT(totalAmount)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-sm sm:text-base font-semibold transition-colors min-h-[50px] shadow-[0_12px_26px_-10px_rgba(179,30,67,0.55)]"
            >
              <span>{t.bagProceedCheckout}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {effectiveStep === 'checkout' && (
          <div className="px-6 py-4 bg-[#FFF9F4] border-t border-[#E6CFC2]">
            <button
              type="submit"
              form="express-checkout-form"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-sm sm:text-base font-semibold transition-colors disabled:opacity-55 min-h-[50px] shadow-[0_12px_26px_-10px_rgba(179,30,67,0.55)]"
            >
              <span>{submitting ? t.placingOrderBtn : t.placeOrderBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
