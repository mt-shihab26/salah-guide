import { syncSchedule } from "@/lib/review";
import { createSavedStore, createStore, isBrowser, useStore } from "@/lib/store";

export const memorizedStore = createSavedStore<ReadonlySet<string>>({
    key: "salah:checklist",
    initial: new Set(),
    parse: (raw) => new Set<string>(JSON.parse(raw)?.ids ?? []),
    format: (ids) => JSON.stringify({ ids: [...ids] }),
});

export const poppedStore = createStore<string | null>(null);

export const useMemorized = (id: string) => useStore(memorizedStore, (ids) => ids.has(id));

if (isBrowser) {
    const sync = () => syncSchedule(memorizedStore.get());
    sync();
    memorizedStore.subscribe(sync);
}
