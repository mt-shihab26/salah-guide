import type { TLesson } from "@/data/lessons";

import { memorizedStore } from "@/lib/memorized";

import { useStore } from "@/lib/store";

export const useNextLesson = (lessons: TLesson[]) => {
    const memorized = useStore(memorizedStore);
    const items = lessons.filter((x) => x.check);
    const done = items.filter((x) => memorized.has(x.check!)).length;
    const next = items.find((x) => !memorized.has(x.check!)) ?? items[0];
    return { next, done, total: items.length };
};
