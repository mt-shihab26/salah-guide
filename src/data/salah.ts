export interface TRecitation {
  /** Short instruction shown before this recitation, e.g. "While rising, say:" */
  lead?: string;
  ar: string;
  bnPron: string;
  enPron: string;
  bnMean: string;
  enMean: string;
  /** Number of times to recite */
  repeat?: number;
}

export type TSectionId = 'r1' | 'r2' | 'r34' | 'final' | 'after';

export interface TSection {
  id: TSectionId;
  /** Decorative badge text */
  badge: string;
  title: string;
  titleBn: string;
  intro?: string;
}

export interface TBranch {
  en: string;
  bn: string;
  href: string;
}

export interface TStep {
  id: string;
  num: number;
  section: TSectionId;
  title: string;
  titleBn: string;
  /** Shorter title for the sidebar */
  tocTitle?: string;
  /** Who this step applies to, e.g. "Witr only" */
  applies?: { en: string; bn: string };
  /** Plain-language instructions shown above the recitations */
  intro?: string[];
  recitations?: TRecitation[];
  /** Text shown after the recitations */
  outro?: string[];
  /** "Where to go next" links shown at the end of the step */
  branches?: TBranch[];
  /** Ids of steps whose recitations can be expanded inline (for "repeat" steps) */
  repeatFrom?: string[];
  /** Show a collapsible Bismillah before the recitations */
  bismillahPeek?: boolean;
  /** Checklist id when it differs from the step's own item */
  check?: string;
  /** Ruku & Sujood summary table */
  table?: boolean;
}

export interface TSurah {
  id: string;
  number: number;
  name: string;
  nameBn: string;
  recitations: TRecitation[];
}

export const bismillah: TRecitation = {
  ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bnPron: 'বিসমিল্লাহির রাহমানির রাহীম।',
  enPron: 'Bismillāhir-raḥmānir-raḥīm.',
  bnMean: 'পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে।',
  enMean: 'In the name of Allah, the Most Compassionate, the Most Merciful.',
};

const fatiha: TRecitation[] = [
  {
    ar: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    bnPron: 'আলহামদু লিল্লাহি রাব্বিল আলামীন।',
    enPron: "Al-ḥamdu lillāhi rabbil-'ālamīn.",
    bnMean: 'সকল প্রশংসা আল্লাহর, যিনি সকল জগতের প্রতিপালক।',
    enMean: 'All praise is for Allah, Lord of all worlds.',
  },
  {
    ar: 'الرَّحْمَٰنِ الرَّحِيمِ',
    bnPron: 'আর রাহমানির রাহীম।',
    enPron: 'Ar-raḥmānir-raḥīm.',
    bnMean: 'পরম করুণাময়, অসীম দয়ালু।',
    enMean: 'The Most Compassionate, the Most Merciful.',
  },
  {
    ar: 'مَالِكِ يَوْمِ الدِّينِ',
    bnPron: 'মালিকি ইয়াওমিদ্দীন।',
    enPron: 'Māliki yawmid-dīn.',
    bnMean: 'বিচার দিবসের মালিক।',
    enMean: 'Master of the Day of Judgment.',
  },
  {
    ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    bnPron: 'ইয়্যাকা নাবুদু ওয়া ইয়্যাকা নাসতাঈন।',
    enPron: "Iyyāka na'budu wa iyyāka nasta'īn.",
    bnMean: 'আমরা শুধু আপনারই ইবাদত করি এবং শুধু আপনারই সাহায্য চাই।',
    enMean: 'You alone we worship, and You alone we ask for help.',
  },
  {
    ar: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
    bnPron: 'ইহদিনাস সিরাতাল মুস্তাকীম।',
    enPron: 'Ihdinaṣ-ṣirāṭal-mustaqīm.',
    bnMean: 'আমাদের সরল পথ দেখান।',
    enMean: 'Guide us to the straight path.',
  },
  {
    ar: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
    bnPron: 'সিরাতাল্লাযীনা আনআমতা আলাইহিম।',
    enPron: "Ṣirāṭal-ladhīna an'amta 'alayhim.",
    bnMean: 'তাদের পথ, যাদের আপনি অনুগ্রহ করেছেন।',
    enMean: 'The path of those You have blessed.',
  },
  {
    ar: 'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    bnPron: 'গাইরিল মাগদূবি আলাইহিম ওয়ালাদ্দল্লীন।',
    enPron: "Ghayril-maghḍūbi 'alayhim wa laḍ-ḍāllīn.",
    bnMean: 'তাদের পথ নয়, যারা আপনার ক্রোধের পাত্র হয়েছে কিংবা পথভ্রষ্ট হয়েছে।',
    enMean: 'Not those who have incurred anger, nor those who have gone astray.',
  },
  {
    lead: 'Then say:',
    ar: 'آمِين',
    bnPron: 'আমীন।',
    enPron: 'Āmīn.',
    bnMean: 'হে আল্লাহ, কবুল করুন।',
    enMean: 'O Allah, accept our supplication.',
  },
];

const rukuTasbih: TRecitation = {
  ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
  bnPron: 'সুবহানা রাব্বিয়াল আজীম।',
  enPron: "Subḥāna rabbiyal-'aẓīm.",
  bnMean: 'আমার মহান প্রতিপালক পবিত্র।',
  enMean: 'Glory be to my Lord, the Magnificent.',
  repeat: 3,
};

const sujoodTasbih: TRecitation = {
  ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
  bnPron: 'সুবহানা রাব্বিয়াল আলা।',
  enPron: "Subḥāna rabbiyal-a'lā.",
  bnMean: 'আমার সর্বোচ্চ প্রতিপালক পবিত্র।',
  enMean: 'Glory be to my Lord, the Most High.',
  repeat: 3,
};

const qawmaRecs: TRecitation[] = [
  {
    lead: 'While rising, say:',
    ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
    bnPron: 'সামিআল্লাহু লিমান হামিদাহ।',
    enPron: "Sami'allāhu liman ḥamidah.",
    bnMean: 'যে আল্লাহর প্রশংসা করে, আল্লাহ তার প্রশংসা শোনেন।',
    enMean: 'Allah hears those who praise Him.',
  },
  {
    lead: 'After standing straight, say:',
    ar: 'رَبَّنَا لَكَ الْحَمْدُ',
    bnPron: 'রাব্বানা লাকাল হামদ।',
    enPron: 'Rabbanā lakal-ḥamd.',
    bnMean: 'হে আমাদের প্রতিপালক, সকল প্রশংসা আপনার।',
    enMean: 'Our Lord, all praise belongs to You.',
  },
];

const jalsaDua: TRecitation = {
  lead: 'You may recite:',
  ar: 'رَبِّ اغْفِرْ لِي',
  bnPron: 'রাব্বিগফির লী।',
  enPron: 'Rabbighfir lī.',
  bnMean: 'হে আমার প্রতিপালক, আমাকে ক্ষমা করুন।',
  enMean: 'My Lord, forgive me.',
};

const tashahhud: TRecitation = {
  ar: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
  bnPron:
    'আত্তাহিয়্যাতু লিল্লাহি ওয়াস সালাওয়াতু ওয়াত তায়্যিবাতু।\nআসসালামু আলাইকা আইয়্যুহান নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহু।\nআসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন।\nআশহাদু আল্লা ইলাহা ইল্লাল্লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহু।',
  enPron:
    "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt.\nAs-salāmu 'alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh.\nAs-salāmu 'alaynā wa 'alā 'ibādillāhiṣ-ṣāliḥīn.\nAsh-hadu al-lā ilāha illallāhu wa ash-hadu anna Muḥammadan 'abduhū wa rasūluh.",
  bnMean:
    'সকল সম্মান, ইবাদত ও পবিত্র বিষয় আল্লাহর জন্য। হে নবী, আপনার ওপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক। আমাদের ওপর এবং আল্লাহর নেক বান্দাদের ওপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ (সা.) তাঁর বান্দা ও রাসূল।',
  enMean:
    'All greetings, prayers and good things belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no deity except Allah, and I bear witness that Muhammad is His servant and Messenger.',
};

