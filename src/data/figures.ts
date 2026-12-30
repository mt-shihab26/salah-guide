import type { TPosture } from "@/types/salah";

import type { TL } from "@/lib/i18n";

import { t } from "@/lib/i18n";

export type TFigure = {
    label: TL;
    head: [number, number];
    tilt: number;
    lines: string[];
    robe?: string;
};

export const capPath = "M-8-1.5A8 8 0 0 1 8-1.5Z";
export const scarfPath =
    "M4-8C-2-11-9-8-9 0C-9 6-10 9-12 13C-6 17 4 17 9 12C6 10 5 8 5 6C9 2 9-5 4-8Z";

const womanStanding = "M43 27L36 90H62L56 27Z";
const womanSitting = "M23 57C19 70 17 82 17 92H62C62 86 57 83 49 81L38 78L36 57Z";

export const menFigures: Record<TPosture, TFigure> = {
    standing: {
        label: t("Standing with hands folded"),
        head: [50, 16],
        tilt: 0,
        lines: ["M50 24V58", "M50 58V92h9", "M50 30l7 12-6 5"],
    },
    "standing-sides": {
        label: t("Standing with hands at the sides"),
        head: [50, 16],
        tilt: 0,
        lines: ["M50 24V58", "M50 58V92h9", "M50 30l2 26"],
    },
    takbir: {
        label: t("Raising the hands for Takbir"),
        head: [50, 16],
        tilt: 0,
        lines: ["M50 24V58", "M50 58V92h9", "M50 30l8-4-1-14"],
    },
    ruku: {
        label: t("Bowing in Ruku"),
        head: [79, 52],
        tilt: 90,
        lines: ["M36 52H72", "M36 52V92h9", "M68 53L39 72"],
    },
    sujood: {
        label: t("Prostrating in Sujood"),
        head: [77, 86],
        tilt: 115,
        lines: ["M18 84l2 8h26", "M46 92L36 68", "M36 68l34 12", "M68 80l-4 12"],
    },
    sitting: {
        label: t("Sitting on the knees"),
        head: [30, 40],
        tilt: 0,
        lines: ["M30 48V82", "M30 82l26 6", "M56 88L26 92", "M30 54l6 16 14 14"],
    },
    salam: {
        label: t("Turning the head for Salam"),
        head: [30, 40],
        tilt: 0,
        lines: [
            "M30 48V82",
            "M30 82l26 6",
            "M56 88L26 92",
            "M30 54l6 16 14 14",
            "M42 30a12 12 0 0 1 0 20",
            "M38 47l4 3 3-4",
        ],
    },
};

export const womenFigures: Record<TPosture, TFigure> = {
    standing: {
        label: t("Standing with hands on the chest"),
        head: [49, 16],
        tilt: 0,
        robe: womanStanding,
        lines: ["M55 92h9", "M46 34l4 12 9-6"],
    },
    "standing-sides": {
        label: t("Standing with hands at the sides"),
        head: [49, 16],
        tilt: 0,
        robe: womanStanding,
        lines: ["M55 92h9", "M48 34l3 24"],
    },
    takbir: {
        label: t("Raising the hands for Takbir"),
        head: [49, 16],
        tilt: 0,
        robe: womanStanding,
        lines: ["M55 92h9", "M48 34l13 7 4-14"],
    },
    ruku: {
        label: t("Bowing in Ruku"),
        head: [71, 30],
        tilt: 45,
        robe: "M58 33L37 50L32 90H53L55 62L68 45Z",
        lines: ["M46 92h9", "M58 45L46 66"],
    },
    sujood: {
        label: t("Prostrating in Sujood"),
        head: [75, 82],
        tilt: 100,
        robe: "M20 92C17 74 27 65 40 65C51 65 60 67 66 71L62 92Z",
        lines: ["M54 79l6 13h26"],
    },
    sitting: {
        label: t("Sitting with both feet out to the right"),
        head: [30, 45],
        tilt: 0,
        robe: womanSitting,
        lines: ["M30 63l5 12 14 7", "M44 90l-12 2"],
    },
    salam: {
        label: t("Turning the head for Salam"),
        head: [30, 45],
        tilt: 0,
        robe: womanSitting,
        lines: ["M30 63l5 12 14 7", "M44 90l-12 2", "M46 35a12 12 0 0 1 0 20", "M42 52l4 3 3-4"],
    },
};
