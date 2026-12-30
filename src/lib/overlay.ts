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

const locks: HTMLElement[] = [];
let blocked: [HTMLElement, boolean][] = [];

const blockAround = (panel: HTMLElement) => {
    let node: HTMLElement = panel;
    while (node !== document.body && node.parentElement) {
        const parent: HTMLElement = node.parentElement;
        for (const el of parent.children) {
            if (el === node || !(el instanceof HTMLElement) || el.tagName === "SCRIPT") continue;
            if (el.hasAttribute("data-lock-keep")) continue;
            blocked.push([el, el.inert]);
            el.inert = true;
        }
        node = parent;
    }
};

export const lockPage = (panel: HTMLElement, on: boolean) => {
    const i = locks.indexOf(panel);
    if (on === i >= 0) return;
    if (on) locks.push(panel);
    else locks.splice(i, 1);
    blocked.forEach(([el, inert]) => (el.inert = inert));
    blocked = [];
    const top = locks.at(-1);
    if (top) blockAround(top);
    document.body.style.overflow = top ? "hidden" : "";
};

export const inScrollX = (el: Element | null, stop: Element) => {
    for (let node = el; node && node !== stop; node = node.parentElement) {
        const { overflowX } = getComputedStyle(node);
        if ((overflowX === "auto" || overflowX === "scroll") && node.scrollWidth > node.clientWidth)
            return true;
    }
    return false;
};
