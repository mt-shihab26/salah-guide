import { surahLessons } from "@/data/lessons";
import { t, tf } from "@/lib/i18n";
import { useNextLesson } from "@/lib/next-lesson";
import { island } from "@/components/elements/island";
import { LessonRow } from "@/components/elements/lesson-row";
import { Peek } from "@/components/elements/peek";
import { T } from "@/components/elements/t";

export const SurahList = island(() => {
    const { done, total } = useNextLesson(surahLessons);
    return (
        <div className="grid gap-4">
            <Peek title={t("When to recite these")}>
                <p className="text-[0.95rem]">
                    <T
                        t={t(
                            "Recite any of these after Al-Fatihah. In Fard prayers, recite one in the first two rakats only; in Sunnah, Nafl and Witr, recite one in every rakat. Use a different Surah each time, in the order they appear in the Quran, and recite Bismillah before each one.",
                        )}
                    />
                </p>
                <p className="text-[0.95rem]">
                    <T
                        t={t(
                            "The additional Surahs shown in the steps are examples, not mandatory specific Surahs.",
                        )}
                    />
                </p>
            </Peek>
            <section>
                <p className="mb-2 px-1 text-sm text-muted-foreground tabular-nums">
                    <T t={tf("{n} of {total} memorized", { n: done, total })} />
                </p>
                <ul className="m-0 list-none divide-y overflow-hidden border bg-card p-0 text-card-foreground lg:grid lg:grid-cols-2 lg:[&>li:nth-child(odd)]:border-r lg:[&>li:nth-last-child(2):nth-child(odd)]:border-b-0">
                    {surahLessons.map((x) => (
                        <LessonRow key={x.id} lesson={x} />
                    ))}
                </ul>
            </section>
        </div>
    );
});
