import { L } from "@/lib/i18n";
import type { TSection, TStep } from "@/types/salah";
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

export const sections: TSection[] = [
    { id: "r1", badge: "1", title: L("First Rakat", "প্রথম রাকাত") },
    {
        id: "r2",
        badge: "2",
        title: L("Second Rakat", "দ্বিতীয় রাকাত"),
        intro: L(
            "Say **Allahu Akbar** and stand up for the second rakat.",
            "**আল্লাহু আকবার** বলে দ্বিতীয় রাকাতের জন্য দাঁড়িয়ে যান।",
        ),
    },
    {
        id: "r34",
        badge: "3·4",
        title: L("Third & Fourth Rakat", "তৃতীয় ও চতুর্থ রাকাত"),
        intro: L(
            "Only for 3-rakat prayers (Maghrib, Witr) and 4-rakat prayers (Dhuhr, Asr, Isha and 4-rakat Sunnah). Praying 2 rakat? Skip to the Final Sitting.",
            "শুধু ৩ রাকাতের নামাজ (মাগরিব, বিতর) এবং ৪ রাকাতের নামাজের (যোহর, আসর, এশা ও ৪ রাকাত সুন্নাত) জন্য। ২ রাকাত পড়ছেন? সরাসরি শেষ বৈঠকে চলে যান।",
        ),
    },
    {
        id: "final",
        badge: "۞",
        title: L("Final Sitting", "শেষ বৈঠক"),
        intro: L(
            "Every Salah ends with this sitting — after the 2nd rakat in a 2-rakat prayer, after the 3rd in a 3-rakat prayer, and after the 4th in a 4-rakat prayer.",
            "প্রতিটি নামাজ এই বৈঠক দিয়ে শেষ হয় — ২ রাকাতের নামাজে ২য় রাকাতের পর, ৩ রাকাতের নামাজে ৩য় রাকাতের পর এবং ৪ রাকাতের নামাজে ৪র্থ রাকাতের পর।",
        ),
    },
    {
        id: "after",
        badge: "۞",
        title: L("After Salah", "নামাজের পর"),
        intro: L(
            "These are not part of the Salah itself. They are Sunnah to recite after the Salam, especially after the Fard prayers.",
            "এগুলো নামাজের অংশ নয়। সালাম ফেরানোর পর, বিশেষ করে ফরজ নামাজের পর, এগুলো পড়া সুন্নাত।",
        ),
    },
];

