import type { TL } from "@/lib/i18n";
import type { TSectionId } from "@/types/content";
import { checkIdFor } from "@/data/checklist";
import { sections, steps } from "@/data/steps";
import { surahs } from "@/data/surahs";
import { t } from "@/lib/i18n";

export type TGuideId = "ready" | "wudu" | "rakats" | "imam" | "women" | "sahw";

export type TLesson = {
    id: string;
    href: string;
    title: TL;
    num?: number;
    check?: string;
};

export type TLessonGroup = {
    id: "before" | TSectionId;
    badge: string;
    title: TL;
    intro?: TL;
    lessons: TLesson[];
};

const guide = (id: TGuideId, title: TL): TLesson => ({ id, href: `/learn/salah/${id}`, title });

export const salahGroups: TLessonGroup[] = [
    {
        id: "before",
        badge: "۞",
        title: t("Before Salah"),
        lessons: [
            guide("ready", t("Be ready to pray")),
            guide("wudu", t("How to make wudu")),
            guide("rakats", t("Rakats of each prayer")),
            guide("imam", t("Praying behind an imam")),
            guide("women", t("Women's prayer")),
            guide("sahw", t("Made a mistake? Sajdah Sahw")),
        ],
    },
    ...sections.map((sec) => ({
        ...sec,
        lessons: steps
            .filter((s) => s.section === sec.id)
            .map((s) => ({
                id: s.id,
                href: `/learn/salah/${s.id}`,
                title: s.tocTitle ?? s.title,
                num: s.num,
                check: s.check ?? checkIdFor(s.id),
            })),
    })),
];

export const salahLessons = salahGroups.flatMap((g) => g.lessons);

export const surahLessons: TLesson[] = surahs.map((s) => ({
    id: `surah-${s.id}`,
    href: `/learn/surahs/${s.id}`,
    title: s.name,
    num: s.number,
    check: checkIdFor(`surah-${s.id}`),
}));

export const lessonsNear = (id: string) =>
    surahLessons.some((x) => x.id === id) ? surahLessons : salahLessons;

export const groupOf = (id: string) => salahGroups.find((g) => g.lessons.some((x) => x.id === id))!;
