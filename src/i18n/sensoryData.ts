import type { ProductCategory, ProductSensoryProfile } from '../types/store';

export interface MoodMatchOption {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  kickerEn: string;
  kickerBn: string;
  titleEn: string;
  titleBn: string;
  promptEn: string;
  promptBn: string;
  ritualNoteEn: string;
  ritualNoteBn: string;
  recommendedSlugs: [string, string];
}

export const MOOD_MATCH_OPTIONS: MoodMatchOption[] = [
  {
    id: 'last-longer',
    category: 'last-longer',
    kickerEn: 'For Him · Staying Power',
    kickerBn: 'পুরুষদের জন্য · দীর্ঘস্থায়ী নিয়ন্ত্রণ',
    titleEn: 'Last Longer Tonight',
    titleBn: 'বিছানায় আরও দীর্ঘক্ষণ থাকুন',
    promptEn: 'I want unhurried control, deeper stamina, and quiet confidence so the night never ends too soon.',
    promptBn: 'তাড়াহুড়ো নয়—আমি চাই গভীর স্ট্যামিনা, পূর্ণ নিয়ন্ত্রণ আর দীর্ঘস্থায়ী মিলনের আত্মবিশ্বাস।',
    ritualNoteEn:
      'Pair daily Himalayan Shilajit stamina with 15-minute Clove & Saffron timing control—so you stay present, warm, and unhurried from start to finish.',
    ritualNoteBn:
      'ভেতরের স্ট্যামিনার জন্য হিমালয়ান শিলাজিৎ মধু এবং তাৎক্ষণিক নিয়ন্ত্রণের জন্য লবঙ্গ-জাফরান ডিলে এলিক্সির—দুটি মিলে রাত হোক দীর্ঘ ও তৃপ্তিদায়ক।',
    recommendedSlugs: ['midnight-clove-endurance-elixir', 'himalayan-gold-shilajit-honey'],
  },
  {
    id: 'her-craving',
    category: 'her-craving',
    kickerEn: 'For Her · Awakening Desire',
    kickerBn: 'নারীদের জন্য · গভীর আকাঙ্ক্ষা',
    titleEn: 'Make Her Crave More',
    titleBn: 'তার মনে জাগান গভীর তৃষ্ণা',
    promptEn: 'I want her stress to melt away so she feels flushed, deeply desired, and craving every touch.',
    promptBn: 'আমি চাই সারাদিনের ক্লান্তি ভুলে সে গভীর উষ্ণতা অনুভব করুক এবং প্রতিটি স্পর্শের জন্য ব্যাকুল হয়ে উঠুক।',
    ritualNoteEn:
      'Start with Crimson Rose & Damiana drops to quiet the mind and stir warmth, then feed each other Velvet Cacao Truffles in candlelight.',
    ritualNoteBn:
      'ক্রিমসন রোজ ও ড্যামিয়ানা ড্রপস মন হালকা করে শরীরে উষ্ণতা আনবে, আর ভেলভেট ডার্ক ট্রাফলস জাগিয়ে তুলবে অদম্য আকর্ষণ।',
    recommendedSlugs: ['crimson-rose-her-desire-drops', 'velvet-cacao-botanical-truffles'],
  },
  {
    id: 'foreplay-touch',
    category: 'foreplay-touch',
    kickerEn: 'Slow Touch · Skin on Skin',
    kickerBn: 'ফোরপ্লে · উষ্ণ স্পর্শ ও চুম্বন',
    titleEn: 'Slower, Hotter Foreplay',
    titleBn: 'ধীর ও শিহরণজাগানিয়া ফোরপ্লে',
    promptEn: 'We want to slow down, tease every inch of skin, and build breathless tension before going further.',
    promptBn: 'আমরা চাই তাড়াহুড়ো ছেড়ে প্রতিটি স্পর্শ, সুবাস আর মিষ্টি চুম্বনে ধীরে ধীরে উত্তেজনা বাড়াতে।',
    ritualNoteEn:
      'Glide breath-heated Saffron Foreplay Oil over shoulders and back, then trace kissable Warm Honey Body Silk across collarbone and neck.',
    ritualNoteBn:
      'উষ্ণ জাফরান ফোরপ্লে অয়েলের রেশমি ম্যাসাজের পর এডিবল হানি বডি সিল্কের মিষ্টি ছোঁয়ায় ফোরপ্লে হয়ে উঠুক নেশালো।',
    recommendedSlugs: ['saffron-rosehip-warmth-massage-oil', 'warm-honey-edible-silk-drizzle'],
  },
  {
    id: 'fantasy-nights',
    category: 'fantasy-nights',
    kickerEn: 'Couples Fantasy · After Dark',
    kickerBn: 'কাপল ফ্যান্টাসি · নতুন রোমাঞ্চ',
    titleEn: 'Unlock a New Fantasy',
    titleBn: 'একঘেয়েমি ভেঙে নতুন ফ্যান্টাসি',
    promptEn: 'We want to break routine with blindfolded touch, whispered dares, and a full luxury night in bed.',
    promptBn: 'চেনা রুটিন ভেঙে সিল্ক ব্লাইন্ডফোল্ড, ফ্যান্টাসি কার্ড আর মোমবাতির আলোয় চাই এক অসাধারণ রাত।',
    ritualNoteEn:
      'Combine our 42-card Crimson Silk Blindfold Play Kit with The Unhurried Night 5-Piece Box for an unforgettable anniversary or weekend escape at home.',
    ritualNoteBn:
      '৪২ কার্ডের ক্রিমসন সিল্ক ব্লাইন্ডফোল্ড কিট ও ৫ পিসের লাক্সারি ফ্যান্টাসি বক্স—বাসায় বসেই তৈরি করুন হানিমুনের মতো রোমাঞ্চকর রাত।',
    recommendedSlugs: ['crimson-silk-fantasy-play-kit', 'the-evening-ritual-gift-set'],
  },
];

