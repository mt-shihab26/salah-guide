import { useEffect, useEffectEvent } from "react";
import { isBrowser } from "@/lib/store";
import { IN_PAGE_BACK, pushSamePage } from "@/lib/url";

type TEntry = { close: () => void };

const stack: TEntry[] = [];
let ignored = 0;

export const forgetBackClose = () => {
    stack.length = 0;
    ignored = 0;
};

export const useBackClose = (open: boolean, fromUrl: () => boolean, close: () => void) => {
    const onBack = useEffectEvent(close);
    const isFromUrl = useEffectEvent(fromUrl);

    useEffect(() => {
        if (!open || isFromUrl()) return;
        const entry: TEntry = { close: () => onBack() };
        stack.push(entry);
        pushSamePage();
        return () => {
            const i = stack.indexOf(entry);
            if (i < 0) return;
            stack.splice(i, 1);
            ignored += 1;
            history.back();
        };
    }, [open]);
};

if (isBrowser) {
    addEventListener(IN_PAGE_BACK, () => {
        if (ignored) ignored -= 1;
        else stack.pop()?.close();
    });
}
