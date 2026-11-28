export const cloneCard = (id: string) => {
    const source = document.getElementById(id);
    if (!source) return document.createElement("div");
    const card = source.cloneNode(true) as HTMLElement;
    card.removeAttribute("id");
    card.removeAttribute("aria-labelledby");
    card.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    card.querySelectorAll("[data-check]").forEach((el) => el.closest("label")?.remove());
    card.querySelectorAll("[data-branches], [data-zen], [data-share]").forEach((el) => el.remove());
    card.classList.remove("mb-3.5");
    return card;
};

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
document.addEventListener("visibilitychange", () => {
    if (wakeWanted && document.visibilityState === "visible") requestWake();
});

export const lockPage = (panel: HTMLElement, on: boolean) => {
    document.body.style.overflow = on ? "hidden" : "";
    for (const el of document.body.children) {
        if (el !== panel && el instanceof HTMLElement && el.tagName !== "SCRIPT") el.inert = on;
    }
};

export const inScrollX = (el: Element | null, stop: Element) => {
    for (let node = el; node && node !== stop; node = node.parentElement) {
        const { overflowX } = getComputedStyle(node);
        if ((overflowX === "auto" || overflowX === "scroll") && node.scrollWidth > node.clientWidth)
            return true;
    }
    return false;
};
