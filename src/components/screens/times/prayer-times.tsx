import type { TL } from "@/lib/i18n";

import type { TPrayerTimes } from "@/lib/prayer-times";

import { useEffect, useRef, useState } from "react";

import { t, tf } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { knownNameNear, locationStore, lookupName } from "@/lib/location";

import { prayerTimes, qiblaBearing } from "@/lib/prayer-times";

import { useStore } from "@/lib/store";

import { btnOutline, btnPrimary, iconBtn, tipEnd } from "@/lib/ui";

import { getParam, setParams } from "@/lib/url";

import { useCompass } from "@/lib/use-compass";

import { InfoIcon } from "@/components/icons/info-icon";

import { PinIcon } from "@/components/icons/pin-icon";

import { T } from "@/components/elements/t";

import { QiblaDial } from "@/components/screens/times/qibla-dial";

import { TimesInfo } from "@/components/screens/times/times-info";

type TTimeId = keyof TPrayerTimes;

type TNext = { id: TTimeId; tomorrow: boolean };

const rows: { id: TTimeId; label: TL }[] = [
    { id: "fajr", label: t("Fajr") },
    { id: "sunrise", label: t("Sunrise") },
    { id: "dhuhr", label: t("Dhuhr") },
    { id: "asr", label: t("Asr") },
    { id: "maghrib", label: t("Maghrib") },
    { id: "isha", label: t("Isha") },
];

const labelOf = (id: TTimeId) => rows.find((r) => r.id === id)!.label;

const dayTimes = (now: Date, lat: number, lng: number) => {
    const times = prayerTimes(now, lat, lng);
    const upcoming = rows.find((r) => r.id !== "sunrise" && times[r.id] > now);
    if (upcoming) return { times, next: { id: upcoming.id, tomorrow: false } as TNext };
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12);
    const { fajr } = prayerTimes(tomorrow, lat, lng);
    if (Number.isNaN(fajr.getTime())) return { times, next: null };
    return { times: { ...times, fajr }, next: { id: "fajr", tomorrow: true } as TNext };
};

const timeLeft = (time: Date, now: Date) => {
    const mins = Math.max(0, Math.round((time.getTime() - now.getTime()) / 60000));
    const h = Math.floor(mins / 60);
    return h ? tf("in {h} h {m} min", { h, m: mins % 60 }) : tf("in {m} min", { m: mins });
};

const locationError = (code?: number) => {
    if (code === 1)
        return t(
            "Location permission was denied. Allow it in your browser settings and try again.",
        );
    if (code === 3) return t("Finding your location took too long. Try again.");
    return t("Couldn't get your location. Check the permission and try again.");
};