/* ---------------- Short Surahs ---------------- */
const kawthar: TRecitation[] = [
  {
    ar: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
    bnPron: 'ইন্না আতাইনাকাল কাউসার।',
    enPron: "Innā a'ṭaynākal-kawthar.",
    bnMean: 'নিশ্চয়ই আমি আপনাকে কাউসার দান করেছি।',
    enMean: 'Indeed, We have granted you abundant goodness.',
  },
  {
    ar: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ',
    bnPron: 'ফাসাল্লি লিরাব্বিকা ওয়ানহার।',
    enPron: 'Faṣalli lirabbika wanḥar.',
    bnMean: 'অতএব আপনার প্রতিপালকের উদ্দেশ্যে নামাজ পড়ুন এবং কুরবানি করুন।',
    enMean: 'So pray to your Lord and sacrifice.',
  },
  {
    ar: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    bnPron: 'ইন্না শানিআকা হুয়াল আবতার।',
    enPron: "Inna shāni'aka huwal-abtar.",
    bnMean: 'নিশ্চয়ই আপনার বিদ্বেষীই নির্বংশ।',
    enMean: 'Indeed, your enemy is the one cut off.',
  },
];

const ikhlas: TRecitation[] = [
  {
    ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    bnPron: 'কুল হুওয়াল্লাহু আহাদ।',
    enPron: 'Qul huwallāhu aḥad.',
    bnMean: 'বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়।',
    enMean: 'Say: He is Allah, the One.',
  },
  {
    ar: 'اللَّهُ الصَّمَدُ',
    bnPron: 'আল্লাহুস সামাদ।',
    enPron: 'Allāhuṣ-ṣamad.',
    bnMean: 'আল্লাহ অমুখাপেক্ষী, সকলেই তাঁর মুখাপেক্ষী।',
    enMean: 'Allah, the Eternal Refuge, upon whom all depend.',
  },
  {
    ar: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
    bnPron: 'লাম ইয়ালিদ ওয়া লাম ইউলাদ।',
    enPron: 'Lam yalid wa lam yūlad.',
    bnMean: 'তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি।',
    enMean: 'He neither begets nor is born.',
  },
  {
    ar: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    bnPron: 'ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ।',
    enPron: 'Wa lam yakul-lahū kufuwan aḥad.',
    bnMean: 'এবং তাঁর সমতুল্য কেউ নেই।',
    enMean: 'And there is none comparable to Him.',
  },
];

