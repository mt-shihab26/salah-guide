import type { TGenderNote } from "@/types/content";
import { postureRefs } from "@/data/refs";
import { t } from "@/lib/i18n";

export const postures = {
    takbir: {
        men: t("Raise your hands to the level of your ears."),
        women: t("Raise your hands to the level of your shoulders."),
    },
    standing: {
        men: t("Fold your right hand over your left below the navel."),
        women: t("Place your right hand over your left on your chest."),
    },
    ruku: {
        men: t("Bow with a flat back and grasp your knees with your fingers apart."),
        women: t(
            "Bow only far enough to reach your knees, with your fingers together and your arms close to your sides.",
        ),
    },
    sujood: {
        men: t(
            "Keep your stomach away from your thighs, your arms away from your sides and your forearms off the floor.",
        ),
        women: t(
            "Keep your body close together: stomach against your thighs, arms at your sides and forearms on the floor.",
        ),
    },
    sitting: {
        men: t("Sit on your left foot with your right foot upright."),
        women: t("Sit on your left side with both feet out to the right."),
    },
} satisfies Record<string, TGenderNote>;

export const postureList = [
    { pos: t("Takbir"), note: postures.takbir, refs: postureRefs.takbir },
    { pos: t("Standing"), note: postures.standing, refs: postureRefs.standing },
    { pos: t("Ruku"), note: postures.ruku, refs: postureRefs.ruku },
    { pos: t("Sujood"), note: postures.sujood, refs: postureRefs.sujood },
    { pos: t("Sitting"), note: postures.sitting, refs: postureRefs.sitting },
];
