import { L } from "@/lib/i18n";
import { surahs } from "@/data/surahs";

export const checklist = [
    {
        group: L("First & Second Rakat", "প্রথম ও দ্বিতীয় রাকাত"),

        items: [
            { id: "c-takbir", label: L("Takbir", "তাকবির"), step: "takbir" },
            { id: "c-sana", label: L("Sana", "ছানা"), step: "sana" },
            { id: "c-taawwudh", label: L("Ta'awwudh", "তাআউউজ"), step: "taawwudh" },
            { id: "c-tasmiyah", label: L("Tasmiyah", "তাসমিয়া"), step: "tasmiyah" },
            { id: "c-fatiha", label: L("Surah Al-Fatihah", "সূরা আল-ফাতিহা"), step: "fatiha" },
            { id: "c-ruku", label: L("Ruku Tasbih", "রুকুর তাসবিহ"), step: "ruku" },
            { id: "c-qawma", label: L("Rising from Ruku", "রুকু থেকে ওঠা"), step: "qawma" },
            { id: "c-sujood", label: L("Sujood Tasbih", "সিজদার তাসবিহ"), step: "sujood-1" },
            {
                id: "c-jalsa",
                label: L("Dua between Sujood", "দুই সিজদার মাঝের দোয়া"),
                step: "jalsa",
            },
        ],
    },
    {
        group: L("3 & 4 Rakat · Witr", "৩ ও ৪ রাকাত · বিতর"),

        items: [
            {
                id: "c-qaida",
                label: L("First Sitting (Tashahhud only)", "প্রথম বৈঠক (শুধু তাশাহহুদ)"),
                step: "qaida-ula",
            },
            {
                id: "c-fatiha-34",
                label: L("Al-Fatihah in 3rd & 4th rakat", "৩য় ও ৪র্থ রাকাতে আল-ফাতিহা"),
                step: "fatiha-34",
            },
            { id: "c-qunut", label: L("Dua Qunut", "দোয়া কুনুত"), step: "qunut" },
        ],
    },
    {
        group: L("Final Sitting", "শেষ বৈঠক"),

        items: [
            { id: "c-tashahhud", label: L("Tashahhud", "তাশাহহুদ"), step: "tashahhud" },
            { id: "c-durood", label: L("Durood Ibrahim", "দরুদে ইবরাহিম"), step: "durood" },
            { id: "c-dua", label: L("Dua Masura", "দোয়া মাসুরা"), step: "dua-masura" },
            { id: "c-taslim", label: L("Taslim", "সালাম"), step: "taslim" },
        ],
    },
    {
        group: L("Short Surahs", "ছোট সূরা"),

        items: surahs.map((s) => ({ id: `c-s-${s.id}`, label: s.name, step: `surah-${s.id}` })),
    },
    {
        group: L("After Salah", "নামাজের পর"),

        items: [
            {
                id: "c-istighfar",
                label: L("Istighfar and Dua", "ইস্তিগফার ও দোয়া"),
                step: "istighfar",
            },
            { id: "c-tasbih", label: L("Tasbih", "তাসবিহ"), step: "tasbih" },
            { id: "c-kursi", label: L("Ayatul Kursi", "আয়াতুল কুরসি"), step: "ayatul-kursi" },
        ],
    },
];

export const checkIdFor = (target: string) =>
    checklist.flatMap((g) => g.items).find((it) => it.step === target)?.id;
