import { CheckCircle2, Clock, MessageCircle, PackageCheck, Search } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { buildWhatsAppOrderUrl, COPY, formatBDT } from '../i18n/translations';
import type { Language, Order, StoreSettings } from '../types/store';
import { RECENT_ORDERS_KEY, type SavedRecentOrder } from './BagCheckoutDrawer';

interface TrackOrderViewProps {
  lang: Language;
  settings: StoreSettings | null;
  prefill?: { code: string; phone: string } | null;
}

const STEPS = [
  { key: 'pending', bn: 'অর্ডার গৃহীত', en: 'Order Received' },
  { key: 'confirmed', bn: 'পেমেন্ট কনফার্মড', en: 'Confirmed' },
  { key: 'packed', bn: 'প্লেইন প্যাকিং সম্পন্ন', en: 'Plain-Box Packed' },
  { key: 'shipped', bn: 'ডেলিভারিতে আছে', en: 'Out for Delivery' },
  { key: 'delivered', bn: 'ডেলিভারি সম্পন্ন', en: 'Delivered' },
] as const;

export function TrackOrderView({ lang, settings, prefill }: TrackOrderViewProps) {
  const t = COPY[lang];
  const [code, setCode] = useState(prefill?.code || '');
  const [phone, setPhone] = useState(prefill?.phone || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [recentOrders, setRecentOrders] = useState<SavedRecentOrder[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlCode = (params.get('c') || params.get('code') || '').trim().toUpperCase();
    if (urlCode && !code) {
      setCode(urlCode);
    }
    try {
      const raw = window.localStorage.getItem(RECENT_ORDERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecentOrders(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const performLookup = async (orderCode: string, mobile: string) => {
    setError('');
    setLoading(true);
    try {
      const params = new URLSearchParams({ code: orderCode.trim(), phone: mobile.trim() });
      const res = await fetch(`/api/orders/track?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setOrder(null);
        setError(data.error || 'Order not found.');
        return;
      }
      setOrder(data);
    } catch {
      setError(
        lang === 'bn'
          ? 'অর্ডার তথ্য লোড করা যায়নি। আবার চেষ্টা করুন।'
          : 'Unable to check order right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (prefill?.code && prefill?.phone) {
      setCode(prefill.code);
      setPhone(prefill.phone);
      performLookup(prefill.code, prefill.phone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.code, prefill?.phone]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !phone.trim()) return;
    performLookup(code, phone);
  };

  const currentIdx = order
    ? STEPS.findIndex((s) => s.key === order.orderStatus)
    : -1;

  return (
    <div className="golden-silk-canvas min-h-screen">
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-12 sm:py-18">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#421422]">
            {t.trackTitle}
          </h1>
          <p className="mt-3 text-[15px] sm:text-base text-[#5D303E]">{t.trackSub}</p>
        </div>

        {/* 1-Tap Recent Orders Recall Chips from this Device */}
        {recentOrders.length > 0 && (
          <div className="mb-6 rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-4 space-y-2.5">
            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-[#8A4F14]">
              <Clock className="w-3.5 h-3.5 text-[#B31E43]" />
              <span>
                {lang === 'bn'
                  ? 'এই ডিভাইস থেকে সাম্প্রতিক অর্ডার (১ ট্যাপে ট্র্যাক করুন)'
                  : 'Recent Orders on This Device (Tap to Track)'}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {recentOrders.map((rec) => (
                <button
                  key={rec.orderCode}
                  type="button"
                  onClick={() => {
                    setCode(rec.orderCode);
                    setPhone(rec.customerPhone);
                    performLookup(rec.orderCode, rec.customerPhone);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FBF2EA] hover:bg-[#B31E43] text-[#421422] hover:text-[#FFF9F4] border border-[#E6CFC2] text-[13px] font-semibold transition-colors"
                >
                  <span className="font-mono font-bold">{rec.orderCode}</span>
                  <span className="opacity-75">· {formatBDT(rec.totalAmount)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="satin-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
        >
          <div className="sm:col-span-5">
            <label className="block text-xs font-semibold text-[#4A1826] mb-1.5">
              {t.trackCodeLabel}
            </label>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="SD-2612-1234"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8D2C5] bg-[#FBF2EA] text-sm uppercase font-mono text-[#4A1826] min-h-[46px]"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="block text-xs font-semibold text-[#4A1826] mb-1.5">
              {t.trackPhoneLabel}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8D2C5] bg-[#FBF2EA] text-sm tabular-nums text-[#4A1826] min-h-[46px]"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-sm font-semibold transition-colors min-h-[46px] disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              <span>{t.trackButton}</span>
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-5 rounded-2xl bg-[#FFF3F5] border border-[#F0B8C7] px-4 py-3 text-sm text-[#B31E43]">
            {error}
          </div>
        )}

        {order && (
          <div className="mt-8 satin-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E8D2C5]">
              <div>
                <p className="text-xs text-[#7C4D5A]">{t.confirmedOrderCode}</p>
                <h2 className="font-mono text-2xl font-bold text-[#4A1826] mt-0.5">
                  {order.orderCode}
                </h2>
                <p className="text-sm text-[#7C4D5A] mt-1">
                  {order.customerName} · {order.customerPhone}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-[#7C4D5A]">{t.bagTotal}</p>
                <p className="text-2xl font-semibold text-[#B31E43] tabular-nums">
                  {formatBDT(order.totalAmount)}
                </p>
                <p className="text-xs mt-1 font-medium text-[#2B6E52]">
                  {order.paymentStatus === 'verified'
                    ? lang === 'bn'
                      ? 'পেমেন্ট যাচাই সম্পন্ন'
                      : 'Payment Verified'
                    : order.paymentStatus === 'trx_submitted'
                    ? lang === 'bn'
                      ? `TrxID গৃহীত (${order.trxId})`
                      : `TrxID Received (${order.trxId})`
                    : order.paymentMethod === 'cod'
                    ? lang === 'bn'
                      ? 'ক্যাশ অন ডেলিভারি (বক্স হাতে পেয়ে পরিশোধ)'
                      : 'Cash on Delivery (Pay at Door)'
                    : lang === 'bn'
                    ? 'ম্যানুয়াল পেমেন্ট অপেক্ষমাণ'
                    : 'Awaiting Manual MFS Confirmation'}
                </p>
              </div>
            </div>

            {order.orderStatus === 'cancelled' ? (
              <div className="rounded-xl bg-[#FFF3F5] border border-[#F0B8C7] p-4 text-sm text-[#B31E43] font-medium">
                {lang === 'bn' ? 'এই অর্ডারটি বাতিল করা হয়েছে।' : 'This order has been cancelled.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {STEPS.map((st, idx) => {
                  const done = idx <= currentIdx;
                  return (
                    <div
                      key={st.key}
                      className={`rounded-2xl p-3.5 border ${
                        done
                          ? 'bg-[#F4E3D7] border-[#B31E43]/40 text-[#4A1826]'
                          : 'bg-[#FBF2EA] border-[#E8D2C5] text-[#7C4D5A]/65'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-[#B31E43] shrink-0" />
                        ) : (
                          <PackageCheck className="w-4 h-4 shrink-0 opacity-40" />
                        )}
                        <span>0{idx + 1}</span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium">
                        {lang === 'bn' ? st.bn : st.en}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-4 border-t border-[#E8D2C5] space-y-2 text-sm">
              {order.trackingCode && (
                <div className="mb-3 rounded-xl bg-[#FBF2EA] border border-[#E8D2C5] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8A4F14]">
                    {order.courierProvider ? `${order.courierProvider} Tracking` : 'Courier Tracking'}
                  </span>
                  <span className="font-mono font-bold text-[#4A1826]">{order.trackingCode}</span>
                </div>
              )}
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-2 text-[#4A1826]">
                  <span>
                    {item.productName} × {item.quantity}
                  </span>
                  <span className="tabular-nums font-medium">
                    {formatBDT(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              {Boolean(order.discountAmount && order.discountAmount > 0) && (
                <div className="flex justify-between gap-2 text-[#236348] font-medium">
                  <span>
                    {lang === 'bn' ? 'প্রোমো ডিসকাউন্ট' : 'Promo Discount'}
                    {order.couponCode ? ` (${order.couponCode})` : ''}
                  </span>
                  <span className="tabular-nums">-{formatBDT(order.discountAmount || 0)}</span>
                </div>
              )}
            </div>

            {order.events && order.events.length > 0 && (
              <div className="pt-4 border-t border-[#E8D2C5] space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8A4F14]">
                  {lang === 'bn' ? 'অর্ডার আপডেট টাইমলাইন' : 'Live Order Timeline'}
                </p>
                <div className="space-y-2">
                  {order.events.slice(0, 6).map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-start justify-between gap-3 text-xs text-[#5D303E]"
                    >
                      <span className="font-medium text-[#4A1826]">{ev.note}</span>
                      <span className="tabular-nums shrink-0 opacity-75">
                        {new Date(ev.createdAt).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <a
                href={buildWhatsAppOrderUrl({
                  whatsappNumber: settings?.whatsappNumber || '8801711000000',
                  orderCode: order.orderCode,
                  customerName: order.customerName,
                  customerPhone: order.customerPhone,
                  deliveryAddress: order.deliveryAddress,
                  totalAmount: order.totalAmount,
                  items: order.items,
                  lang,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B6E52] hover:bg-[#225841] text-[#FFF9F4] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === 'bn' ? 'প্রাইভেট হোয়াটসঅ্যাপ সহায়তা' : 'Message Private Care Team'}
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
