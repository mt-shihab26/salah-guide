import type { TLesson } from "@/data/lessons";

import { num, t, withLang } from "@/lib/i18n";

import { useLang } from "@/lib/island";

import { useMemorized } from "@/lib/memorized";

import { listRow } from "@/lib/ui";

import { CheckIcon } from "@/components/icons/check-icon";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { InfoIcon } from "@/components/icons/info-icon";

import { T } from "@/components/elements/t";

type TProps = {
    lesson: TLesson;
};

export const LessonRow = ({ lesson }: TProps) => {
    const lang = useLang();
    const done = useMemorized(lesson.check ?? "");
    return (
        <li>
            <a href={withLang(lang, lesson.href)} className={listRow}>
                <span
                    data-done={done ? "" : undefined}
                    className="grid size-8 flex-none place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground tabular-nums data-done:bg-primary data-done:text-primary-foreground"
                >
                    {done && <CheckIcon size={16} strokeWidth={3} />}
                    {!done && lesson.num && <T t={num(lesson.num)} />}
                    {!lesson.num && <InfoIcon size={16} />}
                </span>
                <span className="min-w-0 flex-1 font-medium">
                    <T t={lesson.title} />
                    {done && (
                        <span className="sr-only">
                            {" "}
                            <T t={t("(memorized)")} />
                        </span>
                    )}
                </span>
                <ChevronRightIcon size={18} className="flex-none text-muted-foreground" />
            </a>
        </li>
    );
};
