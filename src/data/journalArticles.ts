import type { SeoCollectionSlug, SeoFaqItem } from '../types/store';

export interface JournalSection {
  headingEn: string;
  headingBn: string;
  paragraphsEn: string[];
  paragraphsBn: string[];
}

export interface JournalArticle {
  slug: string;
  collectionSlug: SeoCollectionSlug;
  coverImage: string;
  /** Topic-resonant fine-art mural used in the article body / interlude band (NOT cluttering hero) */
  sectionArtMural: string;
  tagEn: string;
  tagBn: string;
  readTimeEn: string;
  readTimeBn: string;
  publishedIso: string;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  metaTitleEn: string;
  metaTitleBn: string;
  metaDescEn: string;
  metaDescBn: string;
  sections: JournalSection[];
  featuredProductSlugs: string[];
  faqs: SeoFaqItem[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'original-shilajit-test-bangladesh',
    collectionSlug: 'shilajit-honey-bangladesh',
    coverImage: '/src/assets/images/ritual_shilajit_gold_1796469284227.webp',
    sectionArtMural: '/src/assets/images/art_shilajit_mountain_flow.webp',
    tagEn: 'Purity & Stamina Guide',
    tagBn: 'খাঁটি শিলাজিৎ গাইড',
    readTimeEn: '5 min read',
    readTimeBn: '৫ মিনিট পাঠ',
    publishedIso: '2026-12-01',
    titleEn: 'How to Test Original vs. Fake Shilajit at Home in Bangladesh (5 Simple Checks)',
    titleBn: 'আসল ও নকল শিলাজিৎ চেনার ৫টি সহজ ঘরোয়া উপায় (বাংলাদেশ গাইড)',
    excerptEn:
      'Counterfeit sugar-tar jars flood online marketplaces across Bangladesh. Learn the exact warm-water, aroma, and lab-test checks before buying Shilajit or Shilajit Honey.',
    excerptBn:
      'অনলাইন মার্কেটপ্লেসে এখন নকল ও ভেজাল শিলাজিতের ছড়াছড়ি। কেনার আগে জেনে নিন কুসুম গরম পানি, সুবাস ও ফালভিক অ্যাসিডের ৫টি সহজ পরীক্ষা।',
    metaTitleEn: 'How to Test Original Shilajit at Home in Bangladesh | Shukher Dokan Journal',
    metaTitleBn: 'আসল ও নকল শিলাজিৎ চেনার ৫টি সহজ উপায় বাংলাদেশ | সুখের দোকান জার্নাল',
    metaDescEn:
      'Learn 5 proven ways to tell original Himalayan Shilajit from fake jars in Bangladesh, plus how to take Shilajit Honey for nightly stamina and couple vitality.',
    metaDescBn:
      'বাংলাদেশে আসল ও নকল হিমালয়ান শিলাজিৎ চেনার ৫টি ঘরোয়া পরীক্ষা এবং রাতের স্ট্যামিনা ও শক্তির জন্য শিলাজিৎ মধু খাওয়ার সঠিক নিয়ম।',
    sections: [
      {
        headingEn: '1. The Warm Milk or Lukewarm Water Solubility Test',
        headingBn: '১. কুসুম গরম পানি বা দুধে মিশে যাওয়ার পরীক্ষা',
        paragraphsEn: [
          'Take half a teaspoon of Shilajit Honey or a pea-sized drop of resin and swirl it into lukewarm water or milk. Authentic high-altitude Himalayan Shilajit dissolves smoothly into a rich golden-amber liquid within 60 seconds.',
          'If you see gritty dark sand, undissolved waxy lumps, or artificial black dye clinging to the spoon, it is almost certainly diluted with coal tar, molasses, or cheap herbal paste.',
        ],
        paragraphsBn: [
          'আধা চা চামচ শিলাজিৎ মধু বা এক মটরদানার সমান রেজিন কুসুম গরম পানি বা দুধে মিশিয়ে নাড়ুন। খাঁটি হিমালয়ান শিলাজিৎ ১ মিনিটের মধ্যেই সুন্দর সোনালি-অ্যাম্বার রঙে পুরোপুরি মিশে যাবে।',
          'যদি কাপের নিচে বালির মতো তলানি জমে বা কালো রঙের আঠালো দলা থেকে যায়, তবে বুঝতে হবে এতে ভেজাল গুড় বা কৃত্রিম রঙ মেশানো হয়েছে।',
        ],
      },
      {
        headingEn: '2. Why Fulvic Acid Percentage & Heavy-Metal Testing Matter',
        headingBn: '২. ফালভিক অ্যাসিড ও হেভি-মেটাল ল্যাব টেস্ট কেন জরুরি',
        paragraphsEn: [
          'Raw mountain Shilajit straight from rock crevices naturally contains impurities. Genuine, safe Shilajit must be purified to remove heavy metals while keeping at least 70%–75% bioactive fulvic acid—the compound that actually drives mitochondrial energy, stamina, and stress recovery.',
          'Always choose transparent brands that blend purified Himalayan Shilajit rather than unverified ৳450 marketplace jars.',
        ],
        paragraphsBn: [
          'পাহাড় থেকে সরাসরি সংগ্রহ করা অপরিশোধিত শিলাজিতে ভারী ধাতু থাকতে পারে। তাই নিরাপদ ব্যবহারের জন্য পরিশোধিত এবং ৭০–৭৫%+ ফালভিক অ্যাসিড সমৃদ্ধ শিলাজিৎ বেছে নেওয়া জরুরি।',
          'খুব কম দামের (৪০০–৫০০৳) অযাচাইকৃত জার এড়িয়ে ল্যাব-টেস্টেড ও সিল্ড শিলাজিৎ মধু বেছে নিন।',
        ],
      },
      {
        headingEn: '3. Best Time to Take Shilajit Honey for Couples Stamina',
        headingBn: '৩. রাতের স্ট্যামিনার জন্য শিলাজিৎ মধু খাওয়ার সেরা সময়',
        paragraphsEn: [
          'Stir half a teaspoon of Royal Rise Himalayan Shilajit Honey into a cup of warm milk 45 minutes after dinner. Raw wildflower honey acts as a natural carrier (Yogavahi in Ayurveda), removing harsh bitterness while speeding absorption.',
          'Most men notice calmer evening energy within days and visibly stronger bedroom endurance after 1 to 2 weeks of consistent use.',
        ],
        paragraphsBn: [
          'রাতের খাবারের ৪৫ মিনিট পর এক কাপ হালকা গরম দুধে আধা চা চামচ Royal Rise শিলাজিৎ মধু মিশিয়ে পান করুন। খাঁটি মধু তিক্ত স্বাদ দূর করে এবং শরীরের শোষণ ক্ষমতা বাড়ায়।',
          'নিয়মিত ১–২ সপ্তাহ পান করলে সারাদিনের ক্লান্তি দূর হয়ে বিছানায় অটুট প্রাণশক্তি অনুভব করবেন।',
        ],
      },
    ],
    featuredProductSlugs: ['himalayan-gold-shilajit-honey', 'royal-saffron-shilajit-couple-duo'],
    faqs: [
      {
        qEn: 'Why is Shilajit mixed with raw wildflower honey better than plain bitter resin?',
        qBn: 'সাধারণ তিক্ত রেজিনের চেয়ে খাঁটি মধুর সাথে মিশ্রিত শিলাজিৎ কেন বেশি উপভোগ্য?',
        aEn: 'Pure resin tastes sharply smoky and earthy, causing many people to quit after 3 days. Raw honey masks the bitterness deliciously and boosts natural absorption.',
        aBn: 'খাঁটি রেজিন বেশ তিক্ত হওয়ায় অনেকেই কয়েক দিন পর খাওয়া ছেড়ে দেন। খাঁটি মধুর সাথে মিশ্রিত হলে স্বাদ যেমন সুস্বাদু হয়, তেমনি শোষণও দ্রুত হয়।',
      },
    ],
  },

