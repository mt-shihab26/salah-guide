/**
 * Prayer times calculated on the device (no network): University of Islamic Sciences, Karachi
 * (Fajr and Isha at 18°), Hanafi Asr (shadow = 2× height). Based on the PrayTimes.org formulas.
 */

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const fix = (a: number, b: number) => ((a % b) + b) % b;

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

export type TPrayerTimes = Record<"fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha", Date>;

export const prayerTimes = (date: Date, lat: number, lng: number): TPrayerTimes => {
    const jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    const noon = (t: number) => fix(12 - sun(jd + t).eqt, 24);
    const angleTime = (angle: number, t: number, before: boolean) => {
        const { decl } = sun(jd + t);
        const x =
            (-Math.sin(rad(angle)) - Math.sin(rad(decl)) * Math.sin(rad(lat))) /
            (Math.cos(rad(decl)) * Math.cos(rad(lat)));
        const h = deg(Math.acos(Math.max(-1, Math.min(1, x)))) / 15;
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

    return {
        fajr: toDate(angleTime(18, 5 / 24, true)),
        sunrise: toDate(angleTime(0.833, 6 / 24, true)),
        dhuhr: toDate(noon(12 / 24)),
        asr: toDate(asr(13 / 24)),
        maghrib: toDate(angleTime(0.833, 18 / 24, false)),
        isha: toDate(angleTime(18, 18 / 24, false)),
    };
};

/** Direction of the Kaaba from here, in degrees clockwise from true North. */
export const qiblaBearing = (lat: number, lng: number) => {
    const kLat = rad(21.4225);
    const dLng = rad(39.8262 - lng);
    const y = Math.sin(dLng);
    const x = Math.cos(rad(lat)) * Math.tan(kLat) - Math.sin(rad(lat)) * Math.cos(dLng);
    return fix(deg(Math.atan2(y, x)), 360);
};
