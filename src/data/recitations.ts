import type { TRecitation } from "@/types/content";
import { t } from "@/lib/i18n";

export const bismillah: TRecitation = {
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    audio: "opening/bismillah",
    bnPron: "বিসমিল্লাহির রাহমানির রাহীম।",
    enPron: "Bismillāhir-raḥmānir-raḥīm.",
    bnMean: "পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে।",
    enMean: "In the name of Allah, the Most Compassionate, the Most Merciful.",
};

export const fatiha: TRecitation[] = [
    {
        ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        audio: "surahs/al-fatihah/ayah-2",
        bnPron: "আলহামদু লিল্লাহি রাব্বিল আলামীন।",
        enPron: "Al-ḥamdu lillāhi rabbil-'ālamīn.",
        bnMean: "সকল প্রশংসা আল্লাহর, যিনি সকল জগতের প্রতিপালক।",
        enMean: "All praise is for Allah, Lord of all worlds.",
    },
    {
        ar: "الرَّحْمَٰنِ الرَّحِيمِ",
        audio: "surahs/al-fatihah/ayah-3",
        bnPron: "আর রাহমানির রাহীম।",
        enPron: "Ar-raḥmānir-raḥīm.",
        bnMean: "পরম করুণাময়, অসীম দয়ালু।",
        enMean: "The Most Compassionate, the Most Merciful.",
    },
    {
        ar: "مَالِكِ يَوْمِ الدِّينِ",
        audio: "surahs/al-fatihah/ayah-4",
        bnPron: "মালিকি ইয়াওমিদ্দীন।",
        enPron: "Māliki yawmid-dīn.",
        bnMean: "বিচার দিবসের মালিক।",
        enMean: "Master of the Day of Judgment.",
    },
    {
        ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        audio: "surahs/al-fatihah/ayah-5",
        bnPron: "ইয়্যাকা না’বুদু ওয়া ইয়্যাকা নাসতাঈন।",
        enPron: "Iyyāka na'budu wa iyyāka nasta'īn.",
        bnMean: "আমরা শুধু আপনারই ইবাদত করি এবং শুধু আপনারই সাহায্য চাই।",
        enMean: "You alone we worship, and You alone we ask for help.",
    },
    {
        ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        audio: "surahs/al-fatihah/ayah-6",
        bnPron: "ইহদিনাস সিরাতাল মুস্তাকীম।",
        enPron: "Ihdinaṣ-ṣirāṭal-mustaqīm.",
        bnMean: "আমাদের সরল পথ দেখান।",
        enMean: "Guide us to the straight path.",
    },
    {
        ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",
        audio: "surahs/al-fatihah/ayah-7-part-1",
        bnPron: "সিরাতাল্লাযীনা আনআমতা আলাইহিম।",
        enPron: "Ṣirāṭal-ladhīna an'amta 'alayhim.",
        bnMean: "তাদের পথ, যাদের প্রতি আপনি অনুগ্রহ করেছেন।",
        enMean: "The path of those You have blessed.",
    },
    {
        ar: "غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        audio: "surahs/al-fatihah/ayah-7-part-2",
        bnPron: "গাইরিল মাগদূবি আলাইহিম ওয়ালাদ্দাল্লীন।",
        enPron: "Ghayril-maghḍūbi 'alayhim wa laḍ-ḍāllīn.",
        bnMean: "তাদের পথ নয়, যারা আপনার ক্রোধের পাত্র হয়েছে কিংবা পথভ্রষ্ট হয়েছে।",
        enMean: "Not those who have incurred anger, nor those who have gone astray.",
    },
    {
        lead: t("Then say:"),
        ar: "آمِين",
        audio: "surahs/al-fatihah/ameen",
        bnPron: "আমীন।",
        enPron: "Āmīn.",
        bnMean: "হে আল্লাহ, কবুল করুন।",
        enMean: "O Allah, accept our supplication.",
    },
];

export const rukuTasbih: TRecitation = {
    ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    audio: "ruku/subhana-rabbiyal-azim",
    bnPron: "সুবহানা রাব্বিয়াল আযীম।",
    enPron: "Subḥāna rabbiyal-'aẓīm.",
    bnMean: "আমার মহান প্রতিপালক পবিত্র।",
    enMean: "Glory be to my Lord, the Magnificent.",
    repeat: 3,
};

export const sujoodTasbih: TRecitation = {
    ar: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
    audio: "sujood/subhana-rabbiyal-ala",
    bnPron: "সুবহানা রাব্বিয়াল আ’লা।",
    enPron: "Subḥāna rabbiyal-a'lā.",
    bnMean: "আমার সর্বোচ্চ প্রতিপালক পবিত্র।",
    enMean: "Glory be to my Lord, the Most High.",
    repeat: 3,
};

