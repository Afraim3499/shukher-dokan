import { normalizeCategory, type Language, type ProductCategory } from '../types/store';

export const HERO_EDITORIAL_IMAGE = '/src/assets/images/hero_golden_joy.webp';
export const DISCREET_UNBOXING_IMAGE = '/src/assets/images/ritual_discreet_unboxing.webp';
export const ART_POSITIONS_MANIFESTO = '/src/assets/images/art_positions_manifesto_bg.webp';
export const ART_BOTANICAL_EMBRACE = '/src/assets/images/art_botanical_embrace_bg.webp';
export const ART_KAMAKALA_BAND = '/src/assets/images/art_kamakala_band.webp';
export const ART_SHILAJIT_FLOW = '/src/assets/images/art_shilajit_mountain_flow.webp';
export const ART_SILK_DRAPE = '/src/assets/images/art_silk_nightwear_drape.webp';
export const ART_JOURNAL_WHISPER = '/src/assets/images/art_journal_whisper_cards.webp';

export function detectInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('sd_lang');
    if (saved === 'bn' || saved === 'en') return saved;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const langs = navigator.languages || [navigator.language || ''];
    const hasBangla = langs.some((l) => l.toLowerCase().startsWith('bn'));
    const isBangladeshTz = tz.toLowerCase().includes('dhaka');

    if (isBangladeshTz || hasBangla) {
      return 'bn';
    }
    return 'en';
  } catch {
    return 'bn';
  }
}

export function formatBDT(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `৳${safe.toLocaleString('en-US')}`;
}

export function getCategoryLabel(cat: ProductCategory | string, lang: Language): string {
  const normalized = cat === 'all' ? 'all' : normalizeCategory(cat);
  const map: Record<ProductCategory, { bn: string; en: string }> = {
    all: { bn: 'সব ফ্যান্টাসি', en: 'All Fantasies' },
    'last-longer': { bn: 'দীর্ঘস্থায়ী মিলন', en: 'Last Longer' },
    'her-craving': { bn: 'তার আকাঙ্ক্ষা', en: 'Her Craving' },
    'foreplay-touch': { bn: 'ফোরপ্লে ও স্পর্শ', en: 'Foreplay & Touch' },
    'fantasy-nights': { bn: 'ফ্যান্টাসি সেট', en: 'Fantasy Kits' },
  };
  return map[normalized]?.[lang] || map.all[lang];
}