export const SENSORY_PROFILES: Record<string, ProductSensoryProfile> = {
  'midnight-clove-endurance-elixir': {
    audienceEn: 'For Him · Last Longer',
    audienceBn: 'পুরুষদের জন্য · দীর্ঘস্থায়ী সময়',
    onsetEn: '15–20 mins before',
    onsetBn: '১৫–২০ মিনিট আগে',
    sensationEn: 'Warm, calm, non-numbing control',
    sensationBn: 'মৃদু উষ্ণ ও স্বাভাবিক অনুভূতিসহ নিয়ন্ত্রণ',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/hero_golden_joy.webp',
    nightStepsEn: [
      'Apply 2–3 drops gently 15 minutes before you get into bed.',
      'Let the warm clove-saffron botanical blend absorb cleanly—no harsh numbness.',
      'Take your time with foreplay; feel calmer control and stay present far longer.',
    ],
    nightStepsBn: [
      'বিছানায় যাওয়ার ১৫ মিনিট আগে মাত্র ২–৩ ফোঁটা আলতো করে ব্যবহার করুন।',
      'প্রাকৃতিক লবঙ্গ ও জাফরানের মিশ্রণ ত্বকে মিশে যাবে—কোনো অসাড় ভাব ছাড়াই।',
      'তাড়াহুড়ো না করে ফোরপ্লে উপভোগ করুন এবং নিজের ওপর রাখুন দীর্ঘস্থায়ী নিয়ন্ত্রণ।',
    ],
    reviews: [
      {
        authorEn: 'T. Rahman (Verified)',
        authorBn: 'ত. রহমান (ভেরিফায়েড)',
        cityEn: 'Dhanmondi, Dhaka',
        cityBn: 'ধানমন্ডি, ঢাকা',
        quoteEn:
          'Unlike pharmacy sprays that kill all feeling, this kept everything natural while genuinely doubling our time together. Plain brown box arrived at my office safely.',
        quoteBn:
          'বাজারের স্প্রের মতো কোনো অসাড় ভাব নেই, অথচ সময় সত্যিই অনেক বেড়ে গেছে। অফিসে একদম প্লেইন বক্সে এসেছে, কেউ কিচ্ছু বুঝতে পারেনি।',
      },
      {
        authorEn: 'S. & N. (Verified Couple)',
        authorBn: 'স. ও ন. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Agrabad, Chattogram',
        cityBn: 'আগ্রাবাদ, চট্টগ্রাম',
        quoteEn:
          'My husband feels so much more relaxed and confident now—and the subtle saffron-clove aroma is actually really pleasant.',
        quoteBn:
          'আমার হাজব্যান্ড এখন অনেক বেশি আত্মবিশ্বাসী আর রিল্যাক্সড থাকে। হালকা জাফরানের গন্ধটাও খুব সুন্দর।',
      },
    ],
  },
  'crimson-rose-her-desire-drops': {
    audienceEn: 'For Her · Deep Craving',
    audienceBn: 'নারীদের জন্য · গভীর আকাঙ্ক্ষা',
    onsetEn: '30–40 mins before',
    onsetBn: '৩০–৪০ মিনিট আগে',
    sensationEn: 'Flushed warmth, relaxed mind, heightened craving',
    sensationBn: 'মন হালকা করা মৃদু উষ্ণতা ও গভীর আকর্ষণ',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/ritual_jasmine_neck_1796469282769.webp',
    nightStepsEn: [
      'Stir one ruby-amber spoonful into warm milk or rose tea after dinner.',
      'Let the damiana, shatavari & saffron melt away the stress of the day.',
      'Notice a softer flush, warmer skin, and a deeper pull toward closeness.',
    ],
    nightStepsBn: [
      'রাতের খাবারের পর ১ চামচ হালকা গরম দুধ বা চায়ে মিশিয়ে পান করুন।',
      'ড্যামিয়ানা, শতমূলী ও জাফরান সারাদিনের মানসিক চাপ ও ক্লান্তি দূর করবে।',
      '৩০ মিনিটের মধ্যেই অনুভব করবেন মৃদু উষ্ণতা ও সঙ্গীর প্রতি গভীর আকর্ষণ।',
    ],
    reviews: [
      {
        authorEn: 'F. Akter (Verified)',
        authorBn: 'ফ. আক্তার (ভেরিফায়েড)',
        cityEn: 'Uttara, Dhaka',
        cityBn: 'উত্তরা, ঢাকা',
        quoteEn:
          'After long workdays I used to feel too drained for intimacy. This tastes like royal rose honey and genuinely puts me in a warm, craving mood.',
        quoteBn:
          'সারাদিন অফিস আর বাসার চাপে আগে একদমই মুড আসত না। এটার স্বাদ দারুণ, আর খাওয়ার কিছুক্ষণ পরই মন ও শরীর খুব উষ্ণ ও রিল্যাক্সড লাগে।',
      },
      {
        authorEn: 'M. Hasan (Verified)',
        authorBn: 'ম. হাসান (ভেরিফায়েড)',
        cityEn: 'Zindabazar, Sylhet',
        cityBn: 'জিন্দাবাজার, সিলেট',
        quoteEn:
          'Ordered this for my wife along with the Cacao Truffles. Best weekend we have had since our honeymoon.',
        quoteBn:
          'আমার স্ত্রীর জন্য চকলেটের সাথে অর্ডার করেছিলাম। হানিমুনের পর সবচেয়ে দারুণ একটা উইকেন্ড কাটালাম।',
      },
    ],
  },
  'velvet-cacao-botanical-truffles': {
    audienceEn: 'Both · Awakens Craving',
    audienceBn: 'দুজনার জন্য · আকাঙ্ক্ষা জাগায়',
    onsetEn: '25–35 mins before',
    onsetBn: '২৫–৩৫ মিনিট আগে',
    sensationEn: 'Rich dark cacao melt, warm blush & magnetic mood',
    sensationBn: 'ডার্ক কোকোর নেশাজাগানো স্বাদ ও উষ্ণ মুড',
    intensity: 4,
    secondaryImageUrl: '/src/assets/images/ritual_couple_power_duo.webp',
    nightStepsEn: [
      'Open the box in dim light after dinner—no screens, just the two of you.',
      'Feed one truffle slowly to your partner’s lips and let it melt completely.',
      'Within 30 minutes, dark cacao, maca & saffron lift blood flow and desire.',
    ],
    nightStepsBn: [
      'রাতের খাবারের পর মৃদু আলোয় ফোন দূরে রেখে বক্সটি খুলুন।',
      'নিজের হাতে একটি ট্রাফল সঙ্গীর ঠোঁটে তুলে দিন—তাড়াহুড়ো না করে গলতে দিন।',
      '৩০ মিনিটেই ডার্ক কোকো, মাকা ও জাফরান শরীরে ও মনে ছড়াবে গভীর উষ্ণতা।',
    ],
    reviews: [
      {
        authorEn: 'R. & A. (Verified Couple)',
        authorBn: 'র. ও আ. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Banani, Dhaka',
        cityBn: 'বনানী, ঢাকা',
        quoteEn:
          'Feeding these to each other became foreplay by itself. The saffron and rose petals taste heavenly and the warmth is real.',
        quoteBn:
          'একে অপরকে খাইয়ে দেওয়ার মধ্য দিয়েই দারুণ একটা রোমান্টিক পরিবেশ তৈরি হয়ে যায়। জাফরান আর গোলাপের স্বাদ অসাধারণ।',
      },
    ],
  },
  'himalayan-gold-shilajit-honey': {
    audienceEn: 'For Him · Deep Stamina',
    audienceBn: 'পুরুষদের জন্য · অটুট স্ট্যামিনা',
    onsetEn: '45 mins · Builds daily',
    onsetBn: '৪৫ মিনিট · নিয়মিত শক্তি বাড়ায়',
    sensationEn: 'Sustained masculine energy, deeper drive & endurance',
    sensationBn: 'দীর্ঘস্থায়ী শারীরিক শক্তি, উদ্দীপনা ও ক্লান্তিহীনতা',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/ritual_couple_power_duo.webp',
    nightStepsEn: [
      'Dip half a teaspoon of pure golden Shilajit honey with the wooden dipper.',
      'Swirl into warm milk or lukewarm water 45 minutes before bed.',
      'Enjoy deeper stamina tonight—and visibly stronger drive after 7 evenings.',
    ],
    nightStepsBn: [
      'কাঠের ডিপার দিয়ে আধা চা চামচ খাঁটি শিলাজিৎ মধু নিন।',
      'ঘনিষ্ঠ হওয়ার ৪৫ মিনিট আগে হালকা গরম দুধ বা পানিতে মিশিয়ে পান করুন।',
      'প্রথম রাত থেকেই সতেজতা অনুভব করবেন, আর ৭ দিনে পাবেন অটুট স্ট্যামিনা।',
    ],
    reviews: [
      {
        authorEn: 'K. Chowdhury (Verified)',
        authorBn: 'ক. চৌধুরী (ভেরিফায়েড)',
        cityEn: 'Mirpur DOHS, Dhaka',
        cityBn: 'মিরপুর ডিওএইচএস, ঢাকা',
        quoteEn:
          'Finally real Himalayan Shilajit in Bangladesh that doesn’t taste awful. Within a week my nighttime energy and stamina transformed.',
        quoteBn:
          'বাংলাদেশে প্রথম এত খাঁটি শিলাজিৎ পেলাম যা খেতেও সুস্বাদু। এক সপ্তাহেই রাতের ক্লান্তি দূর হয়ে দারুণ স্ট্যামিনা পাচ্ছি।',
      },
    ],
  },
  'crimson-silk-fantasy-play-kit': {
    audienceEn: 'Couples · Fantasy Play',
    audienceBn: 'দম্পতিদের জন্য · ফ্যান্টাসি প্লে',
    onsetEn: 'Instant anticipation',
    onsetBn: 'তাৎক্ষণিক রোমাঞ্চ ও উত্তেজনা',
    sensationEn: 'Cool mulberry silk, teasing feather & breathless suspense',
    sensationBn: 'শীতল সিল্ক, কোমল ফেদার ও রোমাঞ্চকর অজানা উত্তেজনা',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/hero_golden_joy.webp',
    nightStepsEn: [
      'Light the amber candle and place the 42 whisper cards beside the pillow.',
      'Take turns drawing Level 1 → Level 3 cards to unlock hidden fantasies.',
      'Tie the wine mulberry silk blindfold gently and tease slowly with the feather.',
    ],
    nightStepsBn: [
      'অ্যাম্বার ক্যান্ডেল জ্বালিয়ে ৪২টি ফ্যান্টাসি কার্ড বালিশের পাশে রাখুন।',
      'লেভেল ১ থেকে লেভেল ৩—পালা করে কার্ড তুলে জানুন একে অপরের গোপন ফ্যান্টাসি।',
      'ওয়াইন সিল্ক ব্লাইন্ডফোল্ডে চোখ ঢেকে ফেদারের কোমল ছোঁয়ায় বাড়িয়ে তুলুন তীব্র শিহরণ।',
    ],
    reviews: [
      {
        authorEn: 'N. & T. (Verified Couple)',
        authorBn: 'ন. ও ত. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Gulshan, Dhaka',
        cityBn: 'গুলশান, ঢাকা',
        quoteEn:
          'Having the fantasy cards in Bangla & English broke the shyness immediately. We discovered desires we had been too shy to say aloud for 4 years!',
        quoteBn:
          'বাংলা ও ইংরেজিতে ফ্যান্টাসি কার্ডগুলো থাকায় জড়তা একদম কেটে গেছে। ৪ বছরের বিবাহিত জীবনে যে ইচ্ছাগুলো মুখ ফুটে বলা হয়নি, তা এক রাতেই পূরণ হলো!',
      },
    ],
  },
  'saffron-rosehip-warmth-massage-oil': {
    audienceEn: 'Both · Slow Foreplay',
    audienceBn: 'দুজনার জন্য · উষ্ণ ফোরপ্লে',
    onsetEn: 'Instant warmth under palms',
    onsetBn: 'হাতের স্পর্শেই তাৎক্ষণিক উষ্ণতা',
    sensationEn: 'Breath-heated velvet glide, floral-amber arousal',
    sensationBn: 'নিশ্বাস ও স্পর্শে গরম হওয়া রেশমি অনুভূতি',
    intensity: 4,
    secondaryImageUrl: '/src/assets/images/ritual_jasmine_elixir_silk.webp',
    nightStepsEn: [
      'Pour 6–8 drops into your palms and rub gently until warmly glowing.',
      'Start slowly at the neck and spine, breathing warmly along her skin.',
      'Let the silky, non-staining ylang-ylang glide pull you seamlessly closer.',
    ],
    nightStepsBn: [
      'হাতের তালুতে ৬–৮ ফোঁটা নিয়ে আলতো ঘষে উষ্ণ করে নিন।',
      'গলা, কাঁধ ও পিঠ থেকে ধীরে ধীরে শুরু করুন—প্রতিটি স্পর্শ হোক অখণ্ড মনোযোগের।',
      'ইলাং-ইলাং ও জাফরানের রেশমি সুবাস নিমিষেই তৈরি করবে গভীর অন্তরঙ্গতা।',
    ],
    reviews: [
      {
        authorEn: 'A. Karim (Verified)',
        authorBn: 'আ. করিম (ভেরিফায়েড)',
        cityEn: 'Bashundhara, Dhaka',
        cityBn: 'বসুন্ধরা, ঢাকা',
        quoteEn:
          'Zero stickiness on our bedsheet and the fragrance drives us both crazy. Turned a normal Thursday into a 2-hour slow evening.',
        quoteBn:
          'চাদরে একদমই তেলতেলে দাগ পড়ে না আর সুবাসটা অসাধারণ। সাধারণ একটা রাতকেও দারুণ রোমান্টিক করে তুলেছে।',
      },
    ],
  },
  'warm-honey-edible-silk-drizzle': {
    audienceEn: 'Both · Kissable Play',
    audienceBn: 'দুজনার জন্য · মিষ্টি চুম্বনের খেলা',
    onsetEn: 'Instant warm tingle',
    onsetBn: 'ঠোঁটের ছোঁয়ায় তাৎক্ষণিক উষ্ণতা',
    sensationEn: 'Sweet vanilla-rose nectar with gentle warming tingle',
    sensationBn: 'ভ্যানিলা-গোলাপের মিষ্টি স্বাদ ও মৃদু উষ্ণ শিহরণ',
    intensity: 4,
    secondaryImageUrl: '/src/assets/images/ritual_cacao_couple_southasian.webp',
    nightStepsEn: [
      'Trace a thin golden line across collarbone, neck, or shoulder with the glass wand.',
      'Blow softly across the drizzle to activate a subtle warm tingle.',
      'Kiss slowly and unhurriedly—100% delicious, never sticky.',
    ],
    nightStepsBn: [
      'কাঁচের ওয়ান্ড দিয়ে গলা, কলারবোন বা কাঁধে আলতো করে ছড়িয়ে দিন।',
      'হালকা ফুঁ দিন—সাথে সাথেই জাগবে মিষ্টি উষ্ণতার শিহরণ।',
      'ধীরে ধীরে চুম্বনে উপভোগ করুন—সম্পূর্ণ সুস্বাদু ও নন-স্টিকি।',
    ],
    reviews: [
      {
        authorEn: 'S. Islam (Verified)',
        authorBn: 'স. ইসলাম (ভেরিফায়েড)',
        cityEn: 'Mohammadpur, Dhaka',
        cityBn: 'মোহাম্মদপুর, ঢাকা',
        quoteEn:
          'Playful, delicious, and zero artificial chemical taste. We laughed, slowed down, and ended up ordering a second jar.',
        quoteBn:
          'একদমই কৃত্রিম কোনো স্বাদ নেই, অসম্ভব মজার আর রোমান্টিক। আমরা দ্বিতীয় জারও অর্ডার করে ফেলেছি।',
      },
    ],
  },
  'the-evening-ritual-gift-set': {
    audienceEn: 'Couples · Full Fantasy Suite',
    audienceBn: 'দম্পতিদের জন্য · পূর্ণাঙ্গ ফ্যান্টাসি বক্স',
    onsetEn: 'Complete 2-hour night journey',
    onsetBn: 'সম্পূর্ণ রাতের ৪ ধাপের আয়োজন',
    sensationEn: 'Candlelight, taste, stamina, silk blindfold & warming touch',
    sensationBn: 'মোমবাতি, স্বাদ, স্ট্যামিনা, সিল্ক ব্লাইন্ডফোল্ড ও উষ্ণ স্পর্শ',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/ritual_discreet_unboxing.webp',
    nightStepsEn: [
      'Light the Amber candle 20 minutes early so the room glows warm and inviting.',
      'Share the Craving Cacao & Shilajit Honey together to build synchronized desire.',
      'Use the Wine Silk Blindfold and Warming Foreplay Oil for an unforgettable finale.',
    ],
    nightStepsBn: [
      '২০ মিনিট আগে অ্যাম্বার ক্যান্ডেল জ্বালিয়ে ঘরে তৈরি করুন মৃদু আলো-আঁধারি।',
      'একসাথে ক্রেভিং চকলেট ও শিলাজিৎ মধু উপভোগ করে বাড়িয়ে তুলুন দুজনের উষ্ণতা।',
      'সিল্ক ব্লাইন্ডফোল্ড ও উষ্ণ ফোরপ্লে অয়েল দিয়ে সাজান রাতের সবচেয়ে রোমাঞ্চকর অধ্যায়।',
    ],
    reviews: [
      {
        authorEn: 'Z. & M. (Verified Couple)',
        authorBn: 'জ. ও ম. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Khulshi, Chattogram',
        cityBn: 'খুলশী, চট্টগ্রাম',
        quoteEn:
          'Gifted this on our 3rd anniversary. Inside looks like a Parisian luxury box, outside looked like a plain courier parcel so our family had zero clue.',
        quoteBn:
          'আমাদের ৩য় বিবাহবার্ষিকীতে সারপ্রাইজ দিয়েছিলাম। ভেতরটা অসাধারণ লাক্সারি, আর বাইরে একদম প্লেইন বক্স হওয়ায় বাসার কেউ কিছুই টের পায়নি।',
      },
    ],
  },
  'jasmine-sandalwood-body-elixir': {
    audienceEn: 'For Her · Hypnotic Aura',
    audienceBn: 'নারীদের জন্য · মোহনীয় সুবাস',
    onsetEn: 'Instant velvety glow',
    onsetBn: 'তাৎক্ষণিক রেশমি কোমলতা ও সুবাস',
    sensationEn: 'Sultry Bengal night-jasmine & creamy sandalwood skin trail',
    sensationBn: 'রাতের বেলি ফুল ও চন্দনের কাছে টানার নেশালো সুবাস',
    intensity: 4,
    secondaryImageUrl: '/src/assets/images/ritual_jasmine_neck_1796469282769.webp',
    nightStepsEn: [
      'Step out of a warm evening shower and pat skin gently damp.',
      'Press 5 drops onto collarbone, neck, shoulders, and inner wrists.',
      'Let the warm jasmine-sandalwood trail pull him closer the moment he leans in.',
    ],
    nightStepsBn: [
      'সন্ধ্যায় কুসুম গরম পানিতে গোসলের পর হালকা ভেজা ত্বকে ব্যবহার করুন।',
      'গলা, কলারবোন, কাঁধ ও কব্জিতে ৪–৫ ফোঁটা আলতো করে মেখে নিন।',
      'বেলি আর চন্দনের মোহনীয় সুবাস সঙ্গীকে নিজের অজান্তেই কাছে টেনে আনবে।',
    ],
    reviews: [
      {
        authorEn: 'R. Sultana (Verified)',
        authorBn: 'র. সুলতানা (ভেরিফায়েড)',
        cityEn: 'Dhanmondi, Dhaka',
        cityBn: 'ধানমন্ডি, ঢাকা',
        quoteEn:
          'It smells like a rainy Dhaka night with fresh beli flowers on warm skin. My husband literally cannot stop leaning into my neck.',
        quoteBn:
          'বর্ষার রাতের তাজা বেলি ফুল আর চন্দনের মতো অপূর্ব সুবাস। ব্যবহার করলেই আমার হাজব্যান্ড একদম কাছে চলে আসে।',
      },
    ],
  },
  'royal-saffron-shilajit-couple-duo': {
    audienceEn: 'His Stamina + Her Craving',
    audienceBn: 'তার শক্তি + তার আকাঙ্ক্ষা',
    onsetEn: '30–45 mins together',
    onsetBn: '৩০–৪৫ মিনিটেই দুজনে এক সুরে',
    sensationEn: 'Balanced masculine endurance paired with feminine warmth',
    sensationBn: 'পুরুষের দীর্ঘস্থায়ী স্ট্যামিনা ও নারীর গভীর আকাঙ্ক্ষার জুটি',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/ritual_shilajit_gold_1796469284227.webp',
    nightStepsEn: [
      'Stir Himalayan Shilajit Honey into warm milk after dinner for deep staying power.',
      'Thirty minutes later, share Velvet Cacao Craving Truffles in bed.',
      'Experience synchronized energy and desire without rushing a single minute.',
    ],
    nightStepsBn: [
      'রাতের খাবারের পর গরম দুধে শিলাজিৎ মধু পান করুন দীর্ঘস্থায়ী শক্তির জন্য।',
      '৩০ মিনিট পর বিছানায় একসাথে উপভোগ করুন ভেলভেট ক্রেভিং ট্রাফলস।',
      'দুজনের শক্তি ও আকাঙ্ক্ষা মিলে তৈরি হবে এক অনবদ্য, তাড়াহুড়োহীন রাত।',
    ],
    reviews: [
      {
        authorEn: 'I. & P. (Verified Couple)',
        authorBn: 'ই. ও প. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Mirpur, Dhaka',
        cityBn: 'মিরপুর, ঢাকা',
        quoteEn:
          'Smartest combo on the site—solved his tiredness and boosted my craving at the same time. Free discreet delivery was super fast.',
        quoteBn:
          'সাইটের সবচেয়ে দারুণ কম্বো—একসাথে তার ক্লান্তি দূর হলো আর আমার আকাঙ্ক্ষাও অনেক বেড়ে গেল। ফ্রি গোপনীয় ডেলিভারিও খুব দ্রুত পেয়েছি।',
      },
    ],
  },
};

