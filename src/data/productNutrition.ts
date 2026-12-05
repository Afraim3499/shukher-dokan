export interface NutrientBadge {
  nameEn: string;
  nameBn: string;
  amountEn: string;
  amountBn: string;
  roleEn: string;
  roleBn: string;
}

export interface NutritionRow {
  labelEn: string;
  labelBn: string;
  valueEn: string;
  valueBn: string;
}

export interface ProductWellnessProfile {
  kind: 'edible' | 'topical' | 'duo-kit';
  servingLabelEn: string;
  servingLabelBn: string;
  benefitsEn: string[];
  benefitsBn: string[];
  vitaminsAndActives: NutrientBadge[];
  nutritionFacts: NutritionRow[];
  safetyNoteEn: string;
  safetyNoteBn: string;
}

const DEFAULT_WELLNESS_PROFILE: ProductWellnessProfile = {
  kind: 'edible',
  servingLabelEn: 'Per Recommended Evening Serving',
  servingLabelBn: 'প্রতি সন্ধ্যার প্রস্তাবিত পরিবেশনায়',
  benefitsEn: [
    'Supports natural evening relaxation, circulation comfort, and unhurried couple closeness.',
    'Crafted from clean botanicals with zero harsh synthetic numbing agents or artificial dyes.',
    'Rich in naturally occurring plant polyphenols and soothing antioxidants.',
    'Designed for gentle, predictable comfort for Bangladeshi adults (18+).',
  ],
  benefitsBn: [
    'স্বাভাবিক প্রশান্তি, সতেজতা ও ধীরগতির দম্পতি ঘনিষ্ঠতায় সহায়ক।',
    'ক্ষতিকর অসাড়কারী কেমিক্যাল বা কৃত্রিম রঙ ছাড়াই খাঁটি প্রাকৃতিক উপাদানে তৈরি।',
    'প্রাকৃতিক প্ল্যান্ট পলিফেনল ও অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ।',
    '১৮+ প্রাপ্তবয়স্কদের আরামদায়ক ও নিরাপদ ব্যবহারের জন্য তৈরি।',
  ],
  vitaminsAndActives: [
    {
      nameEn: 'Vitamin E (Tocopherol)',
      nameBn: 'ভিটামিন ই (টোকোফেরল)',
      amountEn: 'Natural Antioxidant',
      amountBn: 'প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট',
      roleEn: 'Supports skin & cellular vitality',
      roleBn: 'ত্বক ও কোষের সতেজতা বজায় রাখে',
    },
    {
      nameEn: 'Trace Minerals',
      nameBn: 'ট্রেস মিনারেলস',
      amountEn: 'Bioavailable Blend',
      amountBn: 'সহজশোষণীয় মিনারেল',
      roleEn: 'Supports natural energy & stamina',
      roleBn: 'স্বাভাবিক প্রাণশক্তি ও স্ট্যামিনা জোগায়',
    },
  ],
  nutritionFacts: [
    { labelEn: 'Artificial Preservatives', labelBn: 'কৃত্রিম প্রিজারভেটিভ', valueEn: '0%', valueBn: '০%' },
    { labelEn: 'Numbing Chemicals (Lidocaine)', labelBn: 'অসাড়কারী কেমিক্যাল', valueEn: '0% (Free)', valueBn: '০% (মুক্ত)' },
    { labelEn: 'Quality Standard', labelBn: 'মান নিয়ন্ত্রণ', valueEn: 'Producer Certified', valueBn: 'উৎপাদক-সার্টিফায়েড' },
  ],
  safetyNoteEn:
    'For adults 18+. Natural wellness product—not a prescription medicine. Check box ingredients if you have food or botanical allergies.',
  safetyNoteBn:
    'শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের জন্য। এটি প্রাকৃতিক ওয়েলনেস পণ্য, প্রেসক্রিপশন ওষুধ নয়। অ্যালার্জি থাকলে বক্সের উপাদান দেখে নিন।',
};

