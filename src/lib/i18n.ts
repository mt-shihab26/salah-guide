import type { TKey } from "@/i18n/en";

import { bn, bnDigits } from "@/i18n/bn";

export type { TKey };

export type TL = { en: string; bn: string };
export type TText = string | TL;

export const bnNum = (n: number | string) =>
    String(n).replace(/[0-9]/g, (d) => bnDigits[Number(d)]);

export const t = (key: TKey): TL => ({ en: key, bn: bn[key] });

export const tf = (key: TKey, vars: Record<string, string | number>): TL => {
    const fill = (s: string, local: boolean) =>
        s.replace(/\{(\w+)\}/g, (_, k) => (local ? bnNum(vars[k]) : String(vars[k])));
    return { en: fill(key, false), bn: fill(bn[key], true) };
};

export const en = (x: TText) => (typeof x === "string" ? x : x.en);

export const ariaL = (x: TText) => ({
    "aria-label": en(x),
    "data-aria-en": en(x),
    "data-aria-bn": typeof x === "string" ? x : x.bn,
});

export const tipL = (x: TText) => ({
    "data-tip": en(x),
    "data-tip-en": en(x),
    "data-tip-bn": typeof x === "string" ? x : x.bn,
});

export const num = (n: number | string): TL => ({ en: String(n), bn: bnNum(n) });

export type TLang = "en" | "bn";

export const langOf = (url: URL): TLang => (/^\/bn(\/|$)/.test(url.pathname) ? "bn" : "en");

export const enPath = (path: string) => path.replace(/^\/bn(?=\/|$)/, "") || "/";

export const withLang = (lang: TLang, href: string) =>
    lang === "bn" && href.startsWith("/") ? `/bn${href === "/" ? "" : href}` : href;

export const pageTitle = (x: TL): TL => ({
    en: `Salah Guide - ${x.en}`,
    bn: `${bn["Salah Guide"]} - ${x.bn}`,
});
