import { useEffect } from "react";

import { hasModifier, isTyping } from "@/lib/hotkeys";

import { togglePractice } from "@/lib/practice";

const isDialogOpen = () =>
    !!document.querySelector("dialog[open], [role=dialog], [data-drawer][data-open]");

const moveToCard = (direction: 1 | -1) => {
    const cards = [...document.querySelectorAll<HTMLElement>("main article[id], main #rakats")];
    const paddingOf = (el: HTMLElement) =>
        (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) +
        (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
    const tops = cards.map((c) => c.getBoundingClientRect().top - paddingOf(c));
    const below = tops.findIndex((top) => top > 4);
    const next = below === -1 ? cards.length : below;
    const reading = next - 1;
    const back = reading >= 0 && tops[reading] < -4 ? reading : Math.max(0, reading - 1);
    const target = cards[direction === 1 ? next : back];
    if (!target) return false;
    target.scrollIntoView({ block: "start" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    return true;
};

export const KeyboardNav = () => {
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (hasModifier(e) || isTyping(e)) return;
            const key = e.key.toLowerCase();
            if (key === "p" && !document.querySelector("dialog[open]")) togglePractice();
            if ((key === "j" || key === "k") && !isDialogOpen() && moveToCard(key === "j" ? 1 : -1))
                e.preventDefault();
        };
        const onClick = (e: MouseEvent) => {
            const link = (e.target as HTMLElement).closest('a[href^="#"]');
            const id = link?.getAttribute("href")!.slice(1);
            const el = id ? document.getElementById(id) : null;
            if (!el) return;
            if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
            requestAnimationFrame(() => el.focus({ preventScroll: true }));
        };
        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("click", onClick);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("click", onClick);
        };
    }, []);
    return null;
};
