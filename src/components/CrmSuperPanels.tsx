import {
  Ban,
  Check,
  Copy,
  MessageCircle,
  Plus,
  Printer,
  ShieldAlert,
  Star,
  Tag,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { formatBDT } from '../i18n/translations';
import type {
  CheckoutDraft,
  Coupon,
  CrmAnalytics,
  CustomerProfile,
  Order,
  ProductReview,
} from '../types/store';

function escHtml(v: string): string {
  return String(v || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Opens a crisp 4x6 thermal-printer-ready PLAIN shipping label.
 * Strictly hides Shukher Dokan branding & product names — shows ONLY "Lifestyle Studio / Lifestyle Gift".
 */
export function printPlainDiscreetLabel(order: Order) {
  const win = window.open('', '_blank', 'width=440,height=640');
  if (!win) return;
  const codAmount =
    order.paymentStatus === 'verified' ? 'PAID (৳0 DUE)' : `COD COLLECT: ৳${order.totalAmount.toLocaleString('en-US')}`;
  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>Plain Label ${escHtml(order.orderCode)}</title>
<style>
  @page { size: 4in 6in; margin: 0.2in; }
  body { font-family: system-ui, -apple-system, sans-serif; color: #111; margin: 0; padding: 14px; }
  .box { border: 2px solid #111; border-radius: 8px; padding: 14px; }
  .row { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #111; padding-bottom: 10px; margin-bottom: 12px; }
  .sender { font-size: 15px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
  .tag { font-size: 11px; font-weight: 700; border: 1.5px solid #111; padding: 3px 8px; border-radius: 99px; }
  .lbl { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #555; margin-bottom: 3px; }
  .name { font-size: 19px; font-weight: 800; margin-bottom: 4px; }
  .phone { font-size: 16px; font-weight: 700; font-family: monospace; margin-bottom: 8px; }
  .addr { font-size: 14px; line-height: 1.45; margin-bottom: 12px; }
  .cod { background: #111; color: #fff; padding: 10px 12px; border-radius: 6px; font-size: 16px; font-weight: 800; text-align: center; letter-spacing: 0.03em; margin: 12px 0; }
  .meta { display: flex; justify-content: space-between; font-size: 12px; font-family: monospace; border-top: 1px dashed #666; padding-top: 10px; }
  .priv { margin-top: 10px; font-size: 11px; text-align: center; font-weight: 600; color: #333; }
</style>
</head>
<body>
  <div class="box">
    <div class="row">
      <div class="sender">LIFESTYLE STUDIO</div>
      <div class="tag">LIFESTYLE GIFT · FRAGILE</div>
    </div>
    <div class="lbl">Deliver To (${order.deliveryZone === 'dhaka' ? 'INSIDE DHAKA' : 'OUTSIDE DHAKA'})</div>
    <div class="name">${escHtml(order.customerName)}</div>
    <div class="phone">${escHtml(order.customerPhone)}</div>
    <div class="addr">${escHtml(order.deliveryAddress)}</div>
    ${order.discreetNote ? `<div class="lbl">Delivery Note</div><div class="addr">${escHtml(order.discreetNote)}</div>` : ''}
    <div class="cod">${escHtml(codAmount)}</div>
    <div class="meta">
      <span>REF: ${escHtml(order.orderCode)}</span>
      <span>${order.trackingCode ? `TRK: ${escHtml(order.trackingCode)}` : 'CONTENTS: LIFESTYLE GIFT'}</span>
    </div>
    <div class="priv">PRIVATE SEALED PARCEL · CALL RECIPIENT BEFORE HANDOVER</div>
  </div>
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`;
  win.document.open();
  win.document.write(html);
  win.document.close();
}

export function CrmAnalyticsStrip({ analytics }: { analytics: CrmAnalytics | null }) {
  if (!analytics) return null;
  const f = analytics.funnel30d;
  const maxStep = Math.max(1, f.pageViews, f.viewContent, f.addToCart, f.initiateCheckout, f.purchases);
  const steps = [
    { label: 'Page Views', val: f.pageViews },
    { label: 'Product Views', val: f.viewContent },
    { label: 'Add to Bag', val: f.addToCart },
    { label: 'Checkout Opened', val: f.initiateCheckout },
    { label: 'Orders Placed', val: f.purchases },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* 30-Day First-Party Conversion Funnel */}
      <div className="bg-white border border-[#EADCD9] rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#2A1B22] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#6D1D46]" />
            <span>30-Day Storefront Funnel (First-Party)</span>
          </h3>
          <span className="text-xs text-[#6C5761]">Ad-blocker immune</span>
        </div>
        <div className="space-y-3">
          {steps.map((s) => {
            const pct = Math.max(4, Math.round((s.val / maxStep) * 100));
            return (
              <div key={s.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#2A1B22]">{s.label}</span>
                  <span className="font-semibold tabular-nums text-[#6D1D46]">{s.val}</span>
                </div>
                <div className="h-2 rounded-full bg-[#FAF4EE] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6D1D46] to-[#B88358]"
                    style={{ width: `${s.val === 0 ? 2 : pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* UTM Attribution Leaderboard + Top Searches */}
      <div className="bg-white border border-[#EADCD9] rounded-2xl p-5 space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-[#2A1B22] mb-3">
            Campaign & Reel Attribution (Revenue)
          </h3>
          {analytics.utmBreakdown.length === 0 ? (
            <p className="text-xs text-[#6C5761]">
              Orders placed from UTM links (`?utm_source=ig&utm_campaign=reel05`) appear here automatically.
            </p>
          ) : (
            <div className="space-y-2">
              {analytics.utmBreakdown.slice(0, 5).map((u, idx) => (
                <div
                  key={`${u.source}-${u.campaign}-${idx}`}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-[#F3E8E6] last:border-0"
                >
                  <div className="truncate">
                    <span className="font-semibold text-[#2A1B22]">{u.source}</span>
                    <span className="text-[#6C5761]"> / {u.campaign}</span>
                  </div>
                  <div className="tabular-nums shrink-0 font-semibold text-[#6D1D46]">
                    {u.orders} ord · {formatBDT(u.revenue)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-[#EADCD9]">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6C5761] mb-2">
            Top Shopper Searches (30d)
          </h4>
          {analytics.topSearches.length === 0 ? (
            <p className="text-xs text-[#6C5761]">No searches logged yet.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {analytics.topSearches.map((s) => (
                <span
                  key={s.query}
                  className="px-2.5 py-1 rounded-full bg-[#FAF4EE] border border-[#EADCD9] text-xs font-medium text-[#2A1B22]"
                >
                  {s.query} <strong className="text-[#6D1D46]">({s.count})</strong>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Refill-Due Customers (Zero-CAC Repeat Revenue) */}
      {analytics.refillDueCustomers.length > 0 && (
        <div className="lg:col-span-2 bg-white border border-[#EADCD9] rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#2A1B22]">
            Refill-Due Repeat Buyers (Zero-CAC Retention)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analytics.refillDueCustomers.map((c) => {
              const waMsg = `Hello ${c.name}, hope you enjoyed your evening ritual from Shukher Dokan! Ready for a discreet plain-box refill? Order in 20 seconds at https://shukherdokan.com/`;
              return (
                <div
                  key={c.customerId}
                  className="rounded-xl border border-[#EADCD9] bg-[#FDF8F7] p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2A1B22] truncate">
                      {c.name} · <span className="font-mono text-xs">{c.phoneE164}</span>
                    </p>
                    <p className="text-xs text-[#6C5761] truncate">
                      {c.lastProductName} · {c.daysSinceOrder}d ago (cycle {c.refillCycleDays}d)
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/${c.phoneE164}?text=${encodeURIComponent(waMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2F6F4E] text-white text-xs font-semibold shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Refill Nudge</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function CrmDraftsPanel({
  drafts,
  onUpdateStatus,
}: {
  drafts: CheckoutDraft[];
  onUpdateStatus: (id: number, status: string) => void;
}) {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://shukherdokan.com';

  if (drafts.length === 0) {
    return (
      <div className="bg-white border border-[#EADCD9] rounded-2xl p-10 text-center text-sm text-[#6C5761]">
        No partial checkout drafts captured yet. Whenever a shopper enters their phone number in checkout and drops off, they appear here automatically.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {drafts.map((d) => {
        let items: Array<{ name?: string; quantity?: number; price?: number }> = [];
        try {
          items = JSON.parse(d.cartJson || '[]');
        } catch {
          items = [];
        }
        const restoreUrl = `${origin}/?restore=${encodeURIComponent(d.draftToken)}`;
        const waText =
          d.languageUsed === 'bn'
            ? `হ্যালো ${d.customerName || ''}, আপনার Lifestyle Gift ব্যাগটি এখনো রেডি আছে (${formatBDT(d.subtotal)})। ১ ক্লিকে আগের ব্যাগটি ফিরিয়ে আনুন: ${restoreUrl}`
            : `Hello ${d.customerName || ''}, your plain Lifestyle Gift bag (${formatBDT(d.subtotal)}) is still saved! Tap to finish in 1 click: ${restoreUrl}`;
        const digits = d.customerPhone.replace(/\D/g, '');
        const bdPhone = digits.startsWith('88') ? digits : `88${digits}`;

        return (
          <div
            key={d.id}
            className="bg-white border border-[#EADCD9] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-sm text-[#2A1B22]">
                  {d.customerName || 'Guest Shopper'}
                </span>
                <span className="font-mono text-xs text-[#6C5761]">{d.customerPhone}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                    d.recoveryStatus === 'recovered'
                      ? 'bg-[#EEF6F0] text-[#2F6F4E]'
                      : d.recoveryStatus === 'contacted'
                      ? 'bg-[#FFF5E6] text-[#B4690E]'
                      : 'bg-[#FDF2F4] text-[#B4233C]'
                  }`}
                >
                  {d.recoveryStatus}
                </span>
                {d.utmCampaign && (
                  <span className="text-[11px] text-[#6C5761]">UTM: {d.utmCampaign}</span>
                )}
              </div>
              <p className="text-xs text-[#6C5761]">
                {items.map((i) => `${i.name || 'Item'} ×${i.quantity || 1}`).join(', ') || 'Saved bag'} ·{' '}
                <strong className="text-[#6D1D46]">{formatBDT(d.subtotal)}</strong>
              </p>
              <p className="text-[11px] text-[#6C5761]">
                Updated {new Date(d.updatedAt).toLocaleString()}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={d.recoveryStatus}
                onChange={(e) => onUpdateStatus(d.id, e.target.value)}
                className="rounded-lg border border-[#EADCD9] bg-[#FDF8F7] px-2.5 py-1.5 text-xs font-medium text-[#2A1B22]"
              >
                <option value="open">Open</option>
                <option value="contacted">Contacted</option>
                <option value="recovered">Recovered</option>
                <option value="expired">Expired</option>
              </select>
              <a
                href={`https://wa.me/${bdPhone}?text=${encodeURIComponent(waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (d.recoveryStatus === 'open') onUpdateStatus(d.id, 'contacted');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2F6F4E] hover:bg-[#24593E] text-white text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send 1-Tap Restore WA</span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CrmCustomersPanel({
  customers,
  onUpdateCustomer,
}: {
  customers: CustomerProfile[];
  onUpdateCustomer: (id: number, patch: { isBlocked?: boolean; notes?: string }) => void;
}) {
  const [search, setSearch] = useState('');
  const [segment, setSegment] = useState('all');

  const filtered = customers.filter((c) => {
    if (segment !== 'all' && c.rfmSegment !== segment) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return c.name.toLowerCase().includes(q) || c.phoneE164.includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-white border border-[#EADCD9] p-1.5 rounded-xl">
          {['all', 'vip', 'repeat', 'new', 'high_risk', 'blocked'].map((seg) => (
            <button
              key={seg}
              type="button"
              onClick={() => setSegment(seg)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium uppercase ${
                segment === seg ? 'bg-[#6D1D46] text-white' : 'text-[#6C5761] hover:bg-[#FAF4EE]'
              }`}
            >
              {seg.replace('_', ' ')}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or 8801..."
          className="px-3.5 py-2 rounded-xl border border-[#EADCD9] bg-white text-xs text-[#2A1B22] w-60"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#EADCD9] rounded-2xl p-10 text-center text-sm text-[#6C5761]">
          No customer profiles match this filter yet. Every web order automatically builds a Customer 360° profile here.
        </div>
      ) : (
        <div className="bg-white border border-[#EADCD9] rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FDF8F7] text-xs text-[#6C5761] border-b border-[#EADCD9]">
              <tr>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Segment</th>
                <th className="px-4 py-3 font-medium text-center">Orders (Del / Can)</th>
                <th className="px-4 py-3 font-medium text-right">LTV</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3E8E6]">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#FDF8F7]">
                  <td className="px-5 py-3">
                    <div className="font-semibold text-[#2A1B22]">{c.name || 'Customer'}</div>
                    <div className="font-mono text-xs text-[#6C5761]">{c.phoneE164}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                        c.rfmSegment === 'vip'
                          ? 'bg-[#EEF6F0] text-[#2F6F4E]'
                          : c.rfmSegment === 'blocked' || c.rfmSegment === 'high_risk'
                          ? 'bg-[#FDF2F4] text-[#B4233C]'
                          : 'bg-[#FAF4EE] text-[#6D1D46]'
                      }`}
                    >
                      {c.rfmSegment.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    <strong>{c.totalOrders}</strong>{' '}
                    <span className="text-xs text-[#6C5761]">
                      ({c.deliveredOrders}✓ / {c.cancelledOrders}✕)
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#2A1B22]">
                    {formatBDT(c.totalSpent)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onUpdateCustomer(c.id, { isBlocked: !c.isBlocked })}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${
                        c.isBlocked
                          ? 'border-[#CBE2D2] text-[#2F6F4E] hover:bg-[#EEF6F0]'
                          : 'border-[#F0C2CB] text-[#B4233C] hover:bg-[#FDF2F4]'
                      }`}
                    >
                      <Ban className="w-3 h-3" />
                      <span>{c.isBlocked ? 'Unblock' : 'Block COD'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function CrmCouponsPanel({
  coupons,
  onCreateCoupon,
  onToggleCoupon,
  onDeleteCoupon,
}: {
  coupons: Coupon[];
  onCreateCoupon: (payload: {
    code: string;
    type: 'percent' | 'fixed' | 'free_shipping';
    value: number;
    minSubtotal: number;
    usageLimit: number;
    perCustomerLimit: number;
    campaignTag: string;
  }) => Promise<void>;
  onToggleCoupon: (id: number, isActive: boolean) => void;
  onDeleteCoupon: (id: number) => void;
}) {
  const [code, setCode] = useState('');
  const [type, setType] = useState<'fixed' | 'percent' | 'free_shipping'>('fixed');
  const [value, setValue] = useState('150');
  const [minSubtotal, setMinSubtotal] = useState('1200');
  const [usageLimit, setUsageLimit] = useState('100');
  const [campaignTag, setCampaignTag] = useState('');
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setSaving(true);
    try {
      await onCreateCoupon({
        code: code.trim().toUpperCase(),
        type,
        value: Number(value || 0),
        minSubtotal: Number(minSubtotal || 0),
        usageLimit: Number(usageLimit || 0),
        perCustomerLimit: 1,
        campaignTag,
      });
      setCode('');
      setCampaignTag('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#EADCD9] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] font-bold text-[#6C5761] mb-1">Code *</label>
          <input
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="USHNOTA150"
            className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-xs font-mono uppercase"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#6C5761] mb-1">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'fixed' | 'percent' | 'free_shipping')}
            className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-xs"
          >
            <option value="fixed">Fixed ৳ Off</option>
            <option value="percent">% Percent Off</option>
            <option value="free_shipping">Free Delivery</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#6C5761] mb-1">Value</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={type === 'free_shipping'}
            className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-xs tabular-nums"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#6C5761] mb-1">Min Order (৳)</label>
          <input
            type="number"
            value={minSubtotal}
            onChange={(e) => setMinSubtotal(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-xs tabular-nums"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#6C5761] mb-1">Campaign Tag</label>
          <input
            value={campaignTag}
            onChange={(e) => setCampaignTag(e.target.value)}
            placeholder="reel05 / vip"
            className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-xs"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#6D1D46] hover:bg-[#541535] text-white text-xs font-semibold h-[34px]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Create Code</span>
        </button>
      </form>

      <div className="bg-white border border-[#EADCD9] rounded-2xl overflow-hidden">
        {coupons.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#6C5761]">
            No promo codes created yet. Create one above to generate shareable auto-apply links (`?code=...`).
          </div>
        ) : (
          <div className="divide-y divide-[#F3E8E6]">
            {coupons.map((c) => {
              const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://shukherdokan.com'}/?code=${c.code}${c.campaignTag ? `&utm_campaign=${encodeURIComponent(c.campaignTag)}` : ''}`;
              return (
                <div
                  key={c.id}
                  className="p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#6D1D46]" />
                      <span className="font-mono font-bold text-sm text-[#2A1B22]">{c.code}</span>
                      <span className="text-xs font-semibold text-[#2F6F4E]">
                        {c.type === 'free_shipping'
                          ? 'Free Delivery'
                          : c.type === 'percent'
                          ? `${c.value}% OFF`
                          : `${formatBDT(c.value)} OFF`}
                      </span>
                      {c.campaignTag && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FAF4EE] text-[11px] text-[#6C5761]">
                          {c.campaignTag}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6C5761] tabular-nums">
                      Min {formatBDT(c.minSubtotal)} · Used {c.usedCount}
                      {c.usageLimit > 0 ? ` / ${c.usageLimit}` : ' (∞)'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(shareUrl).catch(() => {});
                        setCopiedId(c.id);
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#EADCD9] text-xs font-medium text-[#2A1B22] hover:bg-[#FAF4EE]"
                    >
                      {copiedId === c.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2F6F4E]" />
                          <span>Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleCoupon(c.id, !c.isActive)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        c.isActive
                          ? 'bg-[#EEF6F0] text-[#2F6F4E]'
                          : 'bg-[#FAF4EE] text-[#6C5761]'
                      }`}
                    >
                      {c.isActive ? 'Active' : 'Paused'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCoupon(c.id)}
                      className="p-1.5 rounded-lg border border-[#EADCD9] text-[#6C5761] hover:text-[#B4233C]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function CrmReviewsPanel({
  reviews,
  onModerate,
}: {
  reviews: ProductReview[];
  onModerate: (id: number, approve: boolean) => void;
}) {
  if (reviews.length === 0) {
    return (
      <div className="bg-white border border-[#EADCD9] rounded-2xl p-10 text-center text-sm text-[#6C5761]">
        No customer reviews submitted yet. Shoppers can post anonymous verified reviews from any product page.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {reviews.map((r) => (
        <div
          key={r.id}
          className="bg-white border border-[#EADCD9] rounded-2xl p-5 flex flex-wrap items-start justify-between gap-4"
        >
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#B88358] text-[#B88358]" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#2A1B22]">{r.displayAlias}</span>
              <span className="text-xs text-[#6C5761]">· {r.productName}</span>
              {r.isVerified && (
                <span className="px-2 py-0.5 rounded-full bg-[#EEF6F0] text-[#2F6F4E] text-[10.5px] font-bold">
                  ✓ Verified Order {r.orderCode}
                </span>
              )}
            </div>
            <p className="text-sm text-[#2A1B22] leading-relaxed">“{r.body}”</p>
          </div>
          <button
            type="button"
            onClick={() => onModerate(r.id, !r.isApproved)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 ${
              r.isApproved
                ? 'bg-[#EEF6F0] text-[#2F6F4E] border border-[#CBE2D2]'
                : 'bg-[#6D1D46] text-white hover:bg-[#541535]'
            }`}
          >
            {r.isApproved ? 'Published (Hide)' : 'Approve & Publish'}
          </button>
        </div>
      ))}
    </div>
  );
}

export function OrderRiskAndActionBadges({
  order,
  onSaveTracking,
}: {
  order: Order;
  onSaveTracking: (orderId: number, courierProvider: string, trackingCode: string) => void;
}) {
  const [courier, setCourier] = useState(order.courierProvider || 'steadfast');
  const [tracking, setTracking] = useState(order.trackingCode || '');
  const [showTimeline, setShowTimeline] = useState(false);

  let reasons: string[] = [];
  try {
    reasons = JSON.parse(order.riskReasons || '[]');
  } catch {
    reasons = [];
  }

  return (
    <div className="pt-3 border-t border-[#F3E8E6] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold uppercase ${
              order.riskLevel === 'high'
                ? 'bg-[#FDF2F4] text-[#B4233C]'
                : order.riskLevel === 'medium'
                ? 'bg-[#FFF5E6] text-[#B4690E]'
                : 'bg-[#EEF6F0] text-[#2F6F4E]'
            }`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>{order.riskLevel || 'low'} risk</span>
          </span>
          {order.couponCode && (
            <span className="px-2 py-0.5 rounded-full bg-[#EEF6F0] text-[#2F6F4E] font-mono font-semibold">
              {order.couponCode} (-{formatBDT(order.discountAmount || 0)})
            </span>
          )}
          {order.utmSource && (
            <span className="px-2 py-0.5 rounded-full bg-[#FAF4EE] text-[#6C5761]">
              {order.utmSource}
              {order.utmCampaign ? ` / ${order.utmCampaign}` : ''}
            </span>
          )}
          {reasons.length > 0 && (
            <span className="text-[#B4233C] font-medium">· {reasons.join('; ')}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => printPlainDiscreetLabel(order)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] hover:bg-[#FAF4EE] text-xs font-semibold text-[#2A1B22]"
          >
            <Printer className="w-3.5 h-3.5 text-[#6D1D46]" />
            <span>Plain 4×6 Label</span>
          </button>
          {order.events && order.events.length > 0 && (
            <button
              type="button"
              onClick={() => setShowTimeline((v) => !v)}
              className="text-xs font-semibold text-[#6D1D46] hover:underline"
            >
              {showTimeline ? 'Hide Log' : `Audit Log (${order.events.length})`}
            </button>
          )}
        </div>
      </div>

      {/* Courier Tracking Input (Ready for Manual or Future Auto Steadfast/Pathao Sync) */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={courier}
          onChange={(e) => setCourier(e.target.value)}
          className="rounded-lg border border-[#EADCD9] bg-[#FDF8F7] px-2.5 py-1.5 text-xs text-[#2A1B22]"
        >
          <option value="steadfast">Steadfast</option>
          <option value="pathao">Pathao</option>
          <option value="redx">RedX</option>
          <option value="inhouse">Dhaka Rider</option>
        </select>
        <input
          type="text"
          value={tracking}
          onChange={(e) => setTracking(e.target.value)}
          placeholder="Paste courier tracking / consignment ID..."
          className="flex-1 min-w-[200px] rounded-lg border border-[#EADCD9] bg-[#FDF8F7] px-3 py-1.5 text-xs font-mono text-[#2A1B22]"
        />
        <button
          type="button"
          onClick={() => onSaveTracking(order.id, courier, tracking)}
          className="px-3 py-1.5 rounded-lg bg-[#421422] hover:bg-[#6D1D46] text-white text-xs font-semibold"
        >
          Save Tracking
        </button>
      </div>

      {showTimeline && order.events && (
        <div className="rounded-xl bg-[#FAF4EE] border border-[#EADCD9] p-3 space-y-1.5">
          {order.events.map((ev) => (
            <div key={ev.id} className="flex items-start justify-between gap-3 text-[11.5px]">
              <span className="text-[#2A1B22]">
                <strong className="uppercase text-[#6D1D46]">{ev.eventType}</strong> · {ev.note}{' '}
                <span className="text-[#6C5761]">({ev.actor})</span>
              </span>
              <span className="tabular-nums text-[#6C5761] shrink-0">
                {new Date(ev.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
