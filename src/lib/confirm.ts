import type { TL } from "@/lib/i18n";

import { createStore } from "@/lib/store";

type TRequest = { title: TL; action: TL; resolve: (ok: boolean) => void };

export const confirmStore = createStore<TRequest | null>(null);

export const askConfirm = (title: TL, action: TL): Promise<boolean> => {
    if (confirmStore.get()) return Promise.resolve(false);
    return new Promise((resolve) => confirmStore.set({ title, action, resolve }));
};

export const answerConfirm = (ok: boolean) => {
    const request = confirmStore.get();
    confirmStore.set(null);
    request?.resolve(ok);
};