export function buildWhatsAppOrderUrl(params: {
  whatsappNumber: string;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  totalAmount: number;
  items: Array<{ productName: string; quantity: number; unitPrice: number }>;
  lang: Language;
}): string {
  const cleanNumber = params.whatsappNumber.replace(/[^\d]/g, '') || '8801711000000';
  const itemLines = params.items
    .map((i) => `• ${i.productName} × ${i.quantity} (${formatBDT(i.unitPrice * i.quantity)})`)
    .join('\n');

  const text =
    params.lang === 'bn'
      ? `আসসালামু আলাইকুম Shukher Dokan! আমি একটি নতুন গোপনীয় অর্ডার প্লেস করেছি।\n\nঅর্ডার কোড: ${params.orderCode}\nনাম: ${params.customerName}\nমোবাইল: ${params.customerPhone}\nঠিকানা: ${params.deliveryAddress}\n\nপণ্য:\n${itemLines}\n\nসর্বমোট: ${formatBDT(params.totalAmount)}\n\nঅনুগ্রহ করে বিকাশ/নগদ পেমেন্টের বিস্তারিত জানিয়ে অর্ডারটি কনফার্ম করুন।`
      : `Hello Shukher Dokan! I have placed a discreet order.\n\nOrder Code: ${params.orderCode}\nName: ${params.customerName}\nPhone: ${params.customerPhone}\nAddress: ${params.deliveryAddress}\n\nItems:\n${itemLines}\n\nTotal: ${formatBDT(params.totalAmount)}\n\nPlease share bKash/Nagad payment confirmation details to dispatch my plain parcel.`;

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export const COPY = {
  bn: {
    brandSubtitle: 'সুখের দোকান · অন্তরঙ্গ ফ্যান্টাসির জগৎ',
    navShop: 'ফ্যান্টাসি শপ',
    navLastLonger: 'দীর্ঘস্থায়ী মিলন',
    navHerCraving: 'তার আকাঙ্ক্ষা',
    navGiftSets: 'ফ্যান্টাসি সেট',
    navJournal: 'জার্নাল গাইড',
    navTrack: 'অর্ডার ট্র্যাক',
    navPromise: 'গোপনীয়তা',
    navBag: 'ব্যাগ',
    discreetModeOn: 'গোপন ভিউ চালু',
    discreetModeOff: 'গোপন ভিউ',
    heroKicker: 'সুখের দোকান · আনন্দময় ঘনিষ্ঠতা ও ফ্যান্টাসি',
    heroTitle: 'ভালোবাসা হোক দীর্ঘ, প্রাণবন্ত আর মনভরা তৃপ্তির',
    heroBody:
      'ভালোবাসার আকাঙ্ক্ষা কোনো লুকানো পাপ নয়—এটি জীবনের সবচেয়ে সুন্দর সুখ। বিছানায় দীর্ঘস্থায়ী আত্মবিশ্বাস, তার মনে উষ্ণ তৃষ্ণা আর আপনাদের প্রতিটি ফ্যান্টাসি পূরণের জন্য বাংলাদেশের সবচেয়ে বিশ্বস্ত সংগ্রহ।',
    heroPrimaryCta: 'ফ্যান্টাসি কালেকশন দেখুন',
    heroSecondaryCta: 'মুড অনুযায়ী জুটি বেছে নিন',
    heroShowcaseKicker: 'আজ রাতের সিগনেচার পছন্দ',
    heroViewDetails: 'বিস্তারিত',
    trustPlainBox: '১০০% প্লেইন গোপনীয় বক্স',
    trustAuthentic: 'উৎপাদক-সার্টিফায়েড খাঁটি বোটানিক্যাল',
    trustFastDhaka: 'ঢাকায় ২৪ ঘণ্টায় ডিসপ্যাচ',
    trustWhatsapp: 'গোপন হোয়াটসঅ্যাপ ও বিকাশ সাপোর্ট',
    pathwaysKicker: 'অধ্যায় ০১ · আপনার আজ রাতের ইচ্ছা',
    pathwaysHeading: 'কোন অনুভূতিটা আজ রাতে সবচেয়ে বেশি চান?',
    pathwaysSub:
      'অনুমান নয়—দীর্ঘস্থায়ী সময়, তার উষ্ণ আকাঙ্ক্ষা, ধীর ফোরপ্লে কিংবা নতুন ফ্যান্টাসি—যেটা মন চায়, সেখান থেকেই শুরু করুন।',
    matchmakerKicker: 'অধ্যায় ০৩ · পার্সোনাল নাইট স্টাইলিস্ট',
    matchmakerHeading: 'আপনাদের আজ রাতের কেমিস্ট্রি সাজিয়ে নিন',
    matchmakerSub:
      'একটি ট্যাপেই বলুন আজ কেমন রাত চান—আমরা মিলিয়ে দেব সবচেয়ে মানানসই দুটির জুটি।',
    matchmakerAddPair: 'পুরো জুটি ব্যাগে রাখুন',
    featuredKicker: 'অধ্যায় ০২ · সবার সবচেয়ে পছন্দের',
    featuredHeading: 'যে নামগুলো একটি রাতের পর আর ভোলা যায় না',
    featuredSub:
      'কোনো ক্ষতিকর কেমিক্যাল বা অসাড় ভাব নয়—খাঁটি প্রাকৃতিক উপাদানে তৈরি প্রতিটি পণ্য আপনাকে দেবে জীবন্ত ও তৃপ্তিদায়ক অনুভূতি।',
    viewAllCta: 'সব ৬টি সিগনেচার পণ্য দেখুন',
    quickAdd: 'ব্যাগে রাখুন',
    orderNow: 'এখনই অর্ডার',
    inStock: 'স্টকে আছে',
    lowStock: 'অল্প স্টক বাকি',
    outOfStock: 'স্টক শেষ',
    storyKicker: '১০০% গোপনীয়তা ও আস্থার নিশ্চয়তা',
    storyHeading: 'আপনাদের গোপন ইচ্ছা থাকবে কেবল আপনাদেরই মাঝে',
    storyLead:
      'বাংলাদেশে ব্যক্তিগত পণ্য কেনার সবচেয়ে বড় দুশ্চিন্তা হলো—বাসার কেউ বা দারোয়ান কি বুঝে ফেলবে? আমাদের প্রতিটি ধাপ সাজানো হয়েছে নিখুঁত গোপনীয়তা আর সম্মানের সাথে।',
    pillar1Title: 'প্লেইন আনব্র্যান্ডেড গোপনীয় কার্টন',
    pillar1Body:
      'বাইরের বক্সে কোথাও দোকানের নাম, ছবি বা ভেতরের পণ্যের বিবরণ থাকবে না। লেবেলে শুধু "Lifestyle Gift" লেখা থাকে—বাসা বা অফিস যেকোনো জায়গায় নিশ্চিন্তে রিসিভ করুন।',
    pillar2Title: 'নিরাপদ, নন-নাম্বিং ও ল্যাব-টেস্টেড বোটানিক্যাল',
    pillar2Body:
      'কোনো ক্ষতিকর কেমিক্যাল বা অসাড়কারী স্প্রে নয়—খাঁটি হিমালয়ান শিলাজিৎ, জাফরান, ড্যামিয়ানা, লবঙ্গ ও কোল্ড-প্রেসড অয়েল যা স্বাভাবিক অনুভূতি বজায় রেখে কাজ করে।',
    pillar3Title: '২০ সেকেন্ডে গেস্ট অর্ডার · কোনো লগইন নেই',
    pillar3Body:
      'অ্যাকাউন্ট খোলার বা ব্যক্তিগত প্রোফাইল রাখার ঝামেলা নেই। নাম-ঠিকানা দিন, অর্ডার কোড পান এবং হোয়াটসঅ্যাপ ও বিকাশ/নগদে চুপচাপ কনফার্ম করুন।',
    pillar4Title: 'রিয়েল-টাইম ট্র্যাকিং ও সরাসরি কেয়ার টিম',
    pillar4Body:
      'রাইডারও জানবে না ভেতরে কী আছে। আপনার অর্ডার কোড দিয়ে যেকোনো সময় স্ট্যাটাস দেখুন বা আমাদের প্রাইভেট হেল্পলাইনে পরামর্শ নিন।',
    shopHeading: 'অন্তরঙ্গতা ও ফ্যান্টাসি কালেকশন',
    shopSub: 'আপনার আজ রাতের ইচ্ছা অনুযায়ী বেছে নিন—পুরুষের দীর্ঘস্থায়ী নিয়ন্ত্রণ, নারীর আকাঙ্ক্ষা, ফোরপ্লে কিংবা পূর্ণাঙ্গ ফ্যান্টাসি সেট।',
    searchPlaceholder: 'খুঁজুন (যেমন: Last Longer, Craving, Shilajit, Blindfold, Oil)...',
    sortLabel: 'সাজান',
    sortFeatured: 'জনপ্রিয়তা অনুযায়ী',
    sortPriceAsc: 'দাম: কম থেকে বেশি',
    sortPriceDesc: 'দাম: বেশি থেকে কম',
    sortNewest: 'নতুন কালেকশন',
    inStockOnly: 'শুধুমাত্র স্টকে থাকা পণ্য',
    maxPriceLabel: 'সর্বোচ্চ বাজেট',
    resetFilters: 'সব দেখুন',
    showingResults: 'টি ফ্যান্টাসি রিচুয়াল',
    noResultsTitle: 'এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি',
    noResultsBody: 'অন্য ক্যাটাগরি বেছে নিন অথবা সব ফ্যান্টাসি একসাথে দেখুন।',
    pdpBackToShop: 'কালেকশনে ফিরে যান',
    pdpQuantity: 'পরিমাণ',
    pdpHighlightsTitle: 'কেন এটি আলাদা',
    pdpTabOverview: 'অনুভূতি ও অভিজ্ঞতা',
    pdpTabIngredients: 'উপাদান ও ব্যবহারের নিয়ম',
    pdpTabDelivery: '১০০% গোপনীয় ডেলিভারি',
    pdpIngredientsHeading: 'খাঁটি বোটানিক্যাল উপাদানসমূহ',
    pdpUsageHeading: 'রাতের ব্যবহারবিধি',
    pdpDeliveryPolicy1: 'ঢাকায় ২৪–৪৮ ঘণ্টায় এবং সারাদেশে ২–৪ কর্মদিবসে ১০০% গোপনীয় হোম ডেলিভারি।',
    pdpDeliveryPolicy2: 'ডাবল-সিলড প্লেইন ক্রাফট বক্স—বাইরে কোনো দোকানের নাম নেই, কুরিয়ার রাইডারও ভেতরের পণ্য জানবে না।',
    pdpDeliveryPolicy3: 'কোনো লগইন ছাড়াই অর্ডার করুন এবং বিকাশ/নগদ বা হোয়াটসঅ্যাপে সহজেই কনফার্ম করুন।',
    pdpRelatedTitle: 'রাতটি সম্পূর্ণ করতে সাথে আরও মানাবে',
    bagTitle: 'আপনার গোপন ব্যাগ',
    bagEmptyTitle: 'আপনার ব্যাগ এখনো খালি',
    bagEmptyBody: 'আজ রাতকে আরও দীর্ঘ, উষ্ণ ও রোমাঞ্চকর করতে পছন্দের ফ্যান্টাসি বেছে নিন।',
    bagSubtotal: 'সাবটোটাল',
    bagDelivery: 'ডেলিভারি চার্জ',
    bagFreeDelivery: 'ফ্রি ডেলিভারি',
    bagFreeProgress: 'আরও {amount} যোগ করলে সারাদেশে ফ্রি গোপনীয় ডেলিভারি',
    bagTotal: 'সর্বমোট',
    bagProceedCheckout: 'দ্রুত গোপনীয় অর্ডার করুন',
    checkoutTitle: '২০ সেকেন্ডে গোপনীয় অর্ডার',
    checkoutSub: 'কোনো লগইন বা অ্যাকাউন্ট লাগবে না। আপনার ঠিকানা দিন—বাইরে প্লেইন "Lifestyle Gift" বক্সে পৌঁছে যাবে।',
    fieldName: 'আপনার নাম',
    fieldNamePlaceholder: 'যেমন: তানভীর আহমেদ',
    fieldPhone: 'মোবাইল নম্বর (বাংলাদেশ)',
    fieldPhonePlaceholder: '017XXXXXXXX',
    fieldZone: 'ডেলিভারি এলাকা',
    zoneDhaka: 'ঢাকার ভেতরে',
    zoneOutside: 'ঢাকার বাইরে (সারাদেশ)',
    fieldAddress: 'সম্পূর্ণ ডেলিভারি ঠিকানা',
    fieldAddressPlaceholder: 'বাসা, রোড, এলাকা, থানা ও জেলা লিখুন',
    fieldNote: 'গোপনীয় ডেলিভারি নোট (ঐচ্ছিক)',
    fieldNotePlaceholder: 'যেমন: আসার আগে কল দেবেন, অফিস রিসেপশনে দেবেন',
    placeOrderBtn: 'গোপনীয় অর্ডার নিশ্চিত করুন',
    placingOrderBtn: 'অর্ডার নিশ্চিত হচ্ছে...',
    confirmedTitle: 'আপনার গোপনীয় অর্ডার গৃহীত হয়েছে!',
    confirmedSubtitle: 'আপনার পার্সেল ১০০% প্লেইন আনব্র্যান্ডেড বক্সে প্রস্তুত করা হবে।',
    confirmedOrderCode: 'অর্ডার কোড',
    confirmedWhatsappTitle: 'ধাপ ১: হোয়াটসঅ্যাপে দ্রুত কনফার্মেশন',
    confirmedWhatsappBody:
      'নিচের বাটনে ট্যাপ করে আপনার অর্ডার কোডটি আমাদের প্রাইভেট হোয়াটসঅ্যাপে পাঠান—আমাদের টিম দ্রুত ডিসপ্যাচ নিশ্চিত করবে।',
    confirmedWhatsappCta: 'হোয়াটসঅ্যাপে অর্ডার কনফার্ম করুন',
    confirmedMfsTitle: 'ধাপ ২: বিকাশ / নগদ পেমেন্ট (Send Money)',
    confirmedMfsBody:
      'নিচের নম্বরে Send Money করে ট্রানজেকশন আইডি (TrxID) এখানে দিন, অথবা হোয়াটসঅ্যাপে কথা বলে সম্পন্ন করুন।',
    copyNumber: 'কপি',
    copiedNumber: 'কপি হয়েছে',
    trxLabel: 'বিকাশ / নগদ TrxID জমা দিন (ঐচ্ছিক)',
    trxPlaceholder: 'যেমন: 9K7A2B4C8D',
    trxSubmitBtn: 'জমা দিন',
    trxSavedSuccess: 'ধন্যবাদ! আপনার TrxID সংরক্ষিত হয়েছে। যাচাই করেই প্লেইন পার্সেল ডিসপ্যাচ করা হবে।',
    trackTitle: 'আপনার অর্ডার ট্র্যাক করুন',
    trackSub: 'আপনার অর্ডার কোড এবং মোবাইল নম্বর দিয়ে গোপনীয় ডেলিভারির লাইভ অবস্থা দেখুন।',
    trackCodeLabel: 'অর্ডার কোড',
    trackPhoneLabel: 'মোবাইল নম্বর',
    trackButton: 'অর্ডার খুঁজুন',
    footerTagline:
      'বাংলাদেশের দম্পতিদের দীর্ঘস্থায়ী অন্তরঙ্গতা, গভীর আকাঙ্ক্ষা ও ফ্যান্টাসির সবচেয়ে বিশ্বস্ত ও গোপনীয় ঠিকানা।',
    footerQuickLinks: 'ফ্যান্টাসি এক্সপ্লোর',
    footerCareTitle: 'প্রাইভেট কেয়ার ও গোপনীয়তা',
    footerCrmLink: 'ওয়েবসাইট CRM (অ্যাডমিন)',
    footerRights: 'সর্বস্বত্ব সংরক্ষিত। ১০০% প্লেইন গোপনীয় ডেলিভারি।',
  },
  en: {
    brandSubtitle: 'House of Intimacy & Desire',
    navShop: 'All Fantasies',
    navLastLonger: 'Last Longer',
    navHerCraving: 'Her Craving',
    navGiftSets: 'Fantasy Kits',
    navJournal: 'Journal',
    navTrack: 'Track Order',
    navPromise: 'Privacy',
    navBag: 'Bag',
    discreetModeOn: 'Discreet On',
    discreetModeOff: 'Discreet',
    heroKicker: 'Shukher Dokan · Joyful Intimacy & Fantasy',
    heroTitle: 'Pleasure Is Happiness. Make Tonight Last Longer & Feel Fuller.',
    heroBody:
      'Desire isn’t something to hide in guilt—it is laughter, warm skin, lasting pride, and shared fulfillment. Discover natural staying power for him, radiant craving for her, and fantasies built for Bangladeshi couples.',
    heroPrimaryCta: 'Explore the Collection',
    heroSecondaryCta: 'Build Tonight’s Mood',
    heroShowcaseKicker: 'Tonight’s Signature Selection',
    heroViewDetails: 'Details',
    trustPlainBox: '100% Plain Discreet Box',
    trustAuthentic: 'Producer-Certified Botanicals',
    trustFastDhaka: '24h Dhaka Dispatch',
    trustWhatsapp: 'Private WhatsApp & bKash',
    pathwaysKicker: 'Chapter 01 · Choose Your Feeling',
    pathwaysHeading: 'What Kind of Joy Are You Craving Tonight?',
    pathwaysSub:
      'No guesswork, no clinical jargon—start directly from the feeling you want to share in bed tonight.',
    matchmakerKicker: 'Chapter 03 · Private Night Stylist',
    matchmakerHeading: 'Design Tonight’s Chemistry in One Tap',
    matchmakerSub:
      'Pick the mood on your mind and unlock the two-piece pairing couples love most.',
    matchmakerAddPair: 'Add Tonight’s Pairing to Bag',
    featuredKicker: 'Chapter 02 · Most-Loved Icons',
    featuredHeading: 'Names You Won’t Forget After One Night',
    featuredSub:
      'Zero harsh numbing sprays, zero artificial compromise—just warm, vivid botanical pleasure crafted for couples across Bangladesh.',
    viewAllCta: 'View All 6 Branded Rituals',
    quickAdd: 'Add to Bag',
    orderNow: 'Order Now',
    inStock: 'In Stock',
    lowStock: 'Low Stock',
    outOfStock: 'Out of Stock',
    storyKicker: '100% Privacy & Bedroom Trust',
    storyHeading: 'Your Fantasies Stay Strictly Between the Two of You',
    storyLead:
      'We know the #1 worry when ordering intimacy products in Bangladesh is privacy at home or office. Every parcel, label, and message is engineered for total discretion.',
    pillar1Title: '100% Plain Unbranded Outer Parcel',
    pillar1Body:
      'Zero brand logos, zero product names, zero hints on the outside. Only a neutral "Lifestyle Gift" courier label—receive confidently at home, guard desk, or office.',
    pillar2Title: 'Natural Sensation — Zero Harsh Numbing',
    pillar2Body:
      'Producer-certified 75%+ fulvic Himalayan Shilajit Resin, 72% Maca & Saffron Mood Dark Chocolate, and sugar-free Edible Warming Massage Oil—zero harsh numbing chemicals.',
    pillar3Title: '20-Second Guest Order · Zero Account Trail',
    pillar3Body:
      'No mandatory login or saved browsing profile. Place your order discreetly in seconds and confirm via manual bKash/Nagad or private WhatsApp.',
    pillar4Title: 'Live Tracking & Confidential Care',
    pillar4Body:
      'Even the courier rider has no idea what is inside. Track every step with your Order Code or ask our Dhaka care team privately.',
    shopHeading: 'The Intimacy & Fantasy Collection',
    shopSub: 'Browse by desire—lasting longer for him, awakening her craving, slow foreplay, or complete fantasy play.',
    searchPlaceholder: 'Search Shilajit Resin, Mood Chocolate, Edible Oil, Date Night Box...',
    sortLabel: 'Sort',
    sortFeatured: 'Most Desired',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortNewest: 'Newest Additions',
    inStockOnly: 'In Stock Only',
    maxPriceLabel: 'Max Budget',
    resetFilters: 'Show All',
    showingResults: 'intimate rituals',
    noResultsTitle: 'No rituals match that selection',
    noResultsBody: 'Explore another desire pathway or reset to see our full collection.',
    pdpBackToShop: 'Back to Collection',
    pdpQuantity: 'Quantity',
    pdpHighlightsTitle: 'Why Couples Love It',
    pdpTabOverview: 'Sensation & Story',
    pdpTabIngredients: 'Ingredients & Night Guide',
    pdpTabDelivery: '100% Discreet Delivery',
    pdpIngredientsHeading: 'Pure Botanical Ingredients',
    pdpUsageHeading: 'How to Use Tonight',
    pdpDeliveryPolicy1: 'Inside Dhaka delivery in 24–48 hours; nationwide across Bangladesh in 2–4 working days.',
    pdpDeliveryPolicy2: 'Double-sealed inside a plain unbranded kraft carton labeled "Lifestyle Gift" — even the rider never knows.',
    pdpDeliveryPolicy3: 'Zero account required. Confirm smoothly via manual bKash/Nagad or private WhatsApp.',
    pdpRelatedTitle: 'Complete Tonight’s Mood With',
    bagTitle: 'Your Private Bag',
    bagEmptyTitle: 'Your private bag is empty',
    bagEmptyBody: 'Choose a stamina elixir, craving ritual, warming oil, or fantasy kit for tonight.',
    bagSubtotal: 'Subtotal',
    bagDelivery: 'Delivery Fee',
    bagFreeDelivery: 'Complimentary',
    bagFreeProgress: 'Add {amount} more to unlock free discreet nationwide delivery',
    bagTotal: 'Total Payable',
    bagProceedCheckout: 'Proceed to Discreet Order',
    checkoutTitle: '20-Second Discreet Order',
    checkoutSub: 'Zero login needed. Ships in a plain unbranded "Lifestyle Gift" box.',
    fieldName: 'Full Name',
    fieldNamePlaceholder: 'e.g., Tanvir Ahmed',
    fieldPhone: 'Mobile Number (Bangladesh)',
    fieldPhonePlaceholder: '017XXXXXXXX',
    fieldZone: 'Delivery Zone',
    zoneDhaka: 'Inside Dhaka',
    zoneOutside: 'Outside Dhaka (Nationwide)',
    fieldAddress: 'Complete Delivery Address',
    fieldAddressPlaceholder: 'House, road, area, thana & district',
    fieldNote: 'Discreet Delivery Note (Optional)',
    fieldNotePlaceholder: 'e.g., Call before arriving, leave at reception in plain box',
    placeOrderBtn: 'Confirm Discreet Order',
    placingOrderBtn: 'Confirming Order...',
    confirmedTitle: 'Your Discreet Order Is Confirmed!',
    confirmedSubtitle: 'Reserved & queued for packing inside a 100% plain unbranded parcel.',
    confirmedOrderCode: 'Order Code',
    confirmedWhatsappTitle: 'Step 1: Private WhatsApp Confirmation',
    confirmedWhatsappBody:
      'Tap below to share your Order Code directly with our private care team on WhatsApp for priority dispatch.',
    confirmedWhatsappCta: 'Confirm Order on WhatsApp',
    confirmedMfsTitle: 'Step 2: Manual bKash / Nagad Send Money',
    confirmedMfsBody:
      'Send payment to the verified number below and submit your TrxID here, or finalize quietly on WhatsApp.',
    copyNumber: 'Copy',
    copiedNumber: 'Copied',
    trxLabel: 'Already paid? Submit bKash / Nagad TrxID (Optional)',
    trxPlaceholder: 'e.g., 9K7A2B4C8D',
    trxSubmitBtn: 'Save TrxID',
    trxSavedSuccess: 'Thank you! Your TrxID is saved for discreet verification & fast dispatch.',
    trackTitle: 'Track Your Discreet Order',
    trackSub: 'Enter your Order Code and mobile number to check live packing & delivery progress.',
    trackCodeLabel: 'Order Code',
    trackPhoneLabel: 'Mobile Number',
    trackButton: 'Check Status',
    footerTagline:
      'Bangladesh’s sanctuary for unhurried nights, lasting confidence, deeper craving & discreet bedroom fantasy.',
    footerQuickLinks: 'Explore Desires',
    footerCareTitle: 'Private Care & Discretion',
    footerCrmLink: 'Website CRM (Admin)',
    footerRights: 'All rights reserved. 100% Plain Discreet Packaging.',
  },
} as const;
