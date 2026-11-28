import { t } from "@/lib/i18n";

import { jalsaDua, qawmaRecs, rukuTasbih, sujoodTasbih } from "@/data/recitations";

export const rukuSujoodTable = [
    { pos: t("Ruku"), rec: rukuTasbih },
    { pos: t("Rising from Ruku"), rec: qawmaRecs[0] },
    { pos: t("Standing"), rec: qawmaRecs[1] },
    { pos: t("First Sujood"), rec: sujoodTasbih },
    { pos: t("Sitting"), rec: jalsaDua },
    { pos: t("Second Sujood"), rec: sujoodTasbih },
];

export const rakatChart = [
    { prayer: t("Fajr"), before: t("2 Sunnah"), fard: 2, after: t("—") },
    {
        prayer: t("Dhuhr"),
        before: t("4 Sunnah"),
        fard: 4,
        after: t("2 Sunnah"),
    },
    { prayer: t("Asr"), before: t("4 Sunnah*"), fard: 4, after: t("—") },
    {
        prayer: t("Maghrib"),
        before: t("—"),
        fard: 3,
        after: t("2 Sunnah"),
    },
    {
        prayer: t("Isha"),
        before: t("4 Sunnah*"),
        fard: 4,
        after: t("2 Sunnah + 3 Witr"),
    },
    {
        prayer: t("Jumu'ah"),
        before: t("4 Sunnah"),
        fard: 2,
        after: t("4 Sunnah (+ 2)"),
    },
];
