export interface Recitation {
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

export interface Step {
  id: string;
  num: number;
  rakat: 1 | 2;
  title: string;
  titleBn: string;
  /** Plain-language instructions shown above the recitations */
  intro?: string[];
  recitations?: Recitation[];
  /** Text shown after the recitations */
  outro?: string[];
  /** Ids of steps whose recitations can be expanded inline (for "repeat" steps) */
  repeatFrom?: string[];
  /** Summary table (used for step 15) */
  table?: boolean;
}

export const bismillah: Recitation = {
  ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bnPron: 'বিসমিল্লাহির রাহমানির রাহীম।',
  enPron: 'Bismillāhir-raḥmānir-raḥīm.',
  bnMean: 'পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে।',
  enMean: 'In the name of Allah, the Most Compassionate, the Most Merciful.',
};

const fatiha: Recitation[] = [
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

const rukuTasbih: Recitation = {
  ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
  bnPron: 'সুবহানা রাব্বিয়াল আজীম।',
  enPron: "Subḥāna rabbiyal-'aẓīm.",
  bnMean: 'আমার মহান প্রতিপালক পবিত্র।',
  enMean: 'Glory be to my Lord, the Magnificent.',
  repeat: 3,
};

const sujoodTasbih: Recitation = {
  ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
  bnPron: 'সুবহানা রাব্বিয়াল আলা।',
  enPron: "Subḥāna rabbiyal-a'lā.",
  bnMean: 'আমার সর্বোচ্চ প্রতিপালক পবিত্র।',
  enMean: 'Glory be to my Lord, the Most High.',
  repeat: 3,
};

export const steps: Step[] = [
  {
    id: 'niyyah',
    num: 1,
    rakat: 1,
    title: 'Niyyah',
    titleBn: 'নিয়ত',
    intro: [
      'Make the intention in your heart that you are praying two rakats of Salah for Allah. There is no mandatory verbal recitation for Niyyah.',
    ],
  },
  {
    id: 'takbir',
    num: 2,
    rakat: 1,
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
    rakat: 1,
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
    rakat: 1,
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
    rakat: 1,
    title: 'Tasmiyah',
    titleBn: 'বিসমিল্লাহ',
    recitations: [bismillah],
  },
  {
    id: 'fatiha',
    num: 6,
    rakat: 1,
    title: 'Surah Al-Fatihah',
    titleBn: 'সূরা আল-ফাতিহা',
    recitations: fatiha,
  },
  {
    id: 'kawthar',
    num: 7,
    rakat: 1,
    title: 'Additional Surah — Al-Kawthar',
    titleBn: 'সূরা আল-কাউসার',
    intro: [
      'You can recite another Surah from the Quran. Al-Kawthar is an example.',
      'Recite Bismillah first.',
    ],
    recitations: [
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
    ],
  },
  {
    id: 'ruku',
    num: 8,
    rakat: 1,
    title: 'Ruku',
    titleBn: 'রুকু',
    intro: ['Say **Allahu Akbar** and bow down.'],
    recitations: [rukuTasbih],
  },
  {
    id: 'qawma',
    num: 9,
    rakat: 1,
    title: 'Standing up from Ruku',
    titleBn: 'কওমা',
    recitations: [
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
    ],
  },
  {
    id: 'sujood-1',
    num: 10,
    rakat: 1,
    title: 'First Sujood',
    titleBn: 'প্রথম সিজদা',
    intro: ['Say **Allahu Akbar** and go into prostration.'],
    recitations: [sujoodTasbih],
  },
  {
    id: 'jalsa',
    num: 11,
    rakat: 1,
    title: 'Sitting between two Sujood',
    titleBn: 'জলসা',
    intro: ['Say **Allahu Akbar** and sit upright.'],
    recitations: [
      {
        lead: 'You may recite:',
        ar: 'رَبِّ اغْفِرْ لِي',
        bnPron: 'রাব্বিগফির লী।',
        enPron: 'Rabbighfir lī.',
        bnMean: 'হে আমার প্রতিপালক, আমাকে ক্ষমা করুন।',
        enMean: 'My Lord, forgive me.',
      },
    ],
  },
  {
    id: 'sujood-2',
    num: 12,
    rakat: 1,
    title: 'Second Sujood',
    titleBn: 'দ্বিতীয় সিজদা',
    intro: ['Say **Allahu Akbar** and prostrate again.'],
    recitations: [sujoodTasbih],
  },
  {
    id: 'fatiha-2',
    num: 13,
    rakat: 2,
    title: 'Bismillah and Surah Al-Fatihah',
    titleBn: 'বিসমিল্লাহ ও সূরা ফাতিহা',
    intro: [
      'Repeat Bismillah and the complete Surah Al-Fatihah as mentioned above, followed by Ameen.',
      'You do not need to repeat Sana or Ta’awwudh.',
    ],
    repeatFrom: ['tasmiyah', 'fatiha'],
  },
  {
    id: 'ikhlas',
    num: 14,
    rakat: 2,
    title: 'Additional Surah — Al-Ikhlas',
    titleBn: 'সূরা আল-ইখলাস',
    intro: ['Recite Bismillah first.'],
    recitations: [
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
    ],
  },
  {
    id: 'ruku-sujood-2',
    num: 15,
    rakat: 2,
    title: 'Ruku and Sujood',
    titleBn: 'রুকু ও সিজদা',
    intro: ['Repeat the same recitations and movements as in the first rakat:'],
    table: true,
    outro: ['After the second Sujood, say **Allahu Akbar** and remain seated.'],
  },
  {
    id: 'tashahhud',
    num: 16,
    rakat: 2,
    title: 'Tashahhud / Attahiyyatu',
    titleBn: 'তাশাহহুদ',
    recitations: [
      {
        ar: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        bnPron:
          'আত্তাহিয়্যাতু লিল্লাহি ওয়াস সালাওয়াতু ওয়াত তায়্যিবাতু।\nআসসালামু আলাইকা আইয়্যুহান নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহু।\nআসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন।\nআশহাদু আল্লা ইলাহা ইল্লাল্লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহু।',
        enPron:
          "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt.\nAs-salāmu 'alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh.\nAs-salāmu 'alaynā wa 'alā 'ibādillāhiṣ-ṣāliḥīn.\nAsh-hadu al-lā ilāha illallāhu wa ash-hadu anna Muḥammadan 'abduhū wa rasūluh.",
        bnMean:
          'সকল সম্মান, ইবাদত ও পবিত্র বিষয় আল্লাহর জন্য। হে নবী, আপনার ওপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক। আমাদের ওপর এবং আল্লাহর নেক বান্দাদের ওপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ (সা.) তাঁর বান্দা ও রাসূল।',
        enMean:
          'All greetings, prayers and good things belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no deity except Allah, and I bear witness that Muhammad is His servant and Messenger.',
      },
    ],
  },
  {
    id: 'durood',
    num: 17,
    rakat: 2,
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
    num: 18,
    rakat: 2,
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
    num: 19,
    rakat: 2,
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
];

/** Summary table for step 15 */
export const rukuSujoodTable = [
  { pos: 'Ruku', posBn: 'রুকু', rec: rukuTasbih },
  {
    pos: 'Rising from Ruku',
    posBn: 'রুকু থেকে ওঠা',
    rec: steps.find((s) => s.id === 'qawma')!.recitations![0],
  },
  {
    pos: 'Standing',
    posBn: 'দাঁড়ানো',
    rec: steps.find((s) => s.id === 'qawma')!.recitations![1],
  },
  { pos: 'First Sujood', posBn: 'প্রথম সিজদা', rec: sujoodTasbih },
  {
    pos: 'Sitting',
    posBn: 'মাঝখানে বসা',
    rec: steps.find((s) => s.id === 'jalsa')!.recitations![0],
  },
  { pos: 'Second Sujood', posBn: 'দ্বিতীয় সিজদা', rec: sujoodTasbih },
];

export const checklist = [
  {
    group: 'First Rakat',
    groupBn: 'প্রথম রাকাত',
    items: [
      { id: 'c-takbir', en: 'Takbir', bn: 'তাকবির', step: 'takbir' },
      { id: 'c-sana', en: 'Sana', bn: 'সানা', step: 'sana' },
      { id: 'c-taawwudh', en: "Ta'awwudh", bn: 'আউজুবিল্লাহ', step: 'taawwudh' },
      { id: 'c-tasmiyah', en: 'Tasmiyah', bn: 'বিসমিল্লাহ', step: 'tasmiyah' },
      { id: 'c-fatiha', en: 'Surah Al-Fatihah', bn: 'সূরা ফাতিহা', step: 'fatiha' },
      { id: 'c-ameen', en: 'Ameen', bn: 'আমীন', step: 'fatiha' },
      { id: 'c-surah-1', en: 'Additional Surah', bn: 'অন্য সূরা', step: 'kawthar' },
      { id: 'c-ruku', en: 'Ruku Tasbih', bn: 'রুকুর তাসবিহ', step: 'ruku' },
      { id: 'c-qawma', en: 'Rising from Ruku', bn: 'কওমা', step: 'qawma' },
      { id: 'c-sujood', en: 'Sujood Tasbih', bn: 'সিজদার তাসবিহ', step: 'sujood-1' },
      { id: 'c-jalsa', en: 'Dua between Sujood', bn: 'দুই সিজদার মাঝের দোয়া', step: 'jalsa' },
    ],
  },
  {
    group: 'Second Rakat',
    groupBn: 'দ্বিতীয় রাকাত',
    items: [
      { id: 'c-fatiha-2', en: 'Bismillah and Al-Fatihah', bn: 'বিসমিল্লাহ ও ফাতিহা', step: 'fatiha-2' },
      { id: 'c-surah-2', en: 'Additional Surah', bn: 'অন্য সূরা', step: 'ikhlas' },
      { id: 'c-ruku-sujood', en: 'Ruku and two Sujood', bn: 'রুকু ও দুই সিজদা', step: 'ruku-sujood-2' },
      { id: 'c-tashahhud', en: 'Tashahhud', bn: 'তাশাহহুদ', step: 'tashahhud' },
      { id: 'c-durood', en: 'Durood Ibrahim', bn: 'দরুদে ইব্রাহিম', step: 'durood' },
      { id: 'c-dua', en: 'Dua Masura', bn: 'দোয়া মাসুরা', step: 'dua-masura' },
      { id: 'c-taslim', en: 'Taslim', bn: 'সালাম', step: 'taslim' },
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

export type LayerKey = (typeof layers)[number]['key'];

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
