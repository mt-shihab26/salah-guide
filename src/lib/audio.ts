import type { TL } from "@/lib/i18n";

import { t, tf } from "@/lib/i18n";

import { pick } from "@/lib/lang";

import { flashTip } from "@/lib/tip";

type TPrefs = { rate: number; repeat: number };

const KEY = "salah:audio";
const RATES = [1, 0.75, 0.5];
const REPEATS = [1, 3, 0];

const root = document.documentElement;
const audio = new Audio();
audio.preload = "none";

let items: HTMLElement[] = [];
let index = 0;
let plays = 0;
let trigger: HTMLElement | null = null;

const load = (): TPrefs => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
        return {
            rate: RATES.includes(saved.rate) ? saved.rate : 1,
            repeat: REPEATS.includes(saved.repeat) ? saved.repeat : 1,
        };
    } catch {
        return { rate: 1, repeat: 1 };
    }
};
const prefs = load();

const after = (list: number[], value: number) => list[(list.indexOf(value) + 1) % list.length];

const visible = (btn: HTMLElement) => btn.getClientRects().length > 0;

const titleOf = (btn: HTMLElement) => {
    const heading = btn.closest("article")?.querySelector("h3")?.cloneNode(true) as
        HTMLElement | undefined;
    heading?.querySelectorAll(".sr-only").forEach((el) => el.remove());
    return heading?.textContent?.trim().replace(/\s+/g, " ") || pick(t("Arabic"));
};

