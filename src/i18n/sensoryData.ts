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
    kickerEn: 'For Him · Pure Himalayan Stamina',
    kickerBn: 'পুরুষদের জন্য · অটুট হিমালয়ান শক্তি',
    titleEn: 'Deep Stamina & Staying Power',
    titleBn: 'বিছানায় আরও দীর্ঘক্ষণ ও প্রাণবন্ত থাকুন',
    promptEn: 'I want to shake off Dhaka work fatigue, stay energetic, and share a calm, unhurried night together.',
    promptBn: 'সারাদিনের ক্লান্তি ঝেড়ে আমি চাই অটুট স্ট্যামিনা, প্রাণবন্ত শক্তি আর দীর্ঘস্থায়ী ঘনিষ্ঠতা।',
    ritualNoteEn:
      'Dissolve a pea-sized scoop of Royal Rise 30g Shilajit Resin in warm milk 45 minutes early, then share Bite Me Slowly 72% Mood Chocolate so both of you peak together.',
    ritualNoteBn:
      'ঘনিষ্ঠ হওয়ার ৪৫ মিনিট আগে গরম দুধে Royal Rise খাঁটি শিলাজিৎ রেজিন পান করুন, তারপর একসাথে উপভোগ করুন Bite Me Slowly ডার্ক মুড চকলেট।',
    recommendedSlugs: ['himalayan-gold-shilajit-resin', 'couple-mood-dark-chocolate'],
  },
  {
    id: 'her-craving',
    category: 'her-craving',
    kickerEn: 'For Couples · Mood & Craving',
    kickerBn: 'দুজনার জন্য · উষ্ণ আকাঙ্ক্ষা ও মুড',
    titleEn: 'Spark Her Mood & Warmth',
    titleBn: 'তার মনে জাগান হাসি ও গভীর তৃষ্ণা',
    promptEn: 'I want her stress to melt away so she feels flushed, playful, and genuinely craving every kiss.',
    promptBn: 'আমি চাই সারাদিনের ক্লান্তি ভুলে সে গভীর উষ্ণতা অনুভব করুক এবং প্রতিটি স্পর্শের জন্য ব্যাকুল হয়ে উঠুক।',
    ritualNoteEn:
      'Feed each other Bite Me Slowly 72% Maca & Saffron Dark Chocolate 30 minutes before bed, then linger slowly with Kiss Everywhere Edible Warming Oil.',
    ritualNoteBn:
      'রাতের খাবারের পর একে অপরকে Bite Me Slowly ৭২% মাকা-জাফরান চকলেট খাইয়ে দিন, এরপর Kiss Everywhere এডিবল ওয়ার্মিং অয়েলে জমিয়ে তুলুন ফোরপ্লে।',
    recommendedSlugs: ['couple-mood-dark-chocolate', 'edible-warming-massage-oil'],
  },
  {
    id: 'foreplay-touch',
    category: 'foreplay-touch',
    kickerEn: 'Slow Touch · Kissable Warmth',
    kickerBn: 'ফোরপ্লে · উষ্ণ স্পর্শ ও চুম্বন',
    titleEn: 'Slower, Kissable Foreplay',
    titleBn: 'ধীর ও শিহরণজাগানিয়া এডিবল ফোরপ্লে',
    promptEn: 'We want to slow down, tease every inch of skin with breath-warming vanilla glide, and play without sticky mess.',
    promptBn: 'আমরা চাই তাড়াহুড়ো ছেড়ে চিনি-মুক্ত, সুস্বাদু ও উষ্ণ স্পর্শে ধীরে ধীরে উত্তেজনা বাড়াতে।',
    ritualNoteEn:
      'Pair our 50ml Kiss Everywhere Edible Warming Massage Oil (sugar-free & condom-safe) with the Date Night Box (Mood Chocolate + 42 Bangla/EN Dare Cards).',
    ritualNoteBn:
      '৫০ মিলি Kiss Everywhere এডিবল ওয়ার্মিং অয়েলের সাথে রাখুন Date Night Box (মুড চকলেট + ৪২টি বাংলা/ইংরেজি ডেয়ার কার্ড)।',
    recommendedSlugs: ['edible-warming-massage-oil', 'bite-me-slowly-date-night-box'],
  },
  {
    id: 'fantasy-nights',
    category: 'fantasy-nights',
    kickerEn: 'Date Nights · Complete Suites',
    kickerBn: 'কাপল বক্স · সম্পূর্ণ রাতের আয়োজন',
    titleEn: 'Break Routine & Celebrate Tonight',
    titleBn: 'একঘেয়েমি ভেঙে বিশেষ রাত সাজান',
    promptEn: 'We want bilingual Bangla/English dare cards, dark mood chocolate, stamina, and edible warming oil in one luxury box.',
    promptBn: 'চেনা রুটিন ভেঙে বাংলা-ইংরেজি ডেয়ার কার্ড, মুড চকলেট, শিলাজিৎ ও এডিবল অয়েলে চাই অসাধারণ এক রাত।',
    ritualNoteEn:
      'Choose our Date Night Box (৳1,650) for a playful weekend spark, or The Shukher Night Trio (৳3,990) with all 3 branded rituals + FREE 42 Dare Cards + FREE plain delivery.',
    ritualNoteBn:
      'উইকেন্ডের খুনসুটির জন্য Date Night Box (১,৬৫০৳) অথবা সব ৩টি প্রোডাক্ট ও ফ্রি ৪২টি ডেয়ার কার্ডসহ The Shukher Night Trio (৩,৯৯০৳ · ফ্রি ডেলিভারি)।',
    recommendedSlugs: ['bite-me-slowly-date-night-box', 'shukher-night-trio-box'],
  },
];

