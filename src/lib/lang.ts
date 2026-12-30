import type { TLang } from "@/lib/i18n";

import { enPath, withLang } from "@/lib/i18n";

const KEY = "salah:lang";

export const lang = (): TLang => (document.documentElement.dataset.uiLang === "bn" ? "bn" : "en");

export const setLang = (l: TLang) => {
    try {
        localStorage.setItem(KEY, l);
    } catch {}
    if (l === lang()) return;
    const path = withLang(l, enPath(location.pathname));
    location.assign(`${path}${location.search}${location.hash}`);
};
