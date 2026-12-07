import {
  ArrowLeft,
  Check,
  Clock,
  Download,
  Edit3,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShoppingCart,
  Star,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { formatBDT } from '../i18n/translations';
import {
  normalizeCategory,
  parseHighlights,
  type CheckoutDraft,
  type Coupon,
  type CrmAnalytics,
  type CrmMetrics,
  type CustomerProfile,
  type Order,
  type Product,
  type ProductReview,
  type StoreSettings,
} from '../types/store';
import { BrandLogo } from './BrandLogo';
import {
  CrmAnalyticsStrip,
  CrmCouponsPanel,
  CrmCustomersPanel,
  CrmDraftsPanel,
  CrmReviewsPanel,
  OrderRiskAndActionBadges,
} from './CrmSuperPanels';
import { ResilientImage } from './ResilientImage';

const CRM_TOKEN_KEY = 'sd_crm_admin_token';

interface AdminSessionUser {
  email: string;
  name: string;
  role: string;
}

interface WebsiteCrmViewProps {
  onExitCrm: () => void;
  onStorefrontDataChanged: () => void;
}

type CrmTab =
  | 'overview'
  | 'orders'
  | 'drafts'
  | 'customers'
  | 'coupons'
  | 'reviews'
  | 'products'
  | 'settings';

const PRESET_IMAGES = [
  {
    label: 'Clove Endurance Elixir',
    url: '/src/assets/images/ritual_endurance_elixir.webp',
  },
  {
    label: 'Crimson Rose Her Craving Drops',
    url: '/src/assets/images/ritual_her_craving_drops.webp',
  },
  {
    label: 'South Asian Cacao Romance',
    url: '/src/assets/images/ritual_cacao_couple_southasian.webp',
  },
  {
    label: 'Crimson Silk Fantasy Kit',
    url: '/src/assets/images/ritual_fantasy_silk_kit.webp',
  },
  {
    label: 'Warm Edible Honey Silk',
    url: '/src/assets/images/ritual_edible_honey_silk.webp',
  },
  {
    label: 'Glowing Jasmine Neck Elixir',
    url: '/src/assets/images/ritual_jasmine_neck_1796469282769.webp',
  },
  {
    label: 'Golden Shilajit Honey Ritual',
    url: '/src/assets/images/ritual_shilajit_gold_1796469284227.webp',
  },
  {
    label: 'Jasmine & Sandalwood Silk Elixir',
    url: '/src/assets/images/ritual_jasmine_elixir_silk.webp',
  },
  {
    label: 'His Stamina & Her Craving Duo',
    url: '/src/assets/images/ritual_couple_power_duo.webp',
  },
  {
    label: 'Silk Evening Gift Box',
    url: '/src/assets/images/ritual_evening_giftbox_1796469283288.webp',
  },
];

interface ProductFormState {
  id?: number;
  name: string;
  slug: string;
  category: 'last-longer' | 'her-craving' | 'foreplay-touch' | 'fantasy-nights';
  price: string;
  compareAtPrice: string;
  costPrice: string;
  refillCycleDays: string;
  stock: string;
  imageUrl: string;
  moodTagEn: string;
  moodTagBn: string;
  subtitleEn: string;
  subtitleBn: string;
  highlightsEnText: string;
  highlightsBnText: string;
  descriptionEn: string;
  descriptionBn: string;
  ingredientsEn: string;
  ingredientsBn: string;
  usageEn: string;
  usageBn: string;
  isFeatured: boolean;
  isActive: boolean;
}

const EMPTY_FORM: ProductFormState = {
  name: '',
  slug: '',
  category: 'last-longer',
  price: '1650',
  compareAtPrice: '',
  costPrice: '0',
  refillCycleDays: '35',
  stock: '20',
  imageUrl: PRESET_IMAGES[0].url,
  moodTagEn: 'Evening Ritual',
  moodTagBn: 'সন্ধ্যার প্রশান্তি',
  subtitleEn: '',
  subtitleBn: '',
  highlightsEnText: '',
  highlightsBnText: '',
  descriptionEn: '',
  descriptionBn: '',
  ingredientsEn: '',
  ingredientsBn: '',
  usageEn: '',
  usageBn: '',
  isFeatured: false,
  isActive: true,
};

function formatCustomerWhatsAppReminder(
  order: Order,
  settings: StoreSettings | null
): string {
  const digits = order.customerPhone.replace(/[^\d]/g, '');
  const bdPhone = digits.startsWith('88')
    ? digits
    : digits.startsWith('0')
    ? `88${digits}`
    : `880${digits}`;
  const bkash = settings?.bkashNumber || '01711-000000';
  const nagad = settings?.nagadNumber || '01711-000000';
  const msg =
    order.languageUsed === 'bn'
      ? `আসসালামু আলাইকুম ${order.customerName}, Shukher Dokan থেকে বলছি। আপনার অর্ডার ${order.orderCode} (মোট ${formatBDT(order.totalAmount)}) আমরা রিসিভ করেছি।\n\nঅর্ডারটি কনফার্ম করতে অনুগ্রহ করে বিকাশ (${bkash}) অথবা নগদ (${nagad}) নম্বরে Send Money করে TrxID পাঠিয়ে দিন। আপনার পার্সেল ১০০% প্লেইন গোপনীয় বক্সে পাঠানো হবে।`
      : `Hello ${order.customerName} from Shukher Dokan! We received your order ${order.orderCode} (Total ${formatBDT(order.totalAmount)}).\n\nTo confirm dispatch, please Send Money to bKash (${bkash}) or Nagad (${nagad}) and share the TrxID here. Your order will ship in a 100% plain discreet parcel.`;
  return `https://wa.me/${bdPhone}?text=${encodeURIComponent(msg)}`;
}

export function WebsiteCrmView({
  onExitCrm,
  onStorefrontDataChanged,
}: WebsiteCrmViewProps) {
  const [adminUser, setAdminUser] = useState<AdminSessionUser | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<CrmTab>('overview');
  const [loading, setLoading] = useState(false);
  const [crmError, setCrmError] = useState('');
  const [toast, setToast] = useState('');

  const [metrics, setMetrics] = useState<CrmMetrics | null>(null);
  const [analytics, setAnalytics] = useState<CrmAnalytics | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<CustomerProfile[]>([]);
  const [drafts, setDrafts] = useState<CheckoutDraft[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  // Filters & modals
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [orderRiskFilter, setOrderRiskFilter] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [formState, setFormState] = useState<ProductFormState>(EMPTY_FORM);
  const [savingProduct, setSavingProduct] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  useEffect(() => {
    let active = true;
    const savedToken = (() => {
      try {
        return window.localStorage.getItem(CRM_TOKEN_KEY);
      } catch {
        return null;
      }
    })();

    fetch('/api/crm/session', {
      credentials: 'include',
      headers: savedToken ? { Authorization: `Bearer ${savedToken}` } : {},
    })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          try {
            window.localStorage.removeItem(CRM_TOKEN_KEY);
          } catch {
            // ignore
          }
          setAuthReady(true);
          return;
        }
        const data = await res.json();
        if (data?.user) {
          setAuthToken(savedToken || 'cookie-session');
          setAdminUser(data.user);
        }
        setAuthReady(true);
      })
      .catch(() => {
        if (active) setAuthReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const authFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (authToken && authToken !== 'cookie-session') {
        headers.Authorization = `Bearer ${authToken}`;
      }
      if (init?.headers && !(init.headers instanceof Headers) && !Array.isArray(init.headers)) {
        Object.assign(headers, init.headers);
      }
      return fetch(url, {
        ...init,
        credentials: 'include',
        headers,
      });
    },
    [authToken]
  );

  const loadCrmData = useCallback(async () => {
    if (!authToken) return;
    setLoading(true);
    setCrmError('');
    try {
      const res = await authFetch('/api/crm/overview');
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setAuthToken(null);
          setAdminUser(null);
          try {
            window.localStorage.removeItem(CRM_TOKEN_KEY);
          } catch {
            // ignore
          }
        }
        setCrmError(data.error || 'Failed to load CRM workspace.');
        return;
      }
      setMetrics(data.metrics);
      setAnalytics(data.analytics || null);
      setProducts(data.products || []);
      setOrders(data.orders || []);
      setCustomers(data.customers || []);
      setDrafts(data.drafts || []);
      setCoupons(data.coupons || []);
      setReviews(data.reviews || []);
      setSettings(data.settings || null);
    } catch {
      setCrmError('Unable to reach Website CRM server.');
    } finally {
      setLoading(false);
    }
  }, [authToken, authFetch]);

  useEffect(() => {
    if (authToken) {
      loadCrmData();
    }
  }, [authToken, loadCrmData]);

  const handleAdminSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/crm/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid admin email or password.');
        return;
      }
      try {
        window.localStorage.setItem(CRM_TOKEN_KEY, data.token);
      } catch {
        // ignore
      }
      setAuthToken(data.token);
      setAdminUser(data.user);
      setLoginPassword('');
    } catch {
      setAuthError('Unable to reach server. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await fetch('/api/crm/logout', { method: 'POST', credentials: 'include' });
      window.localStorage.removeItem(CRM_TOKEN_KEY);
    } catch {
      // ignore
    }
    setAuthToken(null);
    setAdminUser(null);
    setMetrics(null);
    setAnalytics(null);
    setProducts([]);
    setOrders([]);
    setCustomers([]);
    setDrafts([]);
    setCoupons([]);
    setReviews([]);
  };

  const handleQuickStock = async (productId: number, delta: number) => {
    // Optimistic update
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
    try {
      const res = await authFetch(`/api/crm/products/${productId}/stock`, {
        method: 'POST',
        body: JSON.stringify({ delta }),
      });
      if (!res.ok) {
        await loadCrmData();
        return;
      }
      const updated = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
      onStorefrontDataChanged();
      showToast(`Updated stock for ${updated.name} (${updated.stock})`);
    } catch {
      await loadCrmData();
    }
  };

  const openNewProductModal = () => {
    setFormState(EMPTY_FORM);
    setEditorOpen(true);
  };

  const openEditProductModal = (product: Product) => {
    setFormState({
      id: product.id,
      name: product.name,
      slug: product.slug,
      category: normalizeCategory(product.category),
      price: String(product.price),
      compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : '',
      costPrice: String(product.costPrice ?? 0),
      refillCycleDays: String(product.refillCycleDays ?? 35),
      stock: String(product.stock),
      imageUrl: product.imageUrl,
      moodTagEn: product.moodTagEn,
      moodTagBn: product.moodTagBn,
      subtitleEn: product.subtitleEn,
      subtitleBn: product.subtitleBn,
      highlightsEnText: parseHighlights(product.highlightsEn).join('\n'),
      highlightsBnText: parseHighlights(product.highlightsBn).join('\n'),
      descriptionEn: product.descriptionEn,
      descriptionBn: product.descriptionBn,
      ingredientsEn: product.ingredientsEn,
      ingredientsBn: product.ingredientsBn,
      usageEn: product.usageEn,
      usageBn: product.usageBn,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
    });
    setEditorOpen(true);
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    setCrmError('');
    try {
      const payload = {
        name: formState.name,
        slug: formState.slug,
        category: formState.category,
        price: Number(formState.price),
        compareAtPrice: formState.compareAtPrice
          ? Number(formState.compareAtPrice)
          : null,
        costPrice: Number(formState.costPrice || 0),
        refillCycleDays: Number(formState.refillCycleDays || 35),
        stock: Number(formState.stock),
        imageUrl: formState.imageUrl,
        moodTagEn: formState.moodTagEn,
        moodTagBn: formState.moodTagBn,
        subtitleEn: formState.subtitleEn,
        subtitleBn: formState.subtitleBn,
        highlightsEn: formState.highlightsEnText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        highlightsBn: formState.highlightsBnText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        descriptionEn: formState.descriptionEn,
        descriptionBn: formState.descriptionBn,
        ingredientsEn: formState.ingredientsEn,
        ingredientsBn: formState.ingredientsBn,
        usageEn: formState.usageEn,
        usageBn: formState.usageBn,
        isFeatured: formState.isFeatured,
        isActive: formState.isActive,
      };

      const url = formState.id
        ? `/api/crm/products/${formState.id}`
        : '/api/crm/products';
      const method = formState.id ? 'PATCH' : 'POST';
      const res = await authFetch(url, {
        method,
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setCrmError(data.error || 'Could not save product.');
        return;
      }
      setEditorOpen(false);
      await loadCrmData();
      onStorefrontDataChanged();
      showToast(formState.id ? 'Product updated.' : 'New product published.');
    } catch {
      setCrmError('Failed to save product.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      const res = await authFetch(`/api/crm/products/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) return;
      setConfirmDeleteId(null);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      onStorefrontDataChanged();
      showToast('Product removed.');
    } catch {
      setCrmError('Failed to remove product.');
    }
  };

  const handleUpdateOrder = async (
    orderId: number,
    patch: {
      orderStatus?: string;
      paymentStatus?: string;
      courierProvider?: string;
      trackingCode?: string;
      internalNotes?: string;
    }
  ) => {
    try {
      const res = await authFetch(`/api/crm/orders/${orderId}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      if (!res.ok) return;
      await loadCrmData();
      onStorefrontDataChanged();
      showToast('Order updated.');
    } catch {
      setCrmError('Failed to update order.');
    }
  };

  const handleUpdateCustomer = async (
    id: number,
    patch: { isBlocked?: boolean; notes?: string }
  ) => {
    try {
      const res = await authFetch(`/api/crm/customers/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      if (!res.ok) return;
      await loadCrmData();
      showToast('Customer profile updated.');
    } catch {
      setCrmError('Failed to update customer.');
    }
  };

  const handleUpdateDraft = async (id: number, recoveryStatus: string) => {
    try {
      const res = await authFetch(`/api/crm/drafts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ recoveryStatus }),
      });
      if (!res.ok) return;
      await loadCrmData();
      showToast('Recovery draft status updated.');
    } catch {
      setCrmError('Failed to update draft.');
    }
  };

  const handleCreateCoupon = async (payload: {
    code: string;
    type: 'percent' | 'fixed' | 'free_shipping';
    value: number;
    minSubtotal: number;
    usageLimit: number;
    perCustomerLimit: number;
    campaignTag: string;
  }) => {
    const res = await authFetch('/api/crm/coupons', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setCrmError(data.error || 'Could not create coupon.');
      return;
    }
    await loadCrmData();
    showToast(`Promo code ${data.code} created.`);
  };

  const handleToggleCoupon = async (id: number, isActive: boolean) => {
    await authFetch(`/api/crm/coupons/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive }),
    });
    await loadCrmData();
    showToast(isActive ? 'Coupon activated.' : 'Coupon paused.');
  };

  const handleDeleteCoupon = async (id: number) => {
    await authFetch(`/api/crm/coupons/${id}`, { method: 'DELETE' });
    await loadCrmData();
    showToast('Coupon removed.');
  };

  const handleModerateReview = async (id: number, isApproved: boolean) => {
    await authFetch(`/api/crm/reviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isApproved }),
    });
    await loadCrmData();
    onStorefrontDataChanged();
    showToast(isApproved ? 'Review published to product page.' : 'Review hidden.');
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await authFetch('/api/crm/settings', {
        method: 'PATCH',
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setCrmError(data.error || 'Failed to save settings.');
        return;
      }
      setSettings(data);
      onStorefrontDataChanged();
      showToast('Store & MFS settings saved live.');
    } catch {
      setCrmError('Failed to update settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitleBn.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (orderStatusFilter !== 'all' && o.orderStatus !== orderStatusFilter) return false;
      if (orderRiskFilter !== 'all' && (o.riskLevel || 'low') !== orderRiskFilter) return false;
      if (orderSearch.trim()) {
        const q = orderSearch.trim().toLowerCase();
        return (
          o.orderCode.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerPhone.includes(q) ||
          (o.trackingCode || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, orderStatusFilter, orderRiskFilter, orderSearch]);

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#FAF4EE] flex items-center justify-center p-6">
        <p className="text-sm text-[#6C5761]">Preparing Website CRM...</p>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen golden-silk-canvas flex items-center justify-center p-4">
        <div className="w-full max-w-md satin-card rounded-[28px] p-7 sm:p-8 space-y-6">
          <div className="space-y-2">
            <BrandLogo variant="emblem" className="h-10 w-auto" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#8A4F14]">
              Shukher Dokan · Supabase CRM
            </p>
            <h1 className="font-editorial text-3xl font-bold text-[#421422]">
              Store Owner Console
            </h1>
            <p className="text-sm text-[#5D303E] leading-relaxed">
              Sign in with your admin email and password to manage Supabase inventory,
              verify COD / bKash / Nagad orders, and update store settings.
            </p>
          </div>

          {authError && (
            <div className="rounded-xl bg-[#FFF3F5] border border-[#F0B8C7] px-4 py-3 text-xs font-semibold text-[#B31E43]">
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminSignIn} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#421422] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-sm text-[#421422] focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43] min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#421422] mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-sm text-[#421422] focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43] min-h-[44px]"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-sm font-semibold transition-colors min-h-[48px] disabled:opacity-55 shadow-[0_12px_26px_-10px_rgba(179,30,67,0.5)]"
            >
              <Lock className="w-4 h-4" />
              <span>{loggingIn ? 'Signing in...' : 'Sign In to CRM'}</span>
            </button>
          </form>

          <button
            type="button"
            onClick={onExitCrm}
            className="w-full inline-flex items-center justify-center gap-2 py-2 text-sm font-medium text-[#5D303E] hover:text-[#421422] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shukher Dokan Storefront</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF4EE] flex flex-col lg:flex-row">
      {/* Left Workspace Sidebar */}
      <aside className="lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-[#EADCD9] flex flex-col shrink-0">
        <div className="px-6 py-5 border-b border-[#EADCD9] flex items-center justify-between">
          <div>
            <p className="font-editorial text-2xl font-semibold text-[#2A1B22]">
              Shukher Dokan
            </p>
            <p className="text-xs text-[#6C5761]">Website CRM</p>
          </div>
          <button
            type="button"
            onClick={onExitCrm}
            title="Return to Storefront"
            className="p-2 rounded-lg hover:bg-[#F6ECEA] text-[#6C5761]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {(
            [
              ['overview', 'Overview & Funnel', LayoutDashboard, 0],
              ['orders', 'Orders & Risk', ShoppingCart, metrics?.pendingOrdersCount ?? 0],
              ['drafts', 'Abandoned Carts', Clock, metrics?.openDraftsCount ?? 0],
              ['customers', 'Customers 360°', Users, 0],
              ['coupons', 'Promo Codes', Tag, 0],
              ['reviews', 'Reviews', Star, metrics?.pendingReviewsCount ?? 0],
              ['products', 'Catalog & COGS', Package, 0],
              ['settings', 'Store Settings', Settings, 0],
            ] as const
          ).map(([key, label, Icon, badge]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === key
                  ? 'bg-[#6D1D46] text-white'
                  : 'text-[#6C5761] hover:bg-[#FAF4EE] hover:text-[#2A1B22]'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </span>
              {badge > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums ${
                    tab === key ? 'bg-white/20 text-white' : 'bg-[#FDF2F4] text-[#B4233C]'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block mt-auto p-4 border-t border-[#EADCD9] space-y-2">
          <p className="text-xs font-medium text-[#2A1B22] truncate">
            {adminUser.email}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExitCrm}
              className="flex-1 px-3 py-2 rounded-lg border border-[#EADCD9] text-xs font-medium text-[#2A1B22] hover:bg-[#FAF4EE]"
            >
              Storefront
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign out"
              className="p-2 rounded-lg border border-[#EADCD9] text-[#6C5761] hover:text-[#B4233C] hover:bg-[#FDF2F4]"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main CRM Viewport */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="bg-white border-b border-[#EADCD9] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="text-sm text-[#6C5761] flex items-center gap-2 truncate">
            <span>Website CRM</span>
            <span>/</span>
            <span className="font-semibold text-[#2A1B22] capitalize">{tab}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={loadCrmData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] hover:bg-[#F6ECEA] text-xs font-medium text-[#2A1B22] whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync</span>
            </button>
            <button
              type="button"
              onClick={openNewProductModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6D1D46] hover:bg-[#541535] text-white text-xs font-semibold whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>
          </div>
        </header>

        <div className="p-5 sm:p-8 max-w-[1240px] w-full space-y-6">
          {toast && (
            <div className="rounded-xl bg-[#EEF6F0] border border-[#CBE2D2] px-4 py-2.5 text-sm font-medium text-[#2F6F4E] flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}

          {crmError && (
            <div className="rounded-xl bg-[#FDF2F4] border border-[#F0C2CB] px-4 py-3 text-sm text-[#B4233C]">
              {crmError}
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#EADCD9] rounded-2xl p-5">
                  <p className="text-xs text-[#6C5761]">Gross & Est. Net Profit</p>
                  <p className="mt-2 text-2xl font-semibold text-[#2A1B22] tabular-nums">
                    {formatBDT(metrics?.totalRevenue ?? 0)}
                  </p>
                  <p className="mt-1 text-xs text-[#2F6F4E] tabular-nums">
                    Net (less COGS): {formatBDT(metrics?.estimatedNetProfit ?? 0)}
                  </p>
                </div>

                <div className="bg-white border border-[#EADCD9] rounded-2xl p-5">
                  <p className="text-xs text-[#6C5761]">Orders & Risk Shield</p>
                  <p className="mt-2 text-2xl font-semibold text-[#2A1B22] tabular-nums">
                    {metrics?.totalOrders ?? 0}
                  </p>
                  <p className="mt-1 text-xs text-[#B4690E] tabular-nums">
                    Pending: {metrics?.pendingOrdersCount ?? 0} · High Risk:{' '}
                    {metrics?.highRiskOrdersCount ?? 0}
                  </p>
                </div>

                <div className="bg-white border border-[#EADCD9] rounded-2xl p-5">
                  <p className="text-xs text-[#6C5761]">Customers & Recovery</p>
                  <p className="mt-2 text-2xl font-semibold text-[#6D1D46] tabular-nums">
                    {metrics?.totalCustomers ?? 0} Buyers
                  </p>
                  <p className="mt-1 text-xs text-[#6C5761] tabular-nums">
                    Repeat: {metrics?.repeatCustomers ?? 0} · Open Carts:{' '}
                    {metrics?.openDraftsCount ?? 0}
                  </p>
                </div>

                <div className="bg-white border border-[#EADCD9] rounded-2xl p-5">
                  <p className="text-xs text-[#6C5761]">Catalog & Low Stock</p>
                  <p className="mt-2 text-2xl font-semibold text-[#2A1B22] tabular-nums">
                    {metrics?.totalProducts ?? products.length} SKUs
                  </p>
                  <p className="mt-1 text-xs text-[#B4233C] tabular-nums">
                    Low stock: {metrics?.lowStockCount ?? 0} · Pending Reviews:{' '}
                    {metrics?.pendingReviewsCount ?? 0}
                  </p>
                </div>
              </div>

              <CrmAnalyticsStrip analytics={analytics} />

              <div className="bg-white border border-[#EADCD9] rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#EADCD9] flex items-center justify-between">
                  <h2 className="font-sans text-sm font-semibold text-[#2A1B22]">
                    Recent Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab('orders')}
                    className="text-xs font-semibold text-[#6D1D46] hover:underline"
                  >
                    Manage All Orders
                  </button>
                </div>
                {orders.length === 0 ? (
                  <div className="p-10 text-center text-sm text-[#6C5761]">
                    No customer orders placed yet. New orders from the storefront appear
                    here immediately.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#FDF8F7] text-xs text-[#6C5761] border-b border-[#EADCD9]">
                        <tr>
                          <th className="px-6 py-3 font-medium">Order</th>
                          <th className="px-4 py-3 font-medium">Customer</th>
                          <th className="px-4 py-3 font-medium">Payment</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 font-medium text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F3E8E6]">
                        {orders.slice(0, 6).map((o) => (
                          <tr key={o.id} className="hover:bg-[#FDF8F7]">
                            <td className="px-6 py-3 font-mono text-xs font-semibold text-[#2A1B22]">
                              {o.orderCode}
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-medium text-[#2A1B22]">
                                {o.customerName}
                              </div>
                              <div className="text-xs text-[#6C5761] tabular-nums">
                                {o.customerPhone}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-xs">
                              <span
                                className={`font-medium ${
                                  o.paymentStatus === 'verified'
                                    ? 'text-[#2F6F4E]'
                                    : o.paymentStatus === 'trx_submitted'
                                    ? 'text-[#6D1D46]'
                                    : 'text-[#B4690E]'
                                }`}
                              >
                                {o.paymentStatus === 'verified'
                                  ? 'Verified'
                                  : o.paymentStatus === 'trx_submitted'
                                  ? `Trx: ${o.trxId}`
                                  : 'Pending MFS'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-xs capitalize text-[#2A1B22]">
                              {o.orderStatus}
                            </td>
                            <td className="px-6 py-3 text-right font-semibold tabular-nums text-[#2A1B22]">
                              {formatBDT(o.totalAmount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS & INSTANT STOCK MANAGER */}
          {tab === 'products' && (
            <div className="bg-white border border-[#EADCD9] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#EADCD9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#6C5761] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Filter products by English name or category..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm text-[#2A1B22]"
                  />
                </div>
                <span className="text-xs text-[#6C5761] tabular-nums">
                  {filteredProducts.length} products
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FDF8F7] text-xs text-[#6C5761] border-b border-[#EADCD9]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Product (English)</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium text-right">Price</th>
                      <th className="px-4 py-3 font-medium text-center">
                        Quick Stock (+ / −)
                      </th>
                      <th className="px-4 py-3 font-medium">Visibility</th>
                      <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3E8E6]">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FDF8F7]">
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-10 rounded-lg overflow-hidden border border-[#EADCD9] bg-[#FAF4EE] shrink-0">
                              <ResilientImage
                                src={p.imageUrl}
                                alt={p.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#2A1B22] truncate">
                                {p.name}
                              </div>
                              <div className="text-xs text-[#6C5761] truncate max-w-[260px]">
                                {p.subtitleBn}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#6C5761] capitalize">
                          {p.category.replace('-', ' ')}
                        </td>
                        <td className="px-4 py-3.5 text-right tabular-nums">
                          <div className="font-semibold text-[#2A1B22]">
                            {formatBDT(p.price)}
                          </div>
                          {p.compareAtPrice && (
                            <div className="text-xs text-[#6C5761] line-through">
                              {formatBDT(p.compareAtPrice)}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleQuickStock(p.id, -5)}
                              className="px-2 py-1 rounded border border-[#EADCD9] text-xs font-medium hover:bg-[#F6ECEA] tabular-nums"
                              title="Deduct 5"
                            >
                              -5
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuickStock(p.id, -1)}
                              aria-label="Deduct 1"
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-[#EADCD9] hover:bg-[#F6ECEA]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span
                              className={`w-10 text-center text-sm font-semibold tabular-nums ${
                                p.stock === 0
                                  ? 'text-[#B4233C]'
                                  : p.stock <= 10
                                  ? 'text-[#B4690E]'
                                  : 'text-[#2F6F4E]'
                              }`}
                            >
                              {p.stock}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleQuickStock(p.id, 1)}
                              aria-label="Add 1"
                              className="w-7 h-7 inline-flex items-center justify-center rounded border border-[#EADCD9] hover:bg-[#F6ECEA]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuickStock(p.id, 5)}
                              className="px-2 py-1 rounded border border-[#EADCD9] text-xs font-medium hover:bg-[#F6ECEA] tabular-nums"
                              title="Add 5"
                            >
                              +5
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs">
                          <span
                            className={
                              p.isActive ? 'text-[#2F6F4E] font-medium' : 'text-[#6C5761]'
                            }
                          >
                            {p.isActive ? 'Published' : 'Hidden'}
                          </span>
                          {p.isFeatured && (
                            <span className="text-[#B88358]"> · Featured</span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditProductModal(p)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#EADCD9] text-xs font-medium text-[#2A1B22] hover:bg-[#F6ECEA]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            {confirmDeleteId === p.id ? (
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#B4233C] text-white text-xs font-semibold"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(p.id)}
                                aria-label={`Delete ${p.name}`}
                                className="p-1.5 rounded-lg border border-[#EADCD9] text-[#6C5761] hover:text-[#B4233C] hover:bg-[#FDF2F4]"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS & MANUAL MFS PIPELINE */}
          {tab === 'orders' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 bg-white border border-[#EADCD9] p-1.5 rounded-xl">
                  {['all', 'pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'].map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                          orderStatusFilter === st
                            ? 'bg-[#6D1D46] text-white'
                            : 'text-[#6C5761] hover:bg-[#FAF4EE]'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={orderRiskFilter}
                    onChange={(e) => setOrderRiskFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#EADCD9] bg-white text-xs font-medium text-[#2A1B22]"
                  >
                    <option value="all">All Risk</option>
                    <option value="low">Low Risk</option>
                    <option value="medium">Medium Risk</option>
                    <option value="high">High Risk</option>
                  </select>
                  <input
                    type="search"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search code / phone / tracking..."
                    className="px-3 py-2 rounded-xl border border-[#EADCD9] bg-white text-xs text-[#2A1B22] w-56"
                  />
                  <a
                    href={`/api/crm/export/orders.csv?status=${encodeURIComponent(orderStatusFilter)}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EADCD9] bg-white hover:bg-[#FAF4EE] text-xs font-semibold text-[#2A1B22]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </a>
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="bg-white border border-[#EADCD9] rounded-2xl p-10 text-center text-sm text-[#6C5761]">
                  No orders in this status bucket.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-[#EADCD9] rounded-2xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#F3E8E6]">
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-base font-bold text-[#2A1B22]">
                              {order.orderCode}
                            </span>
                            <span className="text-xs text-[#6C5761]">·</span>
                            <span className="text-sm font-semibold text-[#2A1B22]">
                              {order.customerName}
                            </span>
                            <span className="text-xs text-[#6C5761]">·</span>
                            <span className="text-sm text-[#6C5761] tabular-nums">
                              {order.customerPhone}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#6C5761] mt-1">
                            {order.deliveryZone === 'dhaka'
                              ? 'Inside Dhaka'
                              : 'Outside Dhaka'}{' '}
                            — {order.deliveryAddress}
                          </p>
                          {order.discreetNote && (
                            <p className="text-xs text-[#6D1D46] mt-1">
                              Note: {order.discreetNote}
                            </p>
                          )}
                        </div>

                        <div className="text-left sm:text-right">
                          <p className="text-lg font-semibold text-[#6D1D46] tabular-nums">
                            {formatBDT(order.totalAmount)}
                          </p>
                          <p className="text-xs text-[#6C5761] tabular-nums">
                            Subtotal {formatBDT(order.subtotal)} + Delivery{' '}
                            {formatBDT(order.deliveryFee)}
                          </p>
                          {order.trxId && (
                            <p className="text-xs font-mono font-semibold text-[#2F6F4E] mt-1">
                              {order.paymentMethod.toUpperCase()} TrxID: {order.trxId}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="text-xs sm:text-sm text-[#2A1B22] space-y-1">
                          {order.items.map((i) => (
                            <div key={i.id}>
                              {i.productName} ×{' '}
                              <strong className="tabular-nums">{i.quantity}</strong> (
                              {formatBDT(i.unitPrice * i.quantity)})
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <select
                            aria-label="Payment Status"
                            value={order.paymentStatus}
                            onChange={(e) =>
                              handleUpdateOrder(order.id, {
                                paymentStatus: e.target.value,
                              })
                            }
                            className="rounded-lg border border-[#EADCD9] bg-[#FDF8F7] px-3 py-2 text-xs font-medium text-[#2A1B22]"
                          >
                            <option value="unpaid">MFS: Unpaid</option>
                            <option value="trx_submitted">MFS: TrxID Submitted</option>
                            <option value="verified">MFS: Verified</option>
                          </select>

                          <select
                            aria-label="Order Status"
                            value={order.orderStatus}
                            onChange={(e) =>
                              handleUpdateOrder(order.id, {
                                orderStatus: e.target.value,
                              })
                            }
                            className="rounded-lg border border-[#EADCD9] bg-[#FDF8F7] px-3 py-2 text-xs font-medium text-[#2A1B22]"
                          >
                            <option value="pending">Status: Pending</option>
                            <option value="confirmed">Status: Confirmed</option>
                            <option value="packed">Status: Discreetly Packed</option>
                            <option value="shipped">Status: Out for Delivery</option>
                            <option value="delivered">Status: Delivered</option>
                            <option value="cancelled">Status: Cancelled (Auto-Restock)</option>
                          </select>

                          <a
                            href={formatCustomerWhatsAppReminder(order, settings)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2F6F4E] hover:bg-[#24593E] text-white text-xs font-semibold whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp Customer</span>
                          </a>
                        </div>
                      </div>

                      <OrderRiskAndActionBadges
                        order={order}
                        onSaveTracking={(id, courierProvider, trackingCode) =>
                          handleUpdateOrder(id, { courierProvider, trackingCode })
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SUPER CRM TABS: ABANDONED CARTS, CUSTOMERS 360, COUPONS, REVIEWS */}
          {tab === 'drafts' && (
            <CrmDraftsPanel drafts={drafts} onUpdateStatus={handleUpdateDraft} />
          )}

          {tab === 'customers' && (
            <CrmCustomersPanel
              customers={customers}
              onUpdateCustomer={handleUpdateCustomer}
            />
          )}

          {tab === 'coupons' && (
            <CrmCouponsPanel
              coupons={coupons}
              onCreateCoupon={handleCreateCoupon}
              onToggleCoupon={handleToggleCoupon}
              onDeleteCoupon={handleDeleteCoupon}
            />
          )}

          {tab === 'reviews' && (
            <CrmReviewsPanel reviews={reviews} onModerate={handleModerateReview} />
          )}

          {/* TAB 4: STORE & MFS SETTINGS */}
          {tab === 'settings' && settings && (
            <form
              onSubmit={handleSaveSettings}
              className="bg-white border border-[#EADCD9] rounded-2xl p-6 sm:p-8 max-w-2xl space-y-5"
            >
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#2A1B22]">
                  Manual MFS, WhatsApp & Delivery Configuration
                </h2>
                <p className="text-xs sm:text-sm text-[#6C5761] mt-1">
                  Changes publish instantly to checkout, order confirmation messages, and
                  storefront headers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    bKash Number (Send Money)
                  </label>
                  <input
                    type="text"
                    value={settings.bkashNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, bkashNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Nagad Number (Send Money)
                  </label>
                  <input
                    type="text"
                    value={settings.nagadNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, nagadNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    WhatsApp Number (with 880, digits only)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Customer Helpline Number
                  </label>
                  <input
                    type="text"
                    value={settings.helplineNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, helplineNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#F3E8E6]">
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Dhaka Delivery (৳)
                  </label>
                  <input
                    type="number"
                    value={settings.dhakaDeliveryFee}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        dhakaDeliveryFee: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Outside Dhaka (৳)
                  </label>
                  <input
                    type="number"
                    value={settings.outsideDhakaDeliveryFee}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        outsideDhakaDeliveryFee: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Free Delivery Over (৳)
                  </label>
                  <input
                    type="number"
                    value={settings.freeDeliveryThreshold}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        freeDeliveryThreshold: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#F3E8E6]">
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Top Announcement Banner (Bangla)
                  </label>
                  <input
                    type="text"
                    value={settings.announcementBn}
                    onChange={(e) =>
                      setSettings({ ...settings, announcementBn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Top Announcement Banner (English)
                  </label>
                  <input
                    type="text"
                    value={settings.announcementEn}
                    onChange={(e) =>
                      setSettings({ ...settings, announcementEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-[#FDF8F7] text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="px-6 py-3 rounded-xl bg-[#6D1D46] hover:bg-[#541535] text-white text-sm font-semibold transition-colors disabled:opacity-50"
              >
                {savingSettings ? 'Saving...' : 'Save Settings Live'}
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Product Create / Edit Slide-Over Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setEditorOpen(false)}
            className="fixed inset-0 bg-[#2A1B22]/40"
          />
          <div className="relative z-10 w-full max-w-2xl bg-[#FDF8F7] h-full flex flex-col border-l border-[#EADCD9] shadow-2xl">
            <div className="px-6 py-4 bg-white border-b border-[#EADCD9] flex items-center justify-between">
              <h2 className="font-editorial text-2xl font-semibold text-[#2A1B22]">
                {formState.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-2 rounded-lg hover:bg-[#F6ECEA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              id="crm-product-form"
              onSubmit={handleSaveProduct}
              className="flex-1 overflow-y-auto p-6 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Product Name (Strictly English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="e.g., Velvet Rose & Cacao Truffles"
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        category: e.target.value as ProductFormState['category'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  >
                    <option value="last-longer">Last Longer (For Him)</option>
                    <option value="her-craving">Her Craving (For Her)</option>
                    <option value="foreplay-touch">Foreplay & Touch</option>
                    <option value="fantasy-nights">Couples Fantasy Kits</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formState.stock}
                    onChange={(e) =>
                      setFormState({ ...formState, stock: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Price (BDT ৳) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={formState.price}
                    onChange={(e) =>
                      setFormState({ ...formState, price: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Compare-At Regular Price (Optional ৳)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formState.compareAtPrice}
                    onChange={(e) =>
                      setFormState({ ...formState, compareAtPrice: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Unit Cost / COGS (BDT ৳ — for Net Profit)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formState.costPrice}
                    onChange={(e) =>
                      setFormState({ ...formState, costPrice: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Refill Reminder Cycle (Days)
                  </label>
                  <input
                    type="number"
                    min={7}
                    value={formState.refillCycleDays}
                    onChange={(e) =>
                      setFormState({ ...formState, refillCycleDays: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm tabular-nums"
                  />
                </div>
              </div>

              {/* Studio Image Picker / Custom URL */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#2A1B22]">
                  Product Photography (Select Studio Shot or Paste URL)
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setFormState({ ...formState, imageUrl: img.url })}
                      className={`px-2.5 py-1.5 rounded-lg border text-xs ${
                        formState.imageUrl === img.url
                          ? 'border-[#6D1D46] bg-[#6D1D46] text-white'
                          : 'border-[#EADCD9] bg-white text-[#2A1B22]'
                      }`}
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={formState.imageUrl}
                  onChange={(e) =>
                    setFormState({ ...formState, imageUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-xs font-mono"
                />
              </div>

              {/* Bilingual Copy */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#EADCD9]">
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Subtitle (Bangla) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.subtitleBn}
                    onChange={(e) =>
                      setFormState({ ...formState, subtitleBn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Subtitle (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.subtitleEn}
                    onChange={(e) =>
                      setFormState({ ...formState, subtitleEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Full Description (Bangla)
                  </label>
                  <textarea
                    rows={3}
                    value={formState.descriptionBn}
                    onChange={(e) =>
                      setFormState({ ...formState, descriptionBn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Full Description (English)
                  </label>
                  <textarea
                    rows={3}
                    value={formState.descriptionEn}
                    onChange={(e) =>
                      setFormState({ ...formState, descriptionEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Key Highlights — Bangla (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    value={formState.highlightsBnText}
                    onChange={(e) =>
                      setFormState({ ...formState, highlightsBnText: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Key Highlights — English (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    value={formState.highlightsEnText}
                    onChange={(e) =>
                      setFormState({ ...formState, highlightsEnText: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Ingredients (Bangla)
                  </label>
                  <input
                    type="text"
                    value={formState.ingredientsBn}
                    onChange={(e) =>
                      setFormState({ ...formState, ingredientsBn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Ingredients (English)
                  </label>
                  <input
                    type="text"
                    value={formState.ingredientsEn}
                    onChange={(e) =>
                      setFormState({ ...formState, ingredientsEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Usage Ritual (Bangla)
                  </label>
                  <input
                    type="text"
                    value={formState.usageBn}
                    onChange={(e) =>
                      setFormState({ ...formState, usageBn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2A1B22] mb-1">
                    Usage Ritual (English)
                  </label>
                  <input
                    type="text"
                    value={formState.usageEn}
                    onChange={(e) =>
                      setFormState({ ...formState, usageEn: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#EADCD9] bg-white text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-[#2A1B22] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.isFeatured}
                    onChange={(e) =>
                      setFormState({ ...formState, isFeatured: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#6D1D46]"
                  />
                  <span>Featured on Homepage</span>
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-[#2A1B22] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.isActive}
                    onChange={(e) =>
                      setFormState({ ...formState, isActive: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#6D1D46]"
                  />
                  <span>Visible on Storefront</span>
                </label>
              </div>
            </form>

            <div className="px-6 py-4 bg-white border-t border-[#EADCD9] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-[#EADCD9] text-sm font-medium text-[#2A1B22]"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="crm-product-form"
                disabled={savingProduct}
                className="px-6 py-2.5 rounded-xl bg-[#6D1D46] hover:bg-[#541535] text-white text-sm font-semibold disabled:opacity-50"
              >
                {savingProduct ? 'Saving...' : 'Save Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
