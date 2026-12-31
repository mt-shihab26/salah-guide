import type { TCardView } from "@/lib/cards";

import { bismillah } from "@/data/recitations";

import { stepRefs } from "@/data/refs";

import { steps } from "@/data/steps";

import { checkIdOf, FollowerContext } from "@/lib/cards";

import { cx } from "@/lib/cx";

import { num, t, tf, withLang } from "@/lib/i18n";

import { island, useLang } from "@/lib/island";

import { card, hide, viewIn } from "@/lib/ui";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { CardCheck } from "@/components/elements/card-check";

import { FardBadge } from "@/components/elements/fard-badge";

import { GenderNotes } from "@/components/elements/gender-notes";

import { ListenButton } from "@/components/elements/listen-button";

import { Peek } from "@/components/elements/peek";

import { Posture } from "@/components/elements/posture";

import { Recitation } from "@/components/elements/recitation";

import { RukuTable } from "@/components/elements/ruku-table";

import { ShareButton } from "@/components/elements/share-button";

import { Sources } from "@/components/elements/sources";

import { StepNote } from "@/components/elements/step-note";

import { T } from "@/components/elements/t";

import { ZenButton } from "@/components/elements/zen-button";

type TProps = Partial<TCardView> & {
    id: string;
};

const textBlock = "grid gap-1.5 text-[0.95rem] [&_strong]:font-semibold [&_strong]:text-foreground";

export const StepCard = island(
    ({ id, mode = "page", kind, follower = false, nafl = false }: TProps) => {
        const lang = useLang();
        const step = steps.find((s) => s.id === id);
        if (!step) return null;

        const onPage = mode === "page";
        const repeatRecs = (step.repeatFrom ?? []).flatMap(
            (from) => steps.find((s) => s.id === from)?.recitations ?? [],
        );
        const hasAudio = [...repeatRecs, ...(step.recitations ?? [])].some((r) => r.audio);
        const checkId = checkIdOf(id);
        const imamNote = mode === "pray" && !follower ? undefined : step.imamNote;

        return (
            <FollowerContext value={follower}>
                <article
                    className={cx(
                        card,
                        viewIn,
                        onPage && "mb-3.5",
                        "group/step px-4 pt-4.5 pb-5 transition-colors target:border-ring target:ring-3 target:ring-ring/20 has-[[data-check]:checked]:border-primary/40 sm:px-7 sm:pt-6 sm:pb-6.5 print:break-inside-avoid print:shadow-none",
                    )}
                    id={onPage ? id : undefined}
                    aria-labelledby={onPage ? `${id}-title` : undefined}
                >
                    <header className="flex flex-wrap items-center gap-3">
                        {mode !== "pray" && (
                            <span
                                className="grid size-9 flex-none place-items-center border bg-secondary text-sm font-semibold text-secondary-foreground tabular-nums group-has-[[data-check]:checked]/step:border-primary group-has-[[data-check]:checked]/step:bg-primary group-has-[[data-check]:checked]/step:text-primary-foreground"
                                aria-hidden="true"
                            >
                                <T t={num(step.num)} />
                            </span>
                        )}
                        <div className="min-w-0 flex-1 max-sm:basis-[calc(100%-3rem)]">
                            <h3
                                id={onPage ? `${id}-title` : undefined}
                                className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-lg font-semibold tracking-tight sm:text-xl"
                            >
                                {mode !== "pray" && (
                                    <span className="sr-only">
                                        <T t={tf("Step {n}: ", { n: step.num })} />
                                    </span>
                                )}
                                <T t={step.title} />
                            </h3>
                            {(step.applies || step.fard) && (
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                    {step.fard && <FardBadge label={step.fard} />}
                                    {step.applies && (
                                        <p className="inline-flex border border-primary/30 bg-primary/10 px-2 py-px text-xs font-semibold text-primary">
                                            <T t={step.applies} />
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="flex flex-none items-center gap-2 max-sm:w-full max-sm:justify-end">
                            {onPage && checkId && <CardCheck id={checkId} label={step.title} />}
                            {hasAudio && <ListenButton />}
                            {onPage && <ShareButton id={id} title={step.title} />}
                            {onPage && <ZenButton id={id} />}
                        </div>
                    </header>

                    {(step.intro || step.posture) && (
                        <div className="mt-3 flex items-start gap-4">
                            {step.posture && <Posture posture={step.posture} />}
                            {step.intro && (
                                <div
                                    className={cx(
                                        "min-w-0 flex-1",
                                        textBlock,
                                        step.recitations && hide.instructions,
                                    )}
                                >
                                    {step.intro.map((text) => (
                                        <p key={text.en}>
                                            <T t={text} md />
                                        </p>
                                    ))}
                                    {step.kindNotes?.fard && kind !== "other" && (
                                        <p>
                                            <T t={step.kindNotes.fard} md />
                                        </p>
                                    )}
                                    {step.kindNotes && kind !== "fard" && (
                                        <p>
                                            <T t={step.kindNotes.other} md />
                                        </p>
                                    )}
                                    {step.naflNote && (mode !== "pray" || nafl) && (
                                        <p>
                                            <T t={step.naflNote} md />
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {(imamNote || step.genderNotes) && (
                        <div className={`mt-3.5 grid gap-2 ${hide.instructions}`}>
                            {step.genderNotes && <GenderNotes notes={step.genderNotes} />}
                            {imamNote && (
                                <div>
                                    <StepNote label={t("Behind an imam")} text={imamNote} />
                                </div>
                            )}
                        </div>
                    )}

                    {step.bismillahPeek && (
                        <Peek title={t("Show Bismillah")}>
                            <Recitation rec={bismillah} />
                        </Peek>
                    )}

                    {repeatRecs.length > 0 && (
                        <Peek title={t("Show Bismillah & Al-Fatihah again")}>
                            {repeatRecs.map((r, i) => (
                                <Recitation key={i} rec={r} />
                            ))}
                        </Peek>
                    )}

                    {step.recitations && (
                        <div className="mt-4 grid gap-3">
                            {step.recitations.map((r, i) => (
                                <Recitation key={i} rec={r} />
                            ))}
                        </div>
                    )}

                    {step.table && <RukuTable />}

                    {step.outro && (
                        <div
                            className={`mt-4 border-t border-dashed pt-3.5 ${textBlock} ${hide.instructions}`}
                        >
                            {step.outro.map((text) => (
                                <p key={text.en}>
                                    <T t={text} md />
                                </p>
                            ))}
                        </div>
                    )}

                    {onPage && step.branches && (
                        <div className="mt-3.5 grid gap-2">
                            {step.branchesIntro && (
                                <p className={`${textBlock} ${hide.instructions}`}>
                                    <T t={step.branchesIntro} md />
                                </p>
                            )}
                            <ul className="grid list-none gap-2 p-0">
                                {step.branches.map((b, i) => (
                                    <li key={i}>
                                        <a
                                            className="flex min-h-12 items-center justify-between gap-3 border bg-background px-3.5 py-2 text-[0.9rem] font-medium text-foreground no-underline transition-colors hover:border-input hover:bg-accent"
                                            href={withLang(lang, b.href)}
                                        >
                                            <span>
                                                <T t={b.label} />
                                            </span>
                                            <ChevronRightIcon size={18} className="text-primary" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <Sources refs={stepRefs[id]?.refs} notes={stepRefs[id]?.notes} />
                </article>
            </FollowerContext>
        );
    },
);
