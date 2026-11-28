import { t } from "@/lib/i18n";

export const pages = [
    {
        id: "salah",
        label: t("Salah Steps"),
        desc: t("Every recitation of Salah, step by step"),
        href: "/salah",
    },
    {
        id: "surahs",
        label: t("Short Surahs"),
        desc: t("Surahs to recite after Al-Fatihah"),
        href: "/surahs",
    },
    {
        id: "times",
        label: t("Prayer times"),
        desc: t("Today's times and the Qibla, for where you are"),
        href: "/times",
    },
];
