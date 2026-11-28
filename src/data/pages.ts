import { L } from "@/lib/i18n";

export const pages = [
    {
        id: "salah",
        label: L("Salah Steps", "নামাজের ধাপ"),
        desc: L("Every recitation of Salah, step by step", "নামাজের প্রতিটি তিলাওয়াত, ধাপে ধাপে"),
        href: "/salah",
    },
    {
        id: "surahs",
        label: L("Short Surahs", "ছোট সূরা"),
        desc: L("Surahs to recite after Al-Fatihah", "আল-ফাতিহার পর পড়ার সূরা"),
        href: "/surahs",
    },
];
