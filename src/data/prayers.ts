import type { TL } from "@/lib/i18n";

import { t, tf } from "@/lib/i18n";

export type TPrayKind = "fard" | "sunnah" | "witr";
export type TPrayPart = {
    id: string;
    rakats: 2 | 3 | 4;
    kind: TPrayKind;
    label: TL;
    alwaysImam?: boolean;
    nafl?: boolean;
};
export type TPrayer = { id: string; name: TL; parts: TPrayPart[] };

const sunnah = (id: string, rakats: 2 | 4): TPrayPart => ({
    id,
    rakats,
    kind: "sunnah",
    label: tf("{n} Sunnah", { n: rakats }),
});
const fard = (id: string, rakats: 2 | 3 | 4): TPrayPart => ({
    id,
    rakats,
    kind: "fard",
    label: tf("{n} Fard", { n: rakats }),
});

export const prayers: TPrayer[] = [
    { id: "fajr", name: t("Fajr"), parts: [sunnah("fajr-sunnah", 2), fard("fajr-fard", 2)] },
    {
        id: "dhuhr",
        name: t("Dhuhr"),
        parts: [sunnah("dhuhr-before", 4), fard("dhuhr-fard", 4), sunnah("dhuhr-after", 2)],
    },
    {
        id: "asr",
        name: t("Asr"),
        parts: [{ ...sunnah("asr-before", 4), nafl: true }, fard("asr-fard", 4)],
    },
    {
        id: "maghrib",
        name: t("Maghrib"),
        parts: [fard("maghrib-fard", 3), sunnah("maghrib-after", 2)],
    },
    {
        id: "isha",
        name: t("Isha"),
        parts: [
            { ...sunnah("isha-before", 4), nafl: true },
            fard("isha-fard", 4),
            sunnah("isha-after", 2),
            { id: "witr", rakats: 3, kind: "witr", label: tf("{n} Witr", { n: 3 }) },
        ],
    },
    {
        id: "jumuah",
        name: t("Jumu'ah"),
        parts: [
            sunnah("jumuah-before", 4),
            { ...fard("jumuah-fard", 2), alwaysImam: true },
            sunnah("jumuah-after", 4),
            sunnah("jumuah-after-2", 2),
        ],
    },
    {
        id: "other",
        name: t("Other"),
        parts: [
            { id: "nafl-2", rakats: 2, kind: "sunnah", label: tf("{n} Sunnah or Nafl", { n: 2 }) },
            {
                id: "nafl-4",
                rakats: 4,
                kind: "sunnah",
                nafl: true,
                label: tf("{n} Sunnah or Nafl", { n: 4 }),
            },
        ],
    },
];

export type TPraySlot = { step: string; rakat: number | "first-sitting" | "final" | "after" };

export const sequenceFor = (rakats: number, kind: TPrayKind, behindImam = false): TPraySlot[] => {
    const seq: TPraySlot[] = [];
    const add = (rakat: TPraySlot["rakat"], ...ids: string[]) =>
        ids.forEach((step) => seq.push({ step, rakat }));

    add(1, "niyyah", "takbir", "sana");
    if (behindImam) add(1, "imam-listen");
    else add(1, "taawwudh", "tasmiyah", "fatiha", "kawthar");
    add(1, "ruku", "qawma", "sujood-1", "jalsa", "sujood-2");
    if (behindImam) add(2, "imam-listen");
    else add(2, "fatiha-2", "ikhlas");
    add(2, "ruku-sujood-2");
    if (rakats >= 3) {
        add("first-sitting", "qaida-ula");
        add(3, behindImam ? "imam-listen" : "fatiha-34");
        if (kind !== "fard") add(3, "surah-falaq");
        if (kind === "witr") add(3, "qunut");
        add(3, "ruku-sujood-34");
    }
    if (rakats === 4) {
        add(4, behindImam ? "imam-listen" : "fatiha-34");
        if (kind !== "fard") add(4, "surah-nas");
        add(4, "ruku-sujood-34");
    }
    add("final", "tashahhud", "durood", "dua-masura", "taslim");
    return seq;
};

export const afterSalah: TPraySlot[] = ["istighfar", "tasbih", "ayatul-kursi"].map((step) => ({
    step,
    rakat: "after",
}));
