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
  'himalayan-gold-shilajit-honey': {
    kind: 'edible',
    servingLabelEn: 'Per 1 Teaspoon Serving (Approx. 7g)',
    servingLabelBn: 'প্রতি ১ চা-চামচ পরিবেশনায় (প্রায় ৭ গ্রাম)',
    benefitsEn: [
      'Supports sustained masculine vitality, natural stamina, and daily physical endurance.',
      'Fulvic acid enhances cellular nutrient absorption and helps reduce everyday fatigue.',
      'Raw wildflower honey + Kashmiri saffron promote warm circulation and restful recovery.',
      '100% pure Himalayan resin blend—sourced with producer heavy-metal testing & zero added refined sugar.',
    ],
    benefitsBn: [
      'পুরুষদের স্বাভাবিক প্রাণশক্তি, দৈহিক স্ট্যামিনা এবং দীর্ঘস্থায়ী কর্মক্ষমতা বাড়াতে সহায়ক।',
      'ফুলভিক অ্যাসিড কোষে পুষ্টি শোষণ বাড়ায় এবং সারাদিনের ক্লান্তি দূর করতে সাহায্য করে।',
      'খাঁটি বন্য মধু ও কাশ্মীরি জাফরান উষ্ণ সতেজতা ও আরামদায়ক পুনরুজ্জীবন দেয়।',
      'উৎপাদক-যাচাইকৃত খাঁটি হিমালয়ান শিলাজিৎ—কোনো বাড়তি চিনি বা ক্ষতিকর কেমিক্যাল নেই।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Fulvic & Humic Acid',
        nameBn: 'ফুলভিক ও হিউমিক অ্যাসিড',
        amountEn: '70%+ Resin Grade',
        amountBn: '৭০%+ রেজিন গ্রেড',
        roleEn: 'Cellular energy & mineral transport',
        roleBn: 'কোষীয় শক্তি ও মিনারেল শোষণ বাড়ায়',
      },
      {
        nameEn: '84+ Ionic Trace Minerals',
        nameBn: '৮৪+ আয়নিক ট্রেস মিনারেল',
        amountEn: 'Zinc · Iron · Mg',
        amountBn: 'জিংক · আয়রন · ম্যাগনেসিয়াম',
        roleEn: 'Supports vitality & natural stamina',
        roleBn: 'স্বাভাবিক শক্তি ও হরমোন ব্যালেন্সে সহায়ক',
      },
      {
        nameEn: 'B-Complex & Enzymes',
        nameBn: 'বি-ভিটামিন ও প্রাকৃতিক এনজাইম',
        amountEn: 'Raw Wild Honey',
        amountBn: 'খাঁটি মধু উৎস',
        roleEn: 'Steady clean energy without crashes',
        roleBn: 'দীর্ঘস্থায়ী প্রাকৃতিক এনার্জি জোগায়',
      },
      {
        nameEn: 'Saffron Crocin & Safranal',
        nameBn: 'জাফরান ক্রোসিন ও সাফরানাল',
        amountEn: 'Antioxidant Botanical',
        amountBn: 'অ্যান্টিঅক্সিডেন্ট উপাদান',
        roleEn: 'Supports warm mood & circulation',
        roleBn: 'মন প্রফুল্ল রাখে ও উষ্ণ সতেজতা দেয়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Energy (Calories)', labelBn: 'ক্যালরি', valueEn: '22 kcal', valueBn: '২২ কিলোক্যালরি' },
      { labelEn: 'Natural Honey Carbs', labelBn: 'প্রাকৃতিক কার্বোহাইড্রেট', valueEn: '5.6 g', valueBn: '৫.৬ গ্রাম' },
      { labelEn: 'Added Refined Sugar', labelBn: 'বাড়তি চিনি', valueEn: '0 g', valueBn: '০ গ্রাম' },
      { labelEn: 'Total Fat / Cholesterol', labelBn: 'ফ্যাট / কোলেস্টেরল', valueEn: '0 g', valueBn: '০ গ্রাম' },
      { labelEn: 'Trace Mineral Density', labelBn: 'মিনারেল ঘনত্ব', valueEn: 'High (84+ ionic)', valueBn: 'উচ্চ (৮৪+ খনিজ)' },
      { labelEn: 'Preservatives & Steroids', labelBn: 'প্রিজারভেটিভ / স্টেরয়েড', valueEn: '0% (Producer Certified)', valueBn: '০% (উৎপাদক-যাচাইকৃত)' },
    ],
    safetyNoteEn:
      'Contains raw wild honey & mineral resin. Adults 18+ only. Consult your doctor if you have diabetes, high iron (hemochromatosis), or take heart/BP medication.',
    safetyNoteBn:
      'খাঁটি মধু ও হিমালয়ান রেজিন সমৃদ্ধ। ১৮+ প্রাপ্তবয়স্কদের জন্য। ডায়াবেটিস, উচ্চ আয়রন বা হৃদরোগের ওষুধ খেলে আগে চিকিৎসকের পরামর্শ নিন।',
  },

  'midnight-clove-endurance-elixir': {
    kind: 'topical',
    servingLabelEn: 'Per 2–3 Drop Botanical Application',
    servingLabelBn: 'প্রতি ২–৩ ফোঁটা বোটানিক্যাল প্রয়োগে',
    benefitsEn: [
      'Helps calm heightened sensitivity naturally so men stay relaxed and unhurried longer.',
      '100% free of lidocaine, benzocaine, or harsh alcohol sprays—preserves full vivid touch.',
      'Vitamin E & cold-pressed jojoba nourish delicate skin without greasiness or irritation.',
      'Gentle clove bud eugenol + soothing sandalwood promote confident, steady rhythm.',
    ],
    benefitsBn: [
      'স্বাভাবিক উপায়ে অতি-সংবেদনশীলতা প্রশমিত করে দীর্ঘস্থায়ী ও প্রশান্ত ছন্দ বজায় রাখতে সহায়ক।',
      'লিডোকেইন বা বেনজোকেইন মুক্ত—কোনো অসাড় ভাব ছাড়াই পূর্ণ স্বাভাবিক অনুভূতি অটুট রাখে।',
      'ভিটামিন ই ও কোল্ড-প্রেসড জোজোবা ত্বককে মসৃণ ও কোমল রাখে, জ্বালাপোড়া করে না।',
      'লবঙ্গ-কুঁড়ির ইউজেনল ও চন্দনের প্রশান্তি আত্মবিশ্বাসী ঘনিষ্ঠতায় সাহায্য করে।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Natural Eugenol (Clove Bud)',
        nameBn: 'প্রাকৃতিক ইউজেনল (লবঙ্গ কুঁড়ি)',
        amountEn: 'Micro-Calibrated',
        amountBn: 'সুষম মাত্রা',
        roleEn: 'Gentle natural soothing without numbness',
        roleBn: 'অসাড় না করেই স্বাভাবিক নিয়ন্ত্রণ দেয়',
      },
      {
        nameEn: 'Vitamin E (Alpha-Tocopherol)',
        nameBn: 'ভিটামিন ই (টোকোফেরল)',
        amountEn: 'Skin-Barrier Care',
        amountBn: 'ত্বকের সুরক্ষা',
        roleEn: 'Protects & softens delicate skin',
        roleBn: 'সংবেদনশীল ত্বক কোমল ও সুরক্ষিত রাখে',
      },
      {
        nameEn: 'Ashwagandha Root Extract',
        nameBn: 'অশ্বগন্ধা মূল নির্যাস',
        amountEn: 'Withanolide Rich',
        amountBn: 'উইথানোলয়েড সমৃদ্ধ',
        roleEn: 'Traditional calming botanical infusion',
        roleBn: 'প্রশান্তি ও আত্মবিশ্বাসে সহায়ক',
      },
      {
        nameEn: 'Jojoba Wax Esters',
        nameBn: 'জোজোবা এস্টার',
        amountEn: 'Non-Comedogenic',
        amountBn: 'ত্বক-বান্ধব বেস',
        roleEn: 'Fast-absorbing silky glide',
        roleBn: 'দ্রুত শোষিত হয়, চিটচিটে ভাব নেই',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Lidocaine / Benzocaine', labelBn: 'লিডোকেইন / অসাড়কারী', valueEn: '0% (None)', valueBn: '০% (সম্পূর্ণ মুক্ত)' },
      { labelEn: 'Alcohol / Harsh Parabens', labelBn: 'অ্যালকোহল / প্যারাবেন', valueEn: '0% (Free)', valueBn: '০% (মুক্ত)' },
      { labelEn: 'Botanical Oil Purity', labelBn: 'বোটানিক্যাল বিশুদ্ধতা', valueEn: '100% Plant-Derived', valueBn: '১০০% উদ্ভিজ্জ' },
      { labelEn: 'Absorption Window', labelBn: 'শোষণ সময়', valueEn: '10–15 Minutes', valueBn: '১০–১৫ মিনিট' },
    ],
    safetyNoteEn:
      'External topical use only. Perform a 24-hour wrist patch test first. Wipe gently before intimacy; do not combine oil drops directly with latex condoms.',
    safetyNoteBn:
      'শুধুমাত্র বাহ্যিক ব্যবহারের জন্য। প্রথমবার কব্জিতে প্যাচ-টেস্ট করুন। অয়েল-বেসড ড্রপস ল্যাটেক্স কনডমের সাথে সরাসরি ব্যবহার করবেন না।',
  },

  'crimson-rose-her-desire-drops': {
    kind: 'edible',
    servingLabelEn: 'Per 1 Full Dropper (1 ml) in Tea or Water',
    servingLabelBn: 'প্রতি ১ ড্রপার (১ মিলি) চা বা পানির সাথে',
    benefitsEn: [
      'Helps quiet post-work mental stress and tension so her natural warmth blossoms gently.',
      'Damask rose & Kashmiri saffron deliver mood-brightening floral antioxidants.',
      'Damiana & shatteri botanicals traditionally support feminine comfort and inner balance.',
      'Zero caffeine, zero synthetic hormones—light floral sweetness with almost zero calories.',
    ],
    benefitsBn: [
      'সারাদিনের মানসিক চাপ ও ক্লান্তি প্রশমিত করে স্বাভাবিক উষ্ণতা ও প্রফুল্লতা ফিরিয়ে আনতে সহায়ক।',
      'দামাস্ক গোলাপ ও জাফরানের অ্যান্টিঅক্সিডেন্ট মনকে স্নিগ্ধ ও চনমনে রাখে।',
      'ড্যামিয়ানা ও শতমূলী নারীর স্বাভাবিক প্রাণবন্ততা ও প্রশান্তিতে ঐতিহ্যগতভাবে ব্যবহৃত।',
      'ক্যাফেইন ও কৃত্রিম হরমোন মুক্ত—হালকা মিষ্টি গোলাপের স্বাদ ও অতি কম ক্যালরি।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Damiana Leaf Flavonoids',
        nameBn: 'ড্যামিয়ানা ফ্ল্যাভোনয়েডস',
        amountEn: 'Botanical Extract',
        amountBn: 'বোটানিক্যাল নির্যাস',
        roleEn: 'Supports relaxed feminine warmth',
        roleBn: 'মানসিক প্রশান্তি ও উষ্ণ আগ্রহে সহায়ক',
      },
      {
        nameEn: 'Vitamin C & Rose Polyphenols',
        nameBn: 'ভিটামিন সি ও রোজ পলিফেনল',
        amountEn: 'Damask Rose',
        amountBn: 'দামাস্ক গোলাপ',
        roleEn: 'Antioxidant glow & gentle calm',
        roleBn: 'অ্যান্টিঅক্সিডেন্ট ও স্নিগ্ধ সতেজতা',
      },
      {
        nameEn: 'Shatavari Saponins',
        nameBn: 'শতমূলী স্যাপোনিন',
        amountEn: 'Adaptogenic Herb',
        amountBn: 'অ্যাডাপ্টোজেনিক ভেষজ',
        roleEn: 'Traditional feminine vitality support',
        roleBn: 'নারীর স্বাভাবিক প্রাণশক্তি বজায় রাখে',
      },
      {
        nameEn: 'Saffron Antioxidants',
        nameBn: 'জাফরান অ্যান্টিঅক্সিডেন্ট',
        amountEn: 'Crocin Rich',
        amountBn: 'ক্রোসিন সমৃদ্ধ',
        roleEn: 'Uplifts evening mood naturally',
        roleBn: 'সন্ধ্যার মনমেজাজ প্রফুল্ল রাখে',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Energy (Calories)', labelBn: 'ক্যালরি', valueEn: '5 kcal', valueBn: '৫ কিলোক্যালরি' },
      { labelEn: 'Added Refined Sugar', labelBn: 'বাড়তি চিনি', valueEn: '0 g', valueBn: '০ গ্রাম' },
      { labelEn: 'Caffeine / Stimulants', labelBn: 'ক্যাফেইন / স্টিমুল্যান্ট', valueEn: '0 mg', valueBn: '০ মি.গ্রা.' },
      { labelEn: 'Synthetic Hormones', labelBn: 'কৃত্রিম হরমোন', valueEn: '0% (100% Plant)', valueBn: '০% (শতভাগ ভেষজ)' },
    ],
    safetyNoteEn:
      'Adult women 18+ only. Not recommended during pregnancy or breastfeeding without physician approval. Natural botanical supplement, not a medicine.',
    safetyNoteBn:
      'শুধুমাত্র ১৮+ প্রাপ্তবয়স্ক নারীদের জন্য। গর্ভাবস্থায় বা স্তন্যদানকালে চিকিৎসকের পরামর্শ ছাড়া গ্রহণ করবেন না।',
  },

  'velvet-cacao-botanical-truffles': {
    kind: 'edible',
    servingLabelEn: 'Per 1 Artisanal Truffle Square (14g)',
    servingLabelBn: 'প্রতি ১টি আর্টিসানাল ট্রাফল (১৪ গ্রাম)',
    benefitsEn: [
      '72% single-origin dark cacao supplies natural theobromine & phenylethylamine (the "romance molecule").',
      'Magnesium and cacao flavanols support relaxed blood flow and positive evening mood.',
      'Infused with Peruvian maca root & Ceylon cinnamon for cozy, unhurried vitality.',
      'Low-glycemic natural sweetness with zero palm oil or waxy artificial coatings.',
    ],
    benefitsBn: [
      '৭২% ডার্ক কোকোতে থাকা প্রাকৃতিক থিওব্রোমিন ও ফেনাইলইথাইলামিন মনকে আনন্দময় ও রোমান্টিক রাখে।',
      'ম্যাগনেসিয়াম ও কোকো ফ্ল্যাভানল রক্তসঞ্চালন ও প্রশান্ত মেজাজ বজায় রাখতে সহায়ক।',
      'পেরুভিয়ান মাকা ও সিলন দারুচিনি মিষ্টি উষ্ণতা ও সতেজতা বাড়ায়।',
      'পাম অয়েল বা কৃত্রিম কোটিং মুক্ত—খাঁটি কোকো বাটারের মখমলি স্বাদ।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Magnesium & Iron',
        nameBn: 'ম্যাগনেসিয়াম ও আয়রন',
        amountEn: '12% DV / Piece',
        amountBn: '১২% দৈনিক চাহিদা',
        roleEn: 'Relaxes tension & fuels vitality',
        roleBn: 'মানসিক চাপ কমায় ও সতেজতা দেয়',
      },
      {
        nameEn: 'Cacao Flavanols & Theobromine',
        nameBn: 'কোকো ফ্ল্যাভানল ও থিওব্রোমিন',
        amountEn: '72% Dark Cacao',
        amountBn: '৭২% ডার্ক কোকো',
        roleEn: 'Natural feel-good warmth & glow',
        roleBn: 'আনন্দময় অনুভূতি ও উষ্ণতা বাড়ায়',
      },
      {
        nameEn: 'Maca Root Amino Acids',
        nameBn: 'মাকা রুট অ্যামিনো অ্যাসিড',
        amountEn: 'Andean Adaptogen',
        amountBn: 'অ্যান্ডিয়ান অ্যাডাপ্টোজেন',
        roleEn: 'Supports couple energy & desire',
        roleBn: 'দুজনের প্রাণশক্তি ও আগ্রহে সহায়ক',
      },
      {
        nameEn: 'Potassium & Zinc',
        nameBn: 'পটাশিয়াম ও জিংক',
        amountEn: 'Natural Cacao',
        amountBn: 'প্রাকৃতিক কোকো খনিজ',
        roleEn: 'Supports metabolic & cellular health',
        roleBn: 'স্বাভাবিক পুষ্টি ও সুস্থতায় সহায়ক',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Energy (Calories)', labelBn: 'ক্যালরি', valueEn: '74 kcal', valueBn: '৭৪ কিলোক্যালরি' },
      { labelEn: 'Dietary Fiber', labelBn: 'ডায়েটারি ফাইবার', valueEn: '1.8 g', valueBn: '১.৮ গ্রাম' },
      { labelEn: 'Protein', labelBn: 'প্রোটিন', valueEn: '1.4 g', valueBn: '১.৪ গ্রাম' },
      { labelEn: 'Healthy Cacao Butter Fat', labelBn: 'স্বাস্থ্যকর কোকো ফ্যাট', valueEn: '5.2 g', valueBn: '৫.২ গ্রাম' },
      { labelEn: 'Trans Fat / Palm Oil', labelBn: 'ট্রান্স ফ্যাট / পাম অয়েল', valueEn: '0 g', valueBn: '০ গ্রাম' },
    ],
    safetyNoteEn:
      'Contains dark cacao; crafted in a studio that also handles tree nuts and honey. Store in a cool, dry place away from direct heat.',
    safetyNoteBn:
      'ডার্ক কোকো সমৃদ্ধ; বাদাম ও মধু ব্যবহৃত স্টুডিওতে প্রস্তুত। ঠান্ডা ও শুষ্ক স্থানে সংরক্ষণ করুন।',
  },

  'saffron-rosehip-warmth-massage-oil': {
    kind: 'topical',
    servingLabelEn: 'Cold-Pressed Botanical Body Massage Blend',
    servingLabelBn: 'কোল্ড-প্রেসড বোটানিক্যাল বডি ম্যাসাজ ব্লেন্ড',
    benefitsEn: [
      'Deeply hydrates and softens skin with cold-pressed sweet almond & rosehip seed oils.',
      'Gentle touch-activated botanical warmth eases shoulder, back, and full-body muscle tension.',
      'Rich in skin-loving Vitamins A & E for a radiant, velvety non-sticky finish.',
      '100% mineral-oil-free, paraben-free, and gentle on sensitive Bangladeshi skin in humid weather.',
    ],
    benefitsBn: [
      'কোল্ড-প্রেসড মিষ্টি বাদাম ও রোজহিপ অয়েল ত্বককে গভীরভাবে আর্দ্র ও মখমলের মতো কোমল করে।',
      'হালকা উষ্ণ স্পর্শে কাঁধ, পিঠ ও পুরো শরীরের ক্লান্তি এবং পেশির টান শিথিল হয়।',
      'ভিটামিন এ ও ই সমৃদ্ধ—ত্বকে আনে স্নিগ্ধ উজ্জ্বলতা, কোনো চিটচিটে ভাব থাকে না।',
      'মিনারেল অয়েল ও প্যারাবেন মুক্ত—বাংলাদেশের আবহাওয়ায় সংবেদনশীল ত্বকের জন্য দারুণ উপযোগী।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Vitamin E (Sweet Almond)',
        nameBn: 'ভিটামিন ই (মিষ্টি বাদাম)',
        amountEn: 'High Tocopherol',
        amountBn: 'উচ্চ টোকোফেরল',
        roleEn: 'Nourishes & protects skin elasticity',
        roleBn: 'ত্বকের কোমলতা ও উজ্জ্বলতা বাড়ায়',
      },
      {
        nameEn: 'Vitamin A & Omega 3-6-9',
        nameBn: 'ভিটামিন এ ও ওমেগা ৩-৬-৯',
        amountEn: 'Cold-Pressed Rosehip',
        amountBn: 'রোজহিপ সিড অয়েল',
        roleEn: 'Silky skin barrier renewal',
        roleBn: 'ত্বক মসৃণ ও প্রাণবন্ত রাখে',
      },
      {
        nameEn: 'Saffron & Gingerol Warmth',
        nameBn: 'জাফরান ও জিঞ্জারল উষ্ণতা',
        amountEn: 'Micro-Infused',
        amountBn: 'মৃদু প্রাকৃতিক উষ্ণতা',
        roleEn: 'Comforting warmth under slow touch',
        roleBn: 'ধীর ম্যাসাজে আরামদায়ক উষ্ণতা ছড়ায়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Mineral Oil / Petroleum', labelBn: 'মিনারেল অয়েল', valueEn: '0% (Plant Oils Only)', valueBn: '০% (খাঁটি উদ্ভিজ্জ তেল)' },
      { labelEn: 'Parabens & Phthalates', labelBn: 'প্যারাবেন ও থ্যালেট', valueEn: '0% (Free)', valueBn: '০% (মুক্ত)' },
      { labelEn: 'Synthetic Perfume', labelBn: 'কৃত্রিম সুগন্ধি', valueEn: '0% (Natural Botanicals)', valueBn: '০% (প্রাকৃতিক সুবাস)' },
      { labelEn: 'Skin Finish', labelBn: 'ত্বকের অনুভূতি', valueEn: 'Dry-Silk Non-Greasy', valueBn: 'সিল্কি, চিটচিটে নয়' },
    ],
    safetyNoteEn:
      'For external skin massage only. Contains sweet almond oil (nut allergen notice). Not compatible with latex condoms. Patch test on inner wrist before first use.',
    safetyNoteBn:
      'শুধুমাত্র বাহ্যিক ম্যাসাজের জন্য। মিষ্টি বাদাম তেল রয়েছে (বাদাম অ্যালার্জি থাকলে সতর্ক থাকুন)। ল্যাটেক্স কনডমের সাথে ব্যবহার করবেন না।',
  },

  'warm-honey-edible-silk-drizzle': {
    kind: 'edible',
    servingLabelEn: 'Per 1 Tablespoon Edible Body Drizzle (15g)',
    servingLabelBn: 'প্রতি ১ টেবিল-চামচ এডিবল ড্রিজল (১৫ গ্রাম)',
    benefitsEn: [
      '100% food-grade Sundarbans wildflower honey infused with real rosewater & saffron strands.',
      'Naturally rich in raw floral antioxidants, trace enzymes, and gentle skin-humectant moisture.',
      'Completely safe and delicious to kiss from skin—zero synthetic flavoring or corn syrup.',
      'Rinses clean effortlessly with warm water without harsh residue.',
    ],
    benefitsBn: [
      '১০০% ফুড-গ্রেড সুন্দরবনের প্রাকৃতিক মধু, আসল গোলাপজল ও জাফরানের সুস্বাদু মিশ্রণ।',
      'প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট, এনজাইম ও ত্বক-কোমলকারী আর্দ্রতায় সমৃদ্ধ।',
      'ত্বক থেকে চুম্বন ও আস্বাদনের জন্য সম্পূর্ণ নিরাপদ—কৃত্রিম ফ্লেভার বা কর্ন সিরাপ নেই।',
      'হালকা গরম পানিতে সহজেই পরিষ্কার হয়ে যায়।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Raw Honey Polyphenols',
        nameBn: 'খাঁটি মধুর পলিফেনল',
        amountEn: 'Food-Grade Raw',
        amountBn: 'ফুড-গ্রেড খাঁটি মধু',
        roleEn: 'Natural antioxidants & gentle humectant',
        roleBn: 'প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট ও কোমলতা',
      },
      {
        nameEn: 'Vitamin B6 & Trace Minerals',
        nameBn: 'ভিটামিন বি৬ ও ট্রেস মিনারেল',
        amountEn: 'Wildflower Nectar',
        amountBn: 'প্রাকৃতিক ফুলের নির্যাস',
        roleEn: 'Clean natural sweetness & energy',
        roleBn: 'স্বাভাবিক মিষ্টতা ও সতেজতা',
      },
      {
        nameEn: 'Rose Petal & Saffron Oils',
        nameBn: 'গোলাপ ও জাফরান নির্যাস',
        amountEn: 'Food-Grade Botanical',
        amountBn: 'ভোজ্য বোটানিক্যাল',
        roleEn: 'Delicate romantic aroma & taste',
        roleBn: 'মিষ্টি রোমান্টিক সুবাস ও স্বাদ',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Energy (Calories)', labelBn: 'ক্যালরি', valueEn: '46 kcal', valueBn: '৪৬ কিলোক্যালরি' },
      { labelEn: 'Natural Honey Sugars', labelBn: 'প্রাকৃতিক মধুর শর্করা', valueEn: '12 g', valueBn: '১২ গ্রাম' },
      { labelEn: 'Corn Syrup / Artificial Dye', labelBn: 'কর্ন সিরাপ / কৃত্রিম রঙ', valueEn: '0%', valueBn: '০%' },
      { labelEn: 'Food-Safety Purity', labelBn: 'খাদ্যমান বিশুদ্ধতা', valueEn: '100% Edible Grade', valueBn: '১০০% ভোজ্য গ্রেড' },
    ],
    safetyNoteEn:
      '100% edible food-grade honey for external skin play and tasting (not for internal vaginal use, as natural sugars can disrupt pH balance).',
    safetyNoteBn:
      '১০০% ভোজ্য মধু—বাহ্যিক ত্বকে উপভোগের জন্য (অভ্যন্তরীণ ব্যবহারের জন্য নয়, কারণ প্রাকৃতিক শর্করা স্বাভাবিক pH পরিবর্তন করতে পারে)।',
  },

  'bengal-jasmine-sandalwood-elixir': {
    kind: 'topical',
    servingLabelEn: 'Botanical Pulse-Point & Neckline Perfume Oil',
    servingLabelBn: 'পালস-পয়েন্ট ও ঘাড়ের বোটানিক্যাল পারফিউম অয়েল',
    benefitsEn: [
      'Aromatherapy calm: pure Bengal beli (jasmine) & sandalwood help melt evening stress naturally.',
      'Alcohol-free botanical carrier oil leaves pulse points soft without drying skin.',
      'Long-wearing close-skin scent designed to linger softly through intimate nights.',
      'Zero synthetic phthalates, musks, or harsh aerosol propellants.',
    ],
    benefitsBn: [
      'প্রাকৃতিক অ্যারোমাথেরাপি: খাঁটি বেলি ফুল ও চন্দনের সুবাস সন্ধ্যার মানসিক ক্লান্তি প্রশমিত করে।',
      'অ্যালকোহল-মুক্ত বোটানিক্যাল অয়েল ত্বক শুষ্ক না করেই কোমল রাখে।',
      'হালকা কিন্তু দীর্ঘস্থায়ী মায়াবী সুবাস—কাছে এলেই অনুভূত হয়।',
      'কৃত্রিম থ্যালেট বা ক্ষতিকর কেমিক্যাল স্প্রে সম্পূর্ণ মুক্ত।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Linalool & Jasmine Esters',
        nameBn: 'লিনালুল ও বেলি এস্টার',
        amountEn: 'Bengal Beli Steam',
        amountBn: 'বেলি ফুলের নির্যাস',
        roleEn: 'Promotes calm, romantic mood',
        roleBn: 'প্রশান্ত ও রোমান্টিক আবহ তৈরি করে',
      },
      {
        nameEn: 'Alpha-Santalol (Sandalwood)',
        nameBn: 'আলফা-স্যান্টালল (চন্দন)',
        amountEn: 'Woody Calming Core',
        amountBn: 'খাঁটি চন্দন নির্যাস',
        roleEn: 'Grounding warmth & serene focus',
        roleBn: 'মনের অস্থিরতা কমিয়ে গভীর প্রশান্তি দেয়',
      },
      {
        nameEn: 'Vitamin E & Jojoba Base',
        nameBn: 'ভিটামিন ই ও জোজোবা বেস',
        amountEn: 'Skin-Softening Oil',
        amountBn: 'ত্বক-বান্ধব বেস',
        roleEn: 'Nourishes neck & collarbone skin',
        roleBn: 'ঘাড় ও কব্জির ত্বক মসৃণ রাখে',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Denatured Alcohol', labelBn: 'অ্যালকোহল', valueEn: '0% (Alcohol-Free)', valueBn: '০% (অ্যালকোহল মুক্ত)' },
      { labelEn: 'Phthalates & Parabens', labelBn: 'থ্যালেট ও প্যারাবেন', valueEn: '0% (Free)', valueBn: '০% (মুক্ত)' },
      { labelEn: 'Longevity on Pulse Points', labelBn: 'সুবাসের স্থায়িত্ব', valueEn: '6–8 Hours', valueBn: '৬–৮ ঘণ্টা' },
    ],
    safetyNoteEn:
      'External fragrance oil for wrists, neck, and collarbone. Patch test on inner arm if sensitive to natural essential oils.',
    safetyNoteBn:
      'কব্জি ও ঘাড়ে বাহ্যিক ব্যবহারের জন্য। এসেনশিয়াল অয়েলে সংবেদনশীল হলে আগে অল্প লাগিয়ে পরীক্ষা করুন।',
  },

  'crimson-silk-fantasy-play-kit': {
    kind: 'duo-kit',
    servingLabelEn: 'Sensory Wellness & Hypoallergenic Silk Kit',
    servingLabelBn: 'সেন্সরি ওয়েলনেস ও হাইপোঅ্যালার্জেনিক সিল্ক কিট',
    benefitsEn: [
      'Deepens emotional communication & trust through 42 playful bilingual Bangla/English couple prompts.',
      'Sensory play with a soft silk blindfold heightens mindful touch, laughter, and presence.',
      'Grade-6A mulberry silk naturally contains gentle sericin proteins—kind to eyes, lashes, and skin.',
      '100% breathable, hypoallergenic, and reusable keepsake craftsmanship.',
    ],
    benefitsBn: [
      '৪২টি বাংলা-ইংরেজি ফ্যান্টাসি কার্ডের মাধ্যমে দম্পতির খোলামেলা যোগাযোগ, হাসি ও আস্থা বাড়ায়।',
      'নরম সিল্ক ব্লাইন্ডফোল্ডে স্পর্শের অনুভূতি ও একে অপরের প্রতি মনোযোগ আরও গভীর হয়।',
      'গ্রেড-৬এ মালবেরি সিল্ক চোখের চারপাশের কোমল ত্বক ও চুলের জন্য হাইপোঅ্যালার্জেনিক।',
      'শতভাগ বাতাস চলাচলযোগ্য, ত্বক-বান্ধব ও দীর্ঘদিন ব্যবহারযোগ্য প্রিমিয়াম মান।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Grade-6A Mulberry Silk',
        nameBn: 'গ্রেড-৬এ মালবেরি সিল্ক',
        amountEn: '18 Natural Amino Acids',
        amountBn: '১৮ প্রাকৃতিক অ্যামিনো অ্যাসিড',
        roleEn: 'Friction-free comfort around eyes',
        roleBn: 'চোখ ও ত্বকে ঘর্ষণহীন কোমল আরাম',
      },
      {
        nameEn: 'Mindful Couple Play',
        nameBn: 'মাইন্ডফুল কাপল প্লে',
        amountEn: '42 Bilingual Cards',
        amountBn: '৪২টি বাংলা-ইংরেজি কার্ড',
        roleEn: 'Reduces awkwardness & sparks joy',
        roleBn: 'সংকোচ কাটিয়ে প্রাণখোলা আনন্দ বাড়ায়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Fabric Safety', labelBn: 'ফ্যাব্রিক নিরাপত্তা', valueEn: 'OEKO-Safe Hypoallergenic', valueBn: 'হাইপোঅ্যালার্জেনিক সিল্ক' },
      { labelEn: 'Harsh Dyes / Rough Seams', labelBn: 'ক্ষতিকর রঙ', valueEn: '0% (Skin-Gentle)', valueBn: '০% (ত্বক-বান্ধব)' },
      { labelEn: 'Care Instruction', labelBn: 'যত্নবিধি', valueEn: 'Cold Gentle Hand-Wash', valueBn: 'ঠান্ডা পানিতে হাতে ধোবেন' },
    ],
    safetyNoteEn:
      'Designed strictly for safe, comfortable, consensual adult couple play (18+). Gentle hand-wash silk in cold water with mild soap.',
    safetyNoteBn:
      'শুধুমাত্র ১৮+ প্রাপ্তবয়স্ক দম্পতিদের নিরাপদ ও সম্মতিপূর্ণ আনন্দের জন্য। সিল্ক ঠান্ডা পানিতে হালকা সাবানে ধুয়ে নিন।',
  },

  'the-evening-ritual-gift-set': {
    kind: 'duo-kit',
    servingLabelEn: 'Complete 4-Piece Celebration Suite (Edible + Topical + Silk)',
    servingLabelBn: '৪-আইটেমের সম্পূর্ণ কাপল সেলিব্রেশন বক্স',
    benefitsEn: [
      'Combines cacao antioxidants, cold-pressed Vitamin A/E massage oil, aromatherapy jasmine & silk play.',
      'Supports full-evening stress relief from first sweet bite to unhurried touch and restful sleep.',
      'Zero harsh synthetics, zero numbing chemicals, zero artificial dyes across all 4 included items.',
      'Curated for anniversaries, weddings, and honeymoon nights across Bangladesh.',
    ],
    benefitsBn: [
      'ডার্ক কোকোর অ্যান্টিঅক্সিডেন্ট, ভিটামিন এ/ই ম্যাসাজ অয়েল, বেলি অ্যারোমাথেরাপি ও সিল্ক প্লে-র পূর্ণ সমন্বয়।',
      'মিষ্টি শুরু থেকে ধীর স্পর্শ ও প্রশান্ত ঘুম পর্যন্ত পুরো সন্ধ্যার ক্লান্তি দূর করতে সহায়ক।',
      'ভেতরের ৪টি আইটেমই অসাড়কারী কেমিক্যাল, প্যারাবেন ও কৃত্রিম রঙ মুক্ত।',
      'অ্যানিভার্সারি, বিবাহবার্ষিকী ও হানিমুন উপহারের জন্য সেরা প্রাকৃতিক সেট।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Cacao Magnesium & Flavanols',
        nameBn: 'কোকো ম্যাগনেসিয়াম ও ফ্ল্যাভানল',
        amountEn: 'Inside Truffles',
        amountBn: 'চকলেট ট্রাফলসে',
        roleEn: 'Mood warmth & relaxed circulation',
        roleBn: 'মন প্রফুল্ল করে ও উষ্ণতা বাড়ায়',
      },
      {
        nameEn: 'Vitamins A & E + Omega Oils',
        nameBn: 'ভিটামিন এ, ই ও ওমেগা অয়েল',
        amountEn: 'Inside Massage Oil',
        amountBn: 'ম্যাসাজ অয়েলে',
        roleEn: 'Velvety skin nourishment',
        roleBn: 'ত্বক কোমল ও প্রাণবন্ত রাখে',
      },
      {
        nameEn: 'Jasmine & Sandalwood Calm',
        nameBn: 'বেলি ও চন্দনের প্রশান্তি',
        amountEn: 'Inside Elixir',
        amountBn: 'এলিক্সিরে',
        roleEn: 'Aromatic stress relief',
        roleBn: 'মানসিক প্রশান্তি ও সুবাস ছড়ায়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Included Wellness Items', labelBn: 'অন্তর্ভুক্ত আইটেম', valueEn: '4 Full-Size Pieces', valueBn: '৪টি ফুল-সাইজ আইটেম' },
      { labelEn: 'Numbing Agents / Parabens', labelBn: 'অসাড়কারী / প্যারাবেন', valueEn: '0% Across Suite', valueBn: '০% (সম্পূর্ণ মুক্ত)' },
      { labelEn: 'Packaging Safety', labelBn: 'প্যাকিং সুরক্ষা', valueEn: 'Sealed + Plain Outer Box', valueBn: 'সিলযুক্ত + প্লেইন বক্স' },
    ],
    safetyNoteEn:
      'Contains dark cacao, almond carrier oil, honey traces, and natural botanicals. Review individual bottle labels and patch test topical oil before use.',
    safetyNoteBn:
      'ডার্ক কোকো, বাদাম তেল ও প্রাকৃতিক নির্যাস রয়েছে। প্রতিটি বোতলের লেবেল দেখে নিন এবং অয়েল ব্যবহারের আগে প্যাচ-টেস্ট করুন।',
  },

  'his-hers-complete-pleasure-duo': {
    kind: 'duo-kit',
    servingLabelEn: 'Synchronized His + Hers Botanical Nutrition Duo',
    servingLabelBn: 'দুজনের সমন্বিত বোটানিক্যাল নিউট্রিশন জুটি',
    benefitsEn: [
      'Pairs Himalayan Shilajit trace minerals for his steady endurance with rose-damiana warmth for her.',
      'Provides 84+ bioavailable minerals, Fulvic acid, Vitamin C polyphenols, and calming adaptogens.',
      'Helps both partners shake off busy-week exhaustion together without caffeine jitters.',
      '100% natural traditional wellness pairing—zero steroids, zero synthetic hormones, zero numbness.',
    ],
    benefitsBn: [
      'পুরুষের দীর্ঘস্থায়ী শক্তির জন্য হিমালয়ান শিলাজিৎ এবং নারীর উষ্ণ আকাঙ্ক্ষার জন্য গোলাপ-ড্যামিয়ানার সেরা জুটি।',
      '৮৪+ খনিজ, ফুলভিক অ্যাসিড, ভিটামিন সি পলিফেনল ও প্রশান্তিদায়ক অ্যাডাপ্টোজেন সমৃদ্ধ।',
      'ক্যাফেইনের অস্থিরতা ছাড়াই দুজনের সারাসপ্তাহের ক্লান্তি কাটাতে সহায়ক।',
      'স্টেরয়েড, কৃত্রিম হরমোন ও অসাড়কারী কেমিক্যাল সম্পূর্ণ মুক্ত।',
    ],
    vitaminsAndActives: [
      {
        nameEn: 'Fulvic Acid & 84+ Minerals',
        nameBn: 'ফুলভিক অ্যাসিড ও ৮৪+ খনিজ',
        amountEn: 'For Him (Shilajit)',
        amountBn: 'তাঁর জন্য (শিলাজিৎ)',
        roleEn: 'Sustained masculine stamina & vigor',
        roleBn: 'দীর্ঘস্থায়ী প্রাণশক্তি ও স্ট্যামিনা',
      },
      {
        nameEn: 'Damiana & Rose Polyphenols',
        nameBn: 'ড্যামিয়ানা ও রোজ পলিফেনল',
        amountEn: 'For Her (Drops)',
        amountBn: 'তাঁর জন্য (ড্রপস)',
        roleEn: 'Stress relief & gentle feminine warmth',
        roleBn: 'ক্লান্তি কমায় ও উষ্ণ আগ্রহ জাগায়',
      },
      {
        nameEn: 'Saffron Crocin & B-Vitamins',
        nameBn: 'জাফরান ক্রোসিন ও বি-ভিটামিন',
        amountEn: 'Shared Synergy',
        amountBn: 'দুজনের জন্য',
        roleEn: 'Bright mood & circulation comfort',
        roleBn: 'উচ্ছ্বসিত মন ও সতেজতা জোগায়',
      },
    ],
    nutritionFacts: [
      { labelEn: 'Added Refined Sugar', labelBn: 'বাড়তি চিনি', valueEn: '0 g', valueBn: '০ গ্রাম' },
      { labelEn: 'Caffeine / Synthetic Hormones', labelBn: 'ক্যাফেইন / কৃত্রিম হরমোন', valueEn: '0%', valueBn: '০%' },
      { labelEn: 'Sourcing Standard', labelBn: 'বিশুদ্ধতা মান', valueEn: 'Producer-Certified Natural', valueBn: 'উৎপাদক-সার্টিফায়েড খাঁটি' },
    ],
    safetyNoteEn:
      'For adults 18+. Consult a physician before use if pregnant, nursing, managing diabetes/BP/heart conditions, or taking prescription medicines.',
    safetyNoteBn:
      '১৮+ প্রাপ্তবয়স্কদের জন্য। গর্ভাবস্থা, স্তন্যদান, ডায়াবেটিস, রক্তচাপ বা হৃদরোগের ওষুধ চললে আগে চিকিৎসকের পরামর্শ নিন।',
  },
};

export function getProductWellnessProfile(slug: string): ProductWellnessProfile {
  return PRODUCT_WELLNESS_PROFILES[slug] || DEFAULT_WELLNESS_PROFILE;
}
