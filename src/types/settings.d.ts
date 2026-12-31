export type TLayerKey = "ar" | "bnPron" | "enPron" | "bnMean" | "enMean";

export type TTheme = "system" | "light" | "dark";

export type TGender = "both" | "men" | "women";

export type TSettings = {
    v: 2;
    layers: Record<TLayerKey, boolean> | null;
    labels: boolean;
    instructions: boolean;
    illustrations: boolean;
    ar: number;
    tx: number;
    pr: number;
    theme: TTheme;
    gender: TGender;
};
