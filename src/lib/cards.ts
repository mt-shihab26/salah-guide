import { createContext } from "react";

import { checkIdFor, checklist } from "@/data/checklist";

import { steps } from "@/data/steps";

export type TCardMode = "page" | "overlay" | "pray";

export type TCardView = {
    mode: TCardMode;
    kind?: "fard" | "other";
    follower?: boolean;
    nafl?: boolean;
};

export const FollowerContext = createContext(false);

export const PracticeContext = createContext(false);

export const checkIdOf = (cardId: string) =>
    steps.find((s) => s.id === cardId)?.check ?? checkIdFor(cardId);

export const cardIdOf = (checkId: string) =>
    checklist.flatMap((g) => g.items).find((it) => it.id === checkId)?.step;

export const checkIds = checklist.flatMap((g) => g.items.map((it) => it.id));
