/** Spaced repetition for memorized items: each item comes back after growing gaps. Stored on this device. */

const KEY = "salah:review";
/** Days until the next review, by stage. */
export const INTERVALS = [1, 3, 7, 14, 30, 60];

type TEntry = { stage: number; due: string };
type TSchedule = Record<string, TEntry>;

const day = (offset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const load = (): TSchedule => {
    try {
        return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
        return {};
    }
};

const save = (s: TSchedule) => {
    try {
        localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
    document.dispatchEvent(new CustomEvent("reviewchange"));
};

/** Items ticked as memorized, from the checklist store. */
export const memorized = (): Set<string> => {
    try {
        return new Set(JSON.parse(localStorage.getItem("salah:checklist") || "{}").ids ?? []);
    } catch {
        return new Set();
    }
};

/** Keep the schedule in line with the checklist: new ticks come back tomorrow, unticked items are dropped. */
export const syncSchedule = () => {
    const done = memorized();
    const s = load();
    let changed = false;
    for (const id of done) {
        if (!s[id]) {
            s[id] = { stage: 0, due: day(1) };
            changed = true;
        }
    }
    for (const id of Object.keys(s)) {
        if (!done.has(id)) {
            delete s[id];
            changed = true;
        }
    }
    if (changed) save(s);
};

/** Memorized items due today or earlier, oldest first. */
export const dueIds = (): string[] => {
    const today = day();
    const s = load();
    return Object.entries(s)
        .filter(([, e]) => e.due <= today)
        .sort(([, a], [, b]) => a.due.localeCompare(b.due))
        .map(([id]) => id);
};

/** Record a review: remembered moves to a longer gap, forgotten starts again tomorrow. */
export const grade = (id: string, remembered: boolean) => {
    const s = load();
    const stage = remembered ? Math.min((s[id]?.stage ?? 0) + 1, INTERVALS.length - 1) : 0;
    s[id] = { stage, due: day(remembered ? INTERVALS[stage] : 1) };
    save(s);
};
