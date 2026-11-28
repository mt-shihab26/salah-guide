import { surahs } from "@/data/surahs";

export const checklist = [
    {
        group: "First & Second Rakat",

        items: [
            { id: "c-takbir", label: "Takbir", step: "takbir" },
            { id: "c-sana", label: "Sana", step: "sana" },
            { id: "c-taawwudh", label: "Ta'awwudh", step: "taawwudh" },
            { id: "c-tasmiyah", label: "Tasmiyah", step: "tasmiyah" },
            { id: "c-fatiha", label: "Surah Al-Fatihah", step: "fatiha" },
            { id: "c-ruku", label: "Ruku Tasbih", step: "ruku" },
            { id: "c-qawma", label: "Rising from Ruku", step: "qawma" },
            { id: "c-sujood", label: "Sujood Tasbih", step: "sujood-1" },
            { id: "c-jalsa", label: "Dua between Sujood", step: "jalsa" },
        ],
    },
    {
        group: "3 & 4 Rakat · Witr",

        items: [
            { id: "c-qaida", label: "First Sitting (Tashahhud only)", step: "qaida-ula" },
            { id: "c-fatiha-34", label: "Al-Fatihah in 3rd & 4th rakat", step: "fatiha-34" },
            { id: "c-qunut", label: "Dua Qunut", step: "qunut" },
        ],
    },
    {
        group: "Final Sitting",

        items: [
            { id: "c-tashahhud", label: "Tashahhud", step: "tashahhud" },
            { id: "c-durood", label: "Durood Ibrahim", step: "durood" },
            { id: "c-dua", label: "Dua Masura", step: "dua-masura" },
            { id: "c-taslim", label: "Taslim", step: "taslim" },
        ],
    },
    {
        group: "Short Surahs",

        items: surahs.map((s) => ({ id: `c-s-${s.id}`, label: s.name, step: `surah-${s.id}` })),
    },
    {
        group: "After Salah",

        items: [
            { id: "c-istighfar", label: "Istighfar and Dua", step: "istighfar" },
            { id: "c-tasbih", label: "Tasbih", step: "tasbih" },
            { id: "c-kursi", label: "Ayatul Kursi", step: "ayatul-kursi" },
        ],
    },
];

export const checkIdFor = (target: string) =>
    checklist.flatMap((g) => g.items).find((it) => it.step === target)?.id;
