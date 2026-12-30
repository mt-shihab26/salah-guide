import type { TL } from "@/lib/i18n";

import { createSavedStore } from "@/lib/store";

export type TPlaceFix = { lat: number; lng: number; acc?: number; name?: TL | null };

export const locationStore = createSavedStore<TPlaceFix | null>({
    key: "salah:location",
    initial: null,
    parse: (raw) => JSON.parse(raw),
});

const rounded = (n: number) => Math.round(n * 100) / 100;

const lookupIn = async (lat: number, lng: number, language: "en" | "bn") => {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=${language}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const j = await res.json();
    const parts = [j.locality || j.city, j.city, j.principalSubdivision, j.countryName];
    return [...new Set(parts.filter(Boolean))].join(", ");
};

export const lookupName = async (lat: number, lng: number): Promise<TL | null> => {
    try {
        const [en, bn] = await Promise.all([
            lookupIn(rounded(lat), rounded(lng), "en"),
            lookupIn(rounded(lat), rounded(lng), "bn"),
        ]);
        return en ? { en, bn: bn || en } : null;
    } catch {
        return null;
    }
};

export const knownNameNear = (lat: number, lng: number) => {
    const saved = locationStore.get();
    const near = saved && Math.abs(saved.lat - lat) < 0.05 && Math.abs(saved.lng - lng) < 0.05;
    return near ? (saved.name ?? null) : null;
};
