import { L } from "@/lib/i18n";
import { jalsaDua, qawmaRecs, rukuTasbih, sujoodTasbih } from "@/data/recitations";

export const rukuSujoodTable = [
    { pos: L("Ruku", "রুকু"), rec: rukuTasbih },
    { pos: L("Rising from Ruku", "রুকু থেকে ওঠা"), rec: qawmaRecs[0] },
    { pos: L("Standing", "দাঁড়ানো"), rec: qawmaRecs[1] },
    { pos: L("First Sujood", "প্রথম সিজদা"), rec: sujoodTasbih },
    { pos: L("Sitting", "বসা"), rec: jalsaDua },
    { pos: L("Second Sujood", "দ্বিতীয় সিজদা"), rec: sujoodTasbih },
];

export const rakatChart = [
    { prayer: L("Fajr", "ফজর"), before: L("2 Sunnah", "২ সুন্নাত"), fard: 2, after: L("—", "—") },
    {
        prayer: L("Dhuhr", "যোহর"),
        before: L("4 Sunnah", "৪ সুন্নাত"),
        fard: 4,
        after: L("2 Sunnah", "২ সুন্নাত"),
    },
    { prayer: L("Asr", "আসর"), before: L("4 Sunnah*", "৪ সুন্নাত*"), fard: 4, after: L("—", "—") },
    {
        prayer: L("Maghrib", "মাগরিব"),
        before: L("—", "—"),
        fard: 3,
        after: L("2 Sunnah", "২ সুন্নাত"),
    },
    {
        prayer: L("Isha", "এশা"),
        before: L("4 Sunnah*", "৪ সুন্নাত*"),
        fard: 4,
        after: L("2 Sunnah + 3 Witr", "২ সুন্নাত + ৩ বিতর"),
    },
    {
        prayer: L("Jumu'ah", "জুমা"),
        before: L("4 Sunnah", "৪ সুন্নাত"),
        fard: 2,
        after: L("4 Sunnah (+ 2)", "৪ সুন্নাত (+ ২)"),
    },
];