export function getSensoryProfile(slug: string, fallbackImg: string): ProductSensoryProfile {
  return (
    SENSORY_PROFILES[slug] || {
      audienceEn: 'Couples Intimacy Ritual',
      audienceBn: 'দম্পতির অন্তরঙ্গ মুহূর্ত',
      onsetEn: '15–30 mins before',
      onsetBn: '১৫–৩০ মিনিট আগে',
      sensationEn: 'Warm, botanical & deeply sensual',
      sensationBn: 'উষ্ণ, প্রাকৃতিক ও গভীর অনুভূতিময়',
      intensity: 4,
      secondaryImageUrl: fallbackImg,
      nightStepsEn: [
        'Dim the lights and silence your phones.',
        'Take your time enjoying the aroma and warm sensation together.',
        'Let the evening unfold slowly without rushing.',
      ],
      nightStepsBn: [
        'ঘরের আলো কমিয়ে ফোন দূরে রাখুন।',
        'সুবাস ও উষ্ণ অনুভূতি ধীরে ধীরে একসাথে উপভোগ করুন।',
        'কোনো তাড়াহুড়ো ছাড়াই পুরো রাতটি উপভোগ করুন।',
      ],
      reviews: [
        {
          authorEn: 'Verified Dhaka Couple',
          authorBn: 'ভেরিফায়েড ঢাকা দম্পতি',
          cityEn: 'Dhaka, Bangladesh',
          cityBn: 'ঢাকা, বাংলাদেশ',
          quoteEn:
            'Beautiful quality and truly 100% plain discreet packaging. We will definitely order again.',
          quoteBn:
            'অসাধারণ কোয়ালিটি আর সত্যিই ১০০% প্লেইন গোপনীয় প্যাকিং। আমরা অবশ্যই আবার অর্ডার করব।',
        },
      ],
    }
  );
}