  {
    slug: 'last-longer-naturally-without-numbing',
    collectionSlug: 'delay-spray-last-longer',
    coverImage: '/src/assets/images/ritual_endurance_elixir.webp',
    sectionArtMural: '/src/assets/images/art_shilajit_mountain_flow.webp',
    tagEn: 'For Him · Last Longer',
    tagBn: 'পুরুষদের দীর্ঘস্থায়ী সময়',
    readTimeEn: '6 min read',
    readTimeBn: '৬ মিনিট পাঠ',
    publishedIso: '2026-12-02',
    titleEn: 'How to Last Longer in Bed Naturally — Without Harsh Numbing Sprays',
    titleBn: 'কোনো অসাড় ভাব ছাড়াই মিলনের সময় বাড়ানোর প্রাকৃতিক ও কার্যকর উপায়',
    excerptEn:
      'Many Bangladeshi men buy chemical lidocaine delay sprays only to realize they numb away all real pleasure. Here is how to build genuine staying power while keeping every sensation vivid.',
    excerptBn:
      'কেমিক্যাল ডিলে স্প্রে ব্যবহার করলে অনেক সময় আসল আনন্দের অনুভূতিটাই হারিয়ে যায়। জেনে নিন কীভাবে স্বাভাবিক অনুভূতি বজায় রেখেই বিছানায় থাকবেন অনেক দীর্ঘক্ষণ।',
    metaTitleEn: 'How to Last Longer Naturally Without Numbing Sprays in BD | Shukher Dokan',
    metaTitleBn: 'অসাড় ভাব ছাড়াই মিলনের সময় বাড়ানোর প্রাকৃতিক উপায় | সুখের দোকান',
    metaDescEn:
      'Discover how Bangladeshi men can last longer in bed naturally—combining clove-saffron non-numbing control drops, Himalayan Shilajit honey, and unhurried foreplay.',
    metaDescBn:
      'কোনো ক্ষতিকর কেমিক্যাল স্প্রে ছাড়াই দীর্ঘস্থায়ী মিলনের প্রাকৃতিক কৌশল: লবঙ্গ-জাফরান ড্রপস, হিমালয়ান শিলাজিৎ মধু ও ধীর ফোরপ্লে।',
    sections: [
      {
        headingEn: 'The Hidden Problem With Cheap Chemical Delay Sprays',
        headingBn: 'সস্তা কেমিক্যাল ডিলে স্প্রের সবচেয়ে বড় সমস্যা কী?',
        paragraphsEn: [
          'When you search "delay spray price in Bangladesh", dozens of lidocaine or benzocaine sprays appear. While local anesthetics dull nerve endings, they often numb sensation so heavily that you barely feel closeness—and if not washed carefully, they transfer numbness to your partner too.',
          'Great sex is about savoring every warm moment together, not turning off your senses.',
        ],
        paragraphsBn: [
          'বাজারের অধিকাংশ লিডোকেইন বা বেঞ্জোকেইন স্প্রে স্নায়ুগুলোকে সাময়িকভাবে অবশ করে দেয়। এতে সময় কিছুটা বাড়লেও আসল ভালোবাসার অনুভূতিটাই ম্লান হয়ে যায়—এমনকি ভালোভাবে না ধুলে সঙ্গীর অনুভূতিও কমে যেতে পারে।',
          'ভালোবাসার আসল আনন্দ হলো প্রতিটি স্পর্শ জীবন্তভাবে অনুভব করা, অবশ হয়ে থাকা নয়।',
        ],
      },
      {
        headingEn: 'Botanical Clove Bud & Kashmiri Saffron: Calm Control, Full Pleasure',
        headingBn: 'প্রাকৃতিক লবঙ্গ ও জাফরান: অনুভূতি অটুট রেখেই পূর্ণ নিয়ন্ত্রণ',
        paragraphsEn: [
          'Micro-extracted clove bud eugenol suspended in cold-pressed sweet almond oil gently softens peak hypersensitivity without freezing sensation. Applied 15–20 minutes beforehand, Stay Longer drops help you slow your breathing, stay relaxed, and guide the night at your own pace.',
        ],
        paragraphsBn: [
          'কোল্ড-প্রেসড সুইট আমন্ড অয়েলে পরিশোধিত লবঙ্গ ও জাফরানের নির্যাস অতিরিক্ত সংবেদনশীলতা কমিয়ে দেয়, কিন্তু কোনো অসাড় ভাব আনে না। ঘনিষ্ঠ হওয়ার ১৫–২০ মিনিট আগে ২–৩ ফোঁটা Stay Longer ড্রপস আপনাকে দেবে শান্ত আত্মবিশ্বাস।',
        ],
      },
      {
        headingEn: 'Combine Inside Stamina + Outside Control + Slow Foreplay',
        headingBn: 'ভেতরের শক্তি + বাইরের নিয়ন্ত্রণ + ধীর ফোরপ্লের জাদু',
        paragraphsEn: [
          'True bedroom confidence comes from pairing three simple habits: daily Himalayan Shilajit Honey (Royal Rise) to beat fatigue, 2–3 drops of Stay Longer 15 minutes before closeness, and spending an extra 10 joyful minutes on foreplay so both partners are already glowing before intercourse begins.',
        ],
        paragraphsBn: [
          'সেরা ফলাফলের জন্য ৩টি সহজ অভ্যাস একসাথে মিলিয়ে নিন: প্রতিদিন রাতে Royal Rise শিলাজিৎ মধু, ঘনিষ্ঠ হওয়ার ১৫ মিনিট আগে Stay Longer ড্রপস এবং কমপক্ষে ১০–১৫ মিনিটের ধীর ফোরপ্লে।',
        ],
      },
    ],
    featuredProductSlugs: ['midnight-clove-endurance-elixir', 'himalayan-gold-shilajit-honey'],
    faqs: [
      {
        qEn: 'Will Stay Longer drops numb my partner?',
        qBn: 'Stay Longer ড্রপস ব্যবহার করলে কি আমার স্ত্রীর অনুভূতি কমে যাবে?',
        aEn: 'No. Because it contains zero lidocaine or benzocaine—and absorbs cleanly within 15 minutes—both partners enjoy full natural warmth and sensation.',
        aBn: 'একদমই না। এতে কোনো লিডোকেইন বা অসাড়কারী কেমিক্যাল নেই এবং ১৫ মিনিটেই মিশে যায়—তাই দুজনেই স্বাভাবিক অনুভূতি উপভোগ করবেন।',
      },
    ],
  },

