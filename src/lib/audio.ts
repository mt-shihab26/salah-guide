import { t } from "@/lib/i18n";

import { pick } from "@/lib/lang";

import { flashTip } from "@/lib/tip";

let player: HTMLAudioElement | null = null;
let trigger: HTMLElement | null = null;
let current: HTMLElement | null = null;
let queue: HTMLElement[] = [];

const visible = (btn: HTMLElement) => btn.getClientRects().length > 0 && !btn.closest("[inert]");

const stop = () => {
    player?.pause();
    current?.removeAttribute("data-playing");
    trigger?.removeAttribute("data-playing");
    current = null;
    trigger = null;
    queue = [];
};

const fail = () => {
    const btn = trigger;
    stop();
    if (btn) flashTip(btn, pick(t("Couldn't play the audio")), false);
};

const next = () => {
    current?.removeAttribute("data-playing");
    current = queue.shift() ?? null;
    if (!current || !player) return stop();
    const btn = current;
    const src = btn.dataset.audio!;
    trigger?.setAttribute("data-playing", "");
    btn.setAttribute("data-playing", "");
    if (btn !== trigger) btn.scrollIntoView({ block: "center", behavior: "smooth" });
    player.src = src;
    player.play().catch((e: DOMException) => {
        if (btn === current && e.name !== "AbortError") fail();
    });
    if (navigator.serviceWorker?.controller) fetch(src).catch(() => {});
};

const start = (btn: HTMLElement, items: HTMLElement[]) => {
    const same = btn === trigger;
    stop();
    if (same || !items.length) return;
    if (!player) {
        player = new Audio();
        player.addEventListener("ended", next);
        player.addEventListener("timeupdate", () => {
            if (current && !visible(current)) stop();
        });
    }
    trigger = btn;
    queue = items;
    next();
};

export const initAudio = () => {
    document.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        const one = target.closest<HTMLElement>("[data-audio]");
        if (one) return start(one === current ? (trigger ?? one) : one, [one]);
        const all = target.closest<HTMLElement>("[data-audio-all]");
        const card = all?.closest("article");
        if (!all || !card) return;
        const playable = () =>
            [...card.querySelectorAll<HTMLElement>("[data-audio]")].filter(visible);
        if (!playable().length) card.querySelectorAll("details").forEach((d) => (d.open = true));
        start(all, playable());
    });
};
