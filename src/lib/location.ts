import type { TL } from "@/lib/i18n";
import { createSavedStore } from "@/lib/store";

export type TPlaceFix = { lat: number; lng: number; acc?: number; name?: TL | null };

export const locationStore = createSavedStore<TPlaceFix | null>({
    key: "salah:location",
    initial: null,
    parse: (raw) => JSON.parse(raw),
});
