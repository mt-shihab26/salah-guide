import { useEffect, useState } from "react";

import { prayers } from "@/data/prayers";

import { cx } from "@/lib/cx";

import { dayTimes } from "@/lib/day-times";

import { t, withLang } from "@/lib/i18n";

import { useLang } from "@/lib/island";

import { locationStore } from "@/lib/location";

import { groupTitle, list, listRow } from "@/lib/ui";

import { getParam, setParams } from "@/lib/url";

import { PlayIcon } from "@/components/icons/play-icon";

import { Segmented } from "@/components/elements/segmented";

import { T } from "@/components/elements/t";

type TProps = {
    withImam: boolean;
    lastPart: string | null;
    onImamChange: (withImam: boolean) => void;
    onStart: (partId: string) => void;
};

const modes = [
    { id: "alone", label: t("Alone") },
    { id: "imam", label: t("Behind an imam") },
] as const;

const prayerNow = () => {
    const now = new Date();
    const place = locationStore.get();
    if (!place) return "fajr";
    const { times } = dayTimes(now, place.lat, place.lng);
    const started = (["fajr", "dhuhr", "asr", "maghrib", "isha"] as const).filter(
        (id) => times[id] <= now,
    );
    return started.at(-1) ?? "isha";
};

const firstChoice = (lastPart: string | null) => {
    const last = prayers.find((p) => p.parts.some((part) => part.id === lastPart));
    const fromUrl = prayers.find((p) => p.id === getParam("prayer"));
    return last?.id ?? fromUrl?.id ?? prayerNow();
};

export const PrayPicker = ({ withImam, lastPart, onImamChange, onStart }: TProps) => {
    const lang = useLang();
    const [chosen, setChosen] = useState("fajr");
    const prayer = prayers.find((p) => p.id === chosen)!;

    useEffect(() => setChosen(firstChoice(lastPart)), []);

    const choose = (id: string) => {
        setChosen(id);
        setParams({ prayer: id });
    };

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-x-8">
            <div className="grid gap-6">
                <section aria-labelledby="pray-which">
                    <h2 id="pray-which" className={groupTitle}>
                        <T t={t("Which prayer are you praying?")} />
                    </h2>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {prayers.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                aria-pressed={p.id === chosen}
                                onClick={() => choose(p.id)}
                                className="min-h-13 cursor-pointer rounded-2xl border bg-card px-2 text-[0.95rem] font-semibold transition-[color,background-color,scale] duration-150 last:col-span-3 hover:bg-accent active:scale-[0.97] aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:last:col-span-2"
                            >
                                <T t={p.name} />
                            </button>
                        ))}
                    </div>
                </section>
                <section aria-labelledby="pray-mode">
                    <h2 id="pray-mode" className={groupTitle}>
                        <T t={t("How are you praying?")} />
                    </h2>
                    <Segmented
                        name="pray-mode"
                        value={withImam ? "imam" : "alone"}
                        options={modes}
                        onChange={(id) => onImamChange(id === "imam")}
                    />
                    {(withImam || chosen === "jumuah") && (
                        <p className="mt-2 px-1 text-sm text-muted-foreground">
                            <T
                                t={t(
                                    "This applies to the Fard prayers. Jumu'ah Fard is always prayed behind an imam.",
                                )}
                            />
                        </p>
                    )}
                </section>
            </div>
            <section aria-labelledby="pray-start">
                <h2 id="pray-start" className={groupTitle}>
                    <T t={t("Tap to start")} />
                </h2>
                <ul className={list}>
                    {prayer.parts.map((part) => {
                        const isFard = part.kind === "fard";
                        return (
                            <li key={part.id}>
                                <button
                                    type="button"
                                    data-pray-start={part.id}
                                    className={`${listRow} min-h-15 cursor-pointer`}
                                    onClick={() => onStart(part.id)}
                                >
                                    <span
                                        className={cx(
                                            "flex-1 text-lg font-semibold",
                                            isFard && "text-primary",
                                        )}
                                    >
                                        <T t={part.label} />
                                    </span>
                                    <span
                                        className={cx(
                                            "grid size-10 place-items-center rounded-full",
                                            isFard
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-primary/10 text-primary",
                                        )}
                                        aria-hidden="true"
                                    >
                                        <PlayIcon size={18} />
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </section>
            <p className="text-center text-sm text-muted-foreground lg:col-span-2">
                <T t={t("First time?")} />{" "}
                <a
                    href={withLang(lang, "/salah?part=before")}
                    className="font-semibold text-primary no-underline hover:underline"
                >
                    <T t={t("See wudu and what to do before Salah")} />
                </a>
            </p>
        </div>
    );
};
