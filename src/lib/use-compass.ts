import type { TL } from "@/lib/i18n";

import { useEffect, useRef, useState } from "react";

import { t } from "@/lib/i18n";

type TOrientation = DeviceOrientationEvent & { webkitCompassHeading?: number };

const EVENTS = ["deviceorientationabsolute", "deviceorientation"];

const headingOf = (e: TOrientation) => {
    let raw: number;
    if (typeof e.webkitCompassHeading === "number") raw = e.webkitCompassHeading;
    else if (e.absolute && e.alpha !== null) raw = 360 - e.alpha;
    else return null;
    return (raw + (screen.orientation?.angle ?? 0)) % 360;
};

const askPermission = async () => {
    const api = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (!api.requestPermission) return true;
    try {
        return (await api.requestPermission()) === "granted";
    } catch {
        return false;
    }
};

export const useCompass = () => {
    const [available, setAvailable] = useState(false);
    const [on, setOn] = useState(false);
    const [heading, setHeading] = useState<number | null>(null);
    const [status, setStatus] = useState<TL | null>(null);
    const hasReading = useRef(false);

    useEffect(() => {
        setAvailable("DeviceOrientationEvent" in window && matchMedia("(pointer: coarse)").matches);
    }, []);

    useEffect(() => {
        if (!on) return;
        hasReading.current = false;
        const onOrient = (e: Event) => {
            const next = headingOf(e as TOrientation);
            if (next === null) return;
            hasReading.current = true;
            setHeading(next);
        };
        const timer = setTimeout(() => {
            if (hasReading.current) return;
            setOn(false);
            setStatus(t("No compass reading. This device may not have a compass."));
        }, 3000);
        EVENTS.forEach((type) => addEventListener(type, onOrient));
        return () => {
            clearTimeout(timer);
            EVENTS.forEach((type) => removeEventListener(type, onOrient));
            setHeading(null);
        };
    }, [on]);

    const toggle = async () => {
        if (on) return setOn(false);
        setStatus(null);
        if (await askPermission()) setOn(true);
        else setStatus(t("Compass permission was denied."));
    };

    return { available, on, heading, status, toggle };
};