  {
    slug: 'awaken-her-craving-after-busy-days',
    collectionSlug: 'mood-chocolate-her-craving',
    coverImage: '/src/assets/images/ritual_her_craving_drops.webp',
    sectionArtMural: '/src/assets/images/art_journal_whisper_cards.webp',
    tagEn: 'For Her · Radiant Desire',
    tagBn: 'নারীর আকাঙ্ক্ষা ও আনন্দ',
    readTimeEn: '5 min read',
    readTimeBn: '৫ মিনিট পাঠ',
    publishedIso: '2026-12-03',
    titleEn: 'Awakening Her Craving After Exhausting Dhaka Days: 7 Joyful Rituals',
    titleBn: 'সারাদিনের ক্লান্তির পর স্ত্রীর আগ্রহ ও আকাঙ্ক্ষা বাড়ানোর ৭টি মধুর উপায়',
    excerptEn:
      'Female desire isn’t a light switch—it’s a slow golden warm-up. Discover why mental decompression, Damask rose & damiana botanicals, and unhurried touch transform her mood.',
    excerptBn:
      'নারীর আকাঙ্ক্ষা কোনো সুইচ নয় যে চাইলেই জ্বলে উঠবে। জেনে নিন মানসিক প্রশান্তি, গোলাপ-ড্যামিয়ানা আর কোমল স্পর্শ কীভাবে তার মনে জাগিয়ে তোলে গভীর তৃষ্ণা।',
    metaTitleEn: 'How to Awaken Her Craving & Mood Naturally in Bangladesh | Shukher Dokan',
    metaTitleBn: 'স্ত্রীর আগ্রহ ও আকাঙ্ক্ষা বাড়ানোর ৭টি প্রাকৃতিক উপায় | সুখের দোকান',
    metaDescEn:
      '7 respectful, joyful ways to dissolve daily stress and awaken women’s natural craving—featuring Damask rose, damiana, 72% dark cacao, and slow foreplay.',
    metaDescBn:
      'অফিস ও সংসারের ক্লান্তি দূর করে নারীর স্বাভাবিক আকাঙ্ক্ষা ও রোমান্টিক মুড ফিরিয়ে আনার ৭টি সহজ ও প্রাকৃতিক উপায়।',
    sections: [
      {
        headingEn: 'Why Exhaustion — Not Lack of Love — Dims Her Desire',
        headingBn: 'ভালোবাসার অভাব নয় — ক্লান্তিই কমিয়ে দেয় আগ্রহ',
        paragraphsEn: [
          'Between careers, household responsibilities, and Dhaka traffic, women carry a nonstop mental checklist into the bedroom. When her brain is still racing, her body simply cannot switch into craving mode.',
          'The secret isn’t pushing harder—it’s creating a 30-minute transition where she feels pampered, unhurried, and genuinely celebrated.',
        ],
        paragraphsBn: [
          'অফিস, সংসার আর সারাদিনের ব্যস্ততায় নারীর মনে অসংখ্য চিন্তার চাপ জমে থাকে। মন শান্ত না হলে শরীর কখনোই সহজে সাড়া দিতে চায় না।',
          'তাই তাড়াহুড়ো না করে মাত্র ৩০ মিনিটের একটি সুন্দর রিল্যাক্সিং পরিবেশ তৈরি করুন—যেখানে সে নিজেকে বিশেষ ও আদরের মনে করবে।',
        ],
      },
      {
        headingEn: 'Botanical Warmth: Damask Rose, Shatavari, Damiana & Dark Cacao',
        headingBn: 'গোলাপ, শতমূলী, ড্যামিয়ানা ও ডার্ক কোকোর প্রাকৃতিক জাদু',
        paragraphsEn: [
          'Sipping a warm cup of milk or tea swirled with Make Her Melt (shatavari, damiana leaf, Damask rose & saffron) followed by sharing Bite Me Slowly 72% dark cacao truffles naturally elevates circulation, lifts endorphins, and invites a soft flushed warmth.',
        ],
        paragraphsBn: [
          'রাতের খাবারের পর হালকা গরম দুধ বা চায়ে এক চামচ Make Her Melt (শতমূলী, ড্যামিয়ানা ও দামাস্ক গোলাপ) এবং ৩০ মিনিট পর Bite Me Slowly ডার্ক চকলেট শেয়ার করলে মন হালকা হয় এবং স্বাভাবিকভাবেই শরীরে ছড়ায় উষ্ণ আকর্ষণ।',
        ],
      },
      {
        headingEn: 'Touch With Zero Expectation First',
        headingBn: 'শুরু হোক কোনো তাড়াহুড়ো ছাড়া কোমল স্পর্শে',
        paragraphsEn: [
          'Warm 6 drops of Heat of Touch oil between your palms and spend 10 minutes massaging her shoulders, neck, and lower back without rushing. When she feels relaxed and adored, she will naturally pull you closer herself.',
        ],
        paragraphsBn: [
          'হাতের তালুতে কয়েক ফোঁটা Heat of Touch অয়েল নিয়ে ১০ মিনিট ধরে তার ঘাড়, কাঁধ ও পিঠে আলতো ম্যাসাজ করে দিন। ক্লান্তি গলে গেলেই দেখবেন সে নিজেই আপনাকে কাছে টেনে নিচ্ছে।',
        ],
      },
    ],
    featuredProductSlugs: ['crimson-rose-her-desire-drops', 'velvet-cacao-botanical-truffles'],
    faqs: [
      {
        qEn: 'Is Make Her Melt safe to take regularly?',
        qBn: 'Make Her Melt এলিক্সির কি নিয়মিত খাওয়া নিরাপদ?',
        aEn: 'Yes, it is crafted from 100% hormone-free traditional botanicals and raw wildflower honey (avoid during pregnancy or nursing).',
        aBn: 'হ্যাঁ, এটি শতভাগ হরমোন-মুক্ত প্রাকৃতিক ভেষজ ও খাঁটি মধুতে তৈরি (গর্ভাবস্থায় বা স্তন্যদানকালে এড়িয়ে চলুন)।',
      },
    ],
  },