export const surahs: TSurah[] = [
  {
    id: 'asr',
    number: 103,
    name: 'Al-Asr',
    nameBn: 'সূরা আল-আসর',
    recitations: [
      {
        ar: 'وَالْعَصْرِ',
        bnPron: 'ওয়াল আসর।',
        enPron: "Wal-'aṣr.",
        bnMean: 'সময়ের শপথ।',
        enMean: 'By time.',
      },
      {
        ar: 'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ',
        bnPron: 'ইন্নাল ইনসানা লাফী খুসর।',
        enPron: 'Innal-insāna lafī khusr.',
        bnMean: 'নিশ্চয়ই মানুষ ক্ষতির মধ্যে রয়েছে।',
        enMean: 'Indeed, mankind is in loss,',
      },
      {
        ar: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
        bnPron: 'ইল্লাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ওয়া তাওয়াসাও বিল হাক্কি ওয়া তাওয়াসাও বিস সাবর।',
        enPron: "Illal-ladhīna āmanū wa 'amiluṣ-ṣāliḥāti wa tawāṣaw bil-ḥaqqi wa tawāṣaw biṣ-ṣabr.",
        bnMean:
          'তবে তারা নয়, যারা ঈমান এনেছে, সৎকাজ করেছে, পরস্পরকে সত্যের উপদেশ দিয়েছে এবং ধৈর্যের উপদেশ দিয়েছে।',
        enMean:
          'except those who believe, do righteous deeds, and urge one another to the truth and to patience.',
      },
    ],
  },
  {
    id: 'fil',
    number: 105,
    name: 'Al-Fil',
    nameBn: 'সূরা আল-ফীল',
    recitations: [
      {
        ar: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ',
        bnPron: 'আলাম তারা কাইফা ফাআলা রাব্বুকা বিআসহাবিল ফীল।',
        enPron: "Alam tara kayfa fa'ala rabbuka bi-aṣḥābil-fīl.",
        bnMean: 'আপনি কি দেখেননি, আপনার প্রতিপালক হাতিওয়ালাদের সাথে কী করেছিলেন?',
        enMean: 'Have you not seen how your Lord dealt with the companions of the elephant?',
      },
      {
        ar: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ',
        bnPron: 'আলাম ইয়াজআল কাইদাহুম ফী তাদলীল।',
        enPron: "Alam yaj'al kaydahum fī taḍlīl.",
        bnMean: 'তিনি কি তাদের চক্রান্ত ব্যর্থ করে দেননি?',
        enMean: 'Did He not make their plan go astray?',
      },
      {
        ar: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
        bnPron: 'ওয়া আরসালা আলাইহিম তাইরান আবাবীল।',
        enPron: "Wa arsala 'alayhim ṭayran abābīl.",
        bnMean: 'আর তিনি তাদের ওপর ঝাঁকে ঝাঁকে পাখি পাঠালেন,',
        enMean: 'And He sent against them birds in flocks,',
      },
      {
        ar: 'تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ',
        bnPron: 'তারমীহিম বিহিজারাতিম মিন সিজ্জীল।',
        enPron: 'Tarmīhim bi-ḥijāratim min sijjīl.',
        bnMean: 'যারা তাদের ওপর পোড়া মাটির পাথর নিক্ষেপ করছিল।',
        enMean: 'striking them with stones of baked clay,',
      },
      {
        ar: 'فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ',
        bnPron: 'ফাজাআলাহুম কাআসফিম মা’কূল।',
        enPron: "Fa-ja'alahum ka-'aṣfim ma'kūl.",
        bnMean: 'অতঃপর তিনি তাদের ভক্ষিত খড়কুটোর মতো করে দিলেন।',
        enMean: 'and He made them like eaten straw.',
      },
    ],
  },
  {
    id: 'quraysh',
    number: 106,
    name: 'Quraysh',
    nameBn: 'সূরা কুরাইশ',
    recitations: [
      {
        ar: 'لِإِيلَافِ قُرَيْشٍ',
        bnPron: 'লিঈলাফি কুরাইশ।',
        enPron: 'Li-īlāfi Quraysh.',
        bnMean: 'কুরাইশদের অভ্যস্ততার কারণে,',
        enMean: 'For the familiarity of the Quraysh —',
      },
      {
        ar: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
        bnPron: 'ঈলাফিহিম রিহলাতাশ শিতাই ওয়াস সাইফ।',
        enPron: "Īlāfihim riḥlatash-shitā'i waṣ-ṣayf.",
        bnMean: 'শীত ও গ্রীষ্মের সফরে তাদের অভ্যস্ততার কারণে,',
        enMean: 'their familiarity with the journeys of winter and summer —',
      },
      {
        ar: 'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ',
        bnPron: 'ফালইয়াবুদূ রাব্বা হাযাল বাইত।',
        enPron: "Falya'budū rabba hādhal-bayt.",
        bnMean: 'তারা যেন এই ঘরের (কাবার) প্রতিপালকের ইবাদত করে,',
        enMean: 'let them worship the Lord of this House,',
      },
      {
        ar: 'الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ',
        bnPron: 'আল্লাযী আতআমাহুম মিন জূ, ওয়া আমানাহুম মিন খাওফ।',
        enPron: "Alladhī aṭ'amahum min jū'iw wa āmanahum min khawf.",
        bnMean: 'যিনি তাদের ক্ষুধায় আহার দিয়েছেন এবং ভয় থেকে নিরাপদ রেখেছেন।',
        enMean: 'who fed them against hunger and made them safe from fear.',
      },
    ],
  },
  {
    id: 'maun',
    number: 107,
    name: "Al-Ma'un",
    nameBn: 'সূরা আল-মাউন',
    recitations: [
      {
        ar: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ',
        bnPron: 'আরাআইতাল্লাযী ইউকাযযিবু বিদ্দীন।',
        enPron: "Ara'aytal-ladhī yukadhdhibu bid-dīn.",
        bnMean: 'আপনি কি তাকে দেখেছেন, যে বিচার দিবসকে অস্বীকার করে?',
        enMean: 'Have you seen the one who denies the Judgment?',
      },
      {
        ar: 'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ',
        bnPron: 'ফাযালিকাল্লাযী ইয়াদুউল ইয়াতীম।',
        enPron: "Fadhālikal-ladhī yadu''ul-yatīm.",
        bnMean: 'সে তো সেই, যে এতিমকে রূঢ়ভাবে তাড়িয়ে দেয়,',
        enMean: 'That is the one who drives away the orphan,',
      },
      {
        ar: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ',
        bnPron: 'ওয়া লা ইয়াহুদ্দু আলা তাআমিল মিসকীন।',
        enPron: "Wa lā yaḥuḍḍu 'alā ṭa'āmil-miskīn.",
        bnMean: 'এবং মিসকিনকে খাদ্য দিতে উৎসাহ দেয় না।',
        enMean: 'and does not encourage feeding the poor.',
      },
      {
        ar: 'فَوَيْلٌ لِلْمُصَلِّينَ',
        bnPron: 'ফাওয়াইলুল লিল মুসাল্লীন।',
        enPron: 'Fa-waylul lil-muṣallīn.',
        bnMean: 'অতএব দুর্ভোগ সেই নামাজিদের জন্য,',
        enMean: 'So woe to those who pray',
      },
      {
        ar: 'الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ',
        bnPron: 'আল্লাযীনা হুম আন সালাতিহিম সাহূন।',
        enPron: "Alladhīna hum 'an ṣalātihim sāhūn.",
        bnMean: 'যারা তাদের নামাজ সম্পর্কে উদাসীন,',
        enMean: 'but are heedless of their prayer,',
      },
      {
        ar: 'الَّذِينَ هُمْ يُرَاءُونَ',
        bnPron: 'আল্লাযীনা হুম ইউরাঊন।',
        enPron: "Alladhīna hum yurā'ūn.",
        bnMean: 'যারা লোক দেখানোর জন্য কাজ করে,',
        enMean: 'those who make a show of their deeds,',
      },
      {
        ar: 'وَيَمْنَعُونَ الْمَاعُونَ',
        bnPron: 'ওয়া ইয়ামনাঊনাল মাঊন।',
        enPron: "Wa yamna'ūnal-mā'ūn.",
        bnMean: 'এবং ছোটখাটো সাহায্যও আটকে রাখে।',
        enMean: 'and withhold even small kindnesses.',
      },
    ],
  },
  {
    id: 'kawthar-s',
    number: 108,
    name: 'Al-Kawthar',
    nameBn: 'সূরা আল-কাউসার',
    recitations: kawthar,
  },
  {
    id: 'kafirun',
    number: 109,
    name: 'Al-Kafirun',
    nameBn: 'সূরা আল-কাফিরূন',
    recitations: [
      {
        ar: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ',
        bnPron: 'কুল ইয়া আইয়্যুহাল কাফিরূন।',
        enPron: 'Qul yā ayyuhal-kāfirūn.',
        bnMean: 'বলুন, হে কাফিররা!',
        enMean: 'Say: O disbelievers,',
      },
      {
        ar: 'لَا أَعْبُدُ مَا تَعْبُدُونَ',
        bnPron: 'লা আবুদু মা তাবুদূন।',
        enPron: "Lā a'budu mā ta'budūn.",
        bnMean: 'তোমরা যার ইবাদত করো, আমি তার ইবাদত করি না,',
        enMean: 'I do not worship what you worship,',
      },
      {
        ar: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
        bnPron: 'ওয়া লা আনতুম আবিদূনা মা আবুদ।',
        enPron: "Wa lā antum 'ābidūna mā a'bud.",
        bnMean: 'এবং আমি যাঁর ইবাদত করি, তোমরা তাঁর ইবাদতকারী নও,',
        enMean: 'nor do you worship what I worship,',
      },
      {
        ar: 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ',
        bnPron: 'ওয়া লা আনা আবিদুম মা আবাদতুম।',
        enPron: "Wa lā ana 'ābidum mā 'abadtum.",
        bnMean: 'এবং তোমরা যার ইবাদত করেছ, আমি তার ইবাদতকারী নই,',
        enMean: 'nor will I worship what you have worshipped,',
      },
      {
        ar: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
        bnPron: 'ওয়া লা আনতুম আবিদূনা মা আবুদ।',
        enPron: "Wa lā antum 'ābidūna mā a'bud.",
        bnMean: 'এবং আমি যাঁর ইবাদত করি, তোমরা তাঁর ইবাদতকারী নও।',
        enMean: 'nor will you worship what I worship.',
      },
      {
        ar: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
        bnPron: 'লাকুম দীনুকুম ওয়ালিয়া দীন।',
        enPron: 'Lakum dīnukum wa liya dīn.',
        bnMean: 'তোমাদের দ্বীন তোমাদের জন্য, আর আমার দ্বীন আমার জন্য।',
        enMean: 'For you is your religion, and for me is mine.',
      },
    ],
  },
  {
    id: 'nasr',
    number: 110,
    name: 'An-Nasr',
    nameBn: 'সূরা আন-নাসর',
    recitations: [
      {
        ar: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ',
        bnPron: 'ইযা জাআ নাসরুল্লাহি ওয়াল ফাতহ।',
        enPron: "Idhā jā'a naṣrullāhi wal-fatḥ.",
        bnMean: 'যখন আল্লাহর সাহায্য ও বিজয় আসবে,',
        enMean: 'When the help of Allah and the victory come,',
      },
      {
        ar: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا',
        bnPron: 'ওয়া রাআইতান নাসা ইয়াদখুলূনা ফী দীনিল্লাহি আফওয়াজা।',
        enPron: "Wa ra'aytan-nāsa yadkhulūna fī dīnillāhi afwājā.",
        bnMean: 'এবং আপনি দেখবেন মানুষ দলে দলে আল্লাহর দ্বীনে প্রবেশ করছে,',
        enMean: "and you see people entering Allah's religion in crowds,",
      },
      {
        ar: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا',
        bnPron: 'ফাসাব্বিহ বিহামদি রাব্বিকা ওয়াসতাগফিরহ, ইন্নাহূ কানা তাওয়াবা।',
        enPron: 'Fasabbiḥ biḥamdi rabbika wastaghfirh, innahū kāna tawwābā.',
        bnMean:
          'তখন আপনার প্রতিপালকের প্রশংসাসহ পবিত্রতা ঘোষণা করুন এবং তাঁর কাছে ক্ষমা চান। নিশ্চয়ই তিনি তওবা কবুলকারী।',
        enMean:
          'then glorify the praise of your Lord and ask His forgiveness. Indeed, He is ever accepting of repentance.',
      },
    ],
  },
  {
    id: 'lahab',
    number: 111,
    name: 'Al-Masad (Lahab)',
    nameBn: 'সূরা আল-লাহাব',
    recitations: [
      {
        ar: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',
        bnPron: 'তাব্বাত ইয়াদা আবী লাহাবিওঁ ওয়া তাব্ব।',
        enPron: 'Tabbat yadā Abī Lahabiw wa tabb.',
        bnMean: 'আবু লাহাবের দুই হাত ধ্বংস হোক, এবং সে নিজেও ধ্বংস হোক।',
        enMean: 'May the hands of Abu Lahab perish, and may he perish.',
      },
      {
        ar: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ',
        bnPron: 'মা আগনা আনহু মালুহূ ওয়া মা কাসাব।',
        enPron: "Mā aghnā 'anhu māluhū wa mā kasab.",
        bnMean: 'তার ধন-সম্পদ ও উপার্জন তার কোনো কাজে আসেনি।',
        enMean: 'His wealth and what he earned will not avail him.',
      },
      {
        ar: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ',
        bnPron: 'সাইয়াসলা নারান যাতা লাহাব।',
        enPron: 'Sa-yaṣlā nāran dhāta lahab.',
        bnMean: 'শীঘ্রই সে লেলিহান শিখাবিশিষ্ট আগুনে প্রবেশ করবে,',
        enMean: 'He will burn in a Fire of blazing flame,',
      },
      {
        ar: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ',
        bnPron: 'ওয়ামরাআতুহূ হাম্মালাতাল হাতাব।',
        enPron: "Wamra'atuhū ḥammālatal-ḥaṭab.",
        bnMean: 'এবং তার স্ত্রীও, যে কাঠ বহনকারিণী,',
        enMean: 'and his wife too, the carrier of firewood,',
      },
      {
        ar: 'فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ',
        bnPron: 'ফী জীদিহা হাবলুম মিম মাসাদ।',
        enPron: 'Fī jīdihā ḥablum mim masad.',
        bnMean: 'তার গলায় খেজুর আঁশের পাকানো রশি।',
        enMean: 'around her neck a rope of twisted fibre.',
      },
    ],
  },
  {
    id: 'ikhlas-s',
    number: 112,
    name: 'Al-Ikhlas',
    nameBn: 'সূরা আল-ইখলাস',
    recitations: ikhlas,
  },
  {
    id: 'falaq',
    number: 113,
    name: 'Al-Falaq',
    nameBn: 'সূরা আল-ফালাক',
    recitations: [
      {
        ar: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
        bnPron: 'কুল আউযু বিরাব্বিল ফালাক।',
        enPron: "Qul a'ūdhu bi-rabbil-falaq.",
        bnMean: 'বলুন, আমি আশ্রয় চাই ভোরের প্রতিপালকের কাছে,',
        enMean: 'Say: I seek refuge in the Lord of the daybreak',
      },
      {
        ar: 'مِنْ شَرِّ مَا خَلَقَ',
        bnPron: 'মিন শাররি মা খালাক।',
        enPron: 'Min sharri mā khalaq.',
        bnMean: 'তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে,',
        enMean: 'from the evil of what He has created,',
      },
      {
        ar: 'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        bnPron: 'ওয়া মিন শাররি গাসিকিন ইযা ওয়াকাব।',
        enPron: 'Wa min sharri ghāsiqin idhā waqab.',
        bnMean: 'এবং অন্ধকার রাতের অনিষ্ট থেকে, যখন তা ছেয়ে যায়,',
        enMean: 'and from the evil of darkness when it settles,',
      },
      {
        ar: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
        bnPron: 'ওয়া মিন শাররিন নাফফাসাতি ফিল উকাদ।',
        enPron: "Wa min sharrin-naffāthāti fil-'uqad.",
        bnMean: 'এবং গিরায় ফুঁ দানকারিণীদের অনিষ্ট থেকে,',
        enMean: 'and from the evil of those who blow on knots,',
      },
      {
        ar: 'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
        bnPron: 'ওয়া মিন শাররি হাসিদিন ইযা হাসাদ।',
        enPron: 'Wa min sharri ḥāsidin idhā ḥasad.',
        bnMean: 'এবং হিংসুকের অনিষ্ট থেকে, যখন সে হিংসা করে।',
        enMean: 'and from the evil of an envier when he envies.',
      },
    ],
  },
  {
    id: 'nas',
    number: 114,
    name: 'An-Nas',
    nameBn: 'সূরা আন-নাস',
    recitations: [
      {
        ar: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
        bnPron: 'কুল আউযু বিরাব্বিন নাস।',
        enPron: "Qul a'ūdhu bi-rabbin-nās.",
        bnMean: 'বলুন, আমি আশ্রয় চাই মানুষের প্রতিপালকের কাছে,',
        enMean: 'Say: I seek refuge in the Lord of mankind,',
      },
      {
        ar: 'مَلِكِ النَّاسِ',
        bnPron: 'মালিকিন নাস।',
        enPron: 'Malikin-nās.',
        bnMean: 'মানুষের অধিপতির কাছে,',
        enMean: 'the King of mankind,',
      },
      {
        ar: 'إِلَٰهِ النَّاسِ',
        bnPron: 'ইলাহিন নাস।',
        enPron: 'Ilāhin-nās.',
        bnMean: 'মানুষের উপাস্যের কাছে,',
        enMean: 'the God of mankind,',
      },
      {
        ar: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
        bnPron: 'মিন শাররিল ওয়াসওয়াসিল খান্নাস।',
        enPron: 'Min sharril-waswāsil-khannās.',
        bnMean: 'আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে,',
        enMean: 'from the evil of the retreating whisperer,',
      },
      {
        ar: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
        bnPron: 'আল্লাযী ইউওয়াসউইসু ফী সুদূরিন নাস।',
        enPron: 'Alladhī yuwaswisu fī ṣudūrin-nās.',
        bnMean: 'যে মানুষের অন্তরে কুমন্ত্রণা দেয়,',
        enMean: 'who whispers into the hearts of mankind,',
      },
      {
        ar: 'مِنَ الْجِنَّةِ وَالنَّاسِ',
        bnPron: 'মিনাল জিন্নাতি ওয়ান নাস।',
        enPron: 'Minal-jinnati wan-nās.',
        bnMean: 'জিন ও মানুষের মধ্য থেকে।',
        enMean: 'from among the jinn and mankind.',
      },
    ],
  },
];

