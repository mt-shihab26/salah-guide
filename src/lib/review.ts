import { useMemo } from "react";

import { createSavedStore, createStore, isBrowser, useStore } from "@/lib/store";

const INTERVALS = [1, 3, 7, 14, 30, 60];

type TEntry = { stage: number; due: string };
type TSchedule = Record<string, TEntry>;

const day = (offset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const scheduleStore = createSavedStore<TSchedule>({
    key: "salah:review",
    initial: {},
    parse: (raw) => JSON.parse(raw) ?? {},
});

const todayStore = createStore("");

export const syncSchedule = (memorized: ReadonlySet<string>) => {
    const old = scheduleStore.get();
    const next: TSchedule = {};
    for (const id of memorized) next[id] = old[id] ?? { stage: 0, due: day(1) };
    const same =
        Object.keys(old).length === memorized.size && [...memorized].every((id) => old[id]);
    if (!same) scheduleStore.set(next);
};

const dueOn = (schedule: TSchedule, today: string) =>
    Object.entries(schedule)
        .filter(([, e]) => e.due <= today)
        .sort(([, a], [, b]) => a.due.localeCompare(b.due))
        .map(([id]) => id);

export const dueIds = () => dueOn(scheduleStore.get(), day());

export const useDueIds = () => {
    const schedule = useStore(scheduleStore);
    const today = useStore(todayStore);
    return useMemo(() => dueOn(schedule, today), [schedule, today]);
};

export const grade = (id: string, remembered: boolean) => {
    const s = scheduleStore.get();
    const stage = remembered ? Math.min((s[id]?.stage ?? 0) + 1, INTERVALS.length - 1) : 0;
    scheduleStore.set({ ...s, [id]: { stage, due: day(remembered ? INTERVALS[stage] : 1) } });
};

if (isBrowser) {
    const syncToday = () => todayStore.set(day());
    syncToday();
    document.addEventListener("visibilitychange", syncToday);
}