export const SENSORY_PROFILES: Record<string, ProductSensoryProfile> = {
  'himalayan-gold-shilajit-resin': {
    audienceEn: 'For Him · Pure 30g Himalayan Resin',
    audienceBn: 'পুরুষদের জন্য · ৩০ গ্রাম খাঁটি রেজিন',
    onsetEn: '45 mins · Builds daily',
    onsetBn: '৪৫ মিনিট · নিয়মিত শক্তি বাড়ায়',
    sensationEn: 'Clean mitochondrial stamina, steady drive & zero crash',
    sensationBn: 'দীর্ঘস্থায়ী শারীরিক শক্তি, উদ্দীপনা ও ক্লান্তিহীনতা',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/branded_sync_duo.webp',
    nightStepsEn: [
      'Scoop one pea-sized drop (300–500mg) using the included Shukher Dokan brass spoon.',
      'Swirl into warm milk or lukewarm water—watch it dissolve smoothly into golden amber with zero grit.',
      'Enjoy calmer evening stamina tonight and deeper daily vitality within 7–14 days.',
    ],
    nightStepsBn: [
      'সাথে থাকা পিতলের চামচে এক মটরদানা সমান (৩০০–৫০০ মি.গ্রা.) খাঁটি রেজিন নিন।',
      'হালকা গরম দুধ বা কুসুম গরম পানিতে মিশিয়ে নিন—৬০ সেকেন্ডেই তলানি ছাড়া সোনালি রঙে গলে যাবে।',
      'প্রথম রাত থেকেই সতেজতা অনুভব করবেন, আর ৭–১৪ দিনে পাবেন অটুট স্ট্যামিনা।',
    ],
    reviews: [
      {
        authorEn: 'K. Chowdhury (Verified)',
        authorBn: 'ক. চৌধুরী (ভেরিফায়েড)',
        cityEn: 'Mirpur DOHS, Dhaka',
        cityBn: 'মিরপুর ডিওএইচএস, ঢাকা',
        quoteEn:
          'Tested it in warm water right away—dissolved 100% clean with zero sand. Better packaging than the ৳3,100 imported jars on Arogga and way fairer price.',
        quoteBn:
          'কুসুম গরম পানিতে টেস্ট করেই বুঝলাম শতভাগ খাঁটি—কোনো তলানি নেই। ৩,১০০ টাকার ইমপোর্টেড জারের চেয়েও সুন্দর প্যাকিং, অথচ দাম একদম নাগালের মধ্যে।',
      },
      {
        authorEn: 'T. Rahman (Verified)',
        authorBn: 'ত. রহমান (ভেরিফায়েড)',
        cityEn: 'Dhanmondi, Dhaka',
        cityBn: 'ধানমন্ডি, ঢাকা',
        quoteEn:
          'After long Dhaka office hours I used to crash by 10pm. Ten days into Royal Rise resin and my evening energy and confidence completely shifted.',
        quoteBn:
          'অফিসের ক্লান্তিতে আগে রাত ১০টায় ঘুমিয়ে পড়তাম। ১০ দিন Royal Rise খাওয়ার পর রাতের এনার্জি আর আত্মবিশ্বাস একদম বদলে গেছে।',
      },
    ],
  },

  'couple-mood-dark-chocolate': {
    audienceEn: 'Couples · 72% Dark Cacao & Maca',
    audienceBn: 'দম্পতিদের জন্য · ৭২% ডার্ক কোকো ও মাকা',
    onsetEn: '25–35 mins before',
    onsetBn: '২৫–৩৫ মিনিট আগে',
    sensationEn: 'Velvet dark cacao melt, rosy warmth & playful craving',
    sensationBn: 'ডার্ক কোকোর মখমলি স্বাদ, উষ্ণতা ও রোমান্টিক মুড',
    intensity: 4,
    secondaryImageUrl: '/src/assets/images/branded_chocolate_dare_box.webp',
    nightStepsEn: [
      'Open the crimson Shukher Dokan box in dim light after dinner—phones away.',
      'Unwrap one gold-foil square and feed it slowly to your partner’s lips.',
      'Within 30 minutes, 72% cacao, Peruvian maca, ginseng & saffron spark natural warmth and desire.',
    ],
    nightStepsBn: [
      'রাতের খাবারের পর মৃদু আলোয় ফোন দূরে রেখে ক্রিমসন বক্সটি খুলুন।',
      'সোনালি ফয়েল খুলে নিজের হাতে একটি ডার্ক চকলেট সঙ্গীর ঠোঁটে তুলে দিন।',
      '৩০ মিনিটেই ৭২% ডার্ক কোকো, মাকা, জিনসেং ও জাফরান শরীরে ছড়াবে গভীর উষ্ণতা।',
    ],
    reviews: [
      {
        authorEn: 'R. & A. (Verified Couple)',
        authorBn: 'র. ও আ. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Banani, Dhaka',
        cityBn: 'বনানী, ঢাকা',
        quoteEn:
          'Way classier crimson presentation than anything else in BD—and the saffron-rose 72% dark cacao actually tastes gourmet instead of chalky.',
        quoteBn:
          'দেশের অন্য যেকোনো মুড চকলেটের চেয়ে অনেক বেশি প্রিমিয়াম বক্স। জাফরান আর গোলাপের ৭২% ডার্ক চকলেটের স্বাদ সত্যিই অসাধারণ।',
      },
      {
        authorEn: 'F. Akter (Verified)',
        authorBn: 'ফ. আক্তার (ভেরিফায়েড)',
        cityEn: 'Uttara, Dhaka',
        cityBn: 'উত্তরা, ঢাকা',
        quoteEn:
          'Arrived cool and intact inside a plain brown parcel. Feeding each other two squares broke all weeknight stress instantly.',
        quoteBn:
          'প্লেইন পার্সেলে একদম অক্ষত অবস্থায় এসেছে। একে অপরকে খাইয়ে দেওয়ার খুনসুটিতেই সারাদিনের ক্লান্তি দূর হয়ে গেছে।',
      },
    ],
  },

  'edible-warming-massage-oil': {
    audienceEn: 'Couples · Kissable & Condom-Safe',
    audienceBn: 'দম্পতিদের জন্য · সুস্বাদু ও কনডম-নিরাপদ',
    onsetEn: 'Instant warmth under breath',
    onsetBn: 'নিশ্বাসের ছোঁয়ায় তাৎক্ষণিক উষ্ণতা',
    sensationEn: 'Silky vanilla-honey glide, breath-warm tingle, zero stickiness',
    sensationBn: 'ভ্যানিলা-হানির মিষ্টি স্বাদ, উষ্ণ শিহরণ ও দাগহীন রেশমি ছোঁয়া',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/branded_shukher_trio_box.webp',
    nightStepsEn: [
      'Pump 3–4 drops from the frosted amber Shukher Dokan bottle onto your fingertips.',
      'Glide slowly over neck, collarbone, shoulders, and intimate skin.',
      'Blow softly across the skin to spark gentle warmth, then kiss unhurriedly—zero sugar stickiness.',
    ],
    nightStepsBn: [
      'ফ্রস্টেড অ্যাম্বার বোতল থেকে ৩–৪ ফোঁটা হাতের আঙুলে নিন।',
      'গলা, কলারবোন, কাঁধ বা শরীরের পছন্দের অংশে ধীরে ধীরে বুলিয়ে দিন।',
      'হালকা ফুঁ দিন—সাথে সাথেই জাগবে মৃদু উষ্ণ শিহরণ; নিশ্চিন্তে চুম্বনে উপভোগ করুন।',
    ],
    reviews: [
      {
        authorEn: 'S. Islam (Verified)',
        authorBn: 'স. ইসলাম (ভেরিফায়েড)',
        cityEn: 'Mohammadpur, Dhaka',
        cityBn: 'মোহাম্মদপুর, ঢাকা',
        quoteEn:
          'Finally an edible warming oil in BD that isn’t a cheap sticky Daraz tube or ৳4,000 overpriced import. Zero sheet stains and genuinely delicious vanilla warmth.',
        quoteBn:
          'চিটচিটে সস্তা টিউব নয়, আবার ৪,০০০ টাকার অতিরিক্ত দামও নয়। চাদরে কোনো দাগ পড়ে না আর ভ্যানিলা-হানির উষ্ণ স্বাদ সত্যিই দারুণ।',
      },
      {
        authorEn: 'A. Karim (Verified)',
        authorBn: 'আ. করিম (ভেরিফায়েড)',
        cityEn: 'Bashundhara, Dhaka',
        cityBn: 'বসুন্ধরা, ঢাকা',
        quoteEn:
          'Love that it is sugar-free and latex condom-safe. Turned a normal Thursday night into a 2-hour slow foreplay session.',
        quoteBn:
          'চিনি-মুক্ত আর কনডম-নিরাপদ হওয়ায় একদম নিশ্চিন্তে ব্যবহার করা যায়। সাধারণ একটা রাতকে অসাধারণ রোমান্টিক করে তুলেছে।',
      },
    ],
  },

  'bite-me-slowly-date-night-box': {
    audienceEn: 'Couples · Chocolate + 42 Bangla/EN Cards',
    audienceBn: 'দম্পতিদের জন্য · মুড চকলেট + ৪২ ডেয়ার কার্ড',
    onsetEn: 'Instant laughter & spark',
    onsetBn: 'তাৎক্ষণিক হাসি-খুনসুটি ও রোমাঞ্চ',
    sensationEn: '72% maca cacao warmth paired with 3 heat levels of playful dares',
    sensationBn: '৭২% ডার্ক চকলেটের উষ্ণতা ও ৩ ধাপের দুষ্টু-মিষ্টি বাংলা-ইংরেজি কার্ড',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/branded_mood_chocolate.webp',
    nightStepsEn: [
      'Unbox the crimson Shukher Dokan chocolate tray and fan out the 42 bilingual Dare Cards.',
      'Share 1–2 dark mood chocolate squares together while drawing Level 1 Sweet cards.',
      'Move into Level 2 Flirty & Level 3 Bold prompts as warmth and laughter build.',
    ],
    nightStepsBn: [
      'ক্রিমসন বক্স খুলে ৪২টি বাংলা-ইংরেজি ডেয়ার কার্ড বালিশের পাশে সাজিয়ে নিন।',
      '১–২ পিস মুড চকলেট খেতে খেতে লেভেল ১-এর মিষ্টি কার্ড দিয়ে শুরু করুন।',
      'ধীরে ধীরে লেভেল ২ ও লেভেল ৩ কার্ডে জড়তা কাটিয়ে উপভোগ করুন নতুন ফ্যান্টাসি।',
    ],
    reviews: [
      {
        authorEn: 'N. & T. (Verified Couple)',
        authorBn: 'ন. ও ত. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Gulshan, Dhaka',
        cityBn: 'গুলশান, ঢাকা',
        quoteEn:
          'Having the dare cards written naturally in Bangla & English broke our shyness in 5 minutes! Best ৳1,650 date night box in Bangladesh.',
        quoteBn:
          'সাবলীল বাংলা ও ইংরেজিতে কার্ডগুলো থাকায় ৫ মিনিটেই সব জড়তা কেটে গেছে। ১,৬৫০ টাকায় বাংলাদেশের সেরা ডেট নাইট বক্স।',
      },
    ],
  },

  'in-perfect-sync-couple-duo': {
    audienceEn: 'His Stamina + Her Mood Duo',
    audienceBn: 'তার শক্তি + তার আকাঙ্ক্ষা জুটি',
    onsetEn: '30–45 mins together',
    onsetBn: '৩০–৪৫ মিনিটেই দুজনে এক সুরে',
    sensationEn: 'Pure Himalayan endurance synced with 72% cacao warmth',
    sensationBn: 'খাঁটি শিলাজিৎ স্ট্যামিনা ও ৭২% ডার্ক মুড চকলেটের নিখুঁত জুটি',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/branded_shilajit_resin.webp',
    nightStepsEn: [
      'He dissolves a pea-sized drop of Royal Rise 30g Shilajit Resin in warm milk after dinner.',
      '15 minutes later, feed each other Bite Me Slowly 72% Maca & Saffron Chocolate squares.',
      'Meet at the exact same peak of energy, relaxation, and desire.',
    ],
    nightStepsBn: [
      'রাতের খাবারের পর তিনি গরম দুধে Royal Rise খাঁটি শিলাজিৎ রেজিন পান করুন।',
      '১৫ মিনিট পর দুজনে একে অপরকে খাইয়ে দিন Bite Me Slowly ডার্ক মুড চকলেট।',
      'দুজনের শক্তি ও আকাঙ্ক্ষা মিলে তৈরি হবে ক্লান্তিহীন, তাড়াহুড়োহীন এক রাত।',
    ],
    reviews: [
      {
        authorEn: 'I. & P. (Verified Couple)',
        authorBn: 'ই. ও প. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Mirpur, Dhaka',
        cityBn: 'মিরপুর, ঢাকা',
        quoteEn:
          'Smartest couple combo—30g pure Shilajit resin for his stamina plus dark mood chocolate for me, saving ৳210 in one plain box.',
        quoteBn:
          'সবচেয়ে কাজের কম্বো—তার স্ট্যামিনার জন্য ৩০ গ্রাম শিলাজিৎ রেজিন আর আমার জন্য ডার্ক মুড চকলেট, এক প্লেইন বক্সেই চলে এলো।',
      },
    ],
  },

  'shukher-night-trio-box': {
    audienceEn: 'Flagship Suite · All 3 Rituals + Dare Cards',
    audienceBn: 'ফ্ল্যাগশিপ সুইট · সব ৩টি পণ্য + ৪২ ডেয়ার কার্ড',
    onsetEn: 'Complete 3-chapter night',
    onsetBn: 'পুরো রাতের ৩ ধাপের আয়োজন',
    sensationEn: 'Energy (Shilajit) → Mood (Chocolate + Cards) → Touch (Edible Oil)',
    sensationBn: 'শক্তি (শিলাজিৎ) → মুড (চকলেট ও কার্ড) → স্পর্শ (এডিবল ওয়ার্মিং অয়েল)',
    intensity: 5,
    secondaryImageUrl: '/src/assets/images/ritual_discreet_unboxing.webp',
    nightStepsEn: [
      'Step 1 (Energy): Dissolve Royal Rise 30g Shilajit Resin in warm milk 45 minutes before bed.',
      'Step 2 (Mood): Share Bite Me Slowly 72% Mood Chocolate & draw from the FREE 42 Bangla/EN Dare Cards.',
      'Step 3 (Touch): Slow everything down with Kiss Everywhere 50ml Edible Warming Massage Oil.',
    ],
    nightStepsBn: [
      'ধাপ ১ (শক্তি): ঘনিষ্ঠ হওয়ার ৪৫ মিনিট আগে গরম দুধে Royal Rise শিলাজিৎ রেজিন পান করুন।',
      'ধাপ ২ (মুড): Bite Me Slowly মুড চকলেট শেয়ার করে ফ্রি ৪২টি বাংলা/ইংরেজি ডেয়ার কার্ড খেলুন।',
      'ধাপ ৩ (স্পর্শ): Kiss Everywhere ৫০ মিলি এডিবল ওয়ার্মিং অয়েলে উপভোগ করুন দীর্ঘ ফোরপ্লে।',
    ],
    reviews: [
      {
        authorEn: 'Z. & M. (Verified Couple)',
        authorBn: 'জ. ও ম. (ভেরিফায়েড দম্পতি)',
        cityEn: 'Khulshi, Chattogram',
        cityBn: 'খুলশী, চট্টগ্রাম',
        quoteEn:
          'Gifted this on our anniversary. Inside looks like a Parisian luxury keepsake box with all three branded pieces, outside was a plain Lifestyle Gift carton with free shipping.',
        quoteBn:
          'আমাদের বিবাহবার্ষিকীতে সারপ্রাইজ দিয়েছিলাম। ভেতরের ৩টি ব্র্যান্ডেড পণ্য আর ক্রিমসন বক্স অসাধারণ লাক্সারি, আর বাইরে একদম প্লেইন কার্টনে ফ্রি ডেলিভারি পেয়েছি।',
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
    tagEn: 'Pure 30g Shilajit Resin',
    tagBn: 'খাঁটি ৩০ গ্রাম শিলাজিৎ রেজিন',
    quoteEn:
      '“Dissolved completely clean in warm milk with zero sandy grit. Half the price of Arogga’s imported jars and genuinely brought back my evening stamina.”',
    quoteBn:
      '“গরম দুধে একদম নিখুঁতভাবে মিশে গেছে, কোনো তলানি নেই। ইমপোর্টেড জারের অর্ধেক দামে এত খাঁটি শিলাজিৎ আর দুর্দান্ত এনার্জি পাব ভাবিনি।”',
    authorEn: 'Tanvir · Dhanmondi, Dhaka',
    authorBn: 'তানভীর · ধানমন্ডি, ঢাকা',
  },
  {
    tagEn: 'Mood Chocolate + Dare Cards',
    tagBn: 'মুড চকলেট ও ডেয়ার কার্ড',
    quoteEn:
      '“The 72% Maca & Saffron dark chocolate plus the 42 Bangla/English dare cards melted our weeknight stress—we laughed like newlyweds again.”',
    quoteBn:
      '“৭২% মাকা-জাফরান ডার্ক চকলেট আর ৪২টি বাংলা-ইংরেজি ডেয়ার কার্ড সারাদিনের ক্লান্তি একদম ভুলিয়ে দিয়েছে—আবার নতুন দম্পতির মতো আনন্দ পেলাম।”',
    authorEn: 'Farhana · Uttara, Dhaka',
    authorBn: 'ফারহানা · উত্তরা, ঢাকা',
  },
  {
    tagEn: '100% Plain Discreet Box',
    tagBn: '১০০% গোপনীয় পার্সেল',
    quoteEn:
      '“Our building guard received the parcel. Plain kraft carton labeled Lifestyle Gift—zero store name, zero awkwardness. Pure crimson luxury once opened.”',
    quoteBn:
      '“বাসার দারোয়ান পার্সেলটা রিসিভ করেছে। বাইরে একদম প্লেইন কার্টনে শুধু Lifestyle Gift লেখা ছিল—কেউ কিচ্ছু বুঝতে পারেনি।”',
    authorEn: 'Nabil & Saba · Chattogram',
    authorBn: 'নাবিল ও সাবা · চট্টগ্রাম',
  },
];
