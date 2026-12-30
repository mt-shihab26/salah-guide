import { useEffect, useEffectEvent, useRef, useState } from "react";

import { cardIdOf, PracticeContext } from "@/lib/cards";

import { reviewOpenStore } from "@/lib/dialogs";

import { t, tf, withLang } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { keepAwake, lockPage } from "@/lib/overlay";

import { dueIds, grade, useDueIds } from "@/lib/review";

import { useStore } from "@/lib/store";

import { btnOutline, btnPrimary, iconBtn, zenCard } from "@/lib/ui";

import { getParam, setParams } from "@/lib/url";

import { useBackClose } from "@/lib/use-back-close";

import { CheckIcon } from "@/components/icons/check-icon";

import { CloseIcon } from "@/components/icons/close-icon";

import { AnyCard } from "@/components/elements/any-card";

import { T } from "@/components/elements/t";

type TSession = { queue: string[]; index: number; reviewed: boolean };

const isOnPage = (id: string) => {
    const cardId = cardIdOf(id);
    return !!cardId && !!document.querySelector(`main article[id="${cardId}"]`);
};

const newSession = (startAt: string | null): TSession => {
    const queue = dueIds().filter(isOnPage);
    if (startAt === "done") return { queue, index: queue.length, reviewed: true };
    return { queue, index: Math.max(0, startAt ? queue.indexOf(startAt) : 0), reviewed: false };
};

export const Review = island(() => {
    const lang = useLang();
    const pick = usePick();
    const open = useStore(reviewOpenStore);
    const due = useDueIds();
    const [session, setSession] = useState<TSession | null>(null);
    const root = useRef<HTMLDivElement>(null);
    const startAt = useRef<string | null>(null);
    const current = session?.queue[session.index];
    const cardId = current && cardIdOf(current);

    const close = () => reviewOpenStore.set(false);

    const answer = (remembered: boolean) => {
        if (!session || !current) return;
        grade(current, remembered);
        setSession({ ...session, index: session.index + 1, reviewed: true });
    };

    useBackClose(open, () => getParam("review") !== null, close);

    const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
        if (!open || e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        close();
    });

    useEffect(() => {
        const fromUrl = getParam("review");
        if (fromUrl !== null) {
            startAt.current = fromUrl || null;
            reviewOpenStore.set(true);
        }
        const listener = (e: KeyboardEvent) => onKeyDown(e);
        document.addEventListener("keydown", listener, true);
        return () => document.removeEventListener("keydown", listener, true);
    }, []);

    useEffect(() => {
        const el = root.current;
        if (!open || !el) return;
        const opener = document.activeElement as HTMLElement | null;
        setSession(newSession(startAt.current));
        startAt.current = null;
        lockPage(el, true);
        keepAwake(true);
        el.querySelector<HTMLElement>("button")?.focus();
        return () => {
            lockPage(el, false);
            keepAwake(false);
            setSession(null);
            setParams({ review: null });
            opener?.focus();
        };
    }, [open]);

    useEffect(() => {
        if (open && session) setParams({ review: current ?? "done" });
    }, [open, session, current]);

    if (!open) return null;

    const missing = session && !current ? due.filter((id) => !isOnPage(id)) : [];
    const surahsLeft = missing.filter((id) => id.startsWith("c-s-")).length;
    const salahLeft = missing.length - surahsLeft;

    return (
        <div
            ref={root}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            className="fixed inset-0 z-60 flex flex-col bg-background pt-[env(safe-area-inset-top)] pb-[max(env(safe-area-inset-bottom),var(--player-h,0px))] text-foreground print:hidden"
        >
            <header className="flex min-h-14 flex-none items-center gap-2 px-3 sm:px-5">
                <button
                    type="button"
                    className={iconBtn}
                    onClick={close}
                    aria-label={pick(t("Close review"))}
                >
                    <CloseIcon size={20} />
                </button>
                <h2 id="review-title" className="text-sm font-semibold">
                    <T t={t("Review")} />
                </h2>
                <p
                    className="ml-auto text-xs text-muted-foreground tabular-nums"
                    aria-live="polite"
                >
                    {session && current && (
                        <T
                            t={tf("{n} of {total}", {
                                n: session.index + 1,
                                total: session.queue.length,
                            })}
                        />
                    )}
                </p>
            </header>

            <div
                key={current ?? "done"}
                className="scrollbar-slim flex-1 overflow-y-auto overscroll-contain"
            >
                <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-10">
                    {cardId && (
                        <section>
                            <p className="mb-5 text-center text-sm text-muted-foreground">
                                <T t={t("Recite it from memory, then tap to check.")} />
                            </p>
                            <div data-practice data-zen-card data-review-card className={zenCard}>
                                <PracticeContext value>
                                    <AnyCard id={cardId} mode="overlay" />
                                </PracticeContext>
                            </div>
                        </section>
                    )}
                    {session && !current && (
                        <section className="py-10 text-center">
                            <span
                                className="mx-auto grid size-16 place-items-center bg-primary text-primary-foreground"
                                aria-hidden="true"
                            >
                                <CheckIcon size={34} strokeWidth={2.5} />
                            </span>
                            <h2 className="mt-5 text-2xl font-bold tracking-tight">
                                <T
                                    t={
                                        session.reviewed
                                            ? t("Review complete")
                                            : t("Nothing to review on this page")
                                    }
                                />
                            </h2>
                            {session.reviewed && (
                                <p className="mt-2 text-muted-foreground">
                                    <T
                                        t={t("Each item's next review is scheduled automatically.")}
                                    />
                                </p>
                            )}
                            <div className="mt-7 grid gap-2.5 sm:flex sm:justify-center">
                                {salahLeft > 0 && (
                                    <a
                                        href={withLang(lang, "/salah?review")}
                                        className={`${btnPrimary} min-h-11 px-6`}
                                    >
                                        <T
                                            t={tf("{n} more to review on the Salah Steps page", {
                                                n: salahLeft,
                                            })}
                                        />
                                    </a>
                                )}
                                {surahsLeft > 0 && (
                                    <a
                                        href={withLang(lang, "/surahs?review")}
                                        className={`${btnPrimary} min-h-11 px-6`}
                                    >
                                        <T
                                            t={tf("{n} more to review on the Short Surahs page", {
                                                n: surahsLeft,
                                            })}
                                        />
                                    </a>
                                )}
                                <button
                                    type="button"
                                    className={`${btnOutline} min-h-11 px-6`}
                                    onClick={close}
                                >
                                    <T t={t("Close")} />
                                </button>
                            </div>
                        </section>
                    )}
                </div>
            </div>

            {current && (
                <footer className="flex flex-none gap-2.5 px-3 py-3 sm:justify-center sm:px-5">
                    <button
                        type="button"
                        className={`${btnOutline} min-h-12 flex-1 sm:flex-none sm:px-8`}
                        onClick={() => answer(false)}
                    >
                        <T t={t("I forgot")} />
                    </button>
                    <button
                        type="button"
                        className={`${btnPrimary} min-h-12 flex-1 sm:flex-none sm:px-8`}
                        onClick={() => answer(true)}
                    >
                        <T t={t("I remembered")} />
                    </button>
                </footer>
            )}
        </div>
    );
});
