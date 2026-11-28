import type { TTheme } from "@/types/settings";

const KEY = "salah:settings";
const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");

const read = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
        return {};
    }
};

export const getTheme = (): TTheme => {
    const theme = read().theme;
    return theme === "light" || theme === "dark" ? theme : "system";
};

export const applyTheme = (theme: TTheme = getTheme()) => {
    const dark = theme === "dark" || (theme === "system" && systemDark.matches);
    root.classList.toggle("dark", dark);
    root.dataset.theme = theme;
    document
        .querySelectorAll('meta[name="theme-color"]')
        .forEach((m) => m.setAttribute("content", dark ? "#09090b" : "#ffffff"));
};

export const setTheme = (theme: TTheme) => {
    try {
        localStorage.setItem(KEY, JSON.stringify({ ...read(), theme }));
    } catch {}
    applyTheme(theme);
    document.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
};

systemDark.addEventListener("change", () => applyTheme());
