import type { TL } from "@/lib/i18n";

export interface TRecitation {
    lead?: TL;
    ar: string;
    bnPron: string;
    enPron: string;
    bnMean: string;
    enMean: string;
    repeat?: number;
}

export type TSectionId = "r1" | "r2" | "r34" | "final" | "after";

export interface TSection {
    id: TSectionId;
    badge: string;
    title: TL;
    intro?: TL;
}

export interface TBranch {
    label: TL;
    href: string;
}

export type TPosture =
    "standing" | "standing-sides" | "takbir" | "ruku" | "sujood" | "sitting" | "salam";

export interface TStep {
    id: string;
    num: number;
    section: TSectionId;
    title: TL;
    tocTitle?: TL;
    applies?: TL;
    intro?: TL[];
    recitations?: TRecitation[];
    outro?: TL[];
    branches?: TBranch[];
    repeatFrom?: string[];
    bismillahPeek?: boolean;
    check?: string;
    table?: boolean;
    posture?: TPosture;
}

export interface TSurah {
    id: string;
    number: number;
    name: TL;
    recitations: TRecitation[];
}
