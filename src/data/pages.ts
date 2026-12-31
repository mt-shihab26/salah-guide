import { legalPages } from "@/data/legal";
import { salahLessons, surahLessons } from "@/data/lessons";
import { t } from "@/lib/i18n";

export const tabs = [
    { id: "home", label: t("Home"), href: "/" },
    { id: "learn", label: t("Learn"), href: "/learn/salah" },
    { id: "pray", label: t("Pray"), href: "/pray" },
    { id: "times", label: t("Times"), href: "/times" },
    { id: "more", label: t("More"), href: "/more" },
] as const;

export type TTabId = (typeof tabs)[number]["id"];

export const sitePaths = [
    "/",
    "/learn/salah",
    "/learn/surahs",
    "/pray",
    "/times",
    "/more",
    "/progress",
    ...salahLessons.map((x) => x.href),
    ...surahLessons.map((x) => x.href),
    ...legalPages.map((p) => p.href),
];
