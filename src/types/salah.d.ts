import type { TL } from "@/lib/i18n";

export type TRecitation = {
    lead?: TL;
    ar: string;
    audio?: string;
    bnPron: string;
    enPron: string;
    bnMean: string;
    enMean: string;
    repeat?: number;
    followerSkips?: boolean;
};

export type TGenderNote = { men: TL; women: TL };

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
    fard?: TL;
    intro?: TL[];
    recitations?: TRecitation[];
    outro?: TL[];
    branches?: TBranch[];
    branchesIntro?: TL;
    kindNotes?: { fard: TL; other: TL };
    naflNote?: TL;
    imamNote?: TL;
    genderNotes?: TGenderNote[];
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

export type TRef = {
    source: TRefSource;
    ref: string;
    grade?: "sahih" | "hasan" | "daif" | "disputed";
    related?: boolean;
    verified: boolean;
};

export type TRefNote = {
    text: TL;
    verified: boolean;
};

export type TStepRefs = {
    refs: TRef[];
    notes?: TRefNote[];
    about?: TL;
};
