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

type TLock = { panel: HTMLElement; saved: [HTMLElement, boolean][]; overflow: string };
const locks: TLock[] = [];

export const lockPage = (panel: HTMLElement, on: boolean) => {
    if (!on) {
        const i = locks.findIndex((l) => l.panel === panel);
        if (i < 0) return;
        const [lock] = locks.splice(i, 1);
        lock.saved.forEach(([el, inert]) => (el.inert = inert));
        document.body.style.overflow = lock.overflow;
        return;
    }
    if (locks.some((l) => l.panel === panel)) return;
    const saved: [HTMLElement, boolean][] = [];
    let node: HTMLElement = panel;
    while (node !== document.body && node.parentElement) {
        const parent: HTMLElement = node.parentElement;
        for (const el of parent.children) {
            if (el === node || !(el instanceof HTMLElement) || el.tagName === "SCRIPT") continue;
            if (el.hasAttribute("data-lock-keep")) continue;
            saved.push([el, el.inert]);
            el.inert = true;
        }
        node = parent;
    }
    locks.push({ panel, saved, overflow: document.body.style.overflow });
    document.body.style.overflow = "hidden";
};

export const inScrollX = (el: Element | null, stop: Element) => {
    for (let node = el; node && node !== stop; node = node.parentElement) {
        const { overflowX } = getComputedStyle(node);
        if ((overflowX === "auto" || overflowX === "scroll") && node.scrollWidth > node.clientWidth)
            return true;
    }
    return false;
};