  {
    slug: 'do-mood-chocolates-actually-work',
    collectionSlug: 'mood-chocolate-her-craving',
    coverImage: '/src/assets/images/ritual_cacao_couple_southasian.webp',
    sectionArtMural: '/src/assets/images/art_journal_whisper_cards.webp',
    tagEn: 'Mood Chocolate Guide',
    tagBn: 'মুড চকলেট গাইড',
    readTimeEn: '4 min read',
    readTimeBn: '৪ মিনিট পাঠ',
    publishedIso: '2026-12-03',
    titleEn: 'Do Mood Chocolates Really Work? The Science of Dark Cacao, Maca & Saffron',
    titleBn: 'মুড চকলেট কী এবং দম্পতিদের জন্য কীভাবে কাজ করে? আসল সত্য জানুন',
    excerptEn:
      'Curious about couple mood chocolates trending in Bangladesh? Here is what actually makes botanical dark cacao work—and how to avoid sugary fake bars.',
    excerptBn:
      'বাংলাদেশে এখন কাপল মুড চকলেট দারুণ জনপ্রিয়। জানুন ৭২% ডার্ক কোকো, মাকা রুট আর জাফরান কীভাবে একসাথে কাজ করে—আর চিনিযুক্ত নকল বার কীভাবে এড়াবেন।',
    metaTitleEn: 'Do Couple Mood Chocolates Really Work in Bangladesh? | Shukher Dokan',
    metaTitleBn: 'কাপল মুড চকলেট কীভাবে কাজ করে? বাংলাদেশ গাইড | সুখের দোকান',
    metaDescEn:
      'The honest breakdown of couple mood chocolates in Bangladesh: how 72% dark cacao, Peruvian maca root, damiana, and Kashmiri saffron boost mood and romantic closeness.',
    metaDescBn:
      'কাপল মুড চকলেটের ভেতরের বিজ্ঞান: ৭২% ডার্ক কোকো, মাকা রুট, ড্যামিয়ানা ও কাশ্মীরি জাফরান কীভাবে দম্পতির ঘনিষ্ঠতা ও মুড বাড়ায়।',
    sections: [
      {
        headingEn: 'Real 72% Dark Cacao vs. Cheap Milk-Sugar Bars',
        headingBn: 'খাঁটি ৭২% ডার্ক কোকো বনাম সস্তা চিনিযুক্ত বার',
        paragraphsEn: [
          'Cheap ৳150 novelty bars are mostly palm oil and sugar with almost zero active botanicals. Real 72%+ single-origin dark cacao contains rich flavanols that improve healthy blood flow alongside phenylethylamine (the "in-love" neurotransmitter).',
        ],
        paragraphsBn: [
          'খুব সস্তা চকলেট বারগুলো মূলত চিনি আর পাম অয়েল—তাতে কার্যকর কোনো বোটানিক্যাল থাকে না। অথচ খাঁটি ৭২% ডার্ক কোকো রক্তসঞ্চালন বাড়ায় এবং মস্তিষ্কে আনন্দের হরমোন নিঃসরণে সহায়তা করে।',
        ],
      },
      {
        headingEn: 'The Synergy of Maca Root, Damiana & Kashmiri Saffron',
        headingBn: 'মাকা রুট, ড্যামিয়ানা ও কাশ্মীরি জাফরানের সমন্বয়',
        paragraphsEn: [
          'When dark cacao is hand-infused with Peruvian maca root (studied for libido & vitality in both men and women), damiana leaf, green cardamom, and real Kashmiri saffron threads, you get a delicious 30-minute mood lift with zero jitters or crash.',
        ],
        paragraphsBn: [
          'ডার্ক চকলেটের সাথে পেরুভিয়ান মাকা রুট, ড্যামিয়ানা পাতা, সবুজ এলাচ ও খাঁটি কাশ্মীরি জাফরান মিশলে ৩০ মিনিটের মধ্যেই কোনো পার্শ্বপ্রতিক্রিয়া ছাড়াই মন ও শরীরে দারুণ উষ্ণতা অনুভূত হয়।',
        ],
      },
    ],
    featuredProductSlugs: ['velvet-cacao-botanical-truffles', 'royal-saffron-shilajit-couple-duo'],
    faqs: [
      {
        qEn: 'How many Bite Me Slowly truffles should we eat in one evening?',
        qBn: 'এক সন্ধ্যায় কয়টি Bite Me Slowly ট্রাফল খাওয়া উচিত?',
        aEn: '1 to 2 truffles per partner 30 minutes before closeness is the ideal sweet spot—each box of 9 is crafted for 3 to 4 unforgettable evenings.',
        aBn: 'একান্ত সময়ের ৩০ মিনিট আগে প্রত্যেকে ১ থেকে ২টি ট্রাফল খাওয়াই যথেষ্ট—৯ পিসের এক বক্সে ৩ থেকে ৪টি সুন্দর সন্ধ্যা উপভোগ করতে পারবেন।',
      },
    ],
  },

