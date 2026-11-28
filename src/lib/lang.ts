export type TLang = "en" | "bn";

const KEY = "salah:lang";
const root = document.documentElement;

export const lang = (): TLang => (root.dataset.uiLang === "bn" ? "bn" : "en");

export const pick = (t: { en: string; bn: string }) => t[lang()];

export const applyLang = () => {
    const l = lang();
    root.lang = l;
    const title = root.dataset[l === "bn" ? "titleBn" : "titleEn"];
    if (title) document.title = title;
    root.querySelectorAll<HTMLElement>("[data-aria-bn]").forEach((el) => {
        el.setAttribute("aria-label", el.dataset[l === "bn" ? "ariaBn" : "ariaEn"]!);
    });
    root.querySelectorAll<HTMLElement>("[data-tip-bn]").forEach((el) => {
        el.dataset.tip = el.dataset[l === "bn" ? "tipBn" : "tipEn"]!;
    });
};

export const setLang = (l: TLang) => {
    root.dataset.uiLang = l;
    try {
        localStorage.setItem(KEY, l);
    } catch {}
    applyLang();
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
};