export const steps: TStep[] = [
    {
        id: "niyyah",
        num: 1,
        section: "r1",
        title: L("Niyyah", "নিয়ত"),
        intro: [
            L(
                "Make the intention in your heart for the specific Salah you are praying — for example, “two rakats Fard of Fajr for Allah”. There is no mandatory verbal recitation for Niyyah.",
                "যে নামাজ পড়ছেন, মনে মনে তার নিয়ত করুন — যেমন, “আল্লাহর জন্য ফজরের দুই রাকাত ফরজ”। নিয়তের জন্য মুখে নির্দিষ্ট কিছু বলা জরুরি নয়।",
            ),
        ],
    },
    {
        id: "takbir",
        num: 2,
        section: "r1",
        title: L("Takbir", "তাকবির"),
        intro: [L("Raise your hands and begin the prayer.", "দুই হাত তুলে নামাজ শুরু করুন।")],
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
        num: 3,
        section: "r1",
        title: L("Sana", "ছানা"),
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
        num: 4,
        section: "r1",
        title: L("Ta'awwudh", "তাআউউজ"),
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
        num: 5,
        section: "r1",
        title: L("Tasmiyah", "তাসমিয়া"),
        recitations: [bismillah],
    },
    {
        id: "fatiha",
        num: 6,
        section: "r1",
        title: L("Surah Al-Fatihah", "সূরা আল-ফাতিহা"),
        recitations: fatiha,
    },
    {
        id: "kawthar",
        num: 7,
        section: "r1",
        title: L("Additional Surah — Al-Kawthar", "অতিরিক্ত সূরা — আল-কাওসার"),
        tocTitle: L("Additional Surah", "অতিরিক্ত সূরা"),
        intro: [
            L(
                "Recite any Surah (or at least three short verses) from the Quran. Al-Kawthar is an example.",
                "কুরআন থেকে যেকোনো একটি সূরা (অথবা অন্তত তিনটি ছোট আয়াত) পড়ুন। আল-কাওসার একটি উদাহরণ।",
            ),
            L("Recite Bismillah first.", "প্রথমে বিসমিল্লাহ পড়ুন।"),
        ],
        bismillahPeek: true,
        recitations: kawthar,
        check: "c-s-kawthar-s",
        branches: [
            { label: L("More Surahs to choose from", "আরও সূরা থেকে বেছে নিন"), href: "/surahs" },
        ],
    },
    {
        id: "ruku",
        num: 8,
        section: "r1",
        title: L("Ruku", "রুকু"),
        intro: [L("Say **Allahu Akbar** and bow down.", "**আল্লাহু আকবার** বলে রুকুতে যান।")],
        recitations: [rukuTasbih],
    },
    {
        id: "qawma",
        num: 9,
        section: "r1",
        title: L("Standing up from Ruku", "রুকু থেকে দাঁড়ানো"),
        tocTitle: L("Rising from Ruku", "রুকু থেকে ওঠা"),
        recitations: qawmaRecs,
    },
    {
        id: "sujood-1",
        num: 10,
        section: "r1",
        title: L("First Sujood", "প্রথম সিজদা"),
        intro: [
            L("Say **Allahu Akbar** and go into prostration.", "**আল্লাহু আকবার** বলে সিজদায় যান।"),
        ],
        recitations: [sujoodTasbih],
    },
    {
        id: "jalsa",
        num: 11,
        section: "r1",
        title: L("Sitting between two Sujood", "দুই সিজদার মাঝে বসা"),
        tocTitle: L("Sitting (Jalsa)", "বসা (জলসা)"),
        intro: [L("Say **Allahu Akbar** and sit upright.", "**আল্লাহু আকবার** বলে সোজা হয়ে বসুন।")],
        recitations: [jalsaDua],
    },
    {
        id: "sujood-2",
        num: 12,
        section: "r1",
        title: L("Second Sujood", "দ্বিতীয় সিজদা"),
        intro: [
            L("Say **Allahu Akbar** and prostrate again.", "**আল্লাহু আকবার** বলে আবার সিজদা করুন।"),
        ],
        recitations: [sujoodTasbih],
    },
    {
        id: "fatiha-2",
        num: 13,
        section: "r2",
        title: L("Bismillah and Surah Al-Fatihah", "বিসমিল্লাহ ও সূরা আল-ফাতিহা"),
        tocTitle: L("Al-Fatihah", "আল-ফাতিহা"),
        intro: [
            L(
                "Repeat Bismillah and the complete Surah Al-Fatihah as mentioned above, followed by Ameen.",
                "উপরে যেভাবে বলা হয়েছে, বিসমিল্লাহ ও পূর্ণ সূরা আল-ফাতিহা পড়ুন, তারপর আমীন বলুন।",
            ),
            L("You do not need to repeat Sana or Ta’awwudh.", "ছানা বা তাআউউজ আবার পড়তে হবে না।"),
        ],
        repeatFrom: ["tasmiyah", "fatiha"],
    },
    {
        id: "ikhlas",
        num: 14,
        section: "r2",
        title: L("Additional Surah — Al-Ikhlas", "অতিরিক্ত সূরা — আল-ইখলাস"),
        tocTitle: L("Additional Surah", "অতিরিক্ত সূরা"),
        intro: [
            L(
                "Recite a different Surah from the first rakat. Al-Ikhlas is an example.",
                "প্রথম রাকাতের চেয়ে ভিন্ন একটি সূরা পড়ুন। আল-ইখলাস একটি উদাহরণ।",
            ),
            L("Recite Bismillah first.", "প্রথমে বিসমিল্লাহ পড়ুন।"),
        ],
        bismillahPeek: true,
        recitations: ikhlas,
        check: "c-s-ikhlas-s",
        branches: [
            { label: L("More Surahs to choose from", "আরও সূরা থেকে বেছে নিন"), href: "/surahs" },
        ],
    },
    {
        id: "ruku-sujood-2",
        num: 15,
        section: "r2",
        title: L("Ruku and Sujood", "রুকু ও সিজদা"),
        intro: [
            L(
                "Repeat the same recitations and movements as in the first rakat:",
                "প্রথম রাকাতের মতোই একই তিলাওয়াত ও কাজগুলো করুন:",
            ),
        ],
        table: true,
        outro: [
            L(
                "After the second Sujood, say **Allahu Akbar** and sit down. Where you go next depends on your prayer:",
                "দ্বিতীয় সিজদার পর **আল্লাহু আকবার** বলে বসুন। এরপর কী করবেন তা আপনার নামাজের ওপর নির্ভর করে:",
            ),
        ],
        branches: [
            {
                label: L("2-rakat prayer → Final Sitting", "২ রাকাতের নামাজ → শেষ বৈঠক"),
                href: "#tashahhud",
            },
            {
                label: L("3 or 4 rakat → First Sitting", "৩ বা ৪ রাকাত → প্রথম বৈঠক"),
                href: "#qaida-ula",
            },
        ],
    },
    {
        id: "qaida-ula",
        num: 16,
        section: "r2",
        title: L("First Sitting — Tashahhud only", "প্রথম বৈঠক — শুধু তাশাহহুদ"),
        tocTitle: L("First Sitting", "প্রথম বৈঠক"),
        applies: L("3 & 4 rakat only", "শুধু ৩ ও ৪ রাকাতে"),
        intro: [
            L(
                "In a 3- or 4-rakat prayer, sit after the second rakat and recite **only the Tashahhud**, up to “…abduhu wa rasuluh”.",
                "৩ বা ৪ রাকাতের নামাজে দ্বিতীয় রাকাতের পর বসুন এবং “…আবদুহু ওয়া রাসূলুহ” পর্যন্ত **শুধু তাশাহহুদ** পড়ুন।",
            ),
        ],
        recitations: [tashahhud],
        outro: [
            L(
                "Then say **Allahu Akbar** and stand up for the third rakat.",
                "তারপর **আল্লাহু আকবার** বলে তৃতীয় রাকাতের জন্য দাঁড়িয়ে যান।",
            ),
        ],
    },
    {
        id: "fatiha-34",
        num: 17,
        section: "r34",
        title: L("Bismillah and Surah Al-Fatihah", "বিসমিল্লাহ ও সূরা আল-ফাতিহা"),
        tocTitle: L("Al-Fatihah", "আল-ফাতিহা"),
        intro: [
            L(
                "Recite Bismillah and Surah Al-Fatihah, followed by Ameen.",
                "বিসমিল্লাহ ও সূরা আল-ফাতিহা পড়ুন, তারপর আমীন বলুন।",
            ),
            L(
                "**Fard prayers:** Al-Fatihah only — no additional Surah in the 3rd and 4th rakat.",
                "**ফরজ নামাজ:** শুধু আল-ফাতিহা — ৩য় ও ৪র্থ রাকাতে অতিরিক্ত সূরা নেই।",
            ),
            L(
                "**Sunnah, Nafl and Witr:** recite an additional Surah after Al-Fatihah, as in the first two rakats.",
                "**সুন্নাত, নফল ও বিতর:** প্রথম দুই রাকাতের মতো আল-ফাতিহার পর একটি অতিরিক্ত সূরা পড়ুন।",
            ),
        ],
        repeatFrom: ["tasmiyah", "fatiha"],
        branches: [{ label: L("Choose a Surah", "একটি সূরা বেছে নিন"), href: "/surahs" }],
    },
    {
        id: "qunut",
        num: 18,
        section: "r34",
        title: L("Dua Qunut", "দোয়া কুনুত"),
        applies: L("Witr only — 3rd rakat", "শুধু বিতর — ৩য় রাকাত"),
        intro: [
            L(
                "In the 3rd rakat of Witr, after Al-Fatihah and an additional Surah, say **Allahu Akbar** while raising your hands to your ears, fold them again, and recite Dua Qunut. Then go into Ruku.",
                "বিতরের ৩য় রাকাতে আল-ফাতিহা ও অতিরিক্ত সূরার পর দুই হাত কান পর্যন্ত তুলে **আল্লাহু আকবার** বলুন, আবার হাত বাঁধুন এবং দোয়া কুনুত পড়ুন। তারপর রুকুতে যান।",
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
                bnPron: "আল্লাহুম্মা ইয়্যাকা নাবুদু ওয়া লাকা নুসাল্লী ওয়া নাসজুদু ওয়া ইলাইকা নাসআ ওয়া নাহফিদু, ওয়া নারজূ রাহমাতাকা ওয়া নাখশা আযাবাকা, ইন্না আযাবাকা বিল কুফফারি মুলহিক।",
                enPron: "Allāhumma iyyāka na'budu wa laka nuṣallī wa nasjudu wa ilayka nas'ā wa naḥfidu, wa narjū raḥmataka wa nakhshā 'adhābak, inna 'adhābaka bil-kuffāri mulḥiq.",
                bnMean: "হে আল্লাহ, আমরা শুধু আপনারই ইবাদত করি, আপনার জন্যই নামাজ পড়ি ও সিজদা করি, আপনার দিকেই ছুটে যাই ও দ্রুত অগ্রসর হই। আমরা আপনার রহমতের আশা করি এবং আপনার শাস্তিকে ভয় করি। নিশ্চয়ই আপনার শাস্তি কাফিরদের ওপর আপতিত হবে।",
                enMean: "O Allah, You alone we worship, to You we pray and prostrate, and towards You we strive and hasten. We hope for Your mercy and fear Your punishment. Indeed, Your punishment will overtake the disbelievers.",
            },
        ],
    },
    {
        id: "ruku-sujood-34",
        num: 19,
        section: "r34",
        title: L("Ruku and Sujood", "রুকু ও সিজদা"),
        intro: [
            L(
                "Repeat the same recitations and movements as in the first rakat:",
                "প্রথম রাকাতের মতোই একই তিলাওয়াত ও কাজগুলো করুন:",
            ),
        ],
        table: true,
        outro: [
            L(
                "After the second Sujood, say **Allahu Akbar**. Where you go next depends on your prayer:",
                "দ্বিতীয় সিজদার পর **আল্লাহু আকবার** বলুন। এরপর কী করবেন তা আপনার নামাজের ওপর নির্ভর করে:",
            ),
        ],
        branches: [
            {
                label: L(
                    "End of 3rd rakat (Maghrib, Witr) → Final Sitting",
                    "৩য় রাকাত শেষ (মাগরিব, বিতর) → শেষ বৈঠক",
                ),
                href: "#tashahhud",
            },
            {
                label: L(
                    "End of 3rd rakat of 4 → stand, repeat steps 17 & 19",
                    "৪ রাকাতের ৩য় রাকাত শেষ → দাঁড়িয়ে ১৭ ও ১৯ নম্বর ধাপ আবার করুন",
                ),
                href: "#fatiha-34",
            },
            {
                label: L("End of 4th rakat → Final Sitting", "৪র্থ রাকাত শেষ → শেষ বৈঠক"),
                href: "#tashahhud",
            },
        ],
    },
    {
        id: "tashahhud",
        num: 20,
        section: "final",
        title: L("Tashahhud / Attahiyyatu", "তাশাহহুদ / আত্তাহিয়্যাতু"),
        tocTitle: L("Tashahhud", "তাশাহহুদ"),
        recitations: [tashahhud],
    },
    {
        id: "durood",
        num: 21,
        section: "final",
        title: L("Durood Ibrahim", "দরুদে ইবরাহিম"),
        recitations: [
            {
                ar: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
                bnPron: "আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিন ওয়া আলা আ-লি মুহাম্মাদ, কামা সাল্লাইতা আলা ইব্রাহীমা ওয়া আলা আ-লি ইব্রাহীম, ইন্নাকা হামীদুম মাজীদ।",
                enPron: "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallayta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
                bnMean: "হে আল্লাহ, মুহাম্মদ (সা.) ও তাঁর পরিবারবর্গের ওপর রহমত বর্ষণ করুন, যেমন আপনি ইব্রাহিম (আ.) ও তাঁর পরিবারবর্গের ওপর রহমত বর্ষণ করেছেন। নিশ্চয়ই আপনি প্রশংসিত ও মহিমান্বিত।",
                enMean: "O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.",
            },
            {
                ar: "اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
                bnPron: "আল্লাহুম্মা বারিক আলা মুহাম্মাদিন ওয়া আলা আ-লি মুহাম্মাদ, কামা বারাকতা আলা ইব্রাহীমা ওয়া আলা আ-লি ইব্রাহীম, ইন্নাকা হামীদুম মাজীদ।",
                enPron: "Allāhumma bārik 'alā Muḥammadin wa 'alā āli Muḥammad, kamā bārakta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka ḥamīdum majīd.",
                bnMean: "হে আল্লাহ, মুহাম্মদ (সা.) ও তাঁর পরিবারবর্গের ওপর বরকত দান করুন, যেমন আপনি ইব্রাহিম (আ.) ও তাঁর পরিবারবর্গের ওপর বরকত দান করেছেন। নিশ্চয়ই আপনি প্রশংসিত ও মহিমান্বিত।",
                enMean: "O Allah, grant blessings to Muhammad and the family of Muhammad, as You granted blessings to Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.",
            },
        ],
    },
    {
        id: "dua-masura",
        num: 22,
        section: "final",
        title: L("Dua Masura", "দোয়া মাসুরা"),
        recitations: [
            {
                ar: "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
                bnPron: "আল্লাহুম্মা ইন্নী যালামতু নাফসী যুলমান কাসীরা, ওয়া লা ইয়াগফিরুয যুনূবা ইল্লা আনতা, ফাগফির লী মাগফিরাতাম মিন ইনদিকা, ওয়ারহামনী, ইন্নাকা আনতাল গাফূরুর রাহীম।",
                enPron: "Allāhumma innī ẓalamtu nafsī ẓulman kathīran, wa lā yaghfirudh-dhunūba illā anta, faghfir lī maghfiratan min 'indika, warḥamnī, innaka antal-ghafūrur-raḥīm.",
                bnMean: "হে আল্লাহ, আমি নিজের প্রতি অনেক জুলুম করেছি। আপনি ছাড়া কেউ পাপ ক্ষমা করতে পারে না। অতএব আপনার পক্ষ থেকে আমাকে ক্ষমা করুন এবং আমার প্রতি দয়া করুন। নিশ্চয়ই আপনি পরম ক্ষমাশীল, অসীম দয়ালু।",
                enMean: "O Allah, I have greatly wronged myself, and none forgives sins except You. So grant me forgiveness from Yourself and have mercy upon me. Indeed, You are the Most Forgiving, the Most Merciful.",
            },
        ],
    },
    {
        id: "taslim",
        num: 23,
        section: "final",
        title: L("Taslim", "সালাম"),
        recitations: [
            {
                lead: L("Turn your head to the right and say:", "ডান দিকে মুখ ফিরিয়ে বলুন:"),
                ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
                bnPron: "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।",
                enPron: "As-salāmu 'alaykum wa raḥmatullāh.",
                bnMean: "আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।",
                enMean: "Peace and the mercy of Allah be upon you.",
            },
        ],
        outro: [
            L(
                "Then turn your head to the left and repeat the same recitation.",
                "তারপর বাম দিকে মুখ ফিরিয়ে একই কথা বলুন।",
            ),
        ],
    },
    {
        id: "istighfar",
        num: 24,
        section: "after",
        title: L("Istighfar and Dua", "ইস্তিগফার ও দোয়া"),
        tocTitle: L("Istighfar", "ইস্তিগফার"),
        applies: L("Optional", "ঐচ্ছিক"),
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
                lead: L("Then say:", "তারপর বলুন:"),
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
        num: 25,
        section: "after",
        title: L("Tasbih (Tasbih-e-Fatimi)", "তাসবিহ (তাসবিহে ফাতেমি)"),
        tocTitle: L("Tasbih", "তাসবিহ"),
        applies: L("Optional", "ঐচ্ছিক"),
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
        num: 26,
        section: "after",
        title: L("Ayatul Kursi", "আয়াতুল কুরসি"),
        applies: L("Optional", "ঐচ্ছিক"),
        intro: [L("Surah Al-Baqarah, verse 255.", "সূরা আল-বাকারা, আয়াত ২৫৫।")],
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
                bnPron: "লা তা’খুযুহু সিনাতুঁও ওয়া লা নাউম।",
                enPron: "Lā ta'khudhuhū sinatuw wa lā nawm.",
                bnMean: "তন্দ্রা ও নিদ্রা তাঁকে স্পর্শ করে না।",
                enMean: "Neither drowsiness nor sleep overtakes Him.",
            },
            {
                ar: "لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
                bnPron: "লাহু মা ফিস সামাওয়াতি ওয়া মা ফিল আরদ।",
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
