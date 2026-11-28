import type { TL } from "@/lib/i18n";

export type TRecitation = {
    lead?: TL;
    ar: string;
    bnPron: string;
    enPron: string;
    bnMean: string;
    enMean: string;
    repeat?: number;
};

export type TSectionId = "r1" | "r2" | "r34" | "final" | "after";

export type TSection = {
    id: TSectionId;
    badge: string;
    title: TL;
    intro?: TL;
};

export type TBranch = {
    label: TL;
    href: string;
};

export type TPosture =
    "standing" | "standing-sides" | "takbir" | "ruku" | "sujood" | "sitting" | "salam";

export type TStep = {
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
};

export type TSurah = {
    id: string;
    number: number;
    name: TL;
    recitations: TRecitation[];
};

export type TRefSource =
    "quran" | "bukhari" | "muslim" | "abudawud" | "tirmidhi" | "nasai" | "ibnmajah";

/** A Quran verse (ref "2:255" or "1:1-7") or a Hadith (ref "834"). */
export type TRef = {
    source: TRefSource;
    ref: string;
    grade?: "sahih" | "hasan" | "daif";
    /** Shown on the live site only once a qualified scholar has checked it. */
    verified: boolean;
};

/** Where scholars differ, naming the Hanafi position the guide follows. */
export type TRefNote = {
    text: TL;
    verified: boolean;
};

export type TStepRefs = {
    refs: TRef[];
    notes?: TRefNote[];
};
