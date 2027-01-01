import { useEffect, useState } from "react";
import { salahGroups } from "@/data/lessons";
import { num, t, tf } from "@/lib/i18n";
import { memorizedStore } from "@/lib/memorized";
import { useStore } from "@/lib/store";
import { getParam, setParams } from "@/lib/url";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/icons/check-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { island } from "@/components/elements/island";
import { LessonRow } from "@/components/elements/lesson-row";
import { T } from "@/components/elements/t";

export const LessonGroups = island(() => {
    const [open, setOpen] = useState<string | null>(null);
    const memorized = useStore(memorizedStore);

    useEffect(() => setOpen(getParam("part")), []);

    const toggle = (id: string) => {
        const to = open === id ? null : id;
        setOpen(to);
        setParams({ part: to });
    };

    return (
        <div className="grid gap-3">
            {salahGroups.map((g) => {
                const isOpen = open === g.id;
                const checks = g.lessons.flatMap((x) => x.check ?? []);
                const done = checks.filter((id) => memorized.has(id)).length;
                const complete = checks.length > 0 && done === checks.length;
                return (
                    <section
                        key={g.id}
                        className="overflow-hidden border bg-card text-card-foreground"
                    >
                        <h2>
                            <button
                                type="button"
                                id={`part-${g.id}`}
                                aria-expanded={isOpen}
                                aria-controls={`lessons-${g.id}`}
                                onClick={() => toggle(g.id)}
                                className="flex min-h-18 w-full cursor-pointer items-center gap-3.5 px-4 py-3 text-left transition-colors hover:bg-accent"
                            >
                                <span
                                    className={cn(
                                        "grid size-11 flex-none place-items-center font-bold tabular-nums",
                                        complete
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-primary/10 text-primary",
                                    )}
                                    aria-hidden="true"
                                >
                                    {complete ? (
                                        <CheckIcon size={20} strokeWidth={3} />
                                    ) : (
                                        <T t={num(g.badge)} />
                                    )}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block font-semibold">
                                        <T t={g.title} />
                                    </span>
                                    <span className="block text-sm text-muted-foreground tabular-nums">
                                        <T
                                            t={
                                                checks.length
                                                    ? tf("{n} of {total} memorized", {
                                                          n: done,
                                                          total: checks.length,
                                                      })
                                                    : t("What to know first")
                                            }
                                        />
                                    </span>
                                </span>
                                <ChevronDownIcon
                                    size={20}
                                    className={cn(
                                        "flex-none text-muted-foreground transition-transform",
                                        isOpen && "rotate-180",
                                    )}
                                />
                            </button>
                        </h2>
                        <div
                            id={`lessons-${g.id}`}
                            role="region"
                            aria-labelledby={`part-${g.id}`}
                            hidden={!isOpen}
                            className="border-t"
                        >
                            {g.intro && (
                                <p className="px-4 pt-3 pb-2 text-sm text-muted-foreground">
                                    <T t={g.intro} md />
                                </p>
                            )}
                            <ul className="m-0 list-none divide-y p-0">
                                {g.lessons.map((x) => (
                                    <LessonRow key={x.id} lesson={x} />
                                ))}
                            </ul>
                        </div>
                    </section>
                );
            })}
        </div>
    );
});
