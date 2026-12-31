import { useSyncExternalStore } from "react";

export type TStore<T> = {
    initial: T;
    get: () => T;
    set: (value: T) => void;
    subscribe: (listener: () => void) => () => void;
};

export const isBrowser = typeof document !== "undefined";

export const createStore = <T>(initial: T): TStore<T> => {
    let value = initial;
    const listeners = new Set<() => void>();
    return {
        initial,
        get: () => value,
        set: (next) => {
            if (Object.is(next, value)) return;
            value = next;
            listeners.forEach((listener) => listener());
        },
        subscribe: (listener) => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
    };
};

type TPersist<T> = {
    key: string;
    initial: T;
    parse: (raw: string) => T;
    format?: (value: T) => string;
};

export const createSavedStore = <T>({
    key,
    initial,
    parse,
    format = JSON.stringify,
}: TPersist<T>): TStore<T> => {
    const store = createStore(initial);
    if (!isBrowser) return store;

    const load = () => {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? initial : parse(raw);
        } catch {
            return initial;
        }
    };
    store.set(load());
    window.addEventListener("pageshow", (e) => {
        if (e.persisted) store.set(load());
    });
    window.addEventListener("storage", (e) => {
        if (e.key === key) store.set(load());
    });

    return {
        ...store,
        set: (value) => {
            try {
                localStorage.setItem(key, format(value));
            } catch {}
            store.set(value);
        },
    };
};

export const useStore = <T, S = T>(
    store: TStore<T>,
    select: (value: T) => S = (value) => value as unknown as S,
): S =>
    useSyncExternalStore(
        store.subscribe,
        () => select(store.get()),
        () => select(store.initial),
    );
