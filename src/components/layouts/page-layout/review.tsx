import { useEffect, useEffectEvent, useRef, useState } from "react";
import { checklist } from "@/data/checklist";
import { PracticeContext } from "@/lib/cards";
import { reviewOpenStore } from "@/lib/dialogs";
import { t, tf } from "@/lib/i18n";
import { keepAwake } from "@/lib/keep-awake";
import { dueIds, grade } from "@/lib/review";
import { useStore } from "@/lib/store";
import { getParam, setParams } from "@/lib/url";
import { useBackClose } from "@/lib/use-back-close";
import { usePick } from "@/lib/use-lang";
import { CheckIcon } from "@/components/icons/check-icon";
import { CloseIcon } from "@/components/icons/close-icon";
import { AnyCard } from "@/components/elements/any-card";
import { island } from "@/components/elements/island";
import { LangSelect } from "@/components/elements/lang-select";
import { Logo } from "@/components/elements/logo";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

const locks: HTMLElement[] = [];
let blocked: [HTMLElement, boolean][] = [];

const blockAround = (panel: HTMLElement) => {
    let node: HTMLElement = panel;
    while (node !== document.body && node.parentElement) {
        const parent: HTMLElement = node.parentElement;
        for (const el of parent.children) {
            if (el === node || !(el instanceof HTMLElement) || el.tagName === "SCRIPT") continue;
            if (el.hasAttribute("data-lock-keep")) continue;
            blocked.push([el, el.inert]);
            el.inert = true;
        }
        node = parent;
    }
};

const lockPage = (panel: HTMLElement, on: boolean) => {
    const i = locks.indexOf(panel);
    if (on === i >= 0) return;
    if (on) locks.push(panel);
    else locks.splice(i, 1);
    blocked.forEach(([el, inert]) => (el.inert = inert));
    blocked = [];
    const top = locks.at(-1);
    if (top) blockAround(top);
    document.body.style.overflow = top ? "hidden" : "";
};

const cardIdOf = (checkId: string) =>
    checklist.flatMap((g) => g.items).find((it) => it.id === checkId)?.step;

type TSession = { queue: string[]; index: number; reviewed: boolean };

const newSession = (startAt: string | null): TSession => {
    const queue = dueIds().filter((id) => cardIdOf(id));
    if (startAt === "done") return { queue, index: queue.length, reviewed: true };
    return { queue, index: Math.max(0, startAt ? queue.indexOf(startAt) : 0), reviewed: false };
};

export const Review = island(() => {
    const pick = usePick();
    const open = useStore(reviewOpenStore);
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
        if (
            !open ||
            e.key !== "Escape" ||
            document.querySelector("[role=combobox][aria-expanded=true]")
        )
            return;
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
        document.body.dataset.overlay = "";
        keepAwake(true);
        el.querySelector<HTMLElement>("button")?.focus();
        return () => {
            lockPage(el, false);
            delete document.body.dataset.overlay;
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

    return (
        <div
            ref={root}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            className="fixed inset-0 z-60 flex flex-col bg-background pt-[env(safe-area-inset-top)] pb-(--bar-h) text-foreground print:hidden"
        >
            <header className="flex min-h-14 flex-none items-center gap-2 px-3 sm:px-5">
                <Button
                    type="button"
                    variant="icon"
                    onClick={close}
                    aria-label={pick(t("Close review"))}
                >
                    <CloseIcon size={20} />
                </Button>
                <Logo size={30} />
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
                <LangSelect />
            </header>

            <div
                key={current ?? "done"}
                className="scrollbar-slim flex-1 overflow-y-auto overscroll-contain pb-(--player-h,0px)"
            >
                <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-10 lg:max-w-5xl xl:max-w-6xl">
                    {cardId && (
                        <section>
                            <p className="mb-5 text-center text-sm text-muted-foreground">
                                <T t={t("Recite it from memory, then tap to check.")} />
                            </p>
                            <div data-practice data-review-card>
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
                                            : t("Nothing to review today — come back tomorrow.")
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
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="min-h-11 px-6"
                                    onClick={close}
                                >
                                    <T t={t("Close")} />
                                </Button>
                            </div>
                        </section>
                    )}
                </div>
            </div>

            {current && (
                <footer className="fixed inset-x-0 bottom-0 h-(--bar-h) border-t bg-background pb-[env(safe-area-inset-bottom)]">
                    <div className="mx-auto flex h-full max-w-2xl items-center gap-2 px-4 lg:max-w-5xl xl:max-w-6xl">
                        <Button
                            type="button"
                            variant="outline"
                            className="min-h-12 flex-1"
                            onClick={() => answer(false)}
                        >
                            <T t={t("I forgot")} />
                        </Button>
                        <Button
                            type="button"
                            className="min-h-12 flex-1"
                            onClick={() => answer(true)}
                        >
                            <T t={t("I remembered")} />
                        </Button>
                    </div>
                </footer>
            )}
        </div>
    );
});