export const PRODUCT_WELLNESS_PROFILES: Record<string, ProductWellnessProfile> = {
  'himalayan-gold-shilajit-resin': {
    kind: 'edible',
    servingLabelEn: 'Per Pea-Sized Scoop (Approx. 500mg Pure Resin)',
    servingLabelBn: 'প্রতি মটরদানা সমান ডোজ (প্রায় ৫০০ মি.গ্রা. খাঁটি রেজিন)',
    benefitsEn: [
      'Supports sustained masculine vitality, natural stamina, and daily physical endurance.',
      '75%+ bioactive fulvic acid enhances cellular nutrient absorption and helps reduce everyday fatigue.',
      'Supplies 84+ naturally ionic trace minerals including zinc, magnesium, and iron.',
      '100% pure high-altitude resin—sourced with Producer COA heavy-metal testing & zero added sugar.',
    ],
    benefitsBn: [
      'পুরুষদের স্বাভাবিক প্রাণশক্তি, দৈহিক স্ট্যামিনা এবং দীর্ঘস্থায়ী কর্মক্ষমতা বাড়াতে সহায়ক।',
      '৭৫%+ ফালভিক অ্যাসিড কোষে পুষ্টি শোষণ বাড়ায় এবং সারাদিনের ক্লান্তি দূর করতে সাহায্য করে।',
      'জিংক, ম্যাগনেসিয়াম ও আয়রনসহ ৮৪+ প্রাকৃতিক আয়নিক ট্রেস মিনারেল সরবরাহ করে।',
      'উৎপাদক-যাচাইকৃত খাঁটি হিমালয়ান রেজিন—হেভি-মেটাল টেস্টেড ও কোনো বাড়তি চিনি বা ফিলার নেই।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Fulvic & Humic Acid',
        nameBn: 'ফালভিক ও হিউমিক অ্যাসিড',
        amountEn: '≥75% Resin Grade',
        amountBn: '≥৭৫% রেজিন গ্রেড',
        roleEn: 'Cellular energy & mineral transport',
        roleBn: 'কোষীয় শক্তি ও মিনারেল শোষণ বাড়ায়',
      },
      {
        nameEn: '84+ Ionic Trace Minerals',
        nameBn: '৮৪+ আয়নিক ট্রেস মিনারেল',
        amountEn: 'Zinc · Iron · Mg',
        amountBn: 'জিংক · আয়রন · ম্যাগনেসিয়াম',
        roleEn: 'Supports vitality & natural stamina',
        roleBn: 'স্বাভাবিক শক্তি ও কর্মক্ষমতায় সহায়ক',
      },
      {
        nameEn: 'Dibenzo-α-Pyrones (DBPs)',
        nameBn: 'ডাইবেঞ্জো-আলফা-পাইরোন',
        amountEn: 'Bioactive Core',
        amountBn: 'বায়োঅ্যাক্টিভ উপাদান',
        roleEn: 'Supports mitochondrial stamina & recovery',
        roleBn: 'ক্লান্তি দূর ও দ্রুত পুনরুজ্জীবনে সহায়ক',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Net Weight (60–90 Servings)', labelBn: 'নেট ওজন (৬০–৯০ ডোজ)', valueEn: '30 g Pure Resin', valueBn: '৩০ গ্রাম খাঁটি রেজিন' },
      { labelEn: 'Energy (Calories / 500mg)', labelBn: 'ক্যালরি (প্রতি ডোজ)', valueEn: '< 2 kcal', valueBn: '< ২ কিলোক্যালরি' },
      { labelEn: 'Added Sugar / Fillers', labelBn: 'বাড়তি চিনি / ফিলার', valueEn: '0 g (100% Pure)', valueBn: '০ গ্রাম (শতভাগ খাঁটি)' },
      { labelEn: 'Fulvic Acid Standard', labelBn: 'ফালভিক অ্যাসিড মান', valueEn: '≥ 75% Bioactive', valueBn: '≥ ৭৫% বায়োঅ্যাক্টিভ' },
      { labelEn: 'Heavy-Metal & Steroid Check', labelBn: 'হেভি-মেটাল ও স্টেরয়েড', valueEn: 'Producer COA Verified', valueBn: 'উৎপাদক COA-যাচাইকৃত' },
    ],
    safetyNoteEn:
      'Pure concentrated mineral resin for adults 18+. Do not exceed 500mg twice daily. Consult your physician if you have hemochromatosis (high iron), kidney conditions, or take prescription BP/heart medicine.',
    safetyNoteBn:
      '১৮+ প্রাপ্তবয়স্কদের জন্য খাঁটি মিনারেল রেজিন। দিনে দুবারের বেশি ৫০০ মি.গ্রা. গ্রহণ করবেন না। উচ্চ আয়রন, কিডনি সমস্যা বা হৃদরোগের ওষুধ খেলে চিকিৎসকের পরামর্শ নিন।',
  },

  'couple-mood-dark-chocolate': {
    kind: 'edible',
    servingLabelEn: 'Per 1 Foil-Sealed Mood Square (10g)',
    servingLabelBn: 'প্রতি ১টি ফয়েল-সিল্ড মুড চকলেট (১০ গ্রাম)',
    benefitsEn: [
      '72% dark cacao supplies natural theobromine & phenylethylamine (the "romance molecule").',
      'Peruvian maca root & red ginseng support warm vitality, mood lift, and relaxed blood flow.',
      'Damiana leaf & Kashmiri saffron help melt daily stress so both partners feel naturally drawn closer.',
      '100% hormone-free, food-grade botanical cacao with zero palm oil or waxy coatings.',
    ],
    benefitsBn: [
      '৭২% ডার্ক কোকোতে থাকা প্রাকৃতিক থিওব্রোমিন ও ফেনাইলইথাইলাম মনকে আনন্দময় ও রোমান্টিক করে।',
      'পেরুভিয়ান মাকা রুট ও রেড জিনসেং উষ্ণ প্রাণশক্তি ও স্বাভাবিক রক্তসঞ্চালনে সহায়ক।',
      'ড্যামিয়ানা ও কাশ্মীরি জাফরান সারাদিনের মানসিক চাপ কমিয়ে দুজনকে কাছে টেনে আনে।',
      '১০০% হরমোন-মুক্ত ও পাম অয়েল মুক্ত—খাঁটি কোকো বাটারের মখমলি স্বাদ।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Cacao Flavanols & Theobromine',
        nameBn: 'কোকো ফ্ল্যাভানল ও থিওব্রোমিন',
        amountEn: '72% Dark Cacao',
        amountBn: '৭২% ডার্ক কোকো',
        roleEn: 'Natural feel-good warmth & glow',
        roleBn: 'আনন্দময় অনুভূতি ও উষ্ণতা বাড়ায়',
      },
      {
        nameEn: 'Peruvian Maca & Red Ginseng',
        nameBn: 'পেরুভিয়ান মাকা ও রেড জিনসেং',
        amountEn: 'Adaptogenic Roots',
        amountBn: 'অ্যাডাপ্টোজেনিক মূল',
        roleEn: 'Supports couple energy & desire',
        roleBn: 'দুজনের প্রাণশক্তি ও আগ্রহে সহায়ক',
      },
      {
        nameEn: 'Damiana & Saffron Crocin',
        nameBn: 'ড্যামিয়ানা ও জাফরান ক্রোসিন',
        amountEn: 'Botanical Mood Blend',
        amountBn: 'বোটানিক্যাল মুড ব্লেন্ড',
        roleEn: 'Eases evening stress naturally',
        roleBn: 'সন্ধ্যার ক্লান্তি ও টেনশন কমায়',
      },
      {
        nameEn: 'Magnesium & Iron',
        nameBn: 'ম্যাগনেসিয়াম ও আয়রন',
        amountEn: '10% DV / Square',
        amountBn: '১০% দৈনিক চাহিদা',
        roleEn: 'Relaxes tension & fuels vitality',
        roleBn: 'মানসিক চাপ কমায় ও সতেজতা দেয়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Box Contents', labelBn: 'বক্সের পরিমাণ', valueEn: '6 Foil Squares (60g)', valueBn: '৬ পিস ফয়েল-সিল্ড (৬০ গ্রাম)' },
      { labelEn: 'Energy (Calories / Square)', labelBn: 'ক্যালরি (প্রতি পিস)', valueEn: '54 kcal', valueBn: '৫৪ কিলোক্যালরি' },
      { labelEn: 'Dietary Fiber', labelBn: 'ডায়েটারি ফাইবার', valueEn: '1.3 g', valueBn: '১.৩ গ্রাম' },
      { labelEn: 'Healthy Cacao Butter Fat', labelBn: 'স্বাস্থ্যকর কোকো ফ্যাট', valueEn: '3.8 g', valueBn: '৩.৮ গ্রাম' },
      { labelEn: 'Synthetic Hormones / Palm Oil', labelBn: 'কৃত্রিম হরমোন / পাম অয়েল', valueEn: '0% (Free)', valueBn: '০% (সম্পূর্ণ মুক্ত)' },
    ],
    safetyNoteEn:
      'Adults 18+ only. Contains 72% dark cacao and botanical extracts (maca, ginseng, damiana). Not recommended during pregnancy or breastfeeding. Store below 24°C.',
    safetyNoteBn:
      'শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের জন্য। ৭২% ডার্ক কোকো, মাকা, জিনসেং ও ড্যামিয়ানা সমৃদ্ধ। গর্ভাবস্থায় বা স্তন্যদানকালে গ্রহণ করবেন না। ২৪° সেলসিয়াসের নিচে রাখুন।',
  },

  'edible-warming-massage-oil': {
    kind: 'topical',
    servingLabelEn: '50ml Sugar-Free Water-Based Edible Warming Formula',
    servingLabelBn: '৫০ মিলি চিনি-মুক্ত ওয়াটার-বেসড এডিবল ওয়ার্মিং ফর্মুলা',
    benefitsEn: [
      '100% food-grade & genuinely delicious Madagascar vanilla-honey finish—safe and enjoyable to kiss.',
      'Gentle breath-activated warmth turns slow neck, collarbone, and body touch into vivid foreplay.',
      'Sugar-free & water-based: zero sticky film, zero yellow bedsheet stains, and pH-gentle.',
      '100% latex condom-safe, paraben-free, and rinses clean effortlessly with warm water.',
    ],
    benefitsBn: [
      '১০০% ফুড-গ্রেড ও সুস্বাদু মাদাগাস্কার ভ্যানিলা-হানি স্বাদ—চুম্বনের জন্য সম্পূর্ণ নিরাপদ।',
      'নিশ্বাসের স্পর্শে হালকা উষ্ণতা গলা, কাঁধ ও পুরো শরীরের ফোরপ্লেকে করে তোলে শিহরণময়।',
      'চিনি-মুক্ত ও ওয়াটার-বেসড—চিটচিটে ভাব বা বিছানার চাদরে কোনো দাগ পড়ে না।',
      'ল্যাটেক্স কনডমের সাথে সম্পূর্ণ নিরাপদ, প্যারাবেন-মুক্ত এবং হালকা গরম পানিতে সহজে ধুয়ে যায়।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Food-Grade Plant Glycerin',
        nameBn: 'ফুড-গ্রেড প্ল্যান্ট গ্লিসারিন',
        amountEn: 'Breath-Warming Base',
        amountBn: 'নিশ্বাসে উষ্ণ বেস',
        roleEn: 'Instant silky glide & gentle warmth',
        roleBn: 'রেশমি মসৃণতা ও মৃদু উষ্ণ শিহরণ',
      },
      {
        nameEn: 'Natural Vanilla & Honey Notes',
        nameBn: 'প্রাকৃতিক ভ্যানিলা ও হানি নির্যাস',
        amountEn: 'Sugar-Free Edible',
        amountBn: 'চিনি-মুক্ত ভোজ্য ফ্লেভার',
        roleEn: 'Sweet kissable aroma with zero bitterness',
        roleBn: 'তিক্ততা ছাড়া মিষ্টি সুবাস ও স্বাদ',
      },
      {
        nameEn: 'Chamomile & Vitamin E',
        nameBn: 'ক্যামোমাইল ও ভিটামিন ই',
        amountEn: 'Skin-Soothing Duo',
        amountBn: 'ত্বক-বান্ধব সুরক্ষা',
        roleEn: 'Keeps delicate skin soft & calm',
        roleBn: 'সংবেদনশীল ত্বক কোমল ও আরামদায়ক রাখে',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Bottle Volume', labelBn: 'বোতলের পরিমাণ', valueEn: '50 ml Frosted Glass', valueBn: '৫০ মিলি ফ্রস্টেড গ্লাস' },
      { labelEn: 'Refined Sugar / Corn Syrup', labelBn: 'চিনি / কর্ন সিরাপ', valueEn: '0% (Sugar-Free)', valueBn: '০% (চিনি-মুক্ত)' },
      { labelEn: 'Latex Condom Compatibility', labelBn: 'ল্যাটেক্স কনডম নিরাপত্তা', valueEn: '100% Safe (Water-Based)', valueBn: '১০০% নিরাপদ (ওয়াটার-বেসড)' },
      { labelEn: 'Parabens / Mineral Oil', labelBn: 'প্যারাবেন / মিনারেল অয়েল', valueEn: '0% (Free)', valueBn: '০% (মুক্ত)' },
      { labelEn: 'Bedsheet Stain Risk', labelBn: 'চাদরে দাগের ঝুঁকি', valueEn: 'Zero Stains · Easy Rinse', valueBn: 'দাগহীন · সহজে পরিষ্কার হয়' },
    ],
    safetyNoteEn:
      'Food-grade edible warming gel-oil for adults 18+. Latex condom compatible. Patch test on inner wrist if you have sensitive skin; discontinue if irritation occurs.',
    safetyNoteBn:
      '১৮+ প্রাপ্তবয়স্কদের জন্য ফুড-গ্রেড এডিবল ওয়ার্মিং অয়েল। ল্যাটেক্স কনডমের সাথে নিরাপদ। সংবেদনশীল ত্বকে প্রথমবার কব্জিতে প্যাচ-টেস্ট করে নিন।',
  },

  'bite-me-slowly-date-night-box': {
    kind: 'duo-kit',
    servingLabelEn: 'Mood Dark Chocolate (6 pcs) + 42 Bilingual Couple Dare Cards',
    servingLabelBn: 'মুড ডার্ক চকলেট (৬ পিস) + ৪২টি বাংলা-ইংরেজি ডেয়ার কার্ড',
    benefitsEn: [
      'Pairs 72% Maca & Saffron dark cacao mood warmth with 42 playful Bangla/English couple prompts.',
      'Three progressive heat levels (Sweet → Flirty → Bold) dissolve shyness with joyful laughter.',
      'Zero synthetic hormones, zero palm oil, zero harsh stimulants—pure cacao & botanical bliss.',
      'Curated specifically for Bangladeshi couples looking for a fresh weekend or anniversary spark.',
    ],
    benefitsBn: [
      '৭২% মাকা ও জাফরান মুড চকলেটের সাথে ৪২টি বাংলা-ইংরেজি ফ্যান্টাসি কার্ডের দারুণ সমন্বয়।',
      'মিষ্টি খুনসুটি থেকে সাহসী ফ্যান্টাসির ৩টি ধাপে জড়তা কেটে যাবে হাসতে হাসতেই।',
      'কোনো কৃত্রিম হরমোন বা পাম অয়েল নেই—শতভাগ খাঁটি কোকো ও বোটানিক্যাল উপাদান।',
      'বাংলাদেশি দম্পতিদের উইকেন্ড ডেট নাইট ও বিবাহবার্ষিকীর জন্য বিশেষভাবে তৈরি।',
    ],
    vitaminsAndActives: [
      {
        nameEn: '72% Dark Cacao & Maca',
        nameBn: '৭২% ডার্ক কোকো ও মাকা',
        amountEn: '6 Foil-Sealed Squares',
        amountBn: '৬ পিস ফয়েল-সিল্ড',
        roleEn: 'Lifts mood, warmth & blood flow',
        roleBn: 'মন প্রফুল্ল করে ও উষ্ণতা বাড়ায়',
      },
      {
        nameEn: 'Red Ginseng & Damiana',
        nameBn: 'রেড জিনসেং ও ড্যামিয়ানা',
        amountEn: 'Botanical Infusion',
        amountBn: 'বোটানিক্যাল নির্যাস',
        roleEn: 'Melts evening fatigue naturally',
        roleBn: 'সারাদিনের ক্লান্তি দূর করে',
      },
      {
        nameEn: '42 Bilingual Dare Cards',
        nameBn: '৪২টি বাংলা-ইংরেজি কার্ড',
        amountEn: '3 Playful Heat Levels',
        amountBn: '৩টি মজার ধাপ',
        roleEn: 'Deepens openness, trust & fun',
        roleBn: 'খোলামেলা যোগাযোগ ও রোমাঞ্চ বাড়ায়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Included Mood Chocolate', labelBn: 'মুড চকলেট', valueEn: '6 Squares (60g)', valueBn: '৬ পিস (৬০ গ্রাম)' },
      { labelEn: 'Included Card Deck', labelBn: 'ডেয়ার কার্ড ডেক', valueEn: '42 Bangla/EN Cards', valueBn: '৪২টি বাংলা-ইংরেজি কার্ড' },
      { labelEn: 'Synthetic Hormones', labelBn: 'কৃত্রিম হরমোন', valueEn: '0% (Botanical Only)', valueBn: '০% (শতভাগ প্রাকৃতিক)' },
    ],
    safetyNoteEn:
      'For consenting adults 18+. Chocolate contains dark cacao, maca, ginseng, and damiana; not for pregnancy/breastfeeding. Keep cool below 24°C.',
    safetyNoteBn:
      'শুধুমাত্র ১৮+ প্রাপ্তবয়স্ক দম্পতিদের জন্য। চকলেটে ডার্ক কোকো, মাকা, জিনসেং ও ড্যামিয়ানা রয়েছে। ২৪° সেলসিয়াসের নিচে সংরক্ষণ করুন।',
  },

  'in-perfect-sync-couple-duo': {
    kind: 'duo-kit',
    servingLabelEn: 'Synchronized His Stamina (30g Shilajit) + Her Mood (Chocolate)',
    servingLabelBn: 'দুজনের সমন্বিত জুটি: ৩০ গ্রাম শিলাজিৎ রেজিন + মুড চকলেট',
    benefitsEn: [
      'Pairs 75%+ fulvic Himalayan Shilajit Resin for his endurance with 72% Maca-Saffron Chocolate for her craving.',
      'Combines 84+ ionic trace minerals, cacao flavanols, magnesium, and adaptogenic roots.',
      'Designed so both partners enjoy synchronized warmth, stamina, and emotional closeness.',
      'Save ৳210 compared to individual bottles—delivered inside one plain unbranded parcel.',
    ],
    benefitsBn: [
      'পুরুষের দীর্ঘস্থায়ী শক্তির জন্য ৭৫%+ ফালভিক শিলাজিৎ রেজিন ও নারীর আকাঙ্ক্ষার জন্য ৭২% মাকা-জাফরান চকলেট।',
      '৮৪+ আয়নিক মিনারেল, কোকো ফ্ল্যাভানল, ম্যাগনেসিয়াম ও অ্যাডাপ্টোজেনিক ভেষজের সুষম সমন্বয়।',
      'দুজনেই একসাথে প্রাণবন্ত উষ্ণতা ও ক্লান্তিহীন ঘনিষ্ঠতা উপভোগ করতে পারবেন।',
      'আলাদা কেনার চেয়ে ২১০৳ সাশ্রয় এবং একটি মাত্র প্লেইন গোপনীয় বক্সে ডেলিভারি।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Fulvic Acid & 84+ Minerals',
        nameBn: 'ফালভিক অ্যাসিড ও ৮৪+ মিনারেল',
        amountEn: 'Royal Rise 30g Resin',
        amountBn: 'Royal Rise ৩০ গ্রাম রেজিন',
        roleEn: 'His sustained stamina & vitality',
        roleBn: 'পুরুষের অটুট স্ট্যামিনা ও শক্তি',
      },
      {
        nameEn: 'Cacao Flavanols & Maca',
        nameBn: 'কোকো ফ্ল্যাভানল ও মাকা',
        amountEn: 'Bite Me Slowly (6 pcs)',
        amountBn: 'Bite Me Slowly (৬ পিস)',
        roleEn: 'Shared romantic warmth & craving',
        roleBn: 'উষ্ণ মুড ও গভীর আকাঙ্ক্ষা',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Included Items', labelBn: 'অন্তর্ভুক্ত পণ্য', valueEn: '30g Shilajit + 60g Chocolate', valueBn: '৩০ গ্রাম শিলাজিৎ + ৬০ গ্রাম চকলেট' },
      { labelEn: 'Bundle Savings', labelBn: 'কম্বো সাশ্রয়', valueEn: 'Save ৳210 BDT', valueBn: '২১০৳ সাশ্রয়' },
      { labelEn: 'Quality Standard', labelBn: 'মান নিয়ন্ত্রণ', valueEn: 'Producer COA Verified', valueBn: 'উৎপাদক COA-যাচাইকৃত' },
    ],
    safetyNoteEn:
      'For adults 18+. Review individual jar & box labels before use. Natural wellness duo—not a prescription drug.',
    safetyNoteBn:
      'শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের জন্য। ব্যবহারের আগে প্রতিটি জারের ও বক্সের উপাদান দেখে নিন।',
  },

  'shukher-night-trio-box': {
    kind: 'duo-kit',
    servingLabelEn: 'Complete 3-Ritual Flagship Suite + FREE 42 Bangla/EN Dare Cards',
    servingLabelBn: 'সম্পূর্ণ ৩-প্রোডাক্ট ফ্ল্যাগশিপ বক্স + ফ্রি ৪২টি বাংলা/ইংরেজি ডেয়ার কার্ড',
    benefitsEn: [
      'Complete evening journey: Energy (30g Shilajit Resin) → Mood (Dark Chocolate + 42 Dare Cards) → Touch (50ml Edible Warming Oil).',
      '100% free of numbing lidocaine, synthetic hormones, refined oil sugars, or artificial dyes.',
      'Save ৳700 instantly + includes FREE 42-Card Bilingual Dare Deck + FREE nationwide discreet delivery.',
      'Presented in an heirloom crimson-ribbon gift box sealed inside a completely plain kraft parcel.',
    ],
    benefitsBn: [
      'পুরো রাতের সম্পূর্ণ আয়োজন: শক্তি (৩০ গ্রাম শিলাজিৎ) → মুড (ডার্ক চকলেট + ৪২ ডেয়ার কার্ড) → স্পর্শ (৫০ মিলি এডিবল ওয়ার্মিং অয়েল)।',
      'অসাড়কারী কেমিক্যাল, কৃত্রিম হরমোন, পাম অয়েল ও প্যারাবেন থেকে ১০০% মুক্ত।',
      'সরাসরি ৭০০৳ সাশ্রয় + ফ্রি ৪২টি বাংলা-ইংরেজি ডেয়ার কার্ড + সারাদেশে সম্পূর্ণ ফ্রি ডেলিভারি।',
      'ভেতরে অভিজাত ক্রিমসন রিবন বক্স, আর বাইরে একদম প্লেইন "Lifestyle Gift" কার্টন।',
    ],
    vitaminsAndActives: [
      {
        nameEn: '75%+ Fulvic Shilajit Resin',
        nameBn: '৭৫%+ ফালভিক শিলাজিৎ রেজিন',
        amountEn: '30g Jar + Brass Spoon',
        amountBn: '৩০ গ্রাম জার + চামচ',
        roleEn: 'Deep nightly stamina & energy',
        roleBn: 'দীর্ঘস্থায়ী স্ট্যামিনা ও প্রাণশক্তি',
      },
      {
        nameEn: '72% Maca & Saffron Cacao',
        nameBn: '৭২% মাকা ও জাফরান কোকো',
        amountEn: '6 Foil Squares + 42 Cards',
        amountBn: '৬ পিস + ৪২ ডেয়ার কার্ড',
        roleEn: 'Laughter, warmth & craving',
        roleBn: 'হাসি-খুনসুটি ও রোমান্টিক আকাঙ্ক্ষা',
      },
      {
        nameEn: 'Sugar-Free Edible Warming Oil',
        nameBn: 'চিনি-মুক্ত এডিবল ওয়ার্মিং অয়েল',
        amountEn: '50ml Frosted Bottle',
        amountBn: '৫০ মিলি ফ্রস্টেড বোতল',
        roleEn: 'Kissable, condom-safe foreplay',
        roleBn: 'সুস্বাদু, দাগহীন ও কনডম-নিরাপদ ফোরপ্লে',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Included Full-Size Pieces', labelBn: 'অন্তর্ভুক্ত ফুল-সাইজ আইটেম', valueEn: '3 Rituals + 42-Card Deck', valueBn: '৩টি পণ্য + ৪২ কার্ডের ডেক' },
      { labelEn: 'Bundle Savings + Free Delivery', labelBn: 'সাশ্রয় ও ডেলিভারি', valueEn: 'Save ৳700 + FREE Shipping', valueBn: '৭০০৳ সাশ্রয় + ফ্রি ডেলিভারি' },
      { labelEn: 'Packaging Privacy', labelBn: 'প্যাকিং গোপনীয়তা', valueEn: 'Plain Outer Kraft Carton', valueBn: 'বাইরে ১০০% প্লেইন কার্টন' },
    ],
    safetyNoteEn:
      'For adults 18+. Contains pure Himalayan Shilajit resin, 72% dark cacao with maca/ginseng/damiana, and food-grade water-based edible warming oil. Review each item label before use.',
    safetyNoteBn:
      'শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের জন্য। এতে খাঁটি শিলাজিৎ রেজিন, ৭২% ডার্ক মুড চকলেট এবং ফুড-গ্রেড ওয়াটার-বেসড এডিবল ওয়ার্মিং অয়েল রয়েছে।',
  },
};

export function getProductWellnessProfile(slug: string): ProductWellnessProfile {
  return PRODUCT_WELLNESS_PROFILES[slug] || DEFAULT_WELLNESS_PROFILE;
}