export const WHISPERED_STORIES = [
  {
    tagEn: 'Lasting Longer',
    tagBn: 'দীর্ঘস্থায়ী মিলন',
    quoteEn:
      '“For the first time I didn’t feel rushed or anxious. The Clove Delay Elixir kept everything completely natural—she asked what changed.”',
    quoteBn:
      '“প্রথমবার বিছানায় কোনো তাড়াহুড়ো বা টেনশন ছিল না। ক্লোভ ডিলে এলিক্সির ব্যবহার করে সবকিছু একদম স্বাভাবিক অনুভূতিতেই অনেক দীর্ঘ হয়েছে।”',
    authorEn: 'Tanvir · Dhanmondi, Dhaka',
    authorBn: 'তানভীর · ধানমন্ডি, ঢাকা',
  },
  {
    tagEn: 'Her Craving',
    tagBn: 'তার গভীর আকাঙ্ক্ষা',
    quoteEn:
      '“The Crimson Rose drops and Cacao Truffles melted away my work stress. I genuinely felt flushed, soft, and craving him all evening.”',
    quoteBn:
      '“ক্রিমসন রোজ ড্রপস আর ডার্ক চকলেট সারাদিনের ক্লান্তি একদম ভুলিয়ে দিয়েছে। পুরো সন্ধ্যাটাই খুব উষ্ণ আর আকর্ষণীয় লেগেছে।”',
    authorEn: 'Farhana · Uttara, Dhaka',
    authorBn: 'ফারহানা · উত্তরা, ঢাকা',
  },
  {
    tagEn: '100% Discreet Box',
    tagBn: '১০০% গোপনীয় পার্সেল',
    quoteEn:
      '“Our building guard received the parcel. Plain kraft carton labeled Lifestyle Gift—zero store name, zero awkwardness. Pure luxury once opened.”',
    quoteBn:
      '“বাসার দারোয়ান পার্সেলটা রিসিভ করেছে। বাইরে একদম প্লেইন কার্টনে শুধু Lifestyle Gift লেখা ছিল—কেউ কিচ্ছু বুঝতে পারেনি।”',
    authorEn: 'Nabil & Saba · Chattogram',
    authorBn: 'নাবিল ও সাবা · চট্টগ্রাম',
  },
];
