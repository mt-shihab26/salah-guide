import { syncSchedule } from "@/lib/review";

import { createSavedStore, createStore, isBrowser, useStore } from "@/lib/store";

export const memorizedStore = createSavedStore<ReadonlySet<string>>({
    key: "salah:checklist",
    initial: new Set(),
    parse: (raw) => new Set<string>(JSON.parse(raw)?.ids ?? []),
    format: (ids) => JSON.stringify({ ids: [...ids] }),
});

export const poppedStore = createStore<string | null>(null);

export const setMemorized = (id: string, on: boolean) => {
    const next = new Set(memorizedStore.get());
    if (on) next.add(id);
    else next.delete(id);
    memorizedStore.set(next);
    poppedStore.set(on ? id : null);
};

export const resetMemorized = () => {
    poppedStore.set(null);
    memorizedStore.set(new Set());
};

export const useMemorized = (id: string) => useStore(memorizedStore, (ids) => ids.has(id));

export const useMemorizedCount = (ids: string[]) =>
    useStore(memorizedStore, (done) => ids.filter((id) => done.has(id)).length);

export const usePop = (id: string) => ({
    "data-pop": useStore(poppedStore, (popped) => popped === id) ? "" : undefined,
    onAnimationEnd: () => poppedStore.set(null),
});

if (isBrowser) {
    const sync = () => syncSchedule(memorizedStore.get());
    sync();
    memorizedStore.subscribe(sync);
}
