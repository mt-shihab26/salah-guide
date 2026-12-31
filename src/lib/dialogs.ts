import type { MouseEvent } from "react";

import { createStore } from "@/lib/store";

export const settingsOpenStore = createStore<{ opener: HTMLElement } | null>(null);

export const openSettings = (opener: HTMLElement) => settingsOpenStore.set({ opener });

export const reviewOpenStore = createStore(false);

export const contentsOpenStore = createStore(false);

export const closeOnBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    const dialog = e.currentTarget;
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside =
        e.clientX >= box.left &&
        e.clientX <= box.right &&
        e.clientY >= box.top &&
        e.clientY <= box.bottom;
    if (!inside) dialog.close("cancel");
};
