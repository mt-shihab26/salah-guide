import { t } from "@/lib/i18n";

import { rakatRefs } from "@/data/refs";

import { jalsaDua, qawmaRecs, rukuTasbih, sujoodTasbih } from "@/data/recitations";

export const rukuSujoodTable = [
    { pos: t("Ruku"), rec: rukuTasbih, fard: true },
    { pos: t("Rising from Ruku"), rec: qawmaRecs[0], fard: false },
    { pos: t("Standing"), rec: qawmaRecs[1], fard: false },
    { pos: t("First Sujood"), rec: sujoodTasbih, fard: true },
    { pos: t("Sitting"), rec: jalsaDua, fard: false },
    { pos: t("Second Sujood"), rec: sujoodTasbih, fard: true },
];

export const rakatChart = [
    { refs: rakatRefs.fajr, prayer: t("Fajr"), before: t("2 Sunnah"), fard: 2, after: t("—") },
    {
        refs: rakatRefs.dhuhr,
        prayer: t("Dhuhr"),
        before: t("4 Sunnah"),
        fard: 4,
        after: t("2 Sunnah"),
    },
    { refs: rakatRefs.asr, prayer: t("Asr"), before: t("4 Sunnah*"), fard: 4, after: t("—") },
    {
        refs: rakatRefs.maghrib,
        prayer: t("Maghrib"),
        before: t("—"),
        fard: 3,
        after: t("2 Sunnah"),
    },
    {
        refs: rakatRefs.isha,
        prayer: t("Isha"),
        before: t("4 Sunnah*"),
        fard: 4,
        after: t("2 Sunnah + 3 Witr"),
    },
    {
        refs: rakatRefs.jumuah,
        prayer: t("Jumu'ah"),
        before: t("4 Sunnah"),
        fard: 2,
        after: t("4 Sunnah (+ 2)"),
    },
];
