import type { ProductCategory, SeoCollectionSlug, SeoFaqItem } from '../types/store';

export interface SeoCollectionConfig {
  slug: SeoCollectionSlug;
  isComingSoon: boolean;
  mappedCategory: Exclude<ProductCategory, 'all'>;
  relatedProductSlugs: string[];
  heroImage: string;
  /** Topic-resonant abstract mural used ONLY in between-section / background bands (never cluttering the hero!) */
  sectionArtMural: string;
  kickerEn: string;
  kickerBn: string;
  h1En: string;
  h1Bn: string;
  leadEn: string;
  leadBn: string;
  metaTitleEn: string;
  metaTitleBn: string;
  metaDescEn: string;
  metaDescBn: string;
  /** Editorial section between products and FAQ — planned like a luxury magazine feature */
  editorialTitleEn: string;
  editorialTitleBn: string;
  editorialPoints: Array<{
    num: string;
    titleEn: string;
    titleBn: string;
    bodyEn: string;
    bodyBn: string;
  }>;
  /** Preview items for Coming-Soon expansion hubs */
  upcomingHighlights?: Array<{
    badgeEn: string;
    badgeBn: string;
    titleEn: string;
    titleBn: string;
    priceHintEn: string;
    priceHintBn: string;
    noteEn: string;
    noteBn: string;
  }>;
  relatedJournalSlugs: string[];
  faqs: SeoFaqItem[];
}

