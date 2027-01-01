import type { TL } from "@/lib/i18n";
import { t, tf } from "@/lib/i18n";

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const fix = (a: number, b: number) => ((a % b) + b) % b;

const TWILIGHT = 18;
const DHUHR_MARGIN = 2;

const julian = (y: number, m: number, d: number) => {
    if (m <= 2) {
        y -= 1;
        m += 12;
    }
    const a = Math.floor(y / 100);
    const b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
};

const sun = (jd: number) => {
    const d = jd - 2451545.0;
    const g = fix(357.529 + 0.98560028 * d, 360);
    const q = fix(280.459 + 0.98564736 * d, 360);
    const l = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360);
    const e = 23.439 - 0.00000036 * d;
    const ra = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(l)), Math.cos(rad(l)))) / 15, 24);
    return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(l)))), eqt: q / 15 - ra };
};

type TPrayerTimes = Record<"fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha", Date>;

const prayerTimes = (date: Date, lat: number, lng: number): TPrayerTimes => {
    const jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    const noon = (t: number) => fix(12 - sun(jd + t).eqt, 24);
    const angleTime = (angle: number, t: number, before: boolean) => {
        const { decl } = sun(jd + t);
        const x =
            (-Math.sin(rad(angle)) - Math.sin(rad(decl)) * Math.sin(rad(lat))) /
            (Math.cos(rad(decl)) * Math.cos(rad(lat)));
        if (Math.abs(x) > 1) return NaN;
        const h = deg(Math.acos(x)) / 15;
        return noon(t) + (before ? -h : h);
    };
    const asr = (t: number) => {
        const { decl } = sun(jd + t);
        const angle = -deg(Math.atan(1 / (2 + Math.tan(rad(Math.abs(lat - decl))))));
        return angleTime(angle, t, false);
    };

    const zone = -date.getTimezoneOffset() / 60;
    const toDate = (hours: number) => {
        const local = hours + zone - lng / 15;
        const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        d.setMinutes(Math.round(local * 60));
        return d;
    };

    const sunrise = angleTime(0.833, 6 / 24, true);
    const sunset = angleTime(0.833, 18 / 24, false);
    const longest = (24 - (sunset - sunrise)) * (TWILIGHT / 60);
    const fajr = angleTime(TWILIGHT, 5 / 24, true);
    const isha = angleTime(TWILIGHT, 18 / 24, false);

    return {
        fajr: toDate(sunrise - fajr <= longest ? fajr : sunrise - longest),
        sunrise: toDate(sunrise),
        dhuhr: toDate(noon(12 / 24) + DHUHR_MARGIN / 60),
        asr: toDate(asr(13 / 24)),
        maghrib: toDate(sunset),
        isha: toDate(isha - sunset <= longest ? isha : sunset + longest),
    };
};

type TTimeId = keyof TPrayerTimes;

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