export const qawmaRecs: TRecitation[] = [
    {
        lead: t("While rising, say:"),
        followerSkips: true,
        ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
        audio: "ruku/sami-allahu-liman-hamidah",
        bnPron: "সামিআল্লাহু লিমান হামিদাহ।",
        enPron: "Sami'allāhu liman ḥamidah.",
        bnMean: "যে আল্লাহর প্রশংসা করে, আল্লাহ তার প্রশংসা শোনেন।",
        enMean: "Allah hears those who praise Him.",
    },
    {
        lead: t("After standing straight, say:"),
        ar: "رَبَّنَا لَكَ الْحَمْدُ",
        audio: "ruku/rabbana-lakal-hamd",
        bnPron: "রাব্বানা লাকাল হামদ।",
        enPron: "Rabbanā lakal-ḥamd.",
        bnMean: "হে আমাদের প্রতিপালক, সকল প্রশংসা আপনার।",
        enMean: "Our Lord, all praise belongs to You.",
    },
];

export const jalsaDua: TRecitation = {
    lead: t("You may recite:"),
    ar: "رَبِّ اغْفِرْ لِي",
    audio: "sujood/rabbighfir-li",
    bnPron: "রাব্বিগফির লী।",
    enPron: "Rabbighfir lī.",
    bnMean: "হে আমার প্রতিপালক, আমাকে ক্ষমা করুন।",
    enMean: "My Lord, forgive me.",
};

export const tashahhud: TRecitation = {
    ar: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    audio: "final-sitting/tashahhud",
    bnPron: "আত্তাহিয়্যাতু লিল্লাহি ওয়াস সালাওয়াতু ওয়াত তায়্যিবাত।\nআসসালামু আলাইকা আইয়্যুহান নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ।\nআসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন।\nআশহাদু আল্লা ইলাহা ইল্লাল্লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহূ ওয়া রাসূলুহ।",
    enPron: "At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt.\nAs-salāmu 'alayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh.\nAs-salāmu 'alaynā wa 'alā 'ibādillāhiṣ-ṣāliḥīn.\nAsh-hadu al-lā ilāha illallāhu wa ash-hadu anna Muḥammadan 'abduhū wa rasūluh.",
    bnMean: "সকল সম্মান, ইবাদত ও পবিত্র বিষয় আল্লাহর জন্য। হে নবী, আপনার ওপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক। আমাদের ওপর এবং আল্লাহর নেক বান্দাদের ওপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে, আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ (সা.) তাঁর বান্দা ও রাসূল।",
    enMean: "All greetings, prayers and good things belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no deity except Allah, and I bear witness that Muhammad is His servant and Messenger.",
};

export const kawthar: TRecitation[] = [
    {
        ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
        audio: "surahs/al-kawthar/ayah-1",
        bnPron: "ইন্না আ’তাইনাকাল কাওসার।",
        enPron: "Innā a'ṭaynākal-kawthar.",
        bnMean: "নিশ্চয়ই আমি আপনাকে কাওসার দান করেছি।",
        enMean: "Indeed, We have granted you Al-Kawthar (abundant goodness).",
    },
    {
        ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        audio: "surahs/al-kawthar/ayah-2",
        bnPron: "ফাসাল্লি লিরাব্বিকা ওয়ানহার।",
        enPron: "Faṣalli lirabbika wanḥar.",
        bnMean: "অতএব আপনার প্রতিপালকের উদ্দেশ্যে নামাজ পড়ুন এবং কুরবানি করুন।",
        enMean: "So pray to your Lord and sacrifice.",
    },
    {
        ar: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
        audio: "surahs/al-kawthar/ayah-3",
        bnPron: "ইন্না শানিআকা হুওয়াল আবতার।",
        enPron: "Inna shāni'aka huwal-abtar.",
        bnMean: "নিশ্চয়ই আপনার বিদ্বেষীই নির্বংশ।",
        enMean: "Indeed, your enemy is the one cut off.",
    },
];

export const ikhlas: TRecitation[] = [
    {
        ar: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        audio: "surahs/al-ikhlas/ayah-1",
        bnPron: "কুল হুওয়াল্লাহু আহাদ।",
        enPron: "Qul huwallāhu aḥad.",
        bnMean: "বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়।",
        enMean: "Say: He is Allah, the One.",
    },
    {
        ar: "اللَّهُ الصَّمَدُ",
        audio: "surahs/al-ikhlas/ayah-2",
        bnPron: "আল্লাহুস সামাদ।",
        enPron: "Allāhuṣ-ṣamad.",
        bnMean: "আল্লাহ অমুখাপেক্ষী, সকলেই তাঁর মুখাপেক্ষী।",
        enMean: "Allah, the Eternal Refuge, upon whom all depend.",
    },
    {
        ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        audio: "surahs/al-ikhlas/ayah-3",
        bnPron: "লাম ইয়ালিদ ওয়া লাম ইউলাদ।",
        enPron: "Lam yalid wa lam yūlad.",
        bnMean: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি।",
        enMean: "He neither begets nor is born.",
    },
    {
        ar: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        audio: "surahs/al-ikhlas/ayah-4",
        bnPron: "ওয়া লাম ইয়াকুল্লাহূ কুফুওয়ান আহাদ।",
        enPron: "Wa lam yakul-lahū kufuwan aḥad.",
        bnMean: "এবং তাঁর সমতুল্য কেউ নেই।",
        enMean: "And there is none comparable to Him.",
    },
];
