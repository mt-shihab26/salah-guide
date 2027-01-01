import type { TL } from "@/lib/i18n";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePick } from "@/lib/use-lang";

type TFlash = { text: TL; ok: boolean };

export const useFlash = (label: TL) => {
    const pick = usePick();
    const [flash, setFlash] = useState<TFlash | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const show = useCallback((text: TL, ok: boolean) => {
        clearTimeout(timer.current);
        setFlash({ text, ok });
        timer.current = setTimeout(() => setFlash(null), 1500);
    }, []);

    const text = pick(flash?.text ?? label);
    const tipProps = {
        "aria-label": text,
        "data-tip": text,
        "data-copied": flash?.ok ? "" : undefined,
    };
    return { show, tipProps };
};
