import { t } from "@/lib/i18n";

export const layers = [
    { key: "ar", label: t("Arabic") },
    { key: "bnPron", label: t("Bangla pronunciation") },
    { key: "enPron", label: t("English pronunciation") },
    { key: "bnMean", label: t("Bangla meaning") },
    { key: "enMean", label: t("English meaning") },
] as const;