/* ---------------- Sections ---------------- */
export const sections: TSection[] = [
  { id: 'r1', badge: '১', title: 'First Rakat', titleBn: 'প্রথম রাকাত' },
  {
    id: 'r2',
    badge: '২',
    title: 'Second Rakat',
    titleBn: 'দ্বিতীয় রাকাত',
    intro: 'Say **Allahu Akbar** and stand up for the second rakat.',
  },
  {
    id: 'r34',
    badge: '৩·৪',
    title: 'Third & Fourth Rakat',
    titleBn: 'তৃতীয় ও চতুর্থ রাকাত',
    intro:
      'Only for 3-rakat prayers (Maghrib, Witr) and 4-rakat prayers (Dhuhr, Asr, Isha and 4-rakat Sunnah). Praying 2 rakat? Skip to the Final Sitting.',
  },
  {
    id: 'final',
    badge: '۞',
    title: 'Final Sitting',
    titleBn: 'শেষ বৈঠক',
    intro:
      'Every Salah ends with this sitting — after the 2nd rakat in a 2-rakat prayer, after the 3rd in a 3-rakat prayer, and after the 4th in a 4-rakat prayer.',
  },
  {
    id: 'after',
    badge: '۞',
    title: 'After Salah',
    titleBn: 'নামাজের পরের যিকির',
    intro:
      'These are not part of the Salah itself. They are Sunnah to recite after the Salam, especially after the Fard prayers.',
  },
];

