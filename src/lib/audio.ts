import { t } from "@/lib/i18n";

import { lang } from "@/lib/lang";

import { createSavedStore, createStore, isBrowser } from "@/lib/store";

type TPrefs = { rate: number; repeat: number };

type TPlayer = {
    button: HTMLElement | null;
    cardButton: HTMLElement | null;
    playing: boolean;
    title: string;
    ar: string;
    index: number;
    total: number;
};

const RATES = [1, 0.75, 0.5];
const REPEATS = [1, 3, 0];

const idle: TPlayer = {
    button: null,
    cardButton: null,
    playing: false,
    title: "",
    ar: "",
    index: 0,
    total: 0,
};

export const playerStore = createStore<TPlayer>(idle);

export const playedStore = createStore(0);

export const audioErrorStore = createStore<{ button: HTMLElement } | null>(null);

export const audioPrefsStore = createSavedStore<TPrefs>({
    key: "salah:audio",
    initial: { rate: 1, repeat: 1 },
    parse: (raw) => {
        const saved = JSON.parse(raw) ?? {};
        return {
            rate: RATES.includes(saved.rate) ? saved.rate : 1,
            repeat: REPEATS.includes(saved.repeat) ? saved.repeat : 1,
        };
    },
});

const audio = (isBrowser ? new Audio() : null) as HTMLAudioElement;
let items: HTMLElement[] = [];
let plays = 0;

const after = (list: number[], value: number) => list[(list.indexOf(value) + 1) % list.length];

const visible = (button: HTMLElement) => button.getClientRects().length > 0;

const titleOf = (button: HTMLElement) => {
    const heading = button.closest("article")?.querySelector("h3")?.cloneNode(true) as
        HTMLElement | undefined;
    heading?.querySelectorAll(".sr-only").forEach((el) => el.remove());
    return heading?.textContent?.trim().replace(/\s+/g, " ") || t("Arabic")[lang()];
};

const patch = (next: Partial<TPlayer>) => playerStore.set({ ...playerStore.get(), ...next });

export const stopAudio = () => {
    items = [];
    playerStore.set(idle);
    audio.pause();
};

const fail = () => {
    const { button } = playerStore.get();
    stopAudio();
    if (button) audioErrorStore.set({ button });
};

const resume = () => {
    const { button } = playerStore.get();
    audio.play().catch((e: DOMException) => {
        if (button && button === playerStore.get().button && e.name !== "AbortError") fail();
    });
};

const applyRate = () => {
    const { rate } = audioPrefsStore.get();
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
};

const playFrom = (from: number, step = 1, cardButton = playerStore.get().cardButton) => {
    let index = from;
    while (items[index] && !visible(items[index])) index += step;
    const button = items[index];
    if (!button) return stopAudio();
    const first = playerStore.get().button === null;
    const src = button.dataset.audio!;
    plays = 0;
    playedStore.set(0);
    playerStore.set({
        button,
        cardButton,
        playing: false,
        title: titleOf(button),
        ar: button.dataset.ar ?? "",
        index,
        total: items.length,
    });
    if (!first || cardButton) button.scrollIntoView({ block: "center", behavior: "smooth" });
    audio.src = src;
    applyRate();
    resume();
    if (navigator.serviceWorker?.controller) fetch(src).catch(() => {});
};

export const toggleAudio = () => (audio.paused ? resume() : audio.pause());

export const previousAudio = () => playFrom(playerStore.get().index - 1, -1);

export const nextAudio = () => playFrom(playerStore.get().index + 1);

export const nextRate = () => {
    const prefs = audioPrefsStore.get();
    audioPrefsStore.set({ ...prefs, rate: after(RATES, prefs.rate) });
};

export const nextRepeat = () => {
    const prefs = audioPrefsStore.get();
    audioPrefsStore.set({ ...prefs, repeat: after(REPEATS, prefs.repeat) });
};

const start = (list: HTMLElement[], index: number, cardButton: HTMLElement | null) => {
    if (items.length) stopAudio();
    if (!list.length) return;
    items = list;
    playFrom(index, 1, cardButton);
};

const playable = (scope: ParentNode) =>
    [...scope.querySelectorAll<HTMLElement>("[data-audio]")].filter(visible);

export const playRecitation = (button: HTMLElement) => {
    if (button === playerStore.get().button) return toggleAudio();
    const scope = button.closest("[data-zen-card], [data-review-card], main") ?? document;
    const list = playable(scope);
    start(list, list.indexOf(button), null);
};

export const playCard = (button: HTMLElement) => {
    if (button === playerStore.get().cardButton) return toggleAudio();
    const card = button.closest("article");
    if (!card) return;
    if (!playable(card).length) card.querySelectorAll("details").forEach((d) => (d.open = true));
    start(playable(card), 0, button);
};

if (isBrowser) {
    audio.preload = "none";
    audioPrefsStore.subscribe(applyRate);
    const syncPlaying = () => {
        if (playerStore.get().button) patch({ playing: !audio.paused });
    };
    audio.addEventListener("play", syncPlaying);
    audio.addEventListener("pause", syncPlaying);
    audio.addEventListener("ended", () => {
        const { repeat } = audioPrefsStore.get();
        plays += 1;
        if (repeat && plays >= repeat) return nextAudio();
        audio.currentTime = 0;
        resume();
    });
    audio.addEventListener("timeupdate", () => {
        const { button } = playerStore.get();
        if (!button) return;
        if (!visible(button)) return stopAudio();
        playedStore.set(audio.currentTime / (audio.duration || 1));
    });
}
