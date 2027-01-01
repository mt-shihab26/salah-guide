import type { TL } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { dayTimes, labelOf, rows, timeLeft } from "@/lib/day-times";
import { t, tf } from "@/lib/i18n";
import { locationStore } from "@/lib/location";
import { useStore } from "@/lib/store";
import { getParam, setParams } from "@/lib/url";
import { useLang, usePick } from "@/lib/use-lang";
import { InfoIcon } from "@/components/icons/info-icon";
import { PinIcon } from "@/components/icons/pin-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { QiblaDial } from "@/components/screens/times/qibla-dial";
import { TimesInfo } from "@/components/screens/times/times-info";
import { Button } from "@/components/ui/button";

const RAD = Math.PI / 180;

const qiblaBearing = (lat: number, lng: number) => {
    const dLng = (39.8262 - lng) * RAD;
    const y = Math.sin(dLng);
    const x = Math.cos(lat * RAD) * Math.tan(21.4225 * RAD) - Math.sin(lat * RAD) * Math.cos(dLng);
    return (Math.atan2(y, x) / RAD + 360) % 360;
};

const rounded = (n: number) => Math.round(n * 100) / 100;

const lookupIn = async (lat: number, lng: number, language: "en" | "bn") => {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=${language}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const j = await res.json();
    const parts = [j.locality || j.city, j.city, j.principalSubdivision, j.countryName];
    return [...new Set(parts.filter(Boolean))].join(", ");
};

const lookupName = async (lat: number, lng: number): Promise<TL | null> => {
    try {
        const [en, bn] = await Promise.all([
            lookupIn(rounded(lat), rounded(lng), "en"),
            lookupIn(rounded(lat), rounded(lng), "bn"),
        ]);
        return en ? { en, bn: bn || en } : null;
    } catch {
        return null;
    }
};

const knownNameNear = (lat: number, lng: number) => {
    const saved = locationStore.get();
    const near = saved && Math.abs(saved.lat - lat) < 0.05 && Math.abs(saved.lng - lng) < 0.05;
    return near ? (saved.name ?? null) : null;
};

type TOrientation = DeviceOrientationEvent & { webkitCompassHeading?: number };

const EVENTS = ["deviceorientationabsolute", "deviceorientation"];

const headingOf = (e: TOrientation) => {
    let raw: number;
    if (typeof e.webkitCompassHeading === "number") raw = e.webkitCompassHeading;
    else if (e.absolute && e.alpha !== null) raw = 360 - e.alpha;
    else return null;
    return (raw + (screen.orientation?.angle ?? 0)) % 360;
};

const askPermission = async () => {
    const api = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (!api.requestPermission) return true;
    try {
        return (await api.requestPermission()) === "granted";
    } catch {
        return false;
    }
};

const useCompass = () => {
    const [available, setAvailable] = useState(false);
    const [on, setOn] = useState(false);
    const [heading, setHeading] = useState<number | null>(null);
    const [status, setStatus] = useState<TL | null>(null);
    const hasReading = useRef(false);

    useEffect(() => {
        setAvailable("DeviceOrientationEvent" in window && matchMedia("(pointer: coarse)").matches);
    }, []);

    useEffect(() => {
        if (!on) return;
        hasReading.current = false;
        const onOrient = (e: Event) => {
            const next = headingOf(e as TOrientation);
            if (next === null) return;
            hasReading.current = true;
            setHeading(next);
        };
        const timer = setTimeout(() => {
            if (hasReading.current) return;
            setOn(false);
            setStatus(t("No compass reading. This device may not have a compass."));
        }, 3000);
        EVENTS.forEach((type) => addEventListener(type, onOrient));
        return () => {
            clearTimeout(timer);
            EVENTS.forEach((type) => removeEventListener(type, onOrient));
            setHeading(null);
        };
    }, [on]);

    const toggle = async () => {
        if (on) return setOn(false);
        setStatus(null);
        if (await askPermission()) setOn(true);
        else setStatus(t("Compass permission was denied."));
    };

    return { available, on, heading, status, toggle };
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
            <div className="mx-auto flex min-h-[calc(100dvh-6rem-var(--bar-h)-env(safe-area-inset-top))] flex-col">
                <header className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                        {place ? (
                            <button
                                type="button"
                                onClick={locate}
                                disabled={busy}
                                className="relative -ml-2 flex max-w-full cursor-pointer items-center gap-1.5 px-2 text-left text-base leading-7 font-bold tracking-tight after:absolute after:inset-x-0 after:-inset-y-2 hover:bg-accent disabled:opacity-60 sm:text-lg"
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
                        ) : null}
                        <p className="mt-0.5 min-h-5 text-sm font-medium text-primary">
                            {now?.toLocaleDateString(locale, {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </p>
                    </div>
                    <Button
                        type="button"
                        onClick={openInfo}
                        variant="icon"
                        className="relative border border-input bg-card after:pointer-events-none after:invisible after:absolute after:top-[calc(100%+6px)] after:right-0 after:z-[2147483647] after:bg-foreground after:px-2.25 after:py-1.25 after:text-xs after:leading-tight after:font-medium after:whitespace-nowrap after:text-background after:opacity-0 after:content-[attr(data-tip)] hover:after:visible hover:after:opacity-100 focus-visible:after:visible focus-visible:after:opacity-100"
                        aria-haspopup="dialog"
                        aria-label={pick(t("About these times"))}
                        data-tip={pick(t("About these times"))}
                    >
                        <InfoIcon size={18} />
                    </Button>
                </header>

                <section
                    id="qibla"
                    className="-mx-4 flex flex-1 flex-col items-center overflow-x-clip px-4 outline-none"
                    aria-label={pick(t("Qibla"))}
                    tabIndex={-1}
                >
                    <div className="relative my-3 min-h-72 w-full flex-1">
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
                                        <Button
                                            type="button"
                                            onClick={locate}
                                            disabled={busy}
                                            className="px-3 whitespace-normal"
                                        >
                                            <PinIcon className="flex-none" />
                                            <T t={t("Use my location")} />
                                        </Button>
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
                                <Button
                                    type="button"
                                    onClick={compass.toggle}
                                    variant="outline"
                                    className="px-3"
                                >
                                    <T t={compass.on ? t("Stop compass") : t("Use compass")} />
                                </Button>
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
                    className="mt-3"
                    aria-label={pick(t("Prayer times"))}
                    tabIndex={-1}
                >
                    <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:grid-cols-6">
                        {rows.map(({ id, label }) => {
                            const time = day?.times[id];
                            const isNext = next?.id === id;
                            const isPast = !isNext && !!time && !!now && time < now;
                            return (
                                <li
                                    key={id}
                                    data-next={isNext ? "" : undefined}
                                    data-past={isPast ? "" : undefined}
                                    className="group/row flex flex-col items-center border bg-card px-1 py-2.5 text-center data-next:border-primary data-next:bg-primary data-next:text-primary-foreground sm:py-3.5"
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