export const initAudio = () => {
    const bar = document.getElementById("player");
    if (!bar) return;
    document.body.append(bar);
    const $ = <T extends HTMLElement>(name: string) =>
        bar.querySelector<T>(`[data-player-${name}]`)!;
    const toggleBtn = $<HTMLButtonElement>("toggle");
    const prevBtn = $<HTMLButtonElement>("prev");
    const nextBtn = $<HTMLButtonElement>("next");
    const rateBtn = $<HTMLButtonElement>("rate");
    const repeatBtn = $<HTMLButtonElement>("repeat");

    const label = (btn: HTMLElement, text: TL) => {
        btn.dataset.ariaEn = text.en;
        btn.dataset.ariaBn = text.bn;
        btn.setAttribute("aria-label", pick(text));
    };

    const syncHeight = () =>
        root.style.setProperty("--player-h", bar.hidden ? "0px" : `${bar.offsetHeight}px`);
    new ResizeObserver(syncHeight).observe(bar);

    const syncPrefs = () => {
        audio.defaultPlaybackRate = prefs.rate;
        audio.playbackRate = prefs.rate;
        const speed = tf("Speed {n}×", { n: prefs.rate });
        rateBtn.textContent = pick(tf("{n}×", { n: prefs.rate }));
        rateBtn.toggleAttribute("data-on", prefs.rate !== 1);
        label(rateBtn, speed);
        repeatBtn.lastElementChild!.textContent = prefs.repeat
            ? pick(tf("{n}×", { n: prefs.repeat }))
            : "∞";
        repeatBtn.toggleAttribute("data-on", prefs.repeat !== 1);
        label(
            repeatBtn,
            prefs.repeat === 1
                ? t("Repeat off")
                : prefs.repeat
                  ? tf("Play each recitation {n} times", { n: prefs.repeat })
                  : t("Repeat until stopped"),
        );
    };

    const savePrefs = () => {
        try {
            localStorage.setItem(KEY, JSON.stringify(prefs));
        } catch {}
        syncPrefs();
    };

    const mark = (on: boolean) => {
        items[index]?.toggleAttribute("data-playing", on);
        if (trigger?.hasAttribute("data-audio-all")) trigger.toggleAttribute("data-playing", on);
    };

    const syncPaused = () => {
        mark(!audio.paused);
        toggleBtn.toggleAttribute("data-paused", audio.paused);
        label(toggleBtn, audio.paused ? t("Play") : t("Pause"));
    };

    const stop = () => {
        const btn = trigger?.hasAttribute("data-audio-all") ? trigger : items[index];
        const focused = bar.contains(document.activeElement);
        mark(false);
        items = [];
        index = 0;
        trigger = null;
        audio.pause();
        bar.hidden = true;
        syncHeight();
        if (focused && btn?.isConnected) btn.focus({ preventScroll: true });
    };

    const fail = () => {
        const btn = items[index];
        stop();
        if (btn) flashTip(btn, pick(t("Couldn't play the audio")), false);
    };

    const resume = () => {
        const btn = items[index];
        audio.play().catch((e: DOMException) => {
            if (btn && btn === items[index] && e.name !== "AbortError") fail();
        });
    };

    const go = (from: number, step = 1) => {
        mark(false);
        let to = from;
        while (items[to] && !visible(items[to])) to += step;
        const btn = items[to];
        if (!btn) return stop();
        index = to;
        plays = 0;
        const src = btn.dataset.audio!;
        $("title").textContent = titleOf(btn);
        $("count").textContent =
            items.length > 1
                ? `· ${pick(tf("{n} of {total}", { n: index + 1, total: items.length }))}`
                : "";
        $("ar").textContent =
            btn.closest("[data-rec]")?.querySelector<HTMLElement>("[data-copy-ar]")?.dataset
                .copyAr ?? "";
        prevBtn.hidden = nextBtn.hidden = items.length < 2;
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === items.length - 1;
        bar.style.setProperty("--played", "0");
        bar.hidden = false;
        syncHeight();
        if (btn !== trigger) btn.scrollIntoView({ block: "center", behavior: "smooth" });
        audio.src = src;
        syncPrefs();
        resume();
        if (navigator.serviceWorker?.controller) fetch(src).catch(() => {});
    };

    const toggle = () => (audio.paused ? resume() : audio.pause());

    const start = (btn: HTMLElement, list: HTMLElement[], at = 0) => {
        if (items.length) stop();
        if (!list.length) return;
        trigger = btn;
        items = list;
        go(at);
    };

    audio.addEventListener("ended", () => {
        plays += 1;
        if (prefs.repeat && plays >= prefs.repeat) return go(index + 1);
        audio.currentTime = 0;
        resume();
    });
    audio.addEventListener("timeupdate", () => {
        const btn = items[index];
        if (!btn) return;
        if (!visible(btn)) return stop();
        bar.style.setProperty("--played", String(audio.currentTime / (audio.duration || 1)));
    });
    audio.addEventListener("play", syncPaused);
    audio.addEventListener("pause", syncPaused);

    toggleBtn.addEventListener("click", toggle);
    prevBtn.addEventListener("click", () => go(index - 1, -1));
    nextBtn.addEventListener("click", () => go(index + 1));
    $("close").addEventListener("click", stop);
    rateBtn.addEventListener("click", () => {
        prefs.rate = after(RATES, prefs.rate);
        savePrefs();
    });
    repeatBtn.addEventListener("click", () => {
        prefs.repeat = after(REPEATS, prefs.repeat);
        savePrefs();
    });

    document.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        const one = target.closest<HTMLElement>("[data-audio]");
        if (one) {
            if (one === items[index]) return toggle();
            const scope = one.closest("[data-zen-card], [data-review-card], main") ?? document;
            const list = [...scope.querySelectorAll<HTMLElement>("[data-audio]")].filter(visible);
            return start(one, list, list.indexOf(one));
        }
        const all = target.closest<HTMLElement>("[data-audio-all]");
        const card = all?.closest("article");
        if (!all || !card) return;
        if (all === trigger) return toggle();
        const playable = () =>
            [...card.querySelectorAll<HTMLElement>("[data-audio]")].filter(visible);
        if (!playable().length) card.querySelectorAll("details").forEach((d) => (d.open = true));
        start(all, playable());
    });

    syncPrefs();
};
