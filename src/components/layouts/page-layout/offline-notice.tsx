import { useSyncExternalStore } from "react";

import { t } from "@/lib/i18n";

import { island } from "@/lib/island";

import { T } from "@/components/elements/t";

const subscribe = (listener: () => void) => {
    addEventListener("online", listener);
    addEventListener("offline", listener);
    return () => {
        removeEventListener("online", listener);
        removeEventListener("offline", listener);
    };
};

export const OfflineNotice = island(() => {
    const online = useSyncExternalStore(
        subscribe,
        () => navigator.onLine,
        () => true,
    );
    return (
        <div role="status" className="print:hidden">
            {!online && (
                <p className="pointer-events-none fixed bottom-[calc(0.75rem+var(--bar-h)+var(--player-h,0px))] left-1/2 z-40 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full bg-foreground px-3.5 py-2 text-sm font-medium text-background shadow-lg">
                    <span className="size-2 flex-none rounded-full bg-gold" aria-hidden="true" />
                    <T t={t("Offline — showing the saved copy")} />
                </p>
            )}
        </div>
    );
});
