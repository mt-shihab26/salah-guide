import type { TLang } from "@/lib/i18n";
import { lang } from "@/lib/lang";
import { createSavedStore, isBrowser } from "@/lib/store";

type TLayerKey = "ar" | "bnPron" | "enPron" | "bnMean" | "enMean";

type TTheme = "system" | "light" | "dark";

type TGender = "both" | "men" | "women";

export const LAYER_KEYS: TLayerKey[] = ["ar", "bnPron", "enPron", "bnMean", "enMean"];

export const PRESETS: Record<string, Record<TLayerKey, boolean>> = {
    all: { ar: true, bnPron: true, enPron: true, bnMean: true, enMean: true },
    ar: { ar: true, bnPron: false, enPron: false, bnMean: false, enMean: false },
    bn: { ar: true, bnPron: true, enPron: false, bnMean: true, enMean: false },
    en: { ar: true, bnPron: false, enPron: true, bnMean: false, enMean: true },
};

export type TSettings = {
    v: 2;
    layers: Record<TLayerKey, boolean> | null;
    labels: boolean;
    instructions: boolean;
    illustrations: boolean;
    ar: number;
    tx: number;
    pr: number;
    theme: TTheme;
    gender: TGender;
};

const defaults: TSettings = {
    v: 2,
    layers: null,
    labels: false,
    instructions: true,
    illustrations: true,
    ar: 100,
    tx: 100,
    pr: 100,
    theme: "system",
    gender: "both",
};

const themeOf = (theme: unknown): TTheme =>
    theme === "light" || theme === "dark" ? theme : "system";

const genderOf = (gender: unknown): TGender =>
    gender === "men" || gender === "women" ? gender : "both";

type TSaved = Partial<TSettings> & { v?: number };

const withoutOldDefaults = (saved: TSaved): TSaved => {
    const { layers } = saved;
    if (saved.v || !layers || !LAYER_KEYS.every((k) => layers[k] !== false)) return saved;
    return { ...saved, layers: null, labels: false };
};

export const settingsStore = createSavedStore<TSettings>({
    key: "salah:settings",
    initial: defaults,
    parse: (raw) => {
        const saved = withoutOldDefaults(JSON.parse(raw) ?? {});
        return {
            ...defaults,
            ...saved,
            v: 2,
            layers: saved.layers ? { ...PRESETS.all, ...saved.layers } : null,
            theme: themeOf(saved.theme),
            gender: genderOf(saved.gender),
        };
    },
});

export const layersOf = (settings: TSettings, lang: TLang) => settings.layers ?? PRESETS[lang];

export const updateSettings = (patch: Partial<TSettings>) =>
    settingsStore.set({ ...settingsStore.get(), ...patch });

export const resetSettings = () => settingsStore.set(defaults);

export const setTheme = (theme: TTheme) => updateSettings({ theme });

export const setGender = (gender: TGender) => updateSettings({ gender });

if (isBrowser) {
    const root = document.documentElement;
    const systemDark = matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
        const s = settingsStore.get();
        const hidden: string[] = LAYER_KEYS.filter((k) => !layersOf(s, lang())[k]);
        if (!s.labels) hidden.push("labels");
        if (!s.instructions) hidden.push("instructions");
        if (!s.illustrations) hidden.push("illustrations");
        root.setAttribute("data-hide", hidden.join(" "));
        root.style.setProperty("--ar-scale", String(s.ar / 100));
        root.style.setProperty("--tx-scale", String(s.tx / 100));
        root.style.setProperty("--pr-scale", String(s.pr / 100));
        root.dataset.gender = s.gender;
        root.dataset.theme = s.theme;
        const dark = s.theme === "dark" || (s.theme === "system" && systemDark.matches);
        root.classList.toggle("dark", dark);
        document
            .querySelectorAll('meta[name="theme-color"]')
            .forEach((m) => m.setAttribute("content", dark ? "#0a100e" : "#f5f9f7"));
    };

    apply();
    settingsStore.subscribe(apply);
    systemDark.addEventListener("change", apply);
    document.addEventListener("astro:after-swap", apply);
}