export const steps: TStep[] = [
  {
    id: 'niyyah',
    num: 1,
    section: 'r1',
    title: 'Niyyah',
    titleBn: 'নিয়ত',
    intro: [
      'Make the intention in your heart for the specific Salah you are praying — for example, “two rakats Fard of Fajr for Allah”. There is no mandatory verbal recitation for Niyyah.',
    ],
  },
  {
    id: 'takbir',
    num: 2,
    section: 'r1',
    title: 'Takbir',
    titleBn: 'তাকবির',
    intro: ['Raise your hands and begin the prayer.'],
    recitations: [
      {
        ar: 'اللَّهُ أَكْبَرُ',
        bnPron: 'আল্লাহু আকবার।',
        enPron: 'Allāhu Akbar.',
        bnMean: 'আল্লাহ সর্বশ্রেষ্ঠ।',
        enMean: 'Allah is the Greatest.',
      },
    ],
  },
  {
    id: 'sana',
    num: 3,
    section: 'r1',
    title: 'Sana',
    titleBn: 'সানা',
    recitations: [
      {
        ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ',
        bnPron:
          'সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, ওয়া তাবারাকাসমুকা, ওয়া তাআলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুক।',
        enPron:
          "Subḥānaka Allāhumma wa biḥamdika, wa tabārakasmuka, wa ta'ālā jadduka, wa lā ilāha ghayruk.",
        bnMean:
          'হে আল্লাহ! আপনি পবিত্র, সকল প্রশংসা আপনার। আপনার নাম বরকতময়, আপনার মর্যাদা সর্বোচ্চ এবং আপনি ছাড়া কোনো উপাস্য নেই।',
        enMean:
          'Glory and praise be to You, O Allah. Blessed is Your name, exalted is Your majesty, and there is no deity besides You.',
      },
    ],
  },
  {
    id: 'taawwudh',
    num: 4,
    section: 'r1',
    title: "Ta'awwudh",
    titleBn: 'আউজুবিল্লাহ',
    recitations: [
      {
        ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
        bnPron: 'আউযু বিল্লাহি মিনাশ শাইতানির রাজীম।',
        enPron: "A'ūdhu billāhi minash-shayṭānir-rajīm.",
        bnMean: 'বিতাড়িত শয়তান থেকে আমি আল্লাহর আশ্রয় প্রার্থনা করছি।',
        enMean: 'I seek refuge in Allah from Satan, the accursed.',
      },
    ],
  },
  {
    id: 'tasmiyah',
    num: 5,
    section: 'r1',
    title: 'Tasmiyah',
    titleBn: 'বিসমিল্লাহ',
    recitations: [bismillah],
  },
  {
    id: 'fatiha',
    num: 6,
    section: 'r1',
    title: 'Surah Al-Fatihah',
    titleBn: 'সূরা আল-ফাতিহা',
    recitations: fatiha,
  },
  {
    id: 'kawthar',
    num: 7,
    section: 'r1',
    title: 'Additional Surah — Al-Kawthar',
    titleBn: 'সূরা আল-কাউসার',
    tocTitle: 'Additional Surah',
    intro: [
      'Recite any Surah (or at least three short verses) from the Quran. Al-Kawthar is an example.',
      'Recite Bismillah first.',
    ],
    bismillahPeek: true,
    recitations: kawthar,
    check: 'c-s-kawthar-s',
    branches: [{ en: 'More Surahs to choose from', bn: 'আরও সূরা', href: '#surahs' }],
  },
  {
    id: 'ruku',
    num: 8,
    section: 'r1',
    title: 'Ruku',
    titleBn: 'রুকু',
    intro: ['Say **Allahu Akbar** and bow down.'],
    recitations: [rukuTasbih],
  },
  {
    id: 'qawma',
    num: 9,
    section: 'r1',
    title: 'Standing up from Ruku',
    titleBn: 'কওমা',
    tocTitle: 'Rising from Ruku',
    recitations: qawmaRecs,
  },
  {
    id: 'sujood-1',
    num: 10,
    section: 'r1',
    title: 'First Sujood',
    titleBn: 'প্রথম সিজদা',
    intro: ['Say **Allahu Akbar** and go into prostration.'],
    recitations: [sujoodTasbih],
  },
  {
    id: 'jalsa',
    num: 11,
    section: 'r1',
    title: 'Sitting between two Sujood',
    titleBn: 'জলসা',
    tocTitle: 'Sitting (Jalsa)',
    intro: ['Say **Allahu Akbar** and sit upright.'],
    recitations: [jalsaDua],
  },
  {
    id: 'sujood-2',
    num: 12,
    section: 'r1',
    title: 'Second Sujood',
    titleBn: 'দ্বিতীয় সিজদা',
    intro: ['Say **Allahu Akbar** and prostrate again.'],
    recitations: [sujoodTasbih],
  },
  {
    id: 'fatiha-2',
    num: 13,
    section: 'r2',
    title: 'Bismillah and Surah Al-Fatihah',
    titleBn: 'বিসমিল্লাহ ও সূরা ফাতিহা',
    tocTitle: 'Al-Fatihah',
    intro: [
      'Repeat Bismillah and the complete Surah Al-Fatihah as mentioned above, followed by Ameen.',
      'You do not need to repeat Sana or Ta’awwudh.',
    ],
    repeatFrom: ['tasmiyah', 'fatiha'],
  },
  {
    id: 'ikhlas',
    num: 14,
    section: 'r2',
    title: 'Additional Surah — Al-Ikhlas',
    titleBn: 'সূরা আল-ইখলাস',
    tocTitle: 'Additional Surah',
    intro: ['Recite a different Surah from the first rakat. Al-Ikhlas is an example.', 'Recite Bismillah first.'],
    bismillahPeek: true,
    recitations: ikhlas,
    check: 'c-s-ikhlas-s',
    branches: [{ en: 'More Surahs to choose from', bn: 'আরও সূরা', href: '#surahs' }],
  },
  {
    id: 'ruku-sujood-2',
    num: 15,
    section: 'r2',
    title: 'Ruku and Sujood',
    titleBn: 'রুকু ও সিজদা',
    intro: ['Repeat the same recitations and movements as in the first rakat:'],
    table: true,
    outro: ['After the second Sujood, say **Allahu Akbar** and sit down. Where you go next depends on your prayer:'],
    branches: [
      { en: '2-rakat prayer → Final Sitting', bn: '২ রাকাত → শেষ বৈঠক', href: '#tashahhud' },
      { en: '3 or 4 rakat → First Sitting', bn: '৩ বা ৪ রাকাত → প্রথম বৈঠক', href: '#qaida-ula' },
    ],
  },
  {
    id: 'qaida-ula',
    num: 16,
    section: 'r2',
    title: 'First Sitting — Tashahhud only',
    titleBn: 'প্রথম বৈঠক',
    tocTitle: 'First Sitting',
    applies: { en: '3 & 4 rakat only', bn: 'শুধু ৩ ও ৪ রাকাতে' },
    intro: [
      'In a 3- or 4-rakat prayer, sit after the second rakat and recite **only the Tashahhud**, up to “…abduhu wa rasuluh”.',
    ],
    recitations: [tashahhud],
    outro: ['Then say **Allahu Akbar** and stand up for the third rakat.'],
  },
  {
    id: 'fatiha-34',
    num: 17,
    section: 'r34',
    title: 'Bismillah and Surah Al-Fatihah',
    titleBn: 'বিসমিল্লাহ ও সূরা ফাতিহা',
    tocTitle: 'Al-Fatihah',
    intro: [
      'Recite Bismillah and Surah Al-Fatihah, followed by Ameen.',
      '**Fard prayers:** Al-Fatihah only — no additional Surah in the 3rd and 4th rakat.',
      '**Sunnah, Nafl and Witr:** recite an additional Surah after Al-Fatihah, as in the first two rakats.',
    ],
    repeatFrom: ['tasmiyah', 'fatiha'],
    branches: [{ en: 'Choose a Surah', bn: 'সূরা বেছে নিন', href: '#surahs' }],
  },
  {
    id: 'qunut',
    num: 18,
    section: 'r34',
    title: 'Dua Qunut',
    titleBn: 'দোয়া কুনুত',
    applies: { en: 'Witr only — 3rd rakat', bn: 'শুধু বিতরের ৩য় রাকাতে' },
    intro: [
      'In the 3rd rakat of Witr, after Al-Fatihah and an additional Surah, say **Allahu Akbar** while raising your hands to your ears, fold them again, and recite Dua Qunut. Then go into Ruku.',
    ],
    recitations: [
      {
        ar: 'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ وَنَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ',
        bnPron:
          'আল্লাহুম্মা ইন্না নাসতাঈনুকা ওয়া নাসতাগফিরুকা ওয়া নু’মিনু বিকা ওয়া নাতাওয়াক্কালু আলাইকা ওয়া নুসনী আলাইকাল খাইর, ওয়া নাশকুরুকা ওয়া লা নাকফুরুকা, ওয়া নাখলাউ ওয়া নাতরুকু মাই ইয়াফজুরুক।',
        enPron:
          "Allāhumma innā nasta'īnuka wa nastaghfiruka wa nu'minu bika wa natawakkalu 'alayka wa nuthnī 'alaykal-khayr, wa nashkuruka wa lā nakfuruk, wa nakhla'u wa natruku may-yafjuruk.",
        bnMean:
          'হে আল্লাহ, আমরা আপনার কাছে সাহায্য চাই, ক্ষমা চাই, আপনার প্রতি ঈমান আনি, আপনার ওপর ভরসা করি এবং উত্তমভাবে আপনার প্রশংসা করি। আমরা আপনার কৃতজ্ঞতা প্রকাশ করি, অকৃতজ্ঞ হই না, এবং যে আপনার অবাধ্য হয় তাকে আমরা ত্যাগ করি ও পরিহার করি।',
        enMean:
          'O Allah, we seek Your help and Your forgiveness, we believe in You and rely on You, and we praise You in the best way. We thank You and are not ungrateful to You, and we cast off and abandon whoever disobeys You.',
      },
      {
        ar: 'اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَىٰ وَنَحْفِدُ وَنَرْجُو رَحْمَتَكَ وَنَخْشَىٰ عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ',
        bnPron:
          'আল্লাহুম্মা ইয়্যাকা নাবুদু ওয়া লাকা নুসাল্লী ওয়া নাসজুদু ওয়া ইলাইকা নাসআ ওয়া নাহফিদু, ওয়া নারজূ রাহমাতাকা ওয়া নাখশা আযাবাকা, ইন্না আযাবাকা বিল কুফফারি মুলহিক।',
        enPron:
          "Allāhumma iyyāka na'budu wa laka nuṣallī wa nasjudu wa ilayka nas'ā wa naḥfidu, wa narjū raḥmataka wa nakhshā 'adhābak, inna 'adhābaka bil-kuffāri mulḥiq.",
        bnMean:
          'হে আল্লাহ, আমরা শুধু আপনারই ইবাদত করি, আপনার জন্যই নামাজ পড়ি ও সিজদা করি, আপনার দিকেই ছুটে যাই ও দ্রুত অগ্রসর হই। আমরা আপনার রহমতের আশা করি এবং আপনার শাস্তিকে ভয় করি। নিশ্চয়ই আপনার শাস্তি কাফিরদের ওপর আপতিত হবে।',
        enMean:
          'O Allah, You alone we worship, to You we pray and prostrate, and towards You we strive and hasten. We hope for Your mercy and fear Your punishment. Indeed, Your punishment will overtake the disbelievers.',
      },
    ],
  },
  {
    id: 'ruku-sujood-34',
    num: 19,
    section: 'r34',
    title: 'Ruku and Sujood',
    titleBn: 'রুকু ও সিজদা',
    intro: ['Repeat the same recitations and movements as in the first rakat:'],
    table: true,
    outro: ['After the second Sujood, say **Allahu Akbar**. Where you go next depends on your prayer:'],
    branches: [
      { en: 'End of 3rd rakat (Maghrib, Witr) → Final Sitting', bn: '৩ রাকাত → শেষ বৈঠক', href: '#tashahhud' },
      { en: 'End of 3rd rakat of 4 → stand, repeat steps 17 & 19', bn: '৪ রাকাত → দাঁড়িয়ে ১৭ ও ১৯ নম্বর ধাপ', href: '#fatiha-34' },
      { en: 'End of 4th rakat → Final Sitting', bn: '৪র্থ রাকাত শেষে → শেষ বৈঠক', href: '#tashahhud' },
    ],
  },
  {
    id: 'tashahhud',
    num: 20,
    section: 'final',
    title: 'Tashahhud / Attahiyyatu',
    titleBn: 'তাশাহহুদ',
    tocTitle: 'Tashahhud',
    recitations: [tashahhud],
  },
  {
    id: 'durood',
    num: 21,
    section: 'final',
    title: 'Durood Ibrahim',
    titleBn: 'দরুদে ইব্রাহিম',
    recitations: [
      {
        ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        bnPron:
          'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিন ওয়া আলা আ-লি মুহাম্মাদ, কামা সাল্লাইতা আলা ইব্রাহীমা ওয়া আলা আ-লি ইব্রাহীম, ইন্নাকা হামীদুম মাজীদ।',
        enPron:
          "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallayta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
        bnMean:
          'হে আল্লাহ, মুহাম্মদ (সা.) ও তাঁর পরিবারবর্গের ওপর রহমত বর্ষণ করুন, যেমন আপনি ইব্রাহিম (আ.) ও তাঁর পরিবারবর্গের ওপর রহমত বর্ষণ করেছেন। নিশ্চয়ই আপনি প্রশংসিত ও মহিমান্বিত।',
        enMean:
          'O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.',
      },
      {
        ar: 'اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        bnPron:
          'আল্লাহুম্মা বারিক আলা মুহাম্মাদিন ওয়া আলা আ-লি মুহাম্মাদ, কামা বারাকতা আলা ইব্রাহীমা ওয়া আলা আ-লি ইব্রাহীম, ইন্নাকা হামীদুম মাজীদ।',
        enPron:
          "Allāhumma bārik 'alā Muḥammadin wa 'alā āli Muḥammad, kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
        bnMean:
          'হে আল্লাহ, মুহাম্মদ (সা.) ও তাঁর পরিবারবর্গের ওপর বরকত দান করুন, যেমন আপনি ইব্রাহিম (আ.) ও তাঁর পরিবারবর্গের ওপর বরকত দান করেছেন। নিশ্চয়ই আপনি প্রশংসিত ও মহিমান্বিত।',
        enMean:
          'O Allah, grant blessings to Muhammad and the family of Muhammad, as You granted blessings to Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.',
      },
    ],
  },
  {
    id: 'dua-masura',
    num: 22,
    section: 'final',
    title: 'Dua Masura',
    titleBn: 'দোয়া মাসুরা',
    recitations: [
      {
        ar: 'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
        bnPron:
          'আল্লাহুম্মা ইন্নী যালামতু নাফসী যুলমান কাসীরা, ওয়া লা ইয়াগফিরুয যুনূবা ইল্লা আনতা, ফাগফির লী মাগফিরাতাম মিন ইনদিকা, ওয়ারহামনী, ইন্নাকা আনতাল গাফূরুর রাহীম।',
        enPron:
          "Allāhumma innī ẓalamtu nafsī ẓulman kathīran, wa lā yaghfirudh-dhunūba illā anta, faghfir lī maghfiratan min 'indika, warḥamnī, innaka antal-ghafūrur-raḥīm.",
        bnMean:
          'হে আল্লাহ, আমি নিজের প্রতি অনেক জুলুম করেছি। আপনি ছাড়া কেউ পাপ ক্ষমা করতে পারে না। অতএব আপনার পক্ষ থেকে আমাকে ক্ষমা করুন এবং আমার প্রতি দয়া করুন। নিশ্চয়ই আপনি পরম ক্ষমাশীল, অসীম দয়ালু।',
        enMean:
          'O Allah, I have greatly wronged myself, and none forgives sins except You. So grant me forgiveness from Yourself and have mercy upon me. Indeed, You are the Most Forgiving, the Most Merciful.',
      },
    ],
  },
  {
    id: 'taslim',
    num: 23,
    section: 'final',
    title: 'Taslim',
    titleBn: 'সালাম',
    recitations: [
      {
        lead: 'Turn your head to the right and say:',
        ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        bnPron: 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।',
        enPron: "As-salāmu 'alaykum wa raḥmatullāh.",
        bnMean: 'আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।',
        enMean: 'Peace and the mercy of Allah be upon you.',
      },
    ],
    outro: ['Then turn your head to the left and repeat the same recitation.'],
  },
  {
    id: 'istighfar',
    num: 24,
    section: 'after',
    title: 'Istighfar and Dua',
    titleBn: 'ইস্তিগফার ও দোয়া',
    tocTitle: 'Istighfar',
    applies: { en: 'Optional', bn: 'ঐচ্ছিক' },
    recitations: [
      {
        ar: 'أَسْتَغْفِرُ اللَّهَ',
        bnPron: 'আসতাগফিরুল্লাহ।',
        enPron: 'Astaghfirullāh.',
        bnMean: 'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।',
        enMean: 'I seek the forgiveness of Allah.',
        repeat: 3,
      },
      {
        lead: 'Then say:',
        ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
        bnPron: 'আল্লাহুম্মা আনতাস সালাম, ওয়া মিনকাস সালাম, তাবারাকতা ইয়া যাল জালালি ওয়াল ইকরাম।',
        enPron: 'Allāhumma antas-salām, wa minkas-salām, tabārakta yā dhal-jalāli wal-ikrām.',
        bnMean:
          'হে আল্লাহ, আপনিই শান্তি, আর আপনার কাছ থেকেই শান্তি আসে। আপনি বরকতময়, হে মহিমা ও সম্মানের অধিকারী।',
        enMean:
          'O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honour.',
      },
    ],
  },
  {
    id: 'tasbih',
    num: 25,
    section: 'after',
    title: 'Tasbih (Tasbih-e-Fatimi)',
    titleBn: 'তাসবিহ',
    tocTitle: 'Tasbih',
    applies: { en: 'Optional', bn: 'ঐচ্ছিক' },
    recitations: [
      {
        ar: 'سُبْحَانَ اللَّهِ',
        bnPron: 'সুবহানাল্লাহ।',
        enPron: 'Subḥānallāh.',
        bnMean: 'আল্লাহ পবিত্র।',
        enMean: 'Glory be to Allah.',
        repeat: 33,
      },
      {
        ar: 'الْحَمْدُ لِلَّهِ',
        bnPron: 'আলহামদুলিল্লাহ।',
        enPron: 'Al-ḥamdu lillāh.',
        bnMean: 'সকল প্রশংসা আল্লাহর।',
        enMean: 'All praise is for Allah.',
        repeat: 33,
      },
      {
        ar: 'اللَّهُ أَكْبَرُ',
        bnPron: 'আল্লাহু আকবার।',
        enPron: 'Allāhu Akbar.',
        bnMean: 'আল্লাহ সর্বশ্রেষ্ঠ।',
        enMean: 'Allah is the Greatest.',
        repeat: 34,
      },
    ],
  },
  {
    id: 'ayatul-kursi',
    num: 26,
    section: 'after',
    title: 'Ayatul Kursi',
    titleBn: 'আয়াতুল কুরসি',
    applies: { en: 'Optional', bn: 'ঐচ্ছিক' },
    intro: ['Surah Al-Baqarah, verse 255.'],
    recitations: [
      {
        ar: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        bnPron: 'আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়্যূম।',
        enPron: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm.',
        bnMean: 'আল্লাহ, তিনি ছাড়া কোনো উপাস্য নেই। তিনি চিরঞ্জীব, সবকিছুর ধারক।',
        enMean: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence.',
      },
      {
        ar: 'لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
        bnPron: 'লা তা’খুযুহু সিনাতুঁও ওয়া লা নাউম।',
        enPron: "Lā ta'khudhuhū sinatuw wa lā nawm.",
        bnMean: 'তন্দ্রা ও নিদ্রা তাঁকে স্পর্শ করে না।',
        enMean: 'Neither drowsiness nor sleep overtakes Him.',
      },
      {
        ar: 'لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ',
        bnPron: 'লাহু মা ফিস সামাওয়াতি ওয়া মা ফিল আরদ।',
        enPron: 'Lahū mā fis-samāwāti wa mā fil-arḍ.',
        bnMean: 'আকাশ ও পৃথিবীতে যা কিছু আছে সবই তাঁর।',
        enMean: 'To Him belongs whatever is in the heavens and whatever is on the earth.',
      },
      {
        ar: 'مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ',
        bnPron: 'মান যাল্লাযী ইয়াশফাউ ইনদাহূ ইল্লা বিইযনিহ।',
        enPron: "Man dhal-ladhī yashfa'u 'indahū illā bi-idhnih.",
        bnMean: 'কে আছে, যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে?',
        enMean: 'Who is it that can intercede with Him except by His permission?',
      },
      {
        ar: 'يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ',
        bnPron: 'ইয়া’লামু মা বাইনা আইদীহিম ওয়া মা খালফাহুম।',
        enPron: "Ya'lamu mā bayna aydīhim wa mā khalfahum.",
        bnMean: 'তাদের সামনে ও পেছনে যা কিছু আছে, তিনি সবই জানেন।',
        enMean: 'He knows what is before them and what will be after them,',
      },
      {
        ar: 'وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ',
        bnPron: 'ওয়া লা ইউহীতূনা বিশাইয়িম মিন ইলমিহী ইল্লা বিমা শা-আ।',
        enPron: "Wa lā yuḥīṭūna bi-shay'im min 'ilmihī illā bimā shā'.",
        bnMean: 'তিনি যতটুকু চান, তা ছাড়া তাঁর জ্ঞানের কিছুই তারা আয়ত্ত করতে পারে না।',
        enMean: 'and they encompass nothing of His knowledge except what He wills.',
      },
      {
        ar: 'وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ',
        bnPron: 'ওয়াসিআ কুরসিয়্যুহুস সামাওয়াতি ওয়াল আরদ।',
        enPron: "Wasi'a kursiyyuhus-samāwāti wal-arḍ.",
        bnMean: 'তাঁর কুরসি আকাশ ও পৃথিবী পরিব্যাপ্ত।',
        enMean: 'His Kursi extends over the heavens and the earth,',
      },
      {
        ar: 'وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        bnPron: 'ওয়া লা ইয়াঊদুহূ হিফযুহুমা, ওয়া হুওয়াল আলিয়্যুল আযীম।',
        enPron: "Wa lā ya'ūduhū ḥifẓuhumā, wa huwal-'aliyyul-'aẓīm.",
        bnMean: 'এ দুটির রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। তিনি সর্বোচ্চ, মহান।',
        enMean: 'and their preservation does not tire Him. He is the Most High, the Most Great.',
      },
    ],
  },
];

