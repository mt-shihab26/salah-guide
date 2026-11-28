import { bn, bnDigits } from "@/i18n/bn";
import type { TKey } from "@/i18n/en";

export type { TKey };
export type TL = { en: string; bn: string };
export type TText = string | TL;

export const bnNum = (n: number | string) =>
    String(n).replace(/[0-9]/g, (d) => bnDigits[Number(d)]);

/** A sentence in both languages. Keys are the English sentences listed in i18n/en.ts (autocompleted); Bangla comes from i18n/bn.ts. */
export const t = (key: TKey): TL => ({ en: key, bn: bn[key] });

/** Like t(), filling {name} placeholders (numbers use Bangla digits in Bangla). */
export const tf = (key: TKey, vars: Record<string, string | number>): TL => {
    const fill = (s: string, local: boolean) =>
        s.replace(/\{(\w+)\}/g, (_, k) => (local ? bnNum(vars[k]) : String(vars[k])));
    return { en: fill(key, false), bn: fill(bn[key], true) };
};

export const en = (x: TText) => (typeof x === "string" ? x : x.en);

/** aria-label that follows the interface language. */
export const ariaL = (x: TText) => ({
    "aria-label": en(x),
    "data-aria-en": en(x),
    "data-aria-bn": typeof x === "string" ? x : x.bn,
});

/** Instant tooltip that follows the interface language. */
export const tipL = (x: TText) => ({
    "data-tip": en(x),
    "data-tip-en": en(x),
    "data-tip-bn": typeof x === "string" ? x : x.bn,
});
