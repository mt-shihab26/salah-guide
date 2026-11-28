import type { TLang } from "@/lib/i18n";

import { enPath, withLang } from "@/lib/i18n";

export type { TLang };

const KEY = "salah:lang";
const root = document.documentElement;

export const lang = (): TLang => (root.dataset.uiLang === "bn" ? "bn" : "en");

export const pick = (t: { en: string; bn: string }) => t[lang()];

export const applyLang = () => {
    const l = lang();
    root.querySelectorAll<HTMLElement>("[data-aria-bn]").forEach((el) => {
        el.setAttribute("aria-label", el.dataset[l === "bn" ? "ariaBn" : "ariaEn"]!);
    });
    root.querySelectorAll<HTMLElement>("[data-tip-bn]").forEach((el) => {
        el.dataset.tip = el.dataset[l === "bn" ? "tipBn" : "tipEn"]!;
    });
};

export const setLang = (l: TLang) => {
    try {
        localStorage.setItem(KEY, l);
    } catch {}
    if (l === lang()) return;
    const path = withLang(l, enPath(location.pathname));
    location.assign(`${path}${location.search}${location.hash}`);
};
