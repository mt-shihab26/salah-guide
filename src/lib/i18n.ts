export type TL = { en: string; bn: string };
export type TText = string | TL;

export const L = (en: string, bn: string): TL => ({ en, bn });

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const bnNum = (n: number | string) =>
    String(n).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);

export const en = (t: TText) => (typeof t === "string" ? t : t.en);
export const bn = (t: TText) => (typeof t === "string" ? t : t.bn);

/** aria-label that follows the interface language. */
export const ariaL = (t: TText) => ({
    "aria-label": en(t),
    "data-aria-en": en(t),
    "data-aria-bn": bn(t),
});

/** Instant tooltip that follows the interface language. */
export const tipL = (t: TText) => ({
    "data-tip": en(t),
    "data-tip-en": en(t),
    "data-tip-bn": bn(t),
});