/** Summary table for the Ruku & Sujood steps */
export const rukuSujoodTable = [
  { pos: 'Ruku', posBn: 'রুকু', rec: rukuTasbih },
  { pos: 'Rising from Ruku', posBn: 'রুকু থেকে ওঠা', rec: qawmaRecs[0] },
  { pos: 'Standing', posBn: 'দাঁড়ানো', rec: qawmaRecs[1] },
  { pos: 'First Sujood', posBn: 'প্রথম সিজদা', rec: sujoodTasbih },
  { pos: 'Sitting', posBn: 'মাঝখানে বসা', rec: jalsaDua },
  { pos: 'Second Sujood', posBn: 'দ্বিতীয় সিজদা', rec: sujoodTasbih },
];

/** Rakats of the daily prayers (Hanafi) */
export const rakatChart = [
  { prayer: 'Fajr', prayerBn: 'ফজর', before: '2 Sunnah', fard: 2, after: '—' },
  { prayer: 'Dhuhr', prayerBn: 'যোহর', before: '4 Sunnah', fard: 4, after: '2 Sunnah' },
  { prayer: 'Asr', prayerBn: 'আসর', before: '4 Sunnah*', fard: 4, after: '—' },
  { prayer: 'Maghrib', prayerBn: 'মাগরিব', before: '—', fard: 3, after: '2 Sunnah' },
  { prayer: 'Isha', prayerBn: 'এশা', before: '4 Sunnah*', fard: 4, after: '2 Sunnah + 3 Witr' },
  { prayer: "Jumu'ah", prayerBn: 'জুমা', before: '4 Sunnah', fard: 2, after: '4 Sunnah (+ 2)' },
];

