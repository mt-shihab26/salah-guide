import type { TCardView } from "@/lib/cards";
import { bismillah } from "@/data/recitations";
import { stepImamRefs, stepRefs } from "@/data/refs";
import { steps } from "@/data/steps";
import { FollowerContext } from "@/lib/cards";
import { t, tf, withLang } from "@/lib/i18n";
import { useLang } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { FardBadge } from "@/components/elements/fard-badge";
import { GenderNotes } from "@/components/elements/gender-notes";
import { island } from "@/components/elements/island";
import { ListenButton } from "@/components/elements/listen-button";
import { Peek } from "@/components/elements/peek";
import { Posture } from "@/components/elements/posture";
import { Recitations } from "@/components/elements/recitations";
import { RefLinks } from "@/components/elements/ref-links";
import { References } from "@/components/elements/references";
import { RukuTable } from "@/components/elements/ruku-table";
import { ShareButton } from "@/components/elements/share-button";
import { StepNote } from "@/components/elements/step-note";
import { T } from "@/components/elements/t";

type TProps = Partial<TCardView> & {
    id: string;
};

const textBlock = "grid gap-1.5 [&_strong]:font-semibold";

export const StepCard = island(
    ({ id, mode = "page", kind, follower = false, nafl = false }: TProps) => {
        const lang = useLang();
        const step = steps.find((s) => s.id === id);
        if (!step) return null;

        const onPage = mode === "page";
        const Heading = onPage ? "h1" : "h2";
        const repeatRecs = (step.repeatFrom ?? []).flatMap(
            (from) => steps.find((s) => s.id === from)?.recitations ?? [],
        );
        const hasAudio = [...repeatRecs, ...(step.recitations ?? [])].some((r) => r.audio);

        return (
            <FollowerContext value={follower}>
                <article>
                    <div className="min-w-0">
                        <header className="flex items-center gap-4">
                            {step.posture && <Posture posture={step.posture} />}
                            <div className="min-w-0 flex-1">
                                {onPage && (
                                    <p className="text-sm font-medium text-muted-foreground">
                                        <T t={tf("Step {n}", { n: step.num })} />
                                    </p>
                                )}
                                <Heading className="text-[1.65rem] leading-tight font-bold tracking-tight text-balance sm:text-3xl">
                                    <T t={step.title} />
                                </Heading>
                                {(step.applies || step.fard) && (
                                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                                        {step.fard && <FardBadge label={step.fard} />}
                                        {step.applies && <FardBadge label={step.applies} />}
                                    </div>
                                )}
                            </div>
                        </header>

                        {step.intro && (
                            <div
                                className={cn(
                                    "mt-4",
                                    textBlock,
                                    step.recitations && "[[data-hide~=instructions]_&]:hidden",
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

                        {follower && step.imamNote && (
                            <div className="mt-4 [[data-hide~=instructions]_&]:hidden">
                                <StepNote
                                    label={t("Behind an imam")}
                                    text={step.imamNote}
                                    refs={stepImamRefs[id]}
                                />
                            </div>
                        )}

                        {(hasAudio || onPage) && (
                            <div className="mt-4 flex items-center gap-2">
                                {hasAudio && <ListenButton />}
                                {onPage && <ShareButton title={step.title} />}
                            </div>
                        )}

                        {step.recitations && <Recitations recs={step.recitations} />}
                        {step.table && <RukuTable />}

                        {step.outro && (
                            <div
                                className={cn(
                                    "mt-5",
                                    textBlock,
                                    "[[data-hide~=instructions]_&]:hidden",
                                )}
                            >
                                {step.outro.map((text) => (
                                    <p key={text.en}>
                                        <T t={text} md />
                                    </p>
                                ))}
                            </div>
                        )}

                        {onPage && step.branches && (
                            <div className="mt-5 grid gap-2">
                                {step.branchesIntro && (
                                    <p className="text-sm font-semibold">
                                        <T t={step.branchesIntro} md />
                                    </p>
                                )}
                                <ul className="m-0 list-none divide-y overflow-hidden border bg-card p-0 text-card-foreground">
                                    {step.branches.map((b, i) => (
                                        <li key={i}>
                                            <a
                                                className="flex min-h-14 w-full items-center gap-3.5 px-4 py-2.5 text-left text-foreground no-underline transition-colors hover:bg-accent active:bg-accent"
                                                href={withLang(lang, b.href)}
                                            >
                                                <span className="flex-1 text-[0.95rem] font-medium">
                                                    <T t={b.label} />
                                                </span>
                                                <ChevronRightIcon
                                                    size={18}
                                                    className="flex-none text-muted-foreground"
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                    <div className="mt-5 grid gap-2.5">
                        {step.bismillahPeek && (
                            <Peek title={t("Show Bismillah")} flush>
                                <Recitations recs={[bismillah]} plain />
                            </Peek>
                        )}
                        {repeatRecs.length > 0 && (
                            <Peek title={t("Show Bismillah & Al-Fatihah again")} flush>
                                <Recitations recs={repeatRecs} plain />
                            </Peek>
                        )}
                        {step.genderNotes && (
                            <div className="grid gap-2 [[data-hide~=instructions]_&]:hidden">
                                <GenderNotes notes={step.genderNotes} />
                            </div>
                        )}
                        {mode !== "pray" && step.imamNote && (
                            <Peek title={t("Behind an imam")}>
                                <p className="text-[0.95rem]">
                                    <T t={step.imamNote} md />
                                </p>
                                <RefLinks refs={stepImamRefs[id]} />
                            </Peek>
                        )}
                        <References {...stepRefs[id]} />
                    </div>
                </article>
            </FollowerContext>
        );
    },
);
