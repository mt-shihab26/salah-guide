import { isBrowser } from "@/lib/store";

type TWakeLock = { release: () => Promise<void> };
let wakeLock: TWakeLock | null = null;
let wakeWanted = false;

const requestWake = async () => {
    try {
        const nav = navigator as Navigator & {
            wakeLock?: { request: (type: "screen") => Promise<TWakeLock> };
        };
        wakeLock = (await nav.wakeLock?.request("screen")) ?? null;
    } catch {}
};

export const keepAwake = (on: boolean) => {
    wakeWanted = on;
    if (on) requestWake();
    else {
        wakeLock?.release().catch(() => {});
        wakeLock = null;
    }
};
if (isBrowser) {
    document.addEventListener("visibilitychange", () => {
        if (wakeWanted && document.visibilityState === "visible") requestWake();
    });
}