export const checklist = [
  {
    group: 'First & Second Rakat',
    groupBn: 'প্রথম ও দ্বিতীয় রাকাত',
    items: [
      { id: 'c-takbir', en: 'Takbir', bn: 'তাকবির', step: 'takbir' },
      { id: 'c-sana', en: 'Sana', bn: 'সানা', step: 'sana' },
      { id: 'c-taawwudh', en: "Ta'awwudh", bn: 'আউজুবিল্লাহ', step: 'taawwudh' },
      { id: 'c-tasmiyah', en: 'Tasmiyah', bn: 'বিসমিল্লাহ', step: 'tasmiyah' },
      { id: 'c-fatiha', en: 'Surah Al-Fatihah', bn: 'সূরা ফাতিহা', step: 'fatiha' },
      { id: 'c-ruku', en: 'Ruku Tasbih', bn: 'রুকুর তাসবিহ', step: 'ruku' },
      { id: 'c-qawma', en: 'Rising from Ruku', bn: 'কওমা', step: 'qawma' },
      { id: 'c-sujood', en: 'Sujood Tasbih', bn: 'সিজদার তাসবিহ', step: 'sujood-1' },
      { id: 'c-jalsa', en: 'Dua between Sujood', bn: 'দুই সিজদার মাঝের দোয়া', step: 'jalsa' },
    ],
  },
  {
    group: '3 & 4 Rakat · Witr',
    groupBn: '৩ ও ৪ রাকাত · বিতর',
    items: [
      { id: 'c-qaida', en: 'First Sitting (Tashahhud only)', bn: 'প্রথম বৈঠক', step: 'qaida-ula' },
      { id: 'c-fatiha-34', en: 'Al-Fatihah in 3rd & 4th rakat', bn: '৩য় ও ৪র্থ রাকাতে ফাতিহা', step: 'fatiha-34' },
      { id: 'c-qunut', en: 'Dua Qunut', bn: 'দোয়া কুনুত', step: 'qunut' },
    ],
  },
  {
    group: 'Final Sitting',
    groupBn: 'শেষ বৈঠক',
    items: [
      { id: 'c-tashahhud', en: 'Tashahhud', bn: 'তাশাহহুদ', step: 'tashahhud' },
      { id: 'c-durood', en: 'Durood Ibrahim', bn: 'দরুদে ইব্রাহিম', step: 'durood' },
      { id: 'c-dua', en: 'Dua Masura', bn: 'দোয়া মাসুরা', step: 'dua-masura' },
      { id: 'c-taslim', en: 'Taslim', bn: 'সালাম', step: 'taslim' },
    ],
  },
  {
    group: 'Short Surahs',
    groupBn: 'ছোট সূরা',
    items: surahs.map((s) => ({ id: `c-s-${s.id}`, en: s.name, bn: s.nameBn, step: `surah-${s.id}` })),
  },
  {
    group: 'After Salah',
    groupBn: 'নামাজের পর',
    items: [
      { id: 'c-istighfar', en: 'Istighfar and Dua', bn: 'ইস্তিগফার ও দোয়া', step: 'istighfar' },
      { id: 'c-tasbih', en: 'Tasbih', bn: 'তাসবিহ', step: 'tasbih' },
      { id: 'c-kursi', en: 'Ayatul Kursi', bn: 'আয়াতুল কুরসি', step: 'ayatul-kursi' },
    ],
  },
];

/** Display layers the user can toggle */
export const layers = [
  { key: 'ar', label: 'Arabic', labelBn: 'মূল আরবি' },
  { key: 'bnPron', label: 'Bangla pronunciation', labelBn: 'বাংলা উচ্চারণ' },
  { key: 'enPron', label: 'English pronunciation', labelBn: 'ইংরেজি উচ্চারণ' },
  { key: 'bnMean', label: 'Bangla meaning', labelBn: 'বাংলা অর্থ' },
  { key: 'enMean', label: 'English meaning', labelBn: 'ইংরেজি অর্থ' },
] as const;

export type TLayerKey = (typeof layers)[number]['key'];

/** Checklist id for a card (step id or `surah-<id>`), if it has one */
export const checkIdFor = (target: string) =>
  checklist.flatMap((g) => g.items).find((it) => it.step === target)?.id;

const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const toBn = (n: number) =>
  String(n)
    .split('')
    .map((d) => bnDigits[Number(d)] ?? d)
    .join('');

/** Very small markdown: **bold** only, escaped */
export const mini = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
