import type { TL } from "@/lib/i18n";

import type { TPrayerTimes } from "@/lib/prayer-times";

import { t, tf } from "@/lib/i18n";

import { prayerTimes } from "@/lib/prayer-times";

export type TTimeId = keyof TPrayerTimes;

type TNext = { id: TTimeId; tomorrow: boolean };

export const rows: { id: TTimeId; label: TL }[] = [
    { id: "fajr", label: t("Fajr") },
    { id: "sunrise", label: t("Sunrise") },
    { id: "dhuhr", label: t("Dhuhr") },
    { id: "asr", label: t("Asr") },
    { id: "maghrib", label: t("Maghrib") },
    { id: "isha", label: t("Isha") },
];

export const labelOf = (id: TTimeId) => rows.find((r) => r.id === id)!.label;

export const dayTimes = (now: Date, lat: number, lng: number) => {
    const times = prayerTimes(now, lat, lng);
    const upcoming = rows.find((r) => r.id !== "sunrise" && times[r.id] > now);
    if (upcoming) return { times, next: { id: upcoming.id, tomorrow: false } as TNext };
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12);
    const { fajr } = prayerTimes(tomorrow, lat, lng);
    if (Number.isNaN(fajr.getTime())) return { times, next: null };
    return { times: { ...times, fajr }, next: { id: "fajr", tomorrow: true } as TNext };
};

export const timeLeft = (time: Date, now: Date) => {
    const mins = Math.max(0, Math.round((time.getTime() - now.getTime()) / 60000));
    const h = Math.floor(mins / 60);
    return h ? tf("in {h} h {m} min", { h, m: mins % 60 }) : tf("in {m} min", { m: mins });
};
