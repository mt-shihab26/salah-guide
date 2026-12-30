import type { RefObject } from "react";

import { useEffect } from "react";

import { lockPage } from "@/lib/overlay";

import { createSavedStore, createStore, isBrowser, useStore } from "@/lib/store";

import { getParam, setParams } from "@/lib/url";

import { useBackClose } from "@/lib/use-back-close";

export type TDrawerId = "toc" | "checklist";

const MEDIA: Record<TDrawerId, string> = { toc: "(min-width: 1024px)", checklist: "not all" };

export const drawerStore = createStore<TDrawerId | null>(null);

export const tocCollapsedStore = createSavedStore<boolean>({
    key: "salah:layout",
    initial: false,
    parse: (raw) => JSON.parse(raw)?.toc === true,
    format: (toc) => JSON.stringify({ toc }),
});

let trigger: HTMLElement | null = null;

const isDesktop = (id: TDrawerId) => matchMedia(MEDIA[id]).matches;

export const closeDrawer = (returnFocus = true) => {
    const id = drawerStore.get();
    if (!id) return;
    const back =
        trigger ?? document.querySelector<HTMLElement>(`[data-drawer-open][aria-controls="${id}"]`);
    trigger = null;
    drawerStore.set(null);
    if (returnFocus) requestAnimationFrame(() => back?.focus());
};

export const toggleDrawer = (id: TDrawerId, button: HTMLElement | null) => {
    if (isDesktop(id)) return tocCollapsedStore.set(!tocCollapsedStore.get());
    if (drawerStore.get() === id) return closeDrawer();
    trigger = button;
    drawerStore.set(id);
};

export const dismissDrawer = (id: TDrawerId) => {
    if (isDesktop(id)) tocCollapsedStore.set(true);
    else closeDrawer();
};

export const useDrawer = (id: TDrawerId, panel: RefObject<HTMLElement | null>) => {
    const open = useStore(drawerStore, (current) => current === id);

    useBackClose(
        open,
        () => getParam("panel") === id,
        () => closeDrawer(),
    );

    useEffect(() => {
        if (getParam("panel") === id) {
            if (isDesktop(id)) setParams({ panel: null });
            else drawerStore.set(id);
        }
        const media = matchMedia(MEDIA[id]);
        const onChange = () => {
            if (drawerStore.get() === id) closeDrawer(false);
        };
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, [id]);

    useEffect(() => {
        const el = panel.current;
        if (!open || !el) return;
        lockPage(el, true);
        setParams({ panel: id });
        el.querySelector("a[aria-current]")?.scrollIntoView({ block: "center" });
        el.querySelector<HTMLElement>("[data-drawer-close]")?.focus();
        return () => {
            lockPage(el, false);
            if (!drawerStore.get()) setParams({ panel: null });
        };
    }, [open, id, panel]);

    return open;
};

if (isBrowser) {
    const apply = () =>
        document.documentElement.toggleAttribute("data-toc-collapsed", tocCollapsedStore.get());
    apply();
    tocCollapsedStore.subscribe(apply);
}