  {
    slug: 'joyful-art-of-slow-foreplay-bangladesh',
    collectionSlug: 'foreplay-massage-oils',
    coverImage: '/src/assets/images/ritual_jasmine_neck_1796469282769.webp',
    sectionArtMural: '/src/assets/images/art_silk_nightwear_drape.webp',
    tagEn: 'Foreplay & Touch Guide',
    tagBn: 'ফোরপ্লে ও স্পর্শ গাইড',
    readTimeEn: '5 min read',
    readTimeBn: '৫ মিনিট পাঠ',
    publishedIso: '2026-12-04',
    titleEn: 'The Joyful Art of Slow Foreplay: Warming Oils, Edible Honey & Scent Memory',
    titleBn: 'ধীর ফোরপ্লে ও ওয়ার্মিং ম্যাসাজ অয়েল ব্যবহারের সম্পূর্ণ রোমান্টিক গাইড',
    excerptEn:
      'Most couples rush straight past the best part of the night. Learn how warming botanical oils, kissable body honey, and Bengal jasmine turn foreplay into pure magic.',
    excerptBn:
      'অনেক দম্পতিই তাড়াহুড়োয় রাতের সবচেয়ে সুন্দর অংশটা মিস করে ফেলেন। জানুন ওয়ার্মিং অয়েল, এডিবল হানি আর বেলি ফুলের সুবাস কীভাবে ফোরপ্লেকে করে তোলে জাদুময়।',
    metaTitleEn: 'Slow Foreplay & Warming Couple Massage Oil Guide BD | Shukher Dokan',
    metaTitleBn: 'ধীর ফোরপ্লে ও কাপল ম্যাসাজ অয়েল ব্যবহারের গাইড | সুখের দোকান',
    metaDescEn:
      'Master slow, joyful foreplay with breath-heated massage oils, food-grade edible honey body silk, and Bengal night-jasmine skin elixirs in Bangladesh.',
    metaDescBn:
      'ওয়ার্মিং ফোরপ্লে অয়েল, সুস্বাদু এডিবল বডি হানি ও বেলি-চন্দন এলিক্সির দিয়ে কীভাবে সঙ্গীর সাথে তৈরি করবেন অসাধারণ রোমান্টিক ফোরপ্লে।',
    sections: [
      {
        headingEn: 'Layering Scent, Warmth & Taste for Unforgettable Tension',
        headingBn: 'সুবাস, উষ্ণতা ও স্বাদের ৩ স্তরের রোমাঞ্চ',
        paragraphsEn: [
          'Great foreplay engages more than one sense. Begin with Come Closer (night-blooming jasmine & sandalwood) after a warm shower, move to breath-heated Heat of Touch massage oil along the spine and shoulders, and tease the collarbone with Kiss Everywhere edible rose honey.',
        ],
        paragraphsBn: [
          'সন্ধ্যায় গোসলের পর Come Closer বেলি-চন্দন এলিক্সির দিয়ে শুরু করুন, এরপর হাতের তালুতে উষ্ণ করা Heat of Touch অয়েলে ধীরে ধীরে ম্যাসাজ, আর শেষে গলা ও কাঁধে Kiss Everywhere এডিবল হানির মিষ্টি চুম্বন।',
        ],
      },
      {
        headingEn: 'Important Safety Note: Oils vs. Latex Condoms',
        headingBn: 'জরুরি টিপস: ম্যাসাজ অয়েল বনাম ল্যাটেক্স কনডম',
        paragraphsEn: [
          'Remember: botanical massage oils are designed for external skin foreplay (neck, shoulders, back, thighs). Whenever using latex condoms, always keep oil away from latex and switch to a clean water-based lubricant.',
        ],
        paragraphsBn: [
          'মনে রাখবেন, ম্যাসাজ অয়েল কেবল শরীরের বাইরের ত্বকের ফোরপ্লের জন্য। ল্যাটেক্স কনডম ব্যবহারের সময় কখনোই তেলযুক্ত অয়েল নয়—সবসময় ওয়াটার-বেসড লুব্রিকেন্ট ব্যবহার করুন।',
        ],
      },
    ],
    featuredProductSlugs: ['saffron-rosehip-warmth-massage-oil', 'warm-honey-edible-silk-drizzle'],
    faqs: [
      {
        qEn: 'How much warming oil should we use per massage?',
        qBn: 'একবার ফোরপ্লে ম্যাসাজে কতটুকু তেল ব্যবহার করতে হয়?',
        aEn: 'Just 6–8 drops warmed between your palms is plenty—our cold-pressed formula glides effortlessly and one 100ml bottle lasts 20+ evenings.',
        aBn: 'মাত্র ৬–৮ ফোঁটা হাতের তালুতে নিয়ে হালকা গরম করলেই যথেষ্ট—১০০ মিলি একটি বোতলে ২০+ রাত অনায়াসে উপভোগ করতে পারবেন।',
      },
    ],
  },