export const SEO_COLLECTIONS: Record<SeoCollectionSlug, SeoCollectionConfig> = {
  'shilajit-honey-bangladesh': {
    slug: 'shilajit-honey-bangladesh',
    isComingSoon: false,
    mappedCategory: 'last-longer',
    relatedProductSlugs: [
      'himalayan-gold-shilajit-honey',
      'midnight-clove-endurance-elixir',
      'royal-saffron-shilajit-couple-duo',
    ],
    heroImage: '/src/assets/images/ritual_shilajit_gold_1796469284227.webp',
    sectionArtMural: '/src/assets/images/art_shilajit_mountain_flow.webp',
    kickerEn: 'Pure Himalayan Stamina & Staying Power · Bangladesh',
    kickerBn: 'খাঁটি হিমালয়ান শিলাজিৎ ও দীর্ঘস্থায়ী স্ট্যামিনা · বাংলাদেশ',
    h1En: 'Original Himalayan Shilajit Honey & Natural Last-Longer Drops in Bangladesh',
    h1Bn: 'বাংলাদেশে খাঁটি হিমালয়ান শিলাজিৎ মধু ও দীর্ঘস্থায়ী মিলনের প্রাকৃতিক সংগ্রহ',
    leadEn:
      'Skip counterfeit marketplace jars and harsh numbing sprays. Producer-certified 75%+ fulvic Himalayan Shilajit blended into raw wildflower honey alongside non-numbing clove & saffron control drops—delivered in 100% plain discreet packaging.',
    leadBn:
      'বাজারের নকল শিলাজিৎ কিংবা অসাড়কারী স্প্রে নয়। উৎপাদক-সার্টিফায়েড ৭৫%+ ফালভিক হিমালয়ান শিলাজিৎ মধু ও স্বাভাবিক অনুভূতিসহ দীর্ঘস্থায়ী কন্ট্রোল ড্রপস—১০০% প্লেইন গোপনীয় বক্সে সারাদেশে।',
    metaTitleEn: 'Original Himalayan Shilajit Honey & Last Longer Drops Price in Bangladesh | Shukher Dokan',
    metaTitleBn: 'খাঁটি হিমালয়ান শিলাজিৎ মধু ও দীর্ঘস্থায়ী মিলনের ড্রপস দাম বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Buy producer-certified original Himalayan Shilajit Honey (৳2,450) & non-numbing Clove-Saffron Delay Drops (৳1,950) in Bangladesh. 100% plain discreet delivery in Dhaka & nationwide.',
    metaDescBn:
      'বাংলাদেশে উৎপাদক-সার্টিফায়েড খাঁটি হিমালয়ান শিলাজিৎ মধু (২,৪৫০৳) ও নন-নাম্বিং লবঙ্গ-জাফরান কন্ট্রোল ড্রপস। ঢাকায় ২৪ ঘণ্টায় ১০০% প্লেইন গোপনীয় ডেলিভারি।',
    editorialTitleEn: 'How to Know Your Shilajit Is Genuine — Not Sugar-Tar',
    editorialTitleBn: 'খাঁটি শিলাজিৎ চেনার ৩টি নির্ভরযোগ্য মানদণ্ড',
    editorialPoints: [
      {
        num: '01',
        titleEn: 'Dissolves Completely in Warm Milk or Water',
        titleBn: 'কুসুম গরম দুধ বা পানিতে পুরোপুরি মিশে যায়',
        bodyEn:
          'Authentic high-altitude Shilajit melts smoothly into warm golden liquid with zero sandy grit at the bottom of your cup.',
        bodyBn:
          'খাঁটি হিমালয়ান শিলাজিৎ হালকা গরম দুধ বা পানিতে কোনো বালি বা তলানি ছাড়াই মসৃণভাবে মিশে যায়।',
      },
      {
        num: '02',
        titleEn: '75%+ Fulvic Acid · Producer-Certified Purity',
        titleBn: '৭৫%+ ফালভিক অ্যাসিড ও উৎপাদক-সার্টিফায়েড মান',
        bodyEn:
          'Unpurified resin can carry heavy metals. We curate only factory-sealed batches backed by the original producer’s purification and heavy-metal testing.',
        bodyBn:
          'অপরিশোধিত শিলাজিৎ শরীরের জন্য ঝুঁকিপূর্ণ হতে পারে। আমরা শুধুমাত্র মূল উৎপাদকের পরিশোধিত ও সিলযুক্ত ব্যাচই সরবরাহ করি।',
      },
      {
        num: '03',
        titleEn: 'Last Longer Without Losing Real Sensation',
        titleBn: 'অনুভূতি না হারিয়েই দীর্ঘস্থায়ী নিয়ন্ত্রণ',
        bodyEn:
          'Pair Royal Rise daily Shilajit Honey with Stay Longer botanical drops so you feel calmer control—never the dead numbness of chemical sprays.',
        bodyBn:
          'ভেতরের শক্তির জন্য Royal Rise এবং তাৎক্ষণিক নিয়ন্ত্রণের জন্য Stay Longer—যাতে প্রতিটি স্পর্শ থাকে জীবন্ত ও আনন্দময়।',
      },
    ],
    relatedJournalSlugs: [
      'original-shilajit-test-bangladesh',
      'last-longer-naturally-without-numbing',
    ],
    faqs: [
      {
        qEn: 'What is the price of original Himalayan Shilajit Honey in Bangladesh?',
        qBn: 'বাংলাদেশে খাঁটি হিমালয়ান শিলাজিৎ মধুর দাম কত?',
        aEn: 'Our producer-certified Royal Rise Himalayan Gold Shilajit Honey (250g jar with wooden dipper) is ৳2,450, and our Stay Longer botanical control drops are ৳1,950. Orders above ৳3,000 get free discreet nationwide delivery.',
        aBn: 'আমাদের উৎপাদক-সার্টিফায়েড Royal Rise হিমালয়ান শিলাজিৎ মধু (২৫০ গ্রাম জার ও কাঠের ডিপারসহ) ২,৪৫০ টাকা এবং Stay Longer ড্রপস ১,৯৫০ টাকা। ৩,০০০৳+ অর্ডারে সারাদেশে ফ্রি ডেলিভারি।',
      },
      {
        qEn: 'How long does Shilajit Honey take to improve stamina and bedroom energy?',
        qBn: 'শিলাজিৎ মধু খেলে কত দিনে স্ট্যামিনা ও শক্তি বোঝা যায়?',
        aEn: 'Many men feel warmer evening energy within the first 2–3 days, while deeper stamina, stress resilience, and lasting nightly drive build noticeably after 7–14 days of consistent daily half-teaspoon use.',
        aBn: 'প্রথম ২–৩ দিনেই শরীরের সতেজতা অনুভব করবেন, আর নিয়মিত আধা চা চামচ করে ৭–১৪ দিন খেলে দীর্ঘস্থায়ী স্ট্যামিনা ও রাতের উদ্দীপনায় দারুণ পরিবর্তন লক্ষ্য করবেন।',
      },
      {
        qEn: 'Can both husband and wife take Himalayan Shilajit Honey?',
        qBn: 'স্বামী-স্ত্রী দুজনেই কি শিলাজিৎ মধু খেতে পারবেন?',
        aEn: 'Yes! Purified Shilajit honey supports natural vitality and reduces daily fatigue for both men and women (except during pregnancy or breastfeeding).',
        aBn: 'হ্যাঁ! খাঁটি ও পরিশোধিত শিলাজিৎ মধু স্বামী-স্ত্রী উভয়েরই ক্লান্তি দূর করতে ও প্রাণশক্তি বাড়াতে সাহায্য করে (গর্ভাবস্থায় বা স্তন্যদানকালে চিকিৎসকের পরামর্শ নিন)।',
      },
      {
        qEn: 'Will the courier or my family know what is inside the parcel?',
        qBn: 'পার্সেলের বাইরে দেখে কি বাসার কেউ বা ডেলিভারিম্যান কিছু বুঝতে পারবে?',
        aEn: 'Never. Every parcel arrives inside a completely plain kraft box labeled "Lifestyle Gift" with zero brand logos or product names anywhere outside.',
        aBn: 'একদমই না। বাইরের প্লেইন ক্রাফট বক্সে শুধু "Lifestyle Gift" লেখা থাকে—কোথাও দোকানের নাম বা ভেতরের পণ্যের উল্লেখ থাকে না।',
      },
    ],
  },

  'mood-chocolate-her-craving': {
    slug: 'mood-chocolate-her-craving',
    isComingSoon: false,
    mappedCategory: 'her-craving',
    relatedProductSlugs: [
      'velvet-cacao-botanical-truffles',
      'crimson-rose-her-desire-drops',
      'royal-saffron-shilajit-couple-duo',
    ],
    heroImage: '/src/assets/images/ritual_her_craving_drops.webp',
    sectionArtMural: '/src/assets/images/art_journal_whisper_cards.webp',
    kickerEn: 'Mood Chocolates & Her Craving Elixirs · Bangladesh',
    kickerBn: 'মুড চকলেট ও নারীর উষ্ণ আকাঙ্ক্ষা · বাংলাদেশ',
    h1En: 'Couple Mood Chocolates & Botanical Her-Craving Drops in Bangladesh',
    h1Bn: 'বাংলাদেশে কাপল মুড চকলেট ও নারীদের আকাঙ্ক্ষা জাগানো বোটানিক্যাল এলিক্সির',
    leadEn:
      'Crafted to melt away Dhaka’s exhausting days and awaken joyful physical warmth. Hand-rolled 72% dark cacao truffles with maca & saffron, paired with hormone-free Damask rose & damiana craving honey.',
    leadBn:
      'সারাদিনের ব্যস্ততা ও ক্লান্তি ভুলে মনখোলা উষ্ণতা ফিরিয়ে আনুন। ৭২% ডার্ক কোকো, মাকা ও জাফরানের মুড চকলেট এবং দামাস্ক গোলাপ-ড্যামিয়ানা হানি ড্রপস—১০০% প্রাকৃতিক ও হরমোন-মুক্ত।',
    metaTitleEn: 'Couple Mood Chocolate & Her Craving Drops Price in Bangladesh | Shukher Dokan',
    metaTitleBn: 'কাপল মুড চকলেট ও নারীদের আগ্রহ বাড়ানোর এলিক্সির দাম বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Discover Bite Me Slowly 72% dark cacao mood chocolates (৳1,650) & Make Her Melt rose-damiana craving drops (৳2,250) in Bangladesh. Safe botanical ingredients & plain box delivery.',
    metaDescBn:
      '৭২% ডার্ক কোকো ও জাফরানের কাপল মুড চকলেট (১,৬৫০৳) এবং নারীদের জন্য গোলাপ-ড্যামিয়ানা ক্রেভিং ড্রপস (২,২৫০৳)। ঢাকায় ২৪ ঘণ্টায় ১০০% গোপনীয় ডেলিভারি।',
    editorialTitleEn: 'Why Botanical Cacao & Rose Work So Beautifully for Her',
    editorialTitleBn: 'কেন ডার্ক কোকো, মাকা ও গোলাপ নারীদের মুড বদলে দেয়',
    editorialPoints: [
      {
        num: '01',
        titleEn: '72% Dark Cacao Releases Feel-Good Endorphins',
        titleBn: '৭২% ডার্ক কোকো জাগায় আনন্দ ও রক্তসঞ্চালন',
        bodyEn:
          'Real single-origin cacao is rich in phenylethylamine and theobromine—gently lifting blood flow, warmth, and playful attraction.',
        bodyBn:
          'খাঁটি ডার্ক চকলেটের প্রাকৃতিক উপাদান মনকে প্রফুল্ল করে এবং শরীরে মৃদু উষ্ণতা ও আকর্ষণ ছড়ায়।',
      },
      {
        num: '02',
        titleEn: 'Damiana & Shatavari Melt Mental Exhaustion',
        titleBn: 'ড্যামিয়ানা ও শতমূলী দূর করে মানসিক ক্লান্তি',
        bodyEn:
          'Desire for women begins in a relaxed mind. Traditional botanicals soften daily stress so she genuinely craves closeness instead of feeling drained.',
        bodyBn:
          'নারীর আকাঙ্ক্ষা শুরু হয় প্রশান্ত মন থেকে। শতমূলী ও ড্যামিয়ানা ক্লান্তি কমিয়ে সহজ উষ্ণতা ফিরিয়ে আনে।',
      },
      {
        num: '03',
        titleEn: 'Feeding Each Other Turns Into Playful Foreplay',
        titleBn: 'একে অপরকে খাইয়ে দেওয়ার মিষ্টি খুনসুটি',
        bodyEn:
          'Sharing a Bite Me Slowly truffle lip-to-lip 30 minutes before bed replaces screens and stress with instant laughter and spark.',
        bodyBn:
          'ফোন দূরে রেখে একে অপরের ঠোঁটে চকলেট তুলে দেওয়ার হাসি-খুনসুটিতেই শুরু হয় সুন্দর ঘনিষ্ঠতা।',
      },
    ],
    relatedJournalSlugs: [
      'awaken-her-craving-after-busy-days',
      'do-mood-chocolates-actually-work',
    ],
    faqs: [
      {
        qEn: 'How long before bed should couples eat Mood Chocolates?',
        qBn: 'মুড চকলেট ঘনিষ্ঠ হওয়ার কতক্ষণ আগে খেতে হয়?',
        aEn: 'Enjoy 1 to 2 Bite Me Slowly truffles together 25–35 minutes before intimacy. Let each piece melt slowly on the tongue to enjoy the saffron, rose petal, and maca notes.',
        aBn: 'একান্ত সময়ের ২৫–৩৫ মিনিট আগে দুজনে মিলে ১–২টি ট্রাফল উপভোগ করুন। মুখে ধীরে ধীরে গলতে দিন—জাফরান, গোলাপ ও মাকা রুট ৩০ মিনিটেই কাজ শুরু করে।',
      },
      {
        qEn: 'Are Make Her Melt drops and Mood Chocolates hormone-free and safe?',
        qBn: 'মুড চকলেট ও ক্রেভিং ড্রপস কি সম্পূর্ণ প্রাকৃতিক ও নিরাপদ?',
        aEn: '100% botanical, food-grade, and hormone-free. They contain dark cacao, raw honey, Peruvian maca root, damiana leaf, shatavari, cardamom, and Kashmiri saffron—zero synthetic drugs.',
        aBn: 'শতভাগ প্রাকৃতিক, ফুড-গ্রেড ও হরমোন-মুক্ত। এতে কেবল ডার্ক কোকো, মধু, মাকা রুট, ড্যামিয়ানা, শতমূলী ও জাফরান আছে—কোনো কৃত্রিম কেমিক্যাল নেই।',
      },
      {
        qEn: 'Will the chocolate melt during delivery in Dhaka or outside Dhaka?',
        qBn: 'ঢাকা বা ঢাকার বাইরে ডেলিভারির সময় চকলেট কি গলে যাবে?',
        aEn: 'We pack Bite Me Slowly truffles inside an insulated thermal liner inside our plain discreet kraft box so they arrive intact and ready to enjoy.',
        aBn: 'আমরা প্রতিটি চকলেট বক্স ইনসুলেটেড থার্মাল লাইনারে প্যাক করে প্লেইন কার্টনে পাঠাই, যাতে অক্ষত ও সুন্দর অবস্থায় আপনার হাতে পৌঁছায়।',
      },
    ],
  },

  'foreplay-massage-oils': {
    slug: 'foreplay-massage-oils',
    isComingSoon: false,
    mappedCategory: 'foreplay-touch',
    relatedProductSlugs: [
      'saffron-rosehip-warmth-massage-oil',
      'warm-honey-edible-silk-drizzle',
      'jasmine-sandalwood-body-elixir',
    ],
    heroImage: '/src/assets/images/ritual_jasmine_elixir_silk.webp',
    sectionArtMural: '/src/assets/images/art_silk_nightwear_drape.webp',
    kickerEn: 'Warming Foreplay Oils & Edible Honey Silk · Bangladesh',
    kickerBn: 'ওয়ার্মিং ফোরপ্লে অয়েল ও এডিবল বডি হানি · বাংলাদেশ',
    h1En: 'Warming Couple Massage Oils, Edible Body Honey & Night-Jasmine Elixirs in BD',
    h1Bn: 'বাংলাদেশে কাপল ওয়ার্মিং ফোরপ্লে অয়েল, এডিবল বডি হানি ও বেলি-চন্দন এলিক্সির',
    leadEn:
      'Turn slow touch into pure electricity. Breath-heated botanical massage oils that never stain sheets, food-grade kissable rose-honey silk, and hypnotic Bengal night-jasmine skin elixirs.',
    leadBn:
      'ধীর স্পর্শেই জমুক গভীর ভালোবাসা। চাদরে দাগ না ফেলা ওয়ার্মিং ফোরপ্লে অয়েল, সুস্বাদু এডিবল রোজ-হানি সিল্ক এবং রাতের বেলি ফুল ও চন্দনের বডি এলিক্সির।',
    metaTitleEn: 'Couple Warming Massage Oil & Edible Body Honey Price in Bangladesh | Shukher Dokan',
    metaTitleBn: 'কাপল ফোরপ্লে ম্যাসাজ অয়েল ও এডিবল বডি হানি দাম বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Shop non-sticky warming couple massage oils (৳1,890), kissable edible honey silk (৳1,550), and Bengal jasmine body elixirs (৳2,150) with plain discreet delivery in Bangladesh.',
    metaDescBn:
      'নন-স্টিকি ওয়ার্মিং ফোরপ্লে ম্যাসাজ অয়েল (১,৮৯০৳), সুস্বাদু এডিবল হানি সিল্ক (১,৫৫০৳) ও বেলি-চন্দন এলিক্সির—১০০% গোপনীয় ডেলিভারি।',
    editorialTitleEn: 'Why Slow Foreplay Transforms Every Night Together',
    editorialTitleBn: 'ধীর ফোরপ্লে যেভাবে বদলে দেয় পুরো রাতের অভিজ্ঞতা',
    editorialPoints: [
      {
        num: '01',
        titleEn: 'Non-Sticky & Sheet-Safe Botanical Glide',
        titleBn: 'নন-স্টিকি ও বিছানার চাদরে দাগহীন',
        bodyEn:
          'Unlike heavy mineral oils, cold-pressed sweet almond and jojoba glide effortlessly and absorb cleanly into warm skin.',
        bodyBn:
          'ভারী তেলের মতো চটচটে নয়—কোল্ড-প্রেসড আমন্ড ও জোজোবা অয়েল ত্বকে সহজে মিশে যায় এবং চাদরে দাগ ফেলে না।',
      },
      {
        num: '02',
        titleEn: '100% Kissable Food-Grade Edible Honey',
        titleBn: '১০০% সুস্বাদু ফুড-গ্রেড এডিবল হানি',
        bodyEn:
          'Kiss Everywhere is crafted from raw blossom honey, Damask rosewater, and vanilla bean—delicious wherever your lips explore.',
        bodyBn:
          'কৃত্রিম কেমিক্যালের তিক্ত স্বাদ নয়—খাঁটি মধু, গোলাপ ও ভ্যানিলার মিষ্টি স্বাদ প্রতিটি চুম্বনকে করে তোলে আনন্দময়।',
      },
      {
        num: '03',
        titleEn: 'Scent Memory Built for Bengal Evenings',
        titleBn: 'বাংলার সন্ধ্যার চেনা বেলি ও চন্দনের জাদু',
        bodyEn:
          'Night-blooming beli jasmine and creamy sandalwood linger softly on collarbone and neck, pulling your partner closer naturally.',
        bodyBn:
          'রাতের বেলি ফুল আর চন্দনের মোহনীয় সুবাস কোনো কথা না বলেই সঙ্গীকে কাছে টেনে আনে।',
      },
    ],
    relatedJournalSlugs: [
      'joyful-art-of-slow-foreplay-bangladesh',
      'awaken-her-craving-after-busy-days',
    ],
    faqs: [
      {
        qEn: 'Is Kiss Everywhere Edible Body Silk safe to lick and kiss?',
        qBn: 'Kiss Everywhere এডিবল বডি হানি কি মুখে গেলে সম্পূর্ণ নিরাপদ?',
        aEn: 'Yes! It is 100% food-grade—crafted from raw blossom honey, rose distillate, Madagascar vanilla, and Kashmiri saffron. It tastes genuinely sweet and never bitter.',
        aBn: 'হ্যাঁ, এটি শতভাগ ফুড-গ্রেড—খাঁটি মধু, গোলাপজল, ভ্যানিলা ও জাফরানে তৈরি। খেতে মিষ্টি ও সম্পূর্ণ নিরাপদ।',
      },
      {
        qEn: 'Will Heat of Touch Massage Oil stain silk or cotton bedsheets?',
        qBn: 'Heat of Touch ম্যাসাজ অয়েল কি বিছানার চাদরে দাগ ফেলবে?',
        aEn: 'Our feather-light sweet almond and jojoba formula absorbs cleanly without greasy residue or yellow staining when used as directed (6–8 drops).',
        aBn: 'আমাদের হালকা সুইট আমন্ড ও জোজোবা ফর্মুলা ত্বকে দ্রুত মিশে যায়—৬–৮ ফোঁটা ব্যবহারে চাদরে কোনো চটচটে দাগ পড়ে না।',
      },
    ],
  },

  'couples-fantasy-gift-sets': {
    slug: 'couples-fantasy-gift-sets',
    isComingSoon: false,
    mappedCategory: 'fantasy-nights',
    relatedProductSlugs: [
      'crimson-silk-fantasy-play-kit',
      'the-evening-ritual-gift-set',
      'royal-saffron-shilajit-couple-duo',
    ],
    heroImage: '/src/assets/images/ritual_fantasy_silk_kit.webp',
    sectionArtMural: '/src/assets/images/art_kamakala_band.webp',
    kickerEn: 'Honeymoon, Anniversary & Couples Fantasy Boxes · Bangladesh',
    kickerBn: 'হানিমুন, বিবাহবার্ষিকী ও কাপল ফ্যান্টাসি বক্স · বাংলাদেশ',
    h1En: 'Couples Fantasy Play Kits, Silk Blindfolds & Honeymoon Gift Boxes in Bangladesh',
    h1Bn: 'বাংলাদেশে কাপল ফ্যান্টাসি প্লে কিট, সিল্ক ব্লাইন্ডফোল্ড ও হানিমুন গিফট বক্স',
    leadEn:
      'Break routine with laughter and breathless surprise. Crimson mulberry silk blindfolds, 42 bilingual Bangla/English bedroom dare cards, and our flagship 5-piece All Night Long luxury suite—with FREE discreet delivery.',
    leadBn:
      'একঘেয়ে রুটিন ভেঙে ভালোবাসায় আনুন নতুন উত্তেজনা। ক্রিমসন সিল্ক ব্লাইন্ডফোল্ড, ৪২টি বাংলা-ইংরেজি দুষ্টু-মিষ্টি ফ্যান্টাসি কার্ড ও ৫ পিসের পূর্ণাঙ্গ গিফট বক্স—ফ্রি গোপনীয় ডেলিভারিসহ।',
    metaTitleEn: 'Couples Fantasy Kits, Silk Blindfold & Honeymoon Gift Box BD | Shukher Dokan',
    metaTitleBn: 'কাপল ফ্যান্টাসি কিট ও হানিমুন গিফট বক্স দাম বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Shop Blindfolded Bliss (silk blindfold + 42 Bangla/EN dare cards, ৳2,750) and All Night Long 5-piece honeymoon box (৳4,950) with free plain discreet delivery in Bangladesh.',
    metaDescBn:
      'সিল্ক ব্লাইন্ডফোল্ড ও ৪২টি বাংলা-ইংরেজি ফ্যান্টাসি কার্ড (২,৭৫০৳) এবং ৫ পিসের হানিমুন বক্স (৪,৯৫০৳)। সারাদেশে ফ্রি প্লেইন ডেলিভারি।',
    editorialTitleEn: 'Turning Shyness Into Unforgettable Bedroom Laughter',
    editorialTitleBn: 'জড়তা কাটিয়ে দুজনে মিলে নতুন ফ্যান্টাসি উপভোগের উপায়',
    editorialPoints: [
      {
        num: '01',
        titleEn: '42 Bilingual Bangla & English Whisper Cards',
        titleBn: '৪২টি বাংলা ও ইংরেজি ফ্যান্টাসি কার্ড',
        bodyEn:
          'Three playful levels—from sweet teasing to bold bedroom dares—so couples can express hidden wishes effortlessly.',
        bodyBn:
          'মিষ্টি খুনসুটি থেকে সাহসী ফ্যান্টাসির ৩টি ধাপ—যাতে মুখ ফুটে না বলা ইচ্ছাগুলো হাসতে হাসতেই প্রকাশ পায়।',
      },
      {
        num: '02',
        titleEn: 'Pure Mulberry Silk Sensory Heightening',
        titleBn: 'খাঁটি সিল্কে বহুগুণ বেড়ে যায় স্পর্শের অনুভূতি',
        bodyEn:
          'Gently covering the eyes focuses every nerve on breath, warmth, feather strokes, and anticipation.',
        bodyBn:
          'সিল্ক ব্লাইন্ডফোল্ডে চোখ ঢেকে দিলে প্রতিটি চুম্বন, নিশ্বাস আর পালকের ছোঁয়া হয়ে ওঠে বহুগুণ তীব্র।',
      },
      {
        num: '03',
        titleEn: 'Heirloom Luxury Inside, Plain Kraft Box Outside',
        titleBn: 'ভেতরে অভিজাত উপহার, বাইরে প্লেইন বক্স',
        bodyEn:
          'Gift confidently for anniversaries, weddings, or spontaneous Friday nights—free nationwide delivery on orders over ৳3,000.',
        bodyBn:
          'বিবাহবার্ষিকী, বাসর রাত বা যেকোনো ছুটির রাতের সেরা সারপ্রাইজ—৩,০০০৳+ অর্ডারে সারাদেশে ফ্রি ডেলিভারি।',
      },
    ],
    relatedJournalSlugs: [
      'discreet-honeymoon-anniversary-guide-bd',
      'joyful-art-of-slow-foreplay-bangladesh',
    ],
    faqs: [
      {
        qEn: 'Are the 42 intimacy game cards written in Bangla or English?',
        qBn: '৪২টি ফ্যান্টাসি কার্ড কি বাংলায় লেখা নাকি ইংরেজিতে?',
        aEn: 'Every single card in Blindfolded Bliss is printed bilingually in both natural Bangla and English across 3 heat levels (Sweet, Flirty, and Bold Fantasy).',
        aBn: 'Blindfolded Bliss-এর প্রতিটি কার্ডেই সাবলীল বাংলা এবং ইংরেজি দুটোই লেখা আছে—কোমল, রোমান্টিক ও সাহসী ৩টি ধাপে।',
      },
      {
        qEn: 'Is this a good gift for a newly married couple or anniversary in Bangladesh?',
        qBn: 'নবদম্পতি বা বিবাহবার্ষিকীর উপহার হিসেবে কি এটি ভালো হবে?',
        aEn: 'All Night Long is our #1 anniversary and honeymoon bestseller. Inside it looks like an heirloom velvet-ribbon keepsake box, while outside it arrives in a totally plain kraft parcel.',
        aBn: 'All Night Long আমাদের #১ হানিমুন ও বিবাহবার্ষিকীর বেস্টসেলার। ভেতরে অভিজাত ভেলভেট রিবন বক্স, আর বাইরে সম্পূর্ণ প্লেইন পার্সেল।',
      },
    ],
  },

  /* --- PRE-LAUNCH SEO EXPANSION HUBS (INDEXING NOW + CAPTURE EARLY DEMAND!) --- */

  'delay-spray-last-longer': {
    slug: 'delay-spray-last-longer',
    isComingSoon: true,
    mappedCategory: 'last-longer',
    relatedProductSlugs: [
      'midnight-clove-endurance-elixir',
      'himalayan-gold-shilajit-honey',
    ],
    heroImage: '/src/assets/images/ritual_endurance_elixir.webp',
    sectionArtMural: '/src/assets/images/art_shilajit_mountain_flow.webp',
    kickerEn: 'Delay Sprays & Natural Endurance · Pre-Launch Hub BD',
    kickerBn: 'ডিলে স্প্রে ও দীর্ঘস্থায়ী সমাধান · আসন্ন কালেকশন বাংলাদেশ',
    h1En: 'Original Delay Sprays & Non-Numbing Last-Longer Solutions in Bangladesh',
    h1Bn: 'বাংলাদেশে আসল ডিলে স্প্রে ও নন-নাম্বিং দীর্ঘস্থায়ী মিলনের নিরাপদ সমাধান',
    leadEn:
      'Tired of counterfeit Procomil or Stud 5000 sprays that numb all pleasure? Our verified European & herbal delay spray lineup is launching soon—and our #1 non-numbing Stay Longer drops & Royal Rise Shilajit are ready to ship today.',
    leadBn:
      'নকল ডিলে স্প্রে আর অসাড় অনুভূতিকে বিদায় বলুন। আমাদের যাচাইকৃত ইউরোপীয় ও হার্বাল ডিলে স্প্রে কালেকশন খুব শীঘ্রই আসছে—আর আজই অর্ডার করতে পারেন আমাদের সেরা নন-নাম্বিং Stay Longer ড্রপস।',
    metaTitleEn: 'Original Delay Spray & Herbal Last Longer Drops Price in Bangladesh | Shukher Dokan',
    metaTitleBn: 'আসল ডিলে স্প্রে ও মিলনের সময় বাড়ানোর ড্রপস দাম বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Compare authentic non-numbing herbal delay drops (available now at ৳1,950) vs upcoming original delay sprays in Bangladesh. Zero counterfeit risk & 100% plain discreet delivery.',
    metaDescBn:
      'বাংলাদেশে আসল ডিলে স্প্রে বনাম নন-নাম্বিং হার্বাল ড্রপস (আজই অর্ডার করুন ১,৯৫০৳)। ১০০% অথেনটিক ও প্লেইন গোপনীয় ডেলিভারি।',
    editorialTitleEn: 'Herbal Clove-Saffron Drops vs. Chemical Lidocaine Delay Sprays',
    editorialTitleBn: 'হার্বাল কন্ট্রোল ড্রপস বনাম কেমিক্যাল ডিলে স্প্রে — কোনটি আপনার জন্য সেরা?',
    editorialPoints: [
      {
        num: '01',
        titleEn: 'Zero "Dead Numbness" or Partner Transfer',
        titleBn: 'কোনো অসাড় ভাব নেই, সঙ্গীর অনুভূতিও অটুট থাকে',
        bodyEn:
          'Standard lidocaine sprays often numb both partners if not washed carefully. Botanical clove-saffron calms sensitivity while keeping real pleasure alive.',
        bodyBn:
          'সাধারণ লিডোকেইন স্প্রে অনেক সময় দুজনেরই অনুভূতি কমিয়ে দেয়। প্রাকৃতিক লবঙ্গ-জাফরান অনুভূতি না কমিয়েই সময় বাড়ায়।',
      },
      {
        num: '02',
        titleEn: '100% Counterfeit-Free Sourcing Guarantee',
        titleBn: '১০০% আসল ও যাচাইকৃত পণ্যের নিশ্চয়তা',
        bodyEn:
          'Open marketplaces are flooded with fake ৳350 sprays that irritate skin. Every upcoming Shukher Dokan spray will be batch-verified and skin-safe.',
        bodyBn:
          'খোলা মার্কেটপ্লেসে নকল স্প্রে ত্বকের ক্ষতি করতে পারে। আমাদের প্রতিটি আসন্ন স্প্রে হবে ব্যাচ-ভেরিফায়েড ও নিরাপদ।',
      },
      {
        num: '03',
        titleEn: 'Available Right Now: Stay Longer + Royal Rise',
        titleBn: 'আজই পাচ্ছেন: Stay Longer এবং Royal Rise',
        bodyEn:
          'Why wait? Order our non-numbing Stay Longer drops and Himalayan Shilajit honey today for 24h discreet Dhaka dispatch.',
        bodyBn:
          'অপেক্ষা না করে আজই ট্রাই করুন আমাদের সবচেয়ে জনপ্রিয় Stay Longer ড্রপস ও Royal Rise শিলাজিৎ মধু।',
      },
    ],
    upcomingHighlights: [
      {
        badgeEn: 'Launching Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Gentle Botanical Mist Delay Spray (15ml)',
        titleBn: 'জেন্টল বোটানিক্যাল মিস্ট ডিলে স্প্রে (১৫ মিলি)',
        priceHintEn: 'Est. ৳1,450 – ৳1,750',
        priceHintBn: 'সম্ভাব্য ১,৪৫০ – ১,৭৫০৳',
        noteEn: 'Fast-absorbing micro-mist with mild clove & vitamin E—zero harsh chemical burn.',
        noteBn: 'দ্রুত শোষিত মাইক্রো-মিস্ট—কোনো জ্বালাপোড়া বা অসাড়তা ছাড়াই।',
      },
      {
        badgeEn: 'Launching Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Authentic Imported Classic Delay Spray (Batch-Verified)',
        titleBn: 'অথেনটিক ইমপোর্টেড ক্লাসিক ডিলে স্প্রে (ব্যাচ-ভেরিফায়েড)',
        priceHintEn: 'Est. ৳1,150 – ৳1,450',
        priceHintBn: 'সম্ভাব্য ১,১৫০ – ১,৪৫০৳',
        noteEn: 'Sealed authentic European formula with bilingual safe-use guide included.',
        noteBn: 'সিল্ড আসল ফর্মুলা ও বাংলা-ইংরেজি নিরাপদ ব্যবহারবিধিসহ।',
      },
    ],
    relatedJournalSlugs: [
      'last-longer-naturally-without-numbing',
      'original-shilajit-test-bangladesh',
    ],
    faqs: [
      {
        qEn: 'Which is better in Bangladesh: herbal delay drops or lidocaine delay spray?',
        qBn: 'হার্বাল ডিলে ড্রপস নাকি লিডোকেইন ডিলে স্প্রে — কোনটি বেশি ভালো?',
        aEn: 'If you want to feel every warm sensation naturally without numbing yourself or your partner, herbal clove-saffron drops (like Stay Longer) are far gentler and more enjoyable. Classic sprays work faster for strong desensitizing if rinsed properly.',
        aBn: 'আপনি যদি অনুভূতি না হারিয়েই স্বাভাবিক আনন্দে বেশি সময় থাকতে চান, তবে হার্বাল ড্রপস (Stay Longer) সবচেয়ে নিরাপদ ও উপভোগ্য।',
      },
      {
        qEn: 'How do I avoid fake delay sprays when buying online in Bangladesh?',
        qBn: 'বাংলাদেশে অনলাইনে নকল ডিলে স্প্রে এড়ানোর উপায় কী?',
        aEn: 'Avoid suspiciously cheap ৳300–৳500 listings on unverified pages. Buy only from specialized wellness boutiques that disclose ingredients, batch seals, and offer direct customer care.',
        aBn: 'অস্বাভাবিক কম দামের (৩০০–৫০০৳) অযাচাইকৃত পেজ এড়িয়ে চলুন এবং উপাদান ও অথেনটিসিটি সিল দেখে বিশ্বস্ত বুটিক থেকে অর্ডার করুন।',
      },
    ],
  },

  'condoms-lubricants-bangladesh': {
    slug: 'condoms-lubricants-bangladesh',
    isComingSoon: true,
    mappedCategory: 'foreplay-touch',
    relatedProductSlugs: [
      'saffron-rosehip-warmth-massage-oil',
      'warm-honey-edible-silk-drizzle',
    ],
    heroImage: '/src/assets/images/ritual_edible_honey_silk.webp',
    sectionArtMural: '/src/assets/images/art_botanical_embrace_bg.webp',
    kickerEn: 'Ultra-Thin Condoms & Water-Based Lubricants · Pre-Launch BD',
    kickerBn: 'আল্ট্রা-থিন কনডম ও লুব্রিকেন্ট জেল · আসন্ন কালেকশন বাংলাদেশ',
    h1En: 'Ultra-Thin, Dotted & Extra-Time Condoms & Personal Lubricants in Bangladesh',
    h1Bn: 'বাংলাদেশে আল্ট্রা-থিন, ডটেড ও এক্সট্রা-টাইম কনডম এবং ওয়াটার-বেসড লুব্রিকেন্ট জেল',
    leadEn:
      'No awkward pharmacy stares ever again. Our curated suite of authentic ultra-thin skin-feel condoms, dotted pleasure packs, and silky water-based & flavored lubricants is arriving soon—with 100% plain discreet Dhaka delivery.',
    leadBn:
      'ফার্মেসিতে দাঁড়িয়ে আর কোনো সংকোচ নয়। আসল আল্ট্রা-থিন কনডম, নারীর তৃপ্তির জন্য ডটেড প্যাক এবং ব্যথামুক্ত ওয়াটার-বেসড লুব্রিকেন্ট জেল খুব শীঘ্রই আসছে ১০০% গোপনীয় ডেলিভারিতে।',
    metaTitleEn: 'Ultra-Thin Condoms & Water-Based Lubricant Price in Bangladesh (Discreet) | Shukher Dokan',
    metaTitleBn: 'আসল কনডম ও লুব্রিকেন্ট জেল দাম বাংলাদেশ (গোপনীয় ডেলিভারি) | সুখের দোকান',
    metaDescEn:
      'Get notified for Shukher Dokan’s curated ultra-thin, dotted & extra-time condoms and silky water-based lubricants in Bangladesh with 100% plain discreet packaging.',
    metaDescBn:
      'বাংলাদেশে আসল আল্ট্রা-থিন, ডটেড ও এক্সট্রা-টাইম কনডম এবং ওয়াটার-বেসড লুব্রিকেন্ট জেলের প্রি-লঞ্চ অ্যালার্ট পান—১০০% প্লেইন বক্সে গোপনীয় ডেলিভারি।',
    editorialTitleEn: 'Choosing the Right Condom & Lubricant for Pure Comfort',
    editorialTitleBn: 'সঠিক কনডম ও লুব্রিকেন্ট বাছাইয়ের সহজ গাইড',
    editorialPoints: [
      {
        num: '01',
        titleEn: 'Water-Based Lube Makes Newlywed Intimacy Pain-Free',
        titleBn: 'নবদম্পতির ব্যথামুক্ত ঘনিষ্ঠতায় ওয়াটার-বেসড লুব্রিকেন্ট',
        bodyEn:
          'Dryness and nervousness are totally normal. Silky, pH-balanced water-based lube is 100% latex-condom safe and makes closeness effortless.',
        bodyBn:
          'প্রথম দিকের জড়তা বা শুষ্কতা দূর করতে পিএইচ-ব্যালেন্সড ওয়াটার-বেসড লুব্রিকেন্ট ল্যাটেক্স কনডমের সাথে সম্পূর্ণ নিরাপদ ও আরামদায়ক।',
      },
      {
        num: '02',
        titleEn: 'Ultra-Thin vs. Dotted vs. Extra-Time',
        titleBn: 'আল্ট্রা-থিন, ডটেড নাকি এক্সট্রা-টাইম?',
        bodyEn:
          'Choose Ultra-Thin for natural skin warmth, Dotted/Ribbed for heightened feminine stimulation, or Extra-Time for extended nights.',
        bodyBn:
          'স্বাভাবিক উষ্ণতার জন্য আল্ট্রা-থিন, তার বাড়তি তৃপ্তির জন্য ডটেড, আর দীর্ঘ সময়ের জন্য এক্সট্রা-টাইম বেছে নিন।',
      },
      {
        num: '03',
        titleEn: 'Zero Pharmacy Awkwardness',
        titleBn: 'ফার্মেসির জড়তাকে বলুন বিদায়',
        bodyEn:
          'Delivered straight to your home or office inside an unbranded "Lifestyle Gift" box—fresh expiry dates guaranteed.',
        bodyBn:
          'বাসা বা অফিসে প্লেইন "Lifestyle Gift" বক্সে পৌঁছে যাবে—তাজা মেয়াদ ও শতভাগ আসল নিশ্চয়তাসহ।',
      },
    ],
    upcomingHighlights: [
      {
        badgeEn: 'Coming Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Feather-Thin 0.03mm Skin-Feel Pack (10s)',
        titleBn: 'ফেদার-থিন ০.০৩ মিমি স্কিন-ফিল প্যাক (১০ পিস)',
        priceHintEn: 'Est. ৳450 – ৳650',
        priceHintBn: 'সম্ভাব্য ৪৫০ – ৬৫০৳',
        noteEn: 'Authentic imported ultra-thin latex engineered for warm body-heat transfer.',
        noteBn: 'স্বাভাবিক উষ্ণতা অনুভবের জন্য আসল আল্ট্রা-থিন প্যাক।',
      },
      {
        badgeEn: 'Coming Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Silky Rose & Aloe Water-Based Lube (100ml)',
        titleBn: 'রোজ ও অ্যালোভেরা ওয়াটার-বেসড লুব্রিকেন্ট (১০০ মিলি)',
        priceHintEn: 'Est. ৳550 – ৳850',
        priceHintBn: 'সম্ভাব্য ৫৫০ – ৮৫০৳',
        noteEn: 'Condom-safe, paraben-free, non-sticky glide for effortless comfort.',
        noteBn: 'কনডম-বান্ধব, প্যারাবেন-মুক্ত ও আরামদায়ক সিল্কি জেল।',
      },
      {
        badgeEn: 'Coming Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Dotted + Extra-Time Couple Sampler Box',
        titleBn: 'ডটেড + এক্সট্রা-টাইম কাপল স্যাম্পলার বক্স',
        priceHintEn: 'Est. ৳750 – ৳950',
        priceHintBn: 'সম্ভাব্য ৭৫০ – ৯৫০৳',
        noteEn: 'Try multiple sensations together without committing to one full box.',
        noteBn: 'এক বক্সেই ভিন্ন ভিন্ন অনুভূতি ও টেক্সচার উপভোগের সুযোগ।',
      },
    ],
    relatedJournalSlugs: [
      'joyful-art-of-slow-foreplay-bangladesh',
      'discreet-honeymoon-anniversary-guide-bd',
    ],
    faqs: [
      {
        qEn: 'Can I use massage oils with latex condoms?',
        qBn: 'ম্যাসাজ অয়েল কি ল্যাটেক্স কনডমের সাথে ব্যবহার করা যাবে?',
        aEn: 'Never mix oil-based massage oils with latex condoms, as oil weakens latex. Enjoy warming oils for skin/body foreplay, and always pair latex condoms exclusively with water-based lubricants.',
        aBn: 'ল্যাটেক্স কনডমের সাথে কখনোই তেলযুক্ত ম্যাসাজ অয়েল ব্যবহার করবেন না। বডি ফোরপ্লের জন্য ম্যাসাজ অয়েল এবং কনডমের সাথে সবসময় ওয়াটার-বেসড লুব্রিকেন্ট ব্যবহার করুন।',
      },
      {
        qEn: 'How discreetly will condoms and lubricants be delivered in Dhaka?',
        qBn: 'ঢাকায় কনডম ও লুব্রিকেন্ট কতটা গোপনীয়ভাবে ডেলিভারি করা হবে?',
        aEn: '100% plain unbranded outer kraft carton with a neutral "Lifestyle Gift" courier tag—neither the rider nor anyone at your door can see what is inside.',
        aBn: '১০০% প্লেইন আনব্র্যান্ডেড কার্টনে "Lifestyle Gift" লেবেলসহ—রাইডার বা বাসার কেউই ভেতরের পণ্য জানতে পারবে না।',
      },
    ],
  },

  'honeymoon-nightwear-bangladesh': {
    slug: 'honeymoon-nightwear-bangladesh',
    isComingSoon: true,
    mappedCategory: 'fantasy-nights',
    relatedProductSlugs: [
      'crimson-silk-fantasy-play-kit',
      'the-evening-ritual-gift-set',
      'jasmine-sandalwood-body-elixir',
    ],
    heroImage: '/src/assets/images/hero_golden_joy.webp',
    sectionArtMural: '/src/assets/images/art_silk_nightwear_drape.webp',
    kickerEn: 'Honeymoon Silk Nighty & Romantic Nightwear · Pre-Launch BD',
    kickerBn: 'হানিমুন সিল্ক নাইটি ও রোমান্টিক নাইটওয়্যার · আসন্ন কালেকশন',
    h1En: 'Honeymoon Silk Nightwear, 4-Part Satin Sets & Bridal Lingerie in Bangladesh',
    h1Bn: 'বাংলাদেশে হানিমুন সিল্ক নাইটি, ৪-পার্ট স্যাটিন সেট ও রোমান্টিক ব্রাইডাল নাইটওয়্যার',
    leadEn:
      'Breathable champagne silk, flushed crimson satin slips, and lacy bridal nightwear curated specifically for Bangladesh’s warm climate—arriving soon in our signature plain discreet box.',
    leadBn:
      'বাংলাদেশের আবহাওয়ার কথা ভেবে তৈরি আরামদায়ক শ্যাম্পেইন সিল্ক, ক্রিমসন স্যাটিন স্লিপ এবং রোমান্টিক হানিমুন নাইটি সেট খুব শীঘ্রই আসছে ১০০% গোপনীয় প্যাকিংয়ে।',
    metaTitleEn: 'Honeymoon Silk Nighty & Romantic Nightwear Sets Price in Bangladesh | Shukher Dokan',
    metaTitleBn: 'হানিমুন সিল্ক নাইটি ও রোমান্টিক নাইটওয়্যার সেট দাম বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Explore upcoming champagne silk slips, 4-part satin honeymoon nighties, and sheer bridal babydoll sets in Bangladesh—breathable for Dhaka heat with 100% plain discreet delivery.',
    metaDescBn:
      'বাংলাদেশের গরমে আরামদায়ক শ্যাম্পেইন সিল্ক, ৪-পার্ট স্যাটিন হানিমুন নাইটি ও রোমান্টিক নাইটওয়্যার কালেকশন—আসছে ১০০% গোপনীয় ডেলিভারিতে।',
    editorialTitleEn: 'Designed to Feel Breathable & Gorgeous in Dhaka Heat',
    editorialTitleBn: 'বাংলাদেশের গরমেও আরামদায়ক ও মোহনীয় নাইটওয়্যার গাইড',
    editorialPoints: [
      {
        num: '01',
        titleEn: 'Ice-Silk & Breathable Satin Over Scratchy Synthetic Net',
        titleBn: 'খসখসে নেট নয় — কোমল আইস-সিল্ক ও ব্রেথেবল স্যাটিন',
        bodyEn:
          'Cheap local net itches within 10 minutes. Our upcoming cuts use cool, liquid-drape ice-silk and soft French-style lace that feels heavenly against bare skin.',
        bodyBn:
          'সস্তা খসখসে কাপড় নয়—আমাদের কালেকশনে থাকছে ঠান্ডা, কোমল আইস-সিল্ক ও মসৃণ স্যাটিন যা ত্বকে ভীষণ আরাম দেয়।',
      },
      {
        num: '02',
        titleEn: 'Flattering Cuts for Every South Asian Body Shape',
        titleBn: 'প্রতিটি গড়নের জন্য নিখুঁত ও আত্মবিশ্বাসী ফিট',
        bodyEn:
          'Adjustable spaghetti straps, wrap kimono robes, and bias-cut slips that celebrate curves with effortless grace.',
        bodyBn:
          'অ্যাডজাস্টেবল স্ট্র্যাপ, র‍্যাপ রোব ও স্যাটিন স্লিপ যা আপনাকে দেবে দারুণ কমফোর্ট ও আত্মবিশ্বাস।',
      },
      {
        num: '03',
        titleEn: 'Pair With Come Closer Jasmine Elixir & Silk Blindfold',
        titleBn: 'Come Closer বেলি এলিক্সির ও সিল্ক ব্লাইন্ডফোল্ডের সাথে জুটি',
        bodyEn:
          'While our nightwear suite prepares to launch, elevate tonight right now with Come Closer skin elixir and Blindfolded Bliss.',
        bodyBn:
          'নাইটওয়্যার আসার আগে আজই বেছে নিন Come Closer বডি এলিক্সির ও Blindfolded Bliss ফ্যান্টাসি কিট।',
      },
    ],
    upcomingHighlights: [
      {
        badgeEn: 'Coming Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Champagne & Pomegranate Silk Slip + Robe (2-Piece)',
        titleBn: 'শ্যাম্পেইন ও ক্রিমসন সিল্ক স্লিপ + রোব (২-পিস)',
        priceHintEn: 'Est. ৳1,650 – ৳2,250',
        priceHintBn: 'সম্ভাব্য ১,৬৫০ – ২,২৫০৳',
        noteEn: 'Liquid-drape ice-silk slip with matching tie-waist kimono robe.',
        noteBn: 'কোমল আইস-সিল্ক স্লিপ ও ম্যাচিং কিমোনো রোব।',
      },
      {
        badgeEn: 'Coming Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Bridal Honeymoon 4-Part Satin Suite',
        titleBn: 'ব্রাইডাল হানিমুন ৪-পার্ট স্যাটিন সেট',
        priceHintEn: 'Est. ৳1,950 – ৳2,650',
        priceHintBn: 'সম্ভাব্য ১,৯৫০ – ২,৬৫০৳',
        noteEn: 'Includes long slip, cami top, satin shorts & flowing honeymoon robe.',
        noteBn: 'থাকছে লং স্লিপ, ক্যামি টপ, শর্টস ও হানিমুন রোব।',
      },
      {
        badgeEn: 'Coming Soon',
        badgeBn: 'শীঘ্রই আসছে',
        titleEn: 'Rose-Lace Sheer Babydoll & Matching Brief',
        titleBn: 'রোজ-লেস শিয়ার বেবিডল ও ম্যাচিং সেট',
        priceHintEn: 'Est. ৳1,250 – ৳1,650',
        priceHintBn: 'সম্ভাব্য ১,২৫০ – ১,৬৫০৳',
        noteEn: 'Ultra-soft stretch floral lace in crimson, blush, and honey champagne.',
        noteBn: 'কোমল ফ্লোরাল লেস—ক্রিমসন, ব্লাশ ও শ্যাম্পেইন রঙে।',
      },
    ],
    relatedJournalSlugs: [
      'discreet-honeymoon-anniversary-guide-bd',
      'awaken-her-craving-after-busy-days',
    ],
    faqs: [
      {
        qEn: 'Which fabric is best for honeymoon nightwear in Bangladesh’s humid weather?',
        qBn: 'বাংলাদেশের গরমে হানিমুন নাইটির জন্য কোন কাপড় সবচেয়ে ভালো?',
        aEn: 'Cool ice-silk, lightweight mulberry satin, and soft stretch lace breathe far better than stiff synthetic polyester net—keeping you comfortable and glowing all night.',
        aBn: 'বাংলাদেশের গরমে আইস-সিল্ক, হালকা স্যাটিন ও নরম স্ট্রেচ লেস সবচেয়ে আরামদায়ক—খসখসে সিন্থেটিক নেটের মতো গরম লাগে না।',
      },
      {
        qEn: 'Will honeymoon lingerie orders arrive discreetly without logos?',
        qBn: 'হানিমুন নাইটওয়্যার কি গোপনীয় প্যাকিংয়ে ডেলিভারি হবে?',
        aEn: 'Always. Every apparel order is sealed inside our plain unbranded kraft box labeled "Lifestyle Gift" so nobody at home or reception knows the contents.',
        aBn: 'অবশ্যই। প্রতিটি নাইটওয়্যার প্লেইন আনব্র্যান্ডেড বক্সে "Lifestyle Gift" লেবেল দিয়ে পাঠানো হয়।',
      },
    ],
  },
};

export const LIVE_COLLECTION_SLUGS: SeoCollectionSlug[] = [
  'shilajit-honey-bangladesh',
  'mood-chocolate-her-craving',
  'foreplay-massage-oils',
  'couples-fantasy-gift-sets',
];

export const UPCOMING_COLLECTION_SLUGS: SeoCollectionSlug[] = [
  'delay-spray-last-longer',
  'condoms-lubricants-bangladesh',
  'honeymoon-nightwear-bangladesh',
];

export function isValidCollectionSlug(value: string): value is SeoCollectionSlug {
  return Object.prototype.hasOwnProperty.call(SEO_COLLECTIONS, value);
}
