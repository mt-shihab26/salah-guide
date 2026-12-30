import { t } from "@/lib/i18n";

import { surahs } from "@/data/surahs";

export const checklist = [
    {
        group: t("First & Second Rakat"),

        items: [
            { id: "c-takbir", label: t("Takbir"), step: "takbir" },
            { id: "c-sana", label: t("Sana"), step: "sana" },
            { id: "c-taawwudh", label: t("Ta'awwudh"), step: "taawwudh" },
            { id: "c-tasmiyah", label: t("Tasmiyah"), step: "tasmiyah" },
            { id: "c-fatiha", label: t("Surah Al-Fatihah"), step: "fatiha" },
            { id: "c-ruku", label: t("Ruku Tasbih"), step: "ruku" },
            { id: "c-qawma", label: t("Rising from Ruku"), step: "qawma" },
            { id: "c-sujood", label: t("Sujood Tasbih"), step: "sujood-1" },
            {
                id: "c-jalsa",
                label: t("Dua between Sujood"),
                step: "jalsa",
            },
        ],
    },
    {
        group: t("3 & 4 Rakat · Witr"),

        items: [
            {
                id: "c-qaida",
                label: t("First Sitting (Tashahhud only)"),
                step: "qaida-ula",
            },
            {
                id: "c-fatiha-34",
                label: t("Al-Fatihah in 3rd & 4th rakat"),
                step: "fatiha-34",
            },
            { id: "c-qunut", label: t("Dua Qunut"), step: "qunut" },
        ],
    },
    {
        group: t("Final Sitting"),

        items: [
            { id: "c-tashahhud", label: t("Tashahhud"), step: "tashahhud" },
            { id: "c-durood", label: t("Durood Ibrahim"), step: "durood" },
            { id: "c-dua", label: t("Dua Masura"), step: "dua-masura" },
            { id: "c-taslim", label: t("Taslim"), step: "taslim" },
        ],
    },
    {
        group: t("Short Surahs"),

        items: surahs.map((s) => ({ id: `c-s-${s.id}`, label: s.name, step: `surah-${s.id}` })),
    },
    {
        group: t("After Salah"),

        items: [
            {
                id: "c-istighfar",
                label: t("Istighfar and Dua"),
                step: "istighfar",
            },
            { id: "c-tasbih", label: t("Tasbih"), step: "tasbih" },
            { id: "c-kursi", label: t("Ayatul Kursi"), step: "ayatul-kursi" },
        ],
    },
];

export const checkIdFor = (target: string) =>
    checklist.flatMap((g) => g.items).find((it) => it.step === target)?.id;
