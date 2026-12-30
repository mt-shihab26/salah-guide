import {
    bismillah,
    fatiha,
    ikhlas,
    jalsaDua,
    kawthar,
    qawmaRecs,
    rukuTasbih,
    sujoodTasbih,
    tashahhud,
} from "@/data/recitations";

import type { TSection, TStep } from "@/types/salah";

import { t } from "@/lib/i18n";

import { postures } from "@/data/postures";

export const sections: TSection[] = [
    { id: "r1", badge: "1", title: t("First Rakat") },
    {
        id: "r2",
        badge: "2",
        title: t("Second Rakat"),
    },
    {
        id: "r34",
        badge: "3·4",
        title: t("Third & Fourth Rakat"),
        intro: t(
            "Only for 3-rakat prayers (Maghrib, Witr) and 4-rakat prayers (Dhuhr, Asr, Isha and 4-rakat Sunnah). Praying 2 rakat? Skip to the Final Sitting.",
        ),
    },
    {
        id: "final",
        badge: "۞",
        title: t("Final Sitting"),
        intro: t(
            "Every Salah ends with this sitting — after the 2nd rakat in a 2-rakat prayer, after the 3rd in a 3-rakat prayer, and after the 4th in a 4-rakat prayer.",
        ),
    },
    {
        id: "after",
        badge: "۞",
        title: t("After Salah"),
        intro: t(
            "These are not part of the Salah itself. They are Sunnah to recite after the Salam, especially after the Fard prayers. After Dhuhr, Maghrib and Isha, Hanafis usually keep them short, pray the Sunnah, and then recite the rest.",
        ),
    },
];

