export interface TRecitation {
    lead?: string;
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
    title: string;
    intro?: string;
}

export interface TBranch {
    label: string;
    href: string;
}

export interface TStep {
    id: string;
    num: number;
    section: TSectionId;
    title: string;
    tocTitle?: string;
    applies?: string;
    intro?: string[];
    recitations?: TRecitation[];
    outro?: string[];
    branches?: TBranch[];
    repeatFrom?: string[];
    bismillahPeek?: boolean;
    check?: string;
    table?: boolean;
}

export interface TSurah {
    id: string;
    number: number;
    name: string;
    recitations: TRecitation[];
}