export const PrayerTimes = island(() => {
    const lang = useLang();
    const pick = usePick();
    const place = useStore(locationStore);
    const [now, setNow] = useState<Date | null>(null);
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState<TL | null>(null);
    const compass = useCompass();
    const info = useRef<HTMLDialogElement>(null);
    const wasFacing = useRef(false);

    const locale = lang === "bn" ? "bn-BD" : "en-US";
    const clock = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" });
    const day = place && now ? dayTimes(now, place.lat, place.lng) : null;
    const next = day?.next ?? null;
    const bearing = place ? qiblaBearing(place.lat, place.lng) : null;
    const wrongZone =
        !!place && !!now && Math.abs(-now.getTimezoneOffset() / 60 - place.lng / 15) > 3.5;

    const off = Math.abs(((((bearing ?? 0) - (compass.heading ?? 0)) % 360) + 540) % 360) - 180;
    const facing =
        bearing !== null &&
        compass.heading !== null &&
        Math.abs(off) <= (wasFacing.current ? 7 : 4);
    wasFacing.current = facing;

    const openInfo = () => {
        info.current?.showModal();
        setParams({ panel: "times-info" });
    };

    const locate = () => {
        const fail = (e?: GeolocationPositionError) => {
            setBusy(false);
            setStatus(locationError(e?.code));
        };
        if (!navigator.geolocation) return fail();
        setBusy(true);
        setStatus(t("Finding your location…"));
        navigator.geolocation.getCurrentPosition(
            async ({ coords: { latitude: lat, longitude: lng, accuracy: acc } }) => {
                const known = knownNameNear(lat, lng);
                locationStore.set({ lat, lng, acc, name: known });
                setNow(new Date());
                setStatus(t("Looking up the place name…"));
                const name = await lookupName(lat, lng);
                locationStore.set({ lat, lng, acc, name: name ?? known });
                setStatus(null);
                setBusy(false);
            },
            fail,
            { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
        );
    };

    useEffect(() => {
        const tick = () => setNow(new Date());
        tick();
        const timer = setInterval(tick, 30_000);
        if (getParam("panel") === "times-info") openInfo();
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <div className="mx-auto flex min-h-[calc(100dvh-3.75rem)] max-w-3xl flex-col pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pt-5">
                <header className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                        <h1 className="sr-only">
                            <T t={t("Prayer times & Qibla")} />
                        </h1>
                        {place ? (
                            <button
                                type="button"
                                onClick={locate}
                                disabled={busy}
                                className="relative -ml-1 flex max-w-full cursor-pointer items-center gap-1.5 px-1 text-left text-base leading-7 font-bold tracking-tight after:absolute after:inset-x-0 after:-inset-y-2 hover:bg-accent disabled:opacity-60 sm:text-lg"
                            >
                                <PinIcon size={18} className="flex-none text-primary" />
                                <span className="truncate">
                                    {!place.name && busy ? (
                                        "…"
                                    ) : (
                                        <T t={place.name ?? t("Unknown place")} />
                                    )}
                                </span>
                                <span className="sr-only">
                                    <T t={t("Update location")} />
                                </span>
                            </button>
                        ) : (
                            <p
                                className="text-lg leading-7 font-bold tracking-tight"
                                aria-hidden="true"
                            >
                                <T t={t("Prayer times & Qibla")} />
                            </p>
                        )}
                        <p className="mt-0.5 min-h-5 text-sm font-medium text-primary">
                            {now?.toLocaleDateString(locale, {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openInfo}
                        className={`relative ${tipEnd} ${iconBtn} flex-none border border-input bg-background shadow-xs`}
                        aria-haspopup="dialog"
                        aria-label={pick(t("About these times"))}
                        data-tip={pick(t("About these times"))}
                    >
                        <InfoIcon size={18} />
                    </button>
                </header>

                <section
                    id="qibla"
                    className="flex flex-1 scroll-mt-20 flex-col items-center outline-none"
                    aria-label={pick(t("Qibla"))}
                    tabIndex={-1}
                >
                    <div className="relative my-3 min-h-40 w-full flex-1">
                        <div className="@container-size absolute inset-0 grid place-items-center">
                            <QiblaDial bearing={bearing} heading={compass.heading} facing={facing}>
                                {place ? (
                                    day &&
                                    now &&
                                    next && (
                                        <>
                                            <p className="text-sm text-muted-foreground">
                                                <T t={t("Next prayer")} />
                                            </p>
                                            <p className="text-[clamp(1rem,6cqmin,1.5rem)] leading-tight font-semibold text-primary">
                                                <T t={labelOf(next.id)} />
                                                {next.tomorrow && (
                                                    <>
                                                        {" "}
                                                        · <T t={t("Tomorrow")} />
                                                    </>
                                                )}
                                            </p>
                                            <p className="text-[clamp(1.6rem,11cqmin,3rem)] leading-tight font-bold tracking-tight whitespace-nowrap tabular-nums">
                                                {clock.format(day.times[next.id])}
                                            </p>
                                            <p className="text-[clamp(0.75rem,4.5cqmin,1rem)] text-muted-foreground tabular-nums">
                                                <T t={timeLeft(day.times[next.id], now)} />
                                            </p>
                                        </>
                                    )
                                ) : (
                                    <>
                                        <p className="mb-3 text-xs text-balance text-muted-foreground sm:text-sm">
                                            <T
                                                t={t(
                                                    "Allow location to see today's prayer times and the Qibla direction.",
                                                )}
                                            />
                                        </p>
                                        <button
                                            type="button"
                                            onClick={locate}
                                            disabled={busy}
                                            className={`${btnPrimary} px-3 whitespace-normal`}
                                        >
                                            <PinIcon className="flex-none" />
                                            <T t={t("Use my location")} />
                                        </button>
                                    </>
                                )}
                            </QiblaDial>
                        </div>
                    </div>

                    {bearing !== null && (
                        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                            <p className="text-sm font-semibold tabular-nums sm:text-base">
                                <T t={t("Qibla")} />:{" "}
                                <T t={tf("{deg}° from North", { deg: Math.round(bearing) })} />
                            </p>
                            {compass.available && (
                                <button
                                    type="button"
                                    onClick={compass.toggle}
                                    className={`${btnOutline} px-3`}
                                >
                                    <T t={compass.on ? t("Stop compass") : t("Use compass")} />
                                </button>
                            )}
                        </div>
                    )}
                    <div className="mt-1.5 text-center text-sm text-balance text-muted-foreground">
                        {compass.on && !facing && (
                            <p className="text-xs sm:text-sm">
                                <T
                                    t={t(
                                        "Hold the phone flat and turn until the Kaaba is at the top.",
                                    )}
                                />
                            </p>
                        )}
                        <p className="font-semibold text-primary" aria-live="polite">
                            {facing && <T t={t("You are facing the Qibla.")} />}
                        </p>
                        <p aria-live="polite">{compass.status && <T t={compass.status} />}</p>
                        <p aria-live="polite">{status && <T t={status} />}</p>
                    </div>
                </section>

                <section
                    id="times"
                    className="mt-3 scroll-mt-20"
                    aria-label={pick(t("Prayer times"))}
                    tabIndex={-1}
                >
                    <ul className="m-0 grid list-none grid-cols-3 gap-px border bg-border p-0 shadow-xs sm:grid-cols-6">
                        {rows.map(({ id, label }) => {
                            const time = day?.times[id];
                            const isNext = next?.id === id;
                            const isPast = !isNext && !!time && !!now && time < now;
                            return (
                                <li
                                    key={id}
                                    data-next={isNext ? "" : undefined}
                                    data-past={isPast ? "" : undefined}
                                    className="group/row flex flex-col items-center bg-card px-1 py-2.5 text-center data-next:bg-primary data-next:text-primary-foreground sm:py-3.5"
                                >
                                    <span className="text-sm text-muted-foreground group-data-next/row:text-primary-foreground">
                                        <T t={label} />
                                        {isNext && (
                                            <span className="sr-only">
                                                {" "}
                                                <T t={t("Next")} />
                                            </span>
                                        )}
                                    </span>
                                    <span className="font-semibold whitespace-nowrap tabular-nums group-data-past/row:text-muted-foreground">
                                        {time && !Number.isNaN(time.getTime())
                                            ? clock.format(time)
                                            : "—"}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                    {wrongZone && (
                        <p className="mt-2 border-l-2 border-gold pl-2.5 text-xs text-foreground">
                            <T
                                t={t(
                                    "Your device's time zone doesn't seem to match this location. Times are shown in your device's time zone.",
                                )}
                            />
                        </p>
                    )}
                </section>
            </div>

            <TimesInfo dialog={info} place={place} />
        </>
    );
});