export const steps: TStep[] = [
    {
        id: "niyyah",
        imamNote: t("Also intend to follow the imam."),
        posture: "standing-sides",
        num: 1,
        section: "r1",
        title: t("Niyyah"),
        intro: [
            t(
                "Make the intention in your heart for the specific Salah you are praying — for example, “two rakats Fard of Fajr for Allah”. There is no mandatory verbal recitation for Niyyah.",
            ),
        ],
    },
    {
        id: "takbir",
        genderNotes: [postures.takbir],
        posture: "takbir",
        num: 2,
        section: "r1",
        title: t("Takbir"),
        intro: [
            t("Raise your hands, say **Allahu Akbar** to begin the prayer, then fold your hands."),
        ],
        recitations: [
            {
                ar: "اللَّهُ أَكْبَرُ",
                bnPron: "আল্লাহু আকবার।",
                enPron: "Allāhu Akbar.",
                bnMean: "আল্লাহ সর্বশ্রেষ্ঠ।",
                enMean: "Allah is the Greatest.",
            },
        ],
    },
    {
        id: "sana",
        genderNotes: [postures.standing],
        imamNote: t("If the imam has already started reciting, skip Sana and listen."),
        posture: "standing",
        num: 3,
        section: "r1",
        title: t("Sana"),
        recitations: [
            {
                ar: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
                bnPron: "সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, ওয়া তাবারাকাসমুকা, ওয়া তাআলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুক।",
                enPron: "Subḥānaka Allāhumma wa biḥamdika, wa tabārakasmuka, wa ta'ālā jadduka, wa lā ilāha ghayruk.",
                bnMean: "হে আল্লাহ! আপনি পবিত্র, সকল প্রশংসা আপনার। আপনার নাম বরকতময়, আপনার মর্যাদা সর্বোচ্চ এবং আপনি ছাড়া কোনো উপাস্য নেই।",
                enMean: "Glory and praise be to You, O Allah. Blessed is Your name, exalted is Your majesty, and there is no deity besides You.",
            },
        ],
    },
    {
        id: "taawwudh",
        imamNote: t(
            "Stay silent and listen. Do not recite Ta'awwudh, Bismillah, Al-Fatihah or the additional Surah in any rakat; the imam's recitation is enough for you.",
        ),
        posture: "standing",
        num: 4,
        section: "r1",
        title: t("Ta'awwudh"),
        recitations: [
            {
                ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
                bnPron: "আউযু বিল্লাহি মিনাশ শাইতানির রাজীম।",
                enPron: "A'ūdhu billāhi minash-shayṭānir-rajīm.",
                bnMean: "বিতাড়িত শয়তান থেকে আমি আল্লাহর আশ্রয় প্রার্থনা করছি।",
                enMean: "I seek refuge in Allah from Satan, the accursed.",
            },
        ],
    },
    {
        id: "tasmiyah",
        posture: "standing",
        num: 5,
        section: "r1",
        title: t("Tasmiyah"),
        recitations: [bismillah],
    },
    {
        id: "fatiha",
        imamNote: t(
            "Stay silent and listen. When the imam finishes Al-Fatihah aloud, say Ameen quietly. The hadith that there is no prayer without Al-Fatihah applies, in the Hanafi view, to the imam and to someone praying alone.",
        ),
        posture: "standing",
        num: 6,
        section: "r1",
        title: t("Surah Al-Fatihah"),
        recitations: fatiha,
    },
    {
        id: "kawthar",
        posture: "standing",
        num: 7,
        section: "r1",
        title: t("Additional Surah — Al-Kawthar"),
        tocTitle: t("Additional Surah"),
        intro: [
            t(
                "Recite any Surah from the Quran, or at least three short verses, or one long verse of the same length. Al-Kawthar is an example.",
            ),
            t("Recite Bismillah first."),
        ],
        bismillahPeek: true,
        recitations: kawthar,
        check: "c-s-kawthar-s",
        branches: [{ label: t("More Surahs to choose from"), href: "/surahs" }],
    },
    {
        id: "ruku",
        genderNotes: [postures.ruku],
        posture: "ruku",
        num: 8,
        section: "r1",
        title: t("Ruku"),
        intro: [t("Say **Allahu Akbar** and bow down.")],
        recitations: [rukuTasbih],
    },
    {
        id: "qawma",
        imamNote: t(
            "The imam says **Sami'allahu liman hamidah**. You say only **Rabbana lakal hamd**.",
        ),
        posture: "standing-sides",
        num: 9,
        section: "r1",
        title: t("Standing up from Ruku"),
        tocTitle: t("Rising from Ruku"),
        intro: [t("Rise from Ruku and stand up straight with your hands at your sides.")],
        recitations: qawmaRecs,
    },
    {
        id: "sujood-1",
        genderNotes: [postures.sujood],
        posture: "sujood",
        num: 10,
        section: "r1",
        title: t("First Sujood"),
        intro: [
            t(
                "Say **Allahu Akbar** and go into prostration. Place your forehead and nose, both hands, both knees and both feet on the ground.",
            ),
        ],
        recitations: [sujoodTasbih],
    },
    {
        id: "jalsa",
        genderNotes: [postures.sitting],
        posture: "sitting",
        num: 11,
        section: "r1",
        title: t("Sitting between two Sujood"),
        tocTitle: t("Sitting (Jalsa)"),
        intro: [t("Say **Allahu Akbar** and sit upright.")],
        recitations: [jalsaDua],
    },
    {
        id: "sujood-2",
        genderNotes: [postures.sujood],
        posture: "sujood",
        num: 12,
        section: "r1",
        title: t("Second Sujood"),
        intro: [t("Say **Allahu Akbar** and prostrate again.")],
        recitations: [sujoodTasbih],
        outro: [t("Then say **Allahu Akbar** and stand up for the second rakat.")],
    },
    {
        id: "fatiha-2",
        posture: "standing",
        num: 13,
        section: "r2",
        title: t("Bismillah and Surah Al-Fatihah"),
        tocTitle: t("Al-Fatihah"),
        intro: [
            t(
                "Repeat Bismillah and the complete Surah Al-Fatihah as mentioned above, followed by Ameen.",
            ),
            t("You do not need to repeat Sana or Ta'awwudh."),
        ],
        repeatFrom: ["tasmiyah", "fatiha"],
    },
    {
        id: "ikhlas",
        posture: "standing",
        num: 14,
        section: "r2",
        title: t("Additional Surah — Al-Ikhlas"),
        tocTitle: t("Additional Surah"),
        intro: [
            t(
                "Recite a different Surah from the first rakat, one that comes later in the Quran. Al-Ikhlas is an example.",
            ),
            t("Recite Bismillah first."),
        ],
        bismillahPeek: true,
        recitations: ikhlas,
        check: "c-s-ikhlas-s",
        branches: [{ label: t("More Surahs to choose from"), href: "/surahs" }],
    },
    {
        id: "ruku-sujood-2",
        genderNotes: [postures.ruku, postures.sujood],
        imamNote: t(
            "The imam says **Sami'allahu liman hamidah**. You say only **Rabbana lakal hamd**.",
        ),
        num: 15,
        section: "r2",
        title: t("Ruku and Sujood"),
        intro: [
            t("Say **Allahu Akbar** each time you change position, except when rising from Ruku."),
            t("Repeat the same recitations and movements as in the first rakat:"),
        ],
        table: true,
        outro: [t("After the second Sujood, say **Allahu Akbar** and sit down.")],
        branchesIntro: t("Where you go next depends on your prayer:"),
        branches: [
            {
                label: t("2-rakat prayer → Final Sitting"),
                href: "#tashahhud",
            },
            {
                label: t("3 or 4 rakat → First Sitting"),
                href: "#qaida-ula",
            },
        ],
    },
    {
        id: "qaida-ula",
        genderNotes: [postures.sitting],
        posture: "sitting",
        num: 16,
        section: "r2",
        title: t("First Sitting — Tashahhud only"),
        tocTitle: t("First Sitting"),
        applies: t("3 & 4 rakat only"),
        intro: [
            t(
                "In a 3- or 4-rakat prayer, sit after the second rakat and recite **only the Tashahhud**, up to “…abduhu wa rasuluh”.",
            ),
            t(
                "In “ash-hadu al-la ilaha illallah”, raise your right index finger at “la ilaha” and lower it at “illallah”.",
            ),
        ],
        kindNotes: {
            other: t(
                "**Non-emphasised 4-rakat Sunnah (before Asr and Isha) and Nafl:** it is better to also recite Durood Ibrahim and Dua Masura here, and to begin the 3rd rakat with Sana and Ta'awwudh. Reciting only the Tashahhud is also valid.",
            ),
        },
        recitations: [tashahhud],
        outro: [t("Then say **Allahu Akbar** and stand up for the third rakat.")],
    },
    {
        id: "fatiha-34",
        posture: "standing",
        num: 17,
        section: "r34",
        title: t("Bismillah and Surah Al-Fatihah"),
        tocTitle: t("Al-Fatihah"),
        intro: [t("Recite Bismillah and Surah Al-Fatihah, followed by Ameen.")],
        kindNotes: {
            fard: t(
                "**Fard prayers:** Al-Fatihah only — no additional Surah in the 3rd and 4th rakat.",
            ),
            other: t(
                "**Sunnah, Nafl and Witr:** recite an additional Surah after Al-Fatihah, as in the first two rakats.",
            ),
        },
        repeatFrom: ["tasmiyah", "fatiha"],
        branches: [{ label: t("Choose a Surah"), href: "/surahs" }],
    },
    {
        id: "qunut",
        genderNotes: [postures.takbir],
        posture: "takbir",
        num: 18,
        section: "r34",
        title: t("Dua Qunut"),
        applies: t("Witr only — 3rd rakat"),
        intro: [
            t(
                "In the 3rd rakat of Witr, after Al-Fatihah and an additional Surah, say **Allahu Akbar** while raising your hands, fold them again, and recite Dua Qunut. Then go into Ruku.",
            ),
        ],
        recitations: [
            {
                ar: "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ وَنَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ",
                bnPron: "আল্লাহুম্মা ইন্না নাসতাঈনুকা ওয়া নাসতাগফিরুকা ওয়া নু’মিনু বিকা ওয়া নাতাওয়াক্কালু আলাইকা ওয়া নুসনী আলাইকাল খাইর, ওয়া নাশকুরুকা ওয়া লা নাকফুরুকা, ওয়া নাখলাউ ওয়া নাতরুকু মাই ইয়াফজুরুক।",
                enPron: "Allāhumma innā nasta'īnuka wa nastaghfiruka wa nu'minu bika wa natawakkalu 'alayka wa nuthnī 'alaykal-khayr, wa nashkuruka wa lā nakfuruk, wa nakhla'u wa natruku may-yafjuruk.",
                bnMean: "হে আল্লাহ, আমরা আপনার কাছে সাহায্য চাই, ক্ষমা চাই, আপনার প্রতি ঈমান আনি, আপনার ওপর ভরসা করি এবং উত্তমভাবে আপনার প্রশংসা করি। আমরা আপনার কৃতজ্ঞতা প্রকাশ করি, অকৃতজ্ঞ হই না, এবং যে আপনার অবাধ্য হয় তাকে আমরা ত্যাগ করি ও পরিহার করি।",
                enMean: "O Allah, we seek Your help and Your forgiveness, we believe in You and rely on You, and we praise You in the best way. We thank You and are not ungrateful to You, and we cast off and abandon whoever disobeys You.",
            },
            {
                ar: "اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَىٰ وَنَحْفِدُ وَنَرْجُو رَحْمَتَكَ وَنَخْشَىٰ عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ",
                bnPron: "আল্লাহুম্মা ইয়্যাকা না’বুদু ওয়া লাকা নুসাল্লী ওয়া নাসজুদু ওয়া ইলাইকা নাসআ ওয়া নাহফিদু, ওয়া নারজূ রাহমাতাকা ওয়া নাখশা আযাবাকা, ইন্না আযাবাকা বিল কুফফারি মুলহিক।",
                enPron: "Allāhumma iyyāka na'budu wa laka nuṣallī wa nasjudu wa ilayka nas'ā wa naḥfidu, wa narjū raḥmataka wa nakhshā 'adhābak, inna 'adhābaka bil-kuffāri mulḥiq.",
                bnMean: "হে আল্লাহ, আমরা শুধু আপনারই ইবাদত করি, আপনার জন্যই নামাজ পড়ি ও সিজদা করি, আপনার দিকেই ছুটে যাই ও দ্রুত অগ্রসর হই। আমরা আপনার রহমতের আশা করি এবং আপনার শাস্তিকে ভয় করি। নিশ্চয়ই আপনার শাস্তি কাফিরদের ওপর আপতিত হবে।",
                enMean: "O Allah, You alone we worship, to You we pray and prostrate, and towards You we strive and hasten. We hope for Your mercy and fear Your punishment. Indeed, Your punishment will overtake the disbelievers.",
            },
        ],
    },
    {
        id: "ruku-sujood-34",
        genderNotes: [postures.ruku, postures.sujood],
        imamNote: t(
            "The imam says **Sami'allahu liman hamidah**. You say only **Rabbana lakal hamd**.",
        ),
        num: 19,
        section: "r34",
        title: t("Ruku and Sujood"),
        intro: [
            t("Say **Allahu Akbar** each time you change position, except when rising from Ruku."),
            t("Repeat the same recitations and movements as in the first rakat:"),
        ],
        table: true,
        outro: [
            t(
                "After the second Sujood, say **Allahu Akbar**. Stand up if you have another rakat to pray, or sit down if this was your last.",
            ),
        ],
        branchesIntro: t("Where you go next depends on your prayer:"),
        branches: [
            {
                label: t("End of 3rd rakat (Maghrib, Witr) → Final Sitting"),
                href: "#tashahhud",
            },
            {
                label: t("End of 3rd rakat of 4 → stand, repeat steps 17 & 19"),
                href: "#fatiha-34",
            },
            {
                label: t("End of 4th rakat → Final Sitting"),
                href: "#tashahhud",
            },
        ],
    },
    {
        id: "tashahhud",
        genderNotes: [postures.sitting],
        posture: "sitting",
        num: 20,
        section: "final",
        title: t("Tashahhud / Attahiyyatu"),
        tocTitle: t("Tashahhud"),
        intro: [
            t(
                "In “ash-hadu al-la ilaha illallah”, raise your right index finger at “la ilaha” and lower it at “illallah”.",
            ),
        ],
        recitations: [tashahhud],
    },
    {
        id: "durood",
        posture: "sitting",
        num: 21,
        section: "final",
        title: t("Durood Ibrahim"),
        recitations: [
            {
                ar: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
                bnPron: "আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিন ওয়া আলা আ-লি মুহাম্মাদ, কামা সাল্লাইতা আলা ইব্রাহীমা ওয়া আলা আ-লি ইব্রাহীম, ইন্নাকা হামীদুম মাজীদ।",
                enPron: "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallayta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
                bnMean: "হে আল্লাহ, মুহাম্মদ (সা.) ও তাঁর পরিবারবর্গের ওপর রহমত বর্ষণ করুন, যেমন আপনি ইবরাহিম (আ.) ও তাঁর পরিবারবর্গের ওপর রহমত বর্ষণ করেছেন। নিশ্চয়ই আপনি প্রশংসিত ও মহিমান্বিত।",
                enMean: "O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.",
            },
            {
                ar: "اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
                bnPron: "আল্লাহুম্মা বারিক আলা মুহাম্মাদিন ওয়া আলা আ-লি মুহাম্মাদ, কামা বারাকতা আলা ইব্রাহীমা ওয়া আলা আ-লি ইব্রাহীম, ইন্নাকা হামীদুম মাজীদ।",
                enPron: "Allāhumma bārik 'alā Muḥammadin wa 'alā āli Muḥammad, kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
                bnMean: "হে আল্লাহ, মুহাম্মদ (সা.) ও তাঁর পরিবারবর্গের ওপর বরকত দান করুন, যেমন আপনি ইবরাহিম (আ.) ও তাঁর পরিবারবর্গের ওপর বরকত দান করেছেন। নিশ্চয়ই আপনি প্রশংসিত ও মহিমান্বিত।",
                enMean: "O Allah, grant blessings to Muhammad and the family of Muhammad, as You granted blessings to Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.",
            },
        ],
    },
    {
        id: "dua-masura",
        posture: "sitting",
        num: 22,
        section: "final",
        title: t("Dua Masura"),
        recitations: [
            {
                ar: "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
                bnPron: "আল্লাহুম্মা ইন্নী যালামতু নাফসী যুলমান কাসীরা, ওয়া লা ইয়াগফিরুয যুনূবা ইল্লা আনতা, ফাগফির লী মাগফিরাতাম মিন ইনদিকা, ওয়ারহামনী, ইন্নাকা আনতাল গাফূরুর রাহীম।",
                enPron: "Allāhumma innī ẓalamtu nafsī ẓulman kathīrā, wa lā yaghfirudh-dhunūba illā anta, faghfir lī maghfiratam min 'indika, warḥamnī, innaka antal-ghafūrur-raḥīm.",
                bnMean: "হে আল্লাহ, আমি নিজের প্রতি অনেক জুলুম করেছি। আপনি ছাড়া কেউ পাপ ক্ষমা করতে পারে না। অতএব আপনার পক্ষ থেকে আমাকে ক্ষমা করুন এবং আমার প্রতি দয়া করুন। নিশ্চয়ই আপনি পরম ক্ষমাশীল, অসীম দয়ালু।",
                enMean: "O Allah, I have greatly wronged myself, and none forgives sins except You. So grant me forgiveness from Yourself and have mercy upon me. Indeed, You are the Most Forgiving, the Most Merciful.",
            },
        ],
    },
    {
        id: "taslim",
        posture: "salam",
        num: 23,
        section: "final",
        title: t("Taslim (Salam)"),
        tocTitle: t("Taslim"),
        recitations: [
            {
                lead: t("Turn your head to the right and say:"),
                ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
                bnPron: "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।",
                enPron: "As-salāmu 'alaykum wa raḥmatullāh.",
                bnMean: "আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।",
                enMean: "Peace and the mercy of Allah be upon you.",
            },
        ],
        outro: [t("Then turn your head to the left and repeat the same recitation.")],
    },
    {
        id: "istighfar",
        posture: "sitting",
        num: 24,
        section: "after",
        title: t("Istighfar and Dua"),
        tocTitle: t("Istighfar"),
        applies: t("Recommended"),
        recitations: [
            {
                ar: "أَسْتَغْفِرُ اللَّهَ",
                bnPron: "আসতাগফিরুল্লাহ।",
                enPron: "Astaghfirullāh.",
                bnMean: "আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।",
                enMean: "I seek the forgiveness of Allah.",
                repeat: 3,
            },
            {
                lead: t("Then say:"),
                ar: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
                bnPron: "আল্লাহুম্মা আনতাস সালাম, ওয়া মিনকাস সালাম, তাবারাকতা ইয়া যাল জালালি ওয়াল ইকরাম।",
                enPron: "Allāhumma antas-salām, wa minkas-salām, tabārakta yā dhal-jalāli wal-ikrām.",
                bnMean: "হে আল্লাহ, আপনিই শান্তি, আর আপনার কাছ থেকেই শান্তি আসে। আপনি বরকতময়, হে মহিমা ও সম্মানের অধিকারী।",
                enMean: "O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honour.",
            },
        ],
    },
    {
        id: "tasbih",
        posture: "sitting",
        num: 25,
        section: "after",
        title: t("Tasbih (Tasbih-e-Fatimi)"),
        tocTitle: t("Tasbih"),
        applies: t("Recommended"),
        recitations: [
            {
                ar: "سُبْحَانَ اللَّهِ",
                bnPron: "সুবহানাল্লাহ।",
                enPron: "Subḥānallāh.",
                bnMean: "আল্লাহ পবিত্র।",
                enMean: "Glory be to Allah.",
                repeat: 33,
            },
            {
                ar: "الْحَمْدُ لِلَّهِ",
                bnPron: "আলহামদুলিল্লাহ।",
                enPron: "Al-ḥamdu lillāh.",
                bnMean: "সকল প্রশংসা আল্লাহর।",
                enMean: "All praise is for Allah.",
                repeat: 33,
            },
            {
                ar: "اللَّهُ أَكْبَرُ",
                bnPron: "আল্লাহু আকবার।",
                enPron: "Allāhu Akbar.",
                bnMean: "আল্লাহ সর্বশ্রেষ্ঠ।",
                enMean: "Allah is the Greatest.",
                repeat: 34,
            },
        ],
    },
    {
        id: "ayatul-kursi",
        posture: "sitting",
        num: 26,
        section: "after",
        title: t("Ayatul Kursi"),
        applies: t("Recommended"),
        intro: [t("Surah Al-Baqarah, verse 255.")],
        recitations: [
            {
                ar: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
                bnPron: "আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়্যূম।",
                enPron: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm.",
                bnMean: "আল্লাহ, তিনি ছাড়া কোনো উপাস্য নেই। তিনি চিরঞ্জীব, সবকিছুর ধারক।",
                enMean: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence.",
            },
            {
                ar: "لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ",
                bnPron: "লা তা’খুযুহূ সিনাতুওঁ ওয়া লা নাউম।",
                enPron: "Lā ta'khudhuhū sinatuw wa lā nawm.",
                bnMean: "তন্দ্রা ও নিদ্রা তাঁকে স্পর্শ করে না।",
                enMean: "Neither drowsiness nor sleep overtakes Him.",
            },
            {
                ar: "لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
                bnPron: "লাহূ মা ফিস সামাওয়াতি ওয়া মা ফিল আরদ।",
                enPron: "Lahū mā fis-samāwāti wa mā fil-arḍ.",
                bnMean: "আকাশ ও পৃথিবীতে যা কিছু আছে সবই তাঁর।",
                enMean: "To Him belongs whatever is in the heavens and whatever is on the earth.",
            },
            {
                ar: "مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ",
                bnPron: "মান যাল্লাযী ইয়াশফাউ ইনদাহূ ইল্লা বিইযনিহ।",
                enPron: "Man dhal-ladhī yashfa'u 'indahū illā bi-idhnih.",
                bnMean: "কে আছে, যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে?",
                enMean: "Who is it that can intercede with Him except by His permission?",
            },
            {
                ar: "يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ",
                bnPron: "ইয়া’লামু মা বাইনা আইদীহিম ওয়া মা খালফাহুম।",
                enPron: "Ya'lamu mā bayna aydīhim wa mā khalfahum.",
                bnMean: "তাদের সামনে ও পেছনে যা কিছু আছে, তিনি সবই জানেন।",
                enMean: "He knows what is before them and what will be after them,",
            },
            {
                ar: "وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ",
                bnPron: "ওয়া লা ইউহীতূনা বিশাইয়িম মিন ইলমিহী ইল্লা বিমা শা-আ।",
                enPron: "Wa lā yuḥīṭūna bi-shay'im min 'ilmihī illā bimā shā'.",
                bnMean: "তিনি যতটুকু চান, তা ছাড়া তাঁর জ্ঞানের কিছুই তারা আয়ত্ত করতে পারে না।",
                enMean: "and they encompass nothing of His knowledge except what He wills.",
            },
            {
                ar: "وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ",
                bnPron: "ওয়াসিআ কুরসিয়্যুহুস সামাওয়াতি ওয়াল আরদ।",
                enPron: "Wasi'a kursiyyuhus-samāwāti wal-arḍ.",
                bnMean: "তাঁর কুরসি আকাশ ও পৃথিবী পরিব্যাপ্ত।",
                enMean: "His Kursi extends over the heavens and the earth,",
            },
            {
                ar: "وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
                bnPron: "ওয়া লা ইয়াঊদুহূ হিফযুহুমা, ওয়া হুওয়াল আলিয়্যুল আযীম।",
                enPron: "Wa lā ya'ūduhū ḥifẓuhumā, wa huwal-'aliyyul-'aẓīm.",
                bnMean: "এ দুটির রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। তিনি সর্বোচ্চ, মহান।",
                enMean: "and their preservation does not tire Him. He is the Most High, the Most Great.",
            },
        ],
    },
];
