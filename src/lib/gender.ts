import type { TGender } from "@/types/settings";

const KEY = "salah:settings";
const root = document.documentElement;

const read = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
        return {};
    }
};

export const getGender = (): TGender => {
    const { gender } = read();
    return gender === "men" || gender === "women" ? gender : "both";
};

const apply = (gender: TGender) => {
    root.dataset.gender = gender;
    document
        .querySelectorAll<HTMLElement>("[data-set-gender]")
        .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setGender === gender)));
};

export const setGender = (gender: TGender) => {
    try {
        localStorage.setItem(KEY, JSON.stringify({ ...read(), gender }));
    } catch {}
    apply(gender);
    document.dispatchEvent(new CustomEvent("genderchange", { detail: gender }));
};

export const initGender = () => {
    apply(getGender());
    document.addEventListener("click", (e) => {
        const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-set-gender]");
        if (!btn) return;
        const picked = btn.dataset.setGender as TGender;
        setGender(root.dataset.gender === picked ? "both" : picked);
    });
};