  {
    slug: 'discreet-honeymoon-anniversary-guide-bd',
    collectionSlug: 'couples-fantasy-gift-sets',
    coverImage: '/src/assets/images/ritual_discreet_unboxing.webp',
    sectionArtMural: '/src/assets/images/art_kamakala_band.webp',
    tagEn: 'Honeymoon & Discreet Privacy',
    tagBn: 'হানিমুন ও গোপনীয় ডেলিভারি',
    readTimeEn: '4 min read',
    readTimeBn: '৪ মিনিট পাঠ',
    publishedIso: '2026-12-05',
    titleEn: 'Honeymoon & Anniversary Gift Boxes in Bangladesh — Plus How Discreet Delivery Works',
    titleBn: 'হানিমুন ও বিবাহবার্ষিকীর স্পেশাল গিফট বক্স এবং ১০০% গোপনীয় ডেলিভারি গাইড',
    excerptEn:
      'Want to surprise your husband or wife without anyone at home or office guessing? See exactly what arrives at your gate and how to curate a joyful celebration box.',
    excerptBn:
      'বাসার দারোয়ান বা পরিবারের কেউ না জেনেই সঙ্গীকে রোমান্টিক সারপ্রাইজ দিতে চান? দেখুন ঠিক কেমন প্লেইন বক্স আপনার দরজায় পৌঁছাবে।',
    metaTitleEn: 'Honeymoon & Anniversary Couple Box + Discreet Delivery BD | Shukher Dokan',
    metaTitleBn: 'হানিমুন ও বিবাহবার্ষিকীর গিফট বক্স ও গোপনীয় ডেলিভারি বাংলাদেশ | সুখের দোকান',
    metaDescEn:
      'Discover Bangladesh’s most-loved honeymoon & anniversary couple gift boxes and see exactly how Shukher Dokan guarantees 100% plain unbranded delivery.',
    metaDescBn:
      'বাংলাদেশে হানিমুন ও বিবাহবার্ষিকীর সেরা কাপল গিফট বক্স এবং সুখের দোকানের ১০০% প্লেইন গোপনীয় ডেলিভারির বিস্তারিত।',
    sections: [
      {
        headingEn: 'What the Delivery Rider & Building Guard Actually See',
        headingBn: 'ডেলিভারি রাইডার বা বাসার দারোয়ান বাইরে থেকে কী দেখবেন?',
        paragraphsEn: [
          'Every Shukher Dokan order is sealed inside a plain brown kraft shipping box with zero store logos, zero product descriptions, and a neutral courier tag reading simply "Lifestyle Gift". Even the rider has zero clue what is inside.',
          'You don’t even have to create an account or leave a saved login history—checkout takes 20 seconds with bKash, Nagad, or WhatsApp confirmation.',
        ],
        paragraphsBn: [
          'আমাদের প্রতিটি অর্ডার একদম সাধারণ ব্রাউন ক্রাফট বক্সে ডাবল-সিলড অবস্থায় পাঠানো হয়। বাইরে কোথাও "Shukher Dokan" বা ভেতরের পণ্যের নাম লেখা থাকে না—লেবেলে শুধু "Lifestyle Gift" লেখা থাকে।',
          'অর্ডার করতে কোনো অ্যাকাউন্টও খুলতে হয় না—মাত্র ২০ সেকেন্ডে গেস্ট অর্ডার করে বিকাশ/নগদ বা হোয়াটসঅ্যাপে কনফার্ম করা যায়।',
        ],
      },
      {
        headingEn: 'What Awaits When Only the Two of You Open It',
        headingBn: 'শুধু আপনারা দুজনে খুললে ভেতরে যা পাবেন',
        paragraphsEn: [
          'Lift the plain outer carton and reveal a pearl-blush keepsake box tied with a vibrant crimson velvet ribbon—holding Blindfolded Bliss (silk blindfold + 42 Bangla/EN dare cards) or our full 5-piece All Night Long honeymoon suite.',
        ],
        paragraphsBn: [
          'বাইরের সাধারণ কার্টনটি খুললেই ভেতরে বেরিয়ে আসবে ক্রিমসন ভেলভেট রিবনে বাঁধা অভিজাত উপহার বক্স—যেখানে থাকবে সিল্ক ব্লাইন্ডফোল্ড, ৪২টি বাংলা-ইংরেজি ফ্যান্টাসি কার্ড কিংবা ৫ পিসের পূর্ণাঙ্গ হানিমুন আয়োজন।',
        ],
      },
    ],
    featuredProductSlugs: ['the-evening-ritual-gift-set', 'crimson-silk-fantasy-play-kit'],
    faqs: [
      {
        qEn: 'How fast is discreet delivery inside Dhaka and outside Dhaka?',
        qBn: 'ঢাকা এবং ঢাকার বাইরে গোপনীয় ডেলিভারি পেতে কতদিন লাগে?',
        aEn: 'Inside Dhaka delivery arrives within 24–48 hours (৳70, or FREE above ৳3,000). Outside Dhaka across all 64 districts takes 2–4 working days (৳130, or FREE above ৳3,000).',
        aBn: 'ঢাকার ভেতরে ২৪–৪৮ ঘণ্টায় (৭০৳) এবং সারাদেশের ৬৪ জেলায় ২–৪ কর্মদিবসে (১৩০৳) ডেলিভারি হয়। ৩,০০০৳+ অর্ডারে সারাদেশে সম্পূর্ণ ফ্রি ডেলিভারি।',
      },
    ],
  },
];

export function getJournalBySlug(slug: string): JournalArticle | null {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug) || null;
}
