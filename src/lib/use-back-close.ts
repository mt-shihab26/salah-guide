import { useEffect, useEffectEvent } from "react";

import { isBrowser } from "@/lib/store";

type TEntry = { close: () => void };

const stack: TEntry[] = [];
let ignored = 0;
let leaving = false;

export const leaveByLink = () => {
    leaving = true;
    setTimeout(() => (leaving = false));
};

export const useBackClose = (open: boolean, fromUrl: () => boolean, close: () => void) => {
    const onBack = useEffectEvent(close);
    const isFromUrl = useEffectEvent(fromUrl);

    useEffect(() => {
        if (!open || isFromUrl()) return;
        const entry: TEntry = { close: () => onBack() };
        stack.push(entry);
        history.scrollRestoration = "manual";
        history.pushState(history.state, "", location.href);
        return () => {
            const i = stack.indexOf(entry);
            if (i < 0) return;
            stack.splice(i, 1);
            if (leaving) {
                history.scrollRestoration = "auto";
                return;
            }
            ignored += 1;
            history.back();
        };
    }, [open]);
};

if (isBrowser) {
    addEventListener("popstate", () => {
        if (ignored) ignored -= 1;
        else stack.pop()?.close();
        if (!stack.length) history.scrollRestoration = "auto";
    });
}
