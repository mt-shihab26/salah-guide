import { useEffect, useEffectEvent, useRef, useState } from "react";

import { flushSync } from "react-dom";

import { checkIdOf } from "@/lib/cards";

import { hasModifier, isTyping } from "@/lib/hotkeys";

import { t, tf } from "@/lib/i18n";

import { island, usePick } from "@/lib/island";

import { memorizedStore, setMemorized } from "@/lib/memorized";

import { keepAwake, lockPage } from "@/lib/overlay";

import { useStore } from "@/lib/store";

import { btnOutline, iconBtn, zenCard } from "@/lib/ui";

import { getParam, setParams } from "@/lib/url";

import { useBackClose } from "@/lib/use-back-close";

import { useSwipe } from "@/lib/use-swipe";

import { openZen, pageCards, zenStore } from "@/lib/zen";

import { CheckIcon } from "@/components/icons/check-icon";

import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { CloseIcon } from "@/components/icons/close-icon";

import { AnyCard } from "@/components/elements/any-card";

import { T } from "@/components/elements/t";

const currentCard = () => {
    const cards = pageCards();
    return cards.find((c) => c.getBoundingClientRect().bottom > innerHeight * 0.25) ?? cards[0];
};

export const Zen = island(() => {
    const pick = usePick();
    const zen = useStore(zenStore);
    const done = useStore(memorizedStore);
    const [ids, setIds] = useState<string[]>([]);
    const root = useRef<HTMLDivElement>(null);
    const prev = useRef<HTMLButtonElement>(null);
    const next = useRef<HTMLButtonElement>(null);
    const last = useRef(zen);
    const open = zen !== null;
    const id = zen?.id;
    const index = id ? ids.indexOf(id) : -1;
    const checkId = id && checkIdOf(id);

    const close = () => zenStore.set(null);

    const go = (delta: number) => {
        const to = ids[index + delta];
        if (!zen || !to) return;
        const focused = document.activeElement;
        flushSync(() => zenStore.set({ ...zen, id: to }));
        if (focused === next.current && next.current?.disabled) prev.current?.focus();
        if (focused === prev.current && prev.current?.disabled) next.current?.focus();
    };
    const swipe = useSwipe(go);

    useBackClose(open, () => getParam("zen") !== null, close);

    const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
        if (hasModifier(e)) return;
        const key = e.key.toLowerCase();
        if (!open) {
            if (key !== "z" || isTyping(e)) return;
            if (document.querySelector("dialog[open], [role=dialog], [data-drawer][data-open]"))
                return;
            const card = currentCard();
            if (!card) return;
            e.preventDefault();
            openZen(card.id);
            return;
        }
        if (key === "escape") close();
        else if (key === "j" || key === "arrowright") go(1);
        else if (key === "k" || key === "arrowleft") go(-1);
        else return;
        e.preventDefault();
        e.stopPropagation();
    });

    useEffect(() => {
        const fromUrl = getParam("zen");
        if (fromUrl && pageCards().some((c) => c.id === fromUrl)) openZen(fromUrl);
        const listener = (e: KeyboardEvent) => onKeyDown(e);
        document.addEventListener("keydown", listener, true);
        return () => document.removeEventListener("keydown", listener, true);
    }, []);

    useEffect(() => {
        const el = root.current;
        if (!open || !el) return;
        setIds(pageCards().map((c) => c.id));
        lockPage(el, true);
        keepAwake(true);
        el.querySelector<HTMLElement>("button")?.focus();
        return () => {
            lockPage(el, false);
            keepAwake(false);
            setParams({ zen: null });
            const card = document.getElementById(last.current!.id);
            card?.scrollIntoView({ block: "start" });
            if (card && !card.hasAttribute("tabindex")) card.setAttribute("tabindex", "-1");
            (last.current!.trigger ?? card)?.focus({ preventScroll: true });
        };
    }, [open]);

    useEffect(() => {
        if (!zen) return;
        last.current = zen;
        setParams({ zen: zen.id });
    }, [zen]);

    if (!id) return null;
    return (
        <div
            ref={root}
            role="dialog"
            aria-modal="true"
            aria-labelledby="zen-title"
            className="fixed inset-0 z-60 flex flex-col bg-background pt-[env(safe-area-inset-top)] pb-[max(env(safe-area-inset-bottom),var(--player-h,0px))] text-foreground print:hidden"
        >
            <h2 id="zen-title" className="sr-only">
                <T t={t("Zen mode")} />
            </h2>
            <header className="flex min-h-14 flex-none items-center gap-2 px-3 sm:px-5">
                <button
                    type="button"
                    className={iconBtn}
                    onClick={close}
                    aria-label={pick(t("Close zen mode"))}
                >
                    <CloseIcon size={20} />
                </button>
                <p className="flex-1 text-xs text-muted-foreground tabular-nums" aria-live="polite">
                    {index >= 0 && (
                        <T t={tf("{n} of {total}", { n: index + 1, total: ids.length })} />
                    )}
                </p>
                {checkId && (
                    <label className="relative inline-flex min-h-9 cursor-pointer items-center gap-2 border border-input bg-background py-1 pr-3 pl-2 text-[0.8rem] font-medium shadow-xs hover:bg-accent has-checked:border-primary/50 has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
                        <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={done.has(checkId)}
                            onChange={(e) => setMemorized(checkId, e.currentTarget.checked)}
                        />
                        <span
                            aria-hidden="true"
                            className="grid size-4.5 flex-none place-items-center border border-input bg-background text-transparent peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground"
                        >
                            <CheckIcon size={13} strokeWidth={3} />
                        </span>
                        <T t={t("Memorized")} />
                    </label>
                )}
            </header>

            <div
                key={id}
                {...swipe}
                className="scrollbar-slim flex-1 overflow-y-auto overscroll-contain"
            >
                <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-10">
                    <div data-zen-card className={zenCard}>
                        <AnyCard id={id} mode="overlay" />
                    </div>
                    <p className="mt-8 hidden text-center text-xs text-muted-foreground sm:block">
                        <T t={t("Press Esc to close.")} />
                    </p>
                </div>
            </div>

            <footer className="flex flex-none gap-2.5 px-3 py-3 sm:justify-center sm:px-5">
                <button
                    ref={prev}
                    type="button"
                    className={`${btnOutline} min-h-12 flex-1 sm:flex-none sm:px-8`}
                    onClick={() => go(-1)}
                    disabled={index <= 0}
                >
                    <ChevronLeftIcon size={18} />
                    <T t={t("Previous")} />
                </button>
                <button
                    ref={next}
                    type="button"
                    className={`${btnOutline} min-h-12 flex-1 sm:flex-none sm:px-8`}
                    onClick={() => go(1)}
                    disabled={index === ids.length - 1}
                >
                    <T t={t("Next")} />
                    <ChevronRightIcon size={18} />
                </button>
            </footer>
        </div>
    );
});
