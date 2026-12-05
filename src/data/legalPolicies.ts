export type LegalPageSlug =
  | 'privacy-policy'
  | 'terms-of-service'
  | 'refund-return-policy'
  | 'shipping-policy'
  | 'health-disclaimer';

export const LEGAL_PAGE_SLUGS: LegalPageSlug[] = [
  'privacy-policy',
  'terms-of-service',
  'refund-return-policy',
  'shipping-policy',
  'health-disclaimer',
];

export function isValidLegalSlug(slug: string): slug is LegalPageSlug {
  return (LEGAL_PAGE_SLUGS as string[]).includes(slug);
}

export interface LegalSection {
  headingEn: string;
  headingBn: string;
  pointsEn: string[];
  pointsBn: string[];
}

export interface LegalPageContent {
  slug: LegalPageSlug;
  lastUpdatedEn: string;
  lastUpdatedBn: string;
  badgeEn: string;
  badgeBn: string;
  titleEn: string;
  titleBn: string;
  metaTitleEn: string;
  metaTitleBn: string;
  metaDescEn: string;
  metaDescBn: string;
  introEn: string;
  introBn: string;
  sections: LegalSection[];
}

export const LEGAL_PAGES: Record<LegalPageSlug, LegalPageContent> = {
  'privacy-policy': {
    slug: 'privacy-policy',
    lastUpdatedEn: 'Effective: December 2026 · Bangladesh Compliant',
    lastUpdatedBn: 'কার্যকর: ডিসেম্বর ২০২৬ · বাংলাদেশ কমপ্লায়েন্ট',
    badgeEn: 'Privacy & Data Protection',
    badgeBn: 'গোপনীয়তা ও তথ্য সুরক্ষা নীতি',
    titleEn: 'Privacy & Discreet Data Protection Policy',
    titleBn: 'গোপনীয়তা ও ব্যক্তিগত তথ্য সুরক্ষা নীতিমালা',
    metaTitleEn: 'Privacy Policy — 100% Discreet Data Protection | Shukher Dokan Bangladesh',
    metaTitleBn: 'গোপনীয়তা নীতিমালা (Privacy Policy) | সুখের দোকান বাংলাদেশ',
    metaDescEn:
      'How Shukher Dokan protects customer privacy in Bangladesh: zero account login required, plain Lifestyle Gift parcels, encrypted Supabase storage & zero third-party data selling.',
    metaDescBn:
      'সুখের দোকান কীভাবে আপনার ব্যক্তিগত তথ্য, মোবাইল নম্বর ও অর্ডার সম্পূর্ণ গোপন রাখে—কোনো লগইন নেই, কোনো তৃতীয় পক্ষের কাছে তথ্য বিক্রি নয়।',
    introEn:
      'At Shukher Dokan (সুখের দোকান), couple privacy is the foundation of our brand. We collect only the minimum details strictly required to deliver your plain-box parcel safely anywhere in Bangladesh—and we never sell, rent, or publicly expose your personal information.',
    introBn:
      'সুখের দোকানে গ্রাহকের গোপনীয়তাই আমাদের সর্বোচ্চ অগ্রাধিকার। সারাদেশে আপনার প্লেইন-বক্স পার্সেলটি নিরাপদে পৌঁছে দিতে যতটুকু তথ্য অপরিহার্য, আমরা শুধু ততটুকুই সংগ্রহ করি—এবং আপনার তথ্য কখনোই কারও কাছে বিক্রি বা প্রকাশ করি না।',
    sections: [
      {
        headingEn: '1. Minimum Data We Collect (Zero Mandatory Login)',
        headingBn: '১. আমরা যে ন্যূনতম তথ্য সংগ্রহ করি (কোনো অ্যাকাউন্ট বাধ্যতামূলক নয়)',
        pointsEn: [
          'Guest orders only collect your recipient name, active Bangladesh mobile number, delivery address, and optional discreet delivery note.',
          'Optional bKash/Nagad Transaction IDs (TrxID) are stored strictly to verify your payment and never include your PIN or account balance.',
          'Browser local storage stores only your language preference (Bangla/English), Discreet Mode toggle, shopping bag, and recent order codes on your own device.',
        ],
        pointsBn: [
          'গেস্ট অর্ডারে শুধুমাত্র প্রাপকের নাম, সচল বাংলাদেশি মোবাইল নম্বর, ডেলিভারি ঠিকানা এবং ঐচ্ছিক ডেলিভারি নোট নেওয়া হয়।',
          'বিকাশ বা নগদ TrxID শুধুমাত্র পেমেন্ট যাচাইয়ের জন্য সংরক্ষণ করা হয়; আপনার পিন বা অ্যাকাউন্ট তথ্য কখনোই চাওয়া হয় না।',
          'ব্রাউজারের লোকাল স্টোরেজে শুধু আপনার ভাষা (বাংলা/ইংরেজি), ডিসক্রিট মোড, শপিং ব্যাগ এবং সাম্প্রতিক অর্ডার কোড আপনার নিজের ডিভাইসেই থাকে।',
        ],
      },
      {
        headingEn: '2. Plain-Box Courier Confidentiality',
        headingBn: '২. কুরিয়ার ও পার্সেল গোপনীয়তা সুরক্ষা',
        pointsEn: [
          'Courier partners receive ONLY your name, phone number, delivery address, and a neutral category label ("Lifestyle Gift").',
          'Courier riders, security guards, and third parties are never informed of the product names or contents inside your sealed parcel.',
          'We never send unsolicited promotional SMS or marketing calls that mention product categories.',
        ],
        pointsBn: [
          'কুরিয়ার পার্টনার শুধুমাত্র আপনার নাম, ফোন নম্বর, ঠিকানা এবং নিরপেক্ষ "Lifestyle Gift" ট্যাগ দেখতে পায়।',
          'ডেলিভারি রাইডার, দারোয়ান বা তৃতীয় কোনো ব্যক্তি কখনোই পার্সেলের ভেতরের পণ্যের নাম জানতে পারে না।',
          'আমরা কখনোই পণ্যের ধরন উল্লেখ করে কোনো অপ্রত্যাশিত প্রমোশনাল এসএমএস বা কল করি না।',
        ],
      },
      {
        headingEn: '3. Data Security & Right to Instant Deletion',
        headingBn: '৩. তথ্য নিরাপত্তা ও যেকোনো সময় তথ্য মুছে ফেলার অধিকার',
        pointsEn: [
          'All order records are stored over TLS/SSL encrypted connections in managed PostgreSQL infrastructure with role-restricted admin access.',
          'Under applicable Bangladesh digital privacy standards, you may request permanent deletion of your delivery address or order contact details after delivery completion by messaging our Private Care WhatsApp desk with your Order Code.',
        ],
        pointsBn: [
          'সকল অর্ডার তথ্য TLS/SSL এনক্রিপ্টেড সংযোগের মাধ্যমে সুরক্ষিত ডাটাবেসে সংরক্ষিত থাকে এবং সীমিত অ্যাডমিন অ্যাক্সেসে সুরক্ষিত।',
          'ডেলিভারি সম্পন্ন হওয়ার পর যেকোনো সময় আপনি আমাদের প্রাইভেট হোয়াটসঅ্যাপ কেয়ারে আপনার অর্ডার কোড জানিয়ে আপনার ঠিকানা ও যোগাযোগের তথ্য স্থায়ীভাবে মুছে ফেলার অনুরোধ করতে পারবেন।',
        ],
      },
    ],
  },

  'terms-of-service': {
    slug: 'terms-of-service',
    lastUpdatedEn: 'Aligned with Bangladesh Digital Commerce Operation Guidelines 2021',
    lastUpdatedBn: 'বাংলাদেশ ডিজিটাল কমার্স পরিচালনা নির্দেশিকা ২০২১ অনুসরণে প্রণীত',
    badgeEn: 'Terms & Conditions',
    badgeBn: 'ব্যবহারের শর্তাবলি',
    titleEn: 'Terms of Service & 18+ Adult Wellness Notice',
    titleBn: 'ব্যবহারের শর্তাবলি ও ১৮+ প্রাপ্তবয়স্ক নীতিমালা',
    metaTitleEn: 'Terms of Service & Bangladesh E-Commerce Compliance | Shukher Dokan',
    metaTitleBn: 'ব্যবহারের শর্তাবলি (Terms of Service) | সুখের দোকান বাংলাদেশ',
    metaDescEn:
      'Official Shukher Dokan terms of service aligned with Bangladesh Digital Commerce Operation Guidelines 2021 and Consumer Rights Protection Act 2009. 18+ adults only.',
    metaDescBn:
      'বাংলাদেশ ডিজিটাল কমার্স নির্দেশিকা ২০২১ ও ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ অনুসরণে প্রণীত সুখের দোকানের শর্তাবলি। ১৮+ প্রাপ্তবয়স্কদের জন্য।',
    introEn:
      'By browsing or placing an order on Shukher Dokan (সুখের দোকান), you confirm that you are at least 18 years of age and agree to these transparent terms drafted in compliance with the laws of the People’s Republic of Bangladesh.',
    introBn:
      'সুখের দোকান ওয়েবসাইট ব্যবহার বা অর্ডার করার মাধ্যমে আপনি নিশ্চিত করছেন যে আপনার বয়স ন্যূনতম ১৮ বছর এবং আপনি বাংলাদেশের প্রচলিত আইন ও নিচের স্বচ্ছ শর্তাবলিতে সম্মত।',
    sections: [
      {
        headingEn: '1. Age Eligibility (18+ Adults Only)',
        headingBn: '১. বয়সসীমা (শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের জন্য)',
        pointsEn: [
          'All products, guides, and wellness collections on Shukher Dokan are intended exclusively for consenting adults aged 18 years and older.',
          'We reserve the right to decline or cancel any order if age eligibility or valid contact verification cannot be confirmed.',
        ],
        pointsBn: [
          'সুখের দোকানের সকল পণ্য, গাইড ও কালেকশন শুধুমাত্র ১৮ বছর বা তার বেশি বয়সী প্রাপ্তবয়স্ক দম্পতি ও ব্যক্তিদের জন্য।',
          'বয়স বা সঠিক যোগাযোগের তথ্য যাচাই করতে ব্যর্থ হলে যেকোনো অর্ডার বাতিল করার অধিকার আমরা সংরক্ষণ করি।',
        ],
      },
      {
        headingEn: '2. Transparent Pricing, Stock & Ready-to-Ship Policy',
        headingBn: '২. স্বচ্ছ মূল্য, স্টক ও রেডি-টু-শিপ নীতিমালা',
        pointsEn: [
          'All prices are displayed clearly in Bangladeshi Taka (BDT / ৳) with delivery charges shown transparently before order confirmation.',
          'In accordance with Bangladesh Digital Commerce Operation Guidelines 2021, live catalog items are maintained ready-to-ship from our Dhaka studio. Pre-launch preview hubs are strictly informational and never accept advance payments.',
          'Orders may be placed via Cash on Delivery (COD), bKash Send Money, Nagad Send Money, or private WhatsApp confirmation.',
        ],
        pointsBn: [
          'সকল পণ্যের মূল্য স্পষ্টভাবে বাংলাদেশি টাকায় (৳) প্রদর্শিত হয় এবং অর্ডার কনফার্মের আগেই ডেলিভারি চার্জ জানানো হয়।',
          'বাংলাদেশ ডিজিটাল কমার্স নির্দেশিকা ২০২১ অনুযায়ী আমাদের লাইভ পণ্যগুলো ঢাকার স্টুডিও থেকে রেডি-টু-শিপ অবস্থায় থাকে। আসন্ন প্রি-লঞ্চ কালেকশনে কোনো অগ্রিম টাকা নেওয়া হয় না।',
          'আপনি ক্যাশ অন ডেলিভারি (COD), বিকাশ, নগদ অথবা প্রাইভেট হোয়াটসঅ্যাপের মাধ্যমে অর্ডার নিশ্চিত করতে পারবেন।',
        ],
      },
      {
        headingEn: '3. Curated Retailer Model & Original Producer Certifications',
        headingBn: '৩. কিউরেটেড রিটেইলার ও মূল উৎপাদকের সার্টিফিকেশন নীতি',
        pointsEn: [
          'Shukher Dokan operates strictly as an independent curated retail boutique and distributor in Bangladesh—NOT as a medical or pharmaceutical manufacturer.',
          'All products are sourced in factory-sealed condition from vetted original producers and brand suppliers. Product quality, purity, and laboratory certifications (such as producer COA or origin testing) are held by and belong to the respective original producers.',
          'Where supplied by the producer, relevant batch/producer certification details can be requested via our WhatsApp Care Desk. Customers may also cancel any order free of charge before courier handover.',
          'Every parcel is checked for intact factory seals and clear expiry dates prior to dispatch in alignment with the Consumer Rights Protection Act 2009 (Bangladesh).',
        ],
        pointsBn: [
          'সুখের দোকান বাংলাদেশের একটি স্বাধীন কিউরেটেড অনলাইন রিটেইল বুটিক ও ডিস্ট্রিবিউটর হিসেবে পরিচালিত হয়—কোনো ওষুধ প্রস্তুতকারক বা ল্যাবরেটরি হিসেবে নয়।',
          'প্রতিটি পণ্য যাচাইকৃত মূল উৎপাদক বা ব্র্যান্ড সাপ্লায়ারের কাছ থেকে ফ্যাক্টরি-সিলযুক্ত অবস্থায় সংগ্রহ করা হয়। পণ্যের গুণগত মান, বিশুদ্ধতা ও ল্যাব সার্টিফিকেশন মূল উৎপাদকের নিজস্ব সার্টিফিকেশনের ওপর ভিত্তি করে প্রদান করা হয়।',
          'উৎপাদক কর্তৃক প্রদত্ত ব্যাচ বা সার্টিফিকেশন তথ্য প্রয়োজন হলে আমাদের প্রাইভেট হোয়াটসঅ্যাপ কেয়ারে যোগাযোগ করে জানতে পারবেন। কুরিয়ারে দেওয়ার আগে যেকোনো সময় বিনা খরচে অর্ডার বাতিল করা যাবে।',
          'ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ অনুসরণে পাঠানোর আগে প্রতিটি পণ্যের অক্ষত সিল ও মেয়াদ যাচাই করা হয়।',
        ],
      },
      {
        headingEn: '4. Governing Law & Transparent Retailer Identity',
        headingBn: '৪. প্রযোজ্য আইন ও রিটেইলার পরিচিতি',
        pointsEn: [
          'These terms are governed by the laws of the People’s Republic of Bangladesh, including the Digital Commerce Operation Guidelines 2021 and Consumer Rights Protection Act 2009.',
          'Retailer Identity: Shukher Dokan — Independent Curated Lifestyle & Wellness Retail Store, Dhaka, Bangladesh. Producer brand labels, batch details, and origin markings remain clearly visible on original product packaging.',
        ],
        pointsBn: [
          'এই শর্তাবলি গণপ্রজাতন্ত্রী বাংলাদেশের প্রচলিত আইন, ডিজিটাল কমার্স পরিচালনা নির্দেশিকা ২০২১ এবং ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ দ্বারা পরিচালিত।',
          'রিটেইলার পরিচিতি: সুখের দোকান — স্বাধীন কিউরেটেড লাইফস্টাইল ও ওয়েলনেস অনলাইন স্টোর, ঢাকা, বাংলাদেশ। প্রতিটি পণ্যের মূল প্যাকেটে উৎপাদকের নিজস্ব লেবেল ও ব্যাচ তথ্য স্পষ্টভাবে থাকে।',
        ],
      },
    ],
  },

  'refund-return-policy': {
    slug: 'refund-return-policy',
    lastUpdatedEn: 'Bangladesh Digital Commerce Guidelines 2021 Compliant',
    lastUpdatedBn: 'বাংলাদেশ ডিজিটাল কমার্স নির্দেশিকা ২০২১ অনুসরণে প্রণীত',
    badgeEn: 'Returns & Refunds',
    badgeBn: 'রিটার্ন ও রিফান্ড নীতি',
    titleEn: 'Return, Replacement & Refund Policy',
    titleBn: 'পণ্য ফেরত, রিপ্লেসমেন্ট ও টাকা রিফান্ড নীতিমালা',
    metaTitleEn: 'Return, Replacement & Refund Policy Bangladesh | Shukher Dokan',
    metaTitleBn: 'রিটার্ন ও রিফান্ড নীতিমালা | সুখের দোকান বাংলাদেশ',
    metaDescEn:
      'Fair, transparent Bangladesh return & refund policy: free replacement within 48h for damaged/wrong items, hygiene seal standards for edibles & oils, and 7-working-day bKash/Nagad refunds.',
    metaDescBn:
      'ভাঙা বা ভুল পণ্যে ৪৮ ঘণ্টার মধ্যে ফ্রি রিপ্লেসমেন্ট, সিলযুক্ত পণ্যের স্বাস্থ্যবিধি শর্ত এবং ৭ কর্মদিবসের মধ্যে বিকাশ/নগদে নিশ্চিত রিফান্ড নীতি।',
    introEn:
      'Your trust means everything to us. Because our collection includes personal consumable wellness products and skin oils, we maintain strict hygiene standards alongside a 100% fair replacement and refund guarantee.',
    introBn:
      'আপনার আস্থাই আমাদের সবচেয়ে বড় সম্পদ। আমাদের পণ্যের মধ্যে ভোজ্য বোটানিক্যাল ও ত্বকের অয়েল থাকায় আমরা কঠোর স্বাস্থ্যবিধি মেনে চলার পাশাপাশি ১০০% ন্যায্য রিপ্লেসমেন্ট ও রিফান্ড নিশ্চয়তা দিই।',
    sections: [
      {
        headingEn: '1. Eligible Cases for Free Replacement or Full Refund (Within 48 Hours)',
        headingBn: '১. যেসব ক্ষেত্রে ফ্রি রিপ্লেসমেন্ট বা সম্পূর্ণ রিফান্ড পাবেন (৪৮ ঘণ্টার মধ্যে)',
        pointsEn: [
          'The glass bottle, jar, or outer seal arrived broken, leaking, or physically damaged in transit.',
          'You received a different product or wrong quantity compared to your Order Code.',
          'The product arrived past its printed expiry date or with a manufacturing defect.',
          'Please share a short photo/unboxing clip privately on our WhatsApp Care Desk within 48 hours of delivery so we can arrange an immediate free replacement.',
        ],
        pointsBn: [
          'পরিবহনকালে কাঁচের বোতল, জার বা সিল ভেঙে গেলে বা লিক হয়ে পৌঁছালে।',
          'আপনার অর্ডার কোডের সাথে অমিল কোনো পণ্য বা কম সংখ্যক পণ্য পেলে।',
          'পণ্যের মেয়াদ উত্তীর্ণ থাকলে বা কোনো ম্যানুফ্যাকচারিং ত্রুটি থাকলে।',
          'ডেলিভারি পাওয়ার ৪৮ ঘণ্টার মধ্যে প্রাইভেট হোয়াটসঅ্যাপে একটি ছবি বা ছোট আনবক্সিং ভিডিও পাঠালেই আমরা সম্পূর্ণ বিনা খরচে নতুন পণ্য পাঠিয়ে দেব।',
        ],
      },
      {
        headingEn: '2. Hygiene & Opened-Seal Policy (Non-Returnable Items)',
        headingBn: '২. স্বাস্থ্যবিধি ও সিল খোলা পণ্যের শর্তাবলি',
        pointsEn: [
          'For customer safety and hygiene, opened or unsealed consumable products (Shilajit honey, cacao truffles, botanical drops, edible honey), opened topical oils, and worn silk accessories cannot be returned for change-of-mind.',
          'Unopened, factory-sealed items in original condition may be exchanged within 3 days of delivery (standard courier fee applies for voluntary exchanges).',
        ],
        pointsBn: [
          'স্বাস্থ্যবিধি ও নিরাপত্তার স্বার্থে সিল খোলা বা ব্যবহৃত ভোজ্য পণ্য (শিলাজিৎ মধু, চকলেট, ড্রপস, এডিবল হানি), খোলা ম্যাসাজ অয়েল ও ব্যবহৃত সিল্ক অ্যাক্সেসরিজ পছন্দ পরিবর্তনের কারণে ফেরত নেওয়া সম্ভব নয়।',
          'সিল অক্ষত ও সম্পূর্ণ অব্যবহৃত পণ্য ডেলিভারির ৩ দিনের মধ্যে এক্সচেঞ্জ করা যাবে (স্বেচ্ছায় এক্সচেঞ্জে সাধারণ কুরিয়ার চার্জ প্রযোজ্য)।',
        ],
      },
      {
        headingEn: '3. Fast Refund Timeline (Compliant with Ministry of Commerce BD)',
        headingBn: '৩. দ্রুত টাকা রিফান্ড সময়সীমা (বাণিজ্য মন্ত্রণালয় নির্দেশিকা অনুযায়ী)',
        pointsEn: [
          'Approved refunds for prepaid bKash or Nagad orders (due to cancellation before dispatch, stock-out, or verified damage) are processed within 3 to 7 working days (maximum 10 working days per Bangladesh Digital Commerce Guidelines 2021).',
          'Refunds are always sent back to the exact original bKash/Nagad number used during payment—with zero hidden deduction for store-side errors.',
        ],
        pointsBn: [
          'অগ্রিম বিকাশ বা নগদে পরিশোধিত কোনো অর্ডার ডিসপ্যাচের আগে বাতিল হলে, স্টক শেষ হলে বা ক্ষতিগ্রস্ত পণ্য প্রমাণিত হলে ৩ থেকে ৭ কর্মদিবসের মধ্যে (সর্বোচ্চ ১০ কর্মদিবস) টাকা রিফান্ড করা হয়।',
          'রিফান্ড সর্বদা আপনার পেমেন্ট করা মূল বিকাশ বা নগদ নম্বরেই পাঠানো হয় এবং আমাদের ত্রুটির ক্ষেত্রে কোনো চার্জ কাটা হয় না।',
        ],
      },
    ],
  },

  'shipping-policy': {
    slug: 'shipping-policy',
    lastUpdatedEn: '24h Dhaka Dispatch · Nationwide 64 Districts',
    lastUpdatedBn: 'ঢাকায় ২৪ ঘণ্টায় · সারাদেশে ৬৪ জেলায় প্লেইন ডেলিভারি',
    badgeEn: 'Discreet Shipping',
    badgeBn: 'গোপনীয় ডেলিভারি নীতি',
    titleEn: 'Discreet Shipping & Nationwide Delivery Policy',
    titleBn: '১০০% গোপনীয় শিপিং ও সারাদেশে ডেলিভারি নীতিমালা',
    metaTitleEn: 'Discreet Shipping & Delivery Policy Bangladesh | Shukher Dokan',
    metaTitleBn: 'গোপনীয় শিপিং ও ডেলিভারি নীতিমালা | সুখের দোকান বাংলাদেশ',
    metaDescEn:
      '24-48h Dhaka delivery (৳70), 2-4 days nationwide across all 64 Bangladesh districts (৳130), FREE over ৳3,000. 100% plain unbranded Lifestyle Gift box.',
    metaDescBn:
      'ঢাকায় ২৪–৪৮ ঘণ্টায় (৭০৳), সারাদেশে ২–৪ দিনে (১৩০৳) এবং ৩,০০০৳+ অর্ডারে ফ্রি ডেলিভারি। বাইরে একদম সাধারণ Lifestyle Gift বক্স।',
    introEn:
      'Every order from Shukher Dokan is packed by hand inside an unbranded kraft outer shipping box and dispatched swiftly within 24 to 48 hours across all 64 districts of Bangladesh.',
    introBn:
      'সুখের দোকানের প্রতিটি অর্ডার আমাদের ঢাকার স্টুডিও থেকে নিজস্ব তত্ত্বাবধানে আনব্র্যান্ডেড প্লেইন বক্সে প্যাক করে ২৪–৪৮ ঘণ্টার মধ্যে সারাদেশে ৬৪ জেলায় পাঠানো হয়।',
    sections: [
      {
        headingEn: '1. Dispatch & Delivery Timeframes',
        headingBn: '১. ডিসপ্যাচ ও ডেলিভারি সময়সীমা',
        pointsEn: [
          'Order Dispatch: All confirmed ready-to-ship orders are handed to our courier partner within 24–48 hours.',
          'Inside Dhaka Metro: Standard delivery within 24 to 48 hours (1–3 working days maximum during peak/weather events).',
          'Outside Dhaka (All 64 Districts): Standard delivery within 2 to 4 working days (well within Bangladesh’s statutory 10-day inter-district ceiling).',
        ],
        pointsBn: [
          'অর্ডার ডিসপ্যাচ: নিশ্চিত হওয়া প্রতিটি রেডি-টু-শিপ অর্ডার ২৪–৪৮ ঘণ্টার মধ্যে কুরিয়ারে হস্তান্তর করা হয়।',
          'ঢাকা মেট্রোর ভেতরে: সাধারণত ২৪ থেকে ৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি (সর্বোচ্চ ১–৩ কর্মদিবস)।',
          'ঢাকার বাইরে (সারাদেশে ৬৪ জেলা): সাধারণত ২ থেকে ৪ কর্মদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়।',
        ],
      },
      {
        headingEn: '2. Transparent Delivery Charges',
        headingBn: '২. ডেলিভারি চার্জ',
        pointsEn: [
          'Inside Dhaka City: ৳70 flat rate.',
          'Outside Dhaka / Nationwide: ৳130 flat rate.',
          'Orders of ৳3,000 or more: 100% FREE plain discreet delivery anywhere in Bangladesh.',
        ],
        pointsBn: [
          'ঢাকা সিটির ভেতরে: মাত্র ৭০ টাকা।',
          'ঢাকার বাইরে সারাদেশে: মাত্র ১৩০ টাকা।',
          '৩,০০০ টাকা বা তার বেশি অর্ডারে: সারাদেশে সম্পূর্ণ ফ্রি প্লেইন ডেলিভারি।',
        ],
      },
      {
        headingEn: '3. 100% Plain "Lifestyle Gift" Packaging Standard',
        headingBn: '৩. ১০০% প্লেইন "Lifestyle Gift" প্যাকিং নিশ্চয়তা',
        pointsEn: [
          'Outer Box: Solid unbranded brown kraft carton sealed cleanly with plain tamper-evident tape. Zero logos, zero brand names, zero product descriptions.',
          'Courier Waybill: Marked strictly as "Lifestyle Gift" with sender listed neutrally as "Lifestyle Studio".',
          'Inner Keepsake Box: Only when you open the plain carton in private do you reveal our signature crimson-ribbon luxury box.',
        ],
        pointsBn: [
          'বাইরের বক্স: একদম সাধারণ ব্রাউন ক্রাফট বক্স, যাতে কোনো লোগো, দোকানের নাম বা পণ্যের বিবরণ থাকে না।',
          'কুরিয়ার লেবেল: পণ্যের ধরনে শুধু "Lifestyle Gift" এবং প্রেরক হিসেবে "Lifestyle Studio" লেখা থাকে।',
          'ভেতরের গিফট বক্স: শুধুমাত্র আপনি ঘরে বসে বাইরের বক্সটি খুললেই ভেতরের লাল রিবনযুক্ত প্রিমিয়াম বক্সটি দেখতে পাবেন।',
        ],
      },
    ],
  },

  'health-disclaimer': {
    slug: 'health-disclaimer',
    lastUpdatedEn: 'DGDA / BFSA Herbal Wellness & Google YMYL Safety Standard',
    lastUpdatedBn: 'বোটানিক্যাল ওয়েলনেস ও স্বাস্থ্য সচেতনতা ডিসক্লেইমার',
    badgeEn: 'Wellness & Safety Disclaimer',
    badgeBn: 'স্বাস্থ্য ও বোটানিক্যাল ডিসক্লেইমার',
    titleEn: 'Herbal Wellness, Nutrition & Medical Disclaimer',
    titleBn: 'বোটানিক্যাল ওয়েলনেস, পুষ্টি ও মেডিকেল ডিসক্লেইমার',
    metaTitleEn: 'Herbal Wellness & Medical Disclaimer | Shukher Dokan Bangladesh',
    metaTitleBn: 'স্বাস্থ্য ও বোটানিক্যাল ডিসক্লেইমার | সুখের দোকান বাংলাদেশ',
    metaDescEn:
      'Important wellness & safety notice for Shilajit honey, botanical mood chocolates, drops, and topical massage oils: natural lifestyle supplements, not prescription medicines. 18+ adults only.',
    metaDescBn:
      'শিলাজিৎ মধু, বোটানিক্যাল চকলেট, ড্রপস ও ম্যাসাজ অয়েলের গুরুত্বপূর্ণ স্বাস্থ্য সতর্কতা: এগুলো প্রাকৃতিক ওয়েলনেস পণ্য, প্রেসক্রিপশন ওষুধ নয়।',
    introEn:
      'Shukher Dokan celebrates healthy, joyful intimacy through honest, natural botanical wellness. To protect every customer’s health and stay 100% compliant with Bangladesh regulatory standards (DGDA / BFSA) and global wellness transparency, please read this safety notice before using any consumable or topical product.',
    introBn:
      'সুখের দোকান প্রাকৃতিক ও নিরাপদ বোটানিক্যাল ওয়েলনেসের মাধ্যমে আনন্দময় ঘনিষ্ঠতাকে উৎসাহিত করে। প্রতিটি গ্রাহকের সুস্বাস্থ্য নিশ্চিত করতে এবং বাংলাদেশের প্রচলিত স্বাস্থ্যবিধি মেনে চলতে যেকোনো পণ্য ব্যবহারের আগে নিচের সতর্কতাগুলো মনোযোগ দিয়ে পড়ুন।',
    sections: [
      {
        headingEn: '1. Not Prescription Medicine (No Disease Cure Claims)',
        headingBn: '১. প্রেসক্রিপশন ওষুধ নয় (রোগ নিরাময়ের দাবি নয়)',
        pointsEn: [
          'All consumable items (including Himalayan Shilajit Honey, Botanical Cacao Truffles, Herbal Drops, and Edible Honey) and topical botanical oils offered on Shukher Dokan are traditional natural wellness, nutritional, and lifestyle products—NOT prescription pharmaceutical drugs.',
          'Statements on this website regarding traditional botanical benefits, trace minerals, or mood support have not been evaluated by the Directorate General of Drug Administration (DGDA) or FDA to diagnose, treat, cure, or prevent any medical disease or clinical disorder.',
          'Nothing on this website or in our Journal constitutes medical advice or replaces consultation with a registered BMDC-licensed physician.',
        ],
        pointsBn: [
          'সুখের দোকানের সকল ভোজ্য পণ্য (হিমালয়ান শিলাজিৎ মধু, বোটানিক্যাল চকলেট, হার্বাল ড্রপস ও এডিবল হানি) এবং ম্যাসাজ অয়েল হলো প্রাকৃতিক লাইফস্টাইল ও পুষ্টি-সহায়ক ওয়েলনেস পণ্য—কোনো প্রেসক্রিপশন ওষুধ নয়।',
          'এই ওয়েবসাইটে প্রদত্ত প্রাকৃতিক উপাদান ও পুষ্টিগুণ সংক্রান্ত তথ্যগুলো কোনো রোগ নির্ণয়, চিকিৎসা বা নিরাময়ের দাবি করে না এবং DGDA বা FDA দ্বারা ওষুধ হিসেবে মূল্যায়িত নয়।',
          'আমাদের ওয়েবসাইট বা জার্নালের কোনো তথ্যই রেজিস্টার্ড চিকিৎসকের পরামর্শের বিকল্প নয়।',
        ],
      },
      {
        headingEn: '2. When to Consult a Doctor First',
        headingBn: '২. কখন আগে চিকিৎসকের পরামর্শ নেবেন',
        pointsEn: [
          'Consult your doctor before consuming Shilajit, ashwagandha, saffron, damiana, or dark cacao botanical blends if you have cardiovascular conditions, high/low blood pressure, kidney/liver conditions, diabetes, hemochromatosis (high iron), or take regular prescription medication.',
          'Do not consume botanical wellness supplements during pregnancy or breastfeeding without direct physician approval.',
          'Strictly keep all products out of reach of children; intended for adults aged 18+ only.',
        ],
        pointsBn: [
          'আপনার যদি হৃদরোগ, উচ্চ বা নিম্ন রক্তচাপ, ডায়াবেটিস, কিডনি/লিভারের সমস্যা, শরীরে অতিরিক্ত আয়রন থাকে অথবা নিয়মিত প্রেসক্রিপশন ওষুধ সেবন করেন, তবে শিলাজিৎ, অশ্বগন্ধা, জাফরান বা বোটানিক্যাল পণ্য গ্রহণের আগে চিকিৎসকের পরামর্শ নিন।',
          'গর্ভাবস্থায় বা স্তন্যদানকালে চিকিৎসকের সরাসরি পরামর্শ ছাড়া কোনো হার্বাল সাপ্লিমেন্ট গ্রহণ করবেন না।',
          'সকল পণ্য শিশুদের নাগালের বাইরে রাখুন; শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের ব্যবহারের জন্য।',
        ],
      },
      {
        headingEn: '3. Topical Oils, Allergens & Patch-Test Guidance',
        headingBn: '৩. ম্যাসাজ অয়েল, অ্যালার্জি ও প্যাচ-টেস্ট নির্দেশিকা',
        pointsEn: [
          'Always perform a small 24-hour skin patch test on your inner wrist before full-body use of any botanical massage oil or aromatic elixir.',
          'Oil-based massage blends are for external skin massage only and should NOT be used directly with latex condoms (oils degrade latex). Discontinue immediately if any skin irritation occurs.',
          'Allergen Notice: Botanical honey & cacao blends may contain natural honey, cacao, sesame/almond carrier oils, or botanical spices (clove, cinnamon, saffron). Always read the printed ingredient label on the box before consumption.',
        ],
        pointsBn: [
          'যেকোনো বোটানিক্যাল ম্যাসাজ অয়েল বা অ্যারোমেটিক এলিক্সির পুরো শরীরে ব্যবহারের আগে হাতের কব্জির ভেতরের অংশে অল্প লাগিয়ে ২৪ ঘণ্টার প্যাচ-টেস্ট করে নিন।',
          'অয়েল-ভিত্তিক ম্যাসাজ ব্লেন্ড শুধুমাত্র বাহ্যিক ত্বকে ব্যবহারের জন্য—ল্যাটেক্স কনডমের সাথে সরাসরি অয়েল ব্যবহার করবেন না। কোনো জ্বালাপোড়া অনুভূত হলে ব্যবহার বন্ধ করুন।',
          'অ্যালার্জি সতর্কতা: ভোজ্য পণ্যে প্রাকৃতিক মধু, কোকো, বাদাম/তিল তেল বা জাফরান-দারুচিনি থাকতে পারে। ব্যবহারের আগে বক্সের গায়ে লেখা উপাদানের তালিকা ভালোভাবে দেখে নিন।',
        ],
      },
      {
        headingEn: '4. Producer Declarations & Individual Results',
        headingBn: '৪. উৎপাদকের তথ্য ও ব্যক্তিগত ফলাফলের ভিন্নতা',
        pointsEn: [
          'Shukher Dokan is a curated retailer carrying products backed by original producer/manufacturer quality declarations and certifications; Shukher Dokan does not hold independent clinical or pharmaceutical manufacturing certifications.',
          'Nutritional summaries and ingredient profiles on product pages are compiled from producer specifications for general consumer transparency. Always read the original sealed producer label and warnings before use.',
          'Customer stories and reviews reflect genuine individual experiences across Bangladesh. Because sleep, stress, nutrition, and body chemistry differ from person to person, individual wellness experiences naturally vary.',
        ],
        pointsBn: [
          'সুখের দোকান একটি কিউরেটেড রিটেইল স্টোর হিসেবে মূল উৎপাদকের সার্টিফায়েড ও সিলযুক্ত পণ্য সরবরাহ করে; সুখের দোকান নিজে কোনো ক্লিনিক্যাল বা ফার্মাসিউটিক্যাল প্রস্তুতকারক নয়।',
          'পণ্যের পেজে প্রদত্ত পুষ্টিগুণ ও উপাদানের তালিকা মূল উৎপাদকের তথ্যের ভিত্তিতে স্বচ্ছতার জন্য উপস্থাপিত। ব্যবহারের আগে সর্বদা মূল সিলযুক্ত প্যাকেটের লেবেল ও নির্দেশাবলি দেখে নিন।',
          'ওয়েবসাইটে প্রকাশিত দম্পতিদের অভিজ্ঞতা তাঁদের ব্যক্তিগত অনুভূতির প্রতিফলন। ঘুম, মানসিক চাপ, খাদ্যাভ্যাস ও শারীরিক গঠনের ভিন্নতার কারণে একেকজনের অভিজ্ঞতা স্বাভাবিকভাবেই ভিন্ন হতে পারে।',
        ],
      },
    ],
  },
};
