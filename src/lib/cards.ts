import { createContext } from "react";

type TCardMode = "page" | "overlay" | "pray";

export type TCardView = {
    mode: TCardMode;
    kind?: "fard" | "other";
    follower?: boolean;
    nafl?: boolean;
};

export const FollowerContext = createContext(false);

export const PracticeContext = createContext(false);
