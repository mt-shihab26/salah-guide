import { createStore } from "@/lib/store";

type TZen = { id: string; trigger: HTMLElement | null };

export const zenStore = createStore<TZen | null>(null);

export const openZen = (id: string, trigger: HTMLElement | null = null) =>
    zenStore.set({ id, trigger });

export const pageCards = () => [...document.querySelectorAll<HTMLElement>("main article[id]")];
