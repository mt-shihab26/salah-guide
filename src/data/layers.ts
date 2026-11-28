import { L } from "@/lib/i18n";

export const layers = [
    { key: "ar", label: L("Arabic", "আরবি") },
    { key: "bnPron", label: L("Bangla pronunciation", "বাংলা উচ্চারণ") },
    { key: "enPron", label: L("English pronunciation", "ইংরেজি উচ্চারণ") },
    { key: "bnMean", label: L("Bangla meaning", "বাংলা অর্থ") },
    { key: "enMean", label: L("English meaning", "ইংরেজি অর্থ") },
] as const;
