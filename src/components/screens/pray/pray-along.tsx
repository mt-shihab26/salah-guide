import type { CSSProperties } from "react";

import type { TPraySlot } from "@/data/prayers";

import { useEffect, useEffectEvent, useRef, useState } from "react";

import { afterSalah, prayers, sequenceFor } from "@/data/prayers";

import { askConfirm } from "@/lib/confirm";

import { hasModifier, isTyping } from "@/lib/hotkeys";

import { t, tf } from "@/lib/i18n";

import { island, usePick } from "@/lib/island";

import { keepAwake } from "@/lib/overlay";

import { btn, btnOutline, btnPrimary } from "@/lib/ui";

import { getParam, pushParams, setParams } from "@/lib/url";

import { useSwipe } from "@/lib/use-swipe";

import { CheckIcon } from "@/components/icons/check-icon";

import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { CloseIcon } from "@/components/icons/close-icon";

import { AnyCard } from "@/components/elements/any-card";

import { T } from "@/components/elements/t";

import { ImamCard } from "@/components/screens/pray/imam-card";

import { PrayPicker } from "@/components/screens/pray/pray-picker";

import { PrayTools } from "@/components/screens/pray/pray-tools";

type TPlace = {
    partId: string | null;
    view: "pick" | "step" | "done";
    after: boolean;
    index: number;
};

const picker: TPlace = { partId: null, view: "pick", after: false, index: 0 };

const parts = prayers.flatMap((prayer) => prayer.parts.map((part) => ({ prayer, part })));

const prayerOf = (partId: string | null, withImam: boolean) => {
    const found = parts.find(({ part }) => part.id === partId);
    if (!found) return null;
    const { prayer, part } = found;
    const behindImam = part.kind === "fard" && (withImam || !!part.alwaysImam);
    return { prayer, part, behindImam, slots: sequenceFor(part.rakats, part.kind, behindImam) };
};

const placeFromUrl = (withImam: boolean): TPlace => {
    const partId = getParam("pray");
    const step = getParam("step") ?? "1";
    const prayer = prayerOf(partId, withImam);
    if (!prayer) return picker;
    const after = step.startsWith("after-");
    if (step === "done" || step === "after-done") return { partId, view: "done", after, index: 0 };
    const n = Number.parseInt(step.replace("after-", ""), 10);
    const last = (after ? afterSalah : prayer.slots).length - 1;
    const index = Math.min(Math.max((Number.isNaN(n) ? 1 : n) - 1, 0), last);
    return { partId, view: "step", after, index };
};

const stepParam = ({ view, after, index }: TPlace) => {
    if (view === "pick") return null;
    const step = view === "done" ? "done" : String(index + 1);
    return after ? `after-${step}` : step;
};

const phaseOf = (slot: TPraySlot, total: number) => {
    if (slot.rakat === "first-sitting") return t("First Sitting");
    if (slot.rakat === "final") return t("Final Sitting");
    if (slot.rakat === "after") return t("After Salah");
    return tf("Rakat {n} of {total}", { n: slot.rakat, total });
};

export const PrayAlong = island(() => {
    const pick = usePick();
    const [withImam, setWithImam] = useState(false);
    const [saved, setPlace] = useState<TPlace | null>(null);
    const next = useRef<HTMLButtonElement>(null);
    const prev = useRef<HTMLButtonElement>(null);
    const finish = useRef<HTMLButtonElement>(null);
    const left = useRef<string | null>(null);
    const visited = useRef(false);

    const place = saved ?? picker;
    const { view, after, index, partId } = place;
    const prayer = prayerOf(partId, withImam);
    const slots = after ? afterSalah : (prayer?.slots ?? []);
    const slot = view === "step" ? slots[index] : undefined;

    const start = (id: string) => setPlace({ partId: id, view: "step", after: false, index: 0 });

    const go = (delta: number) => {
        if (view !== "step") return;
        const to = index + delta;
        if (to < 0 && after) setPlace({ ...place, view: "done", after: false, index: 0 });
        else if (to >= slots.length) setPlace({ ...place, view: "done", index: 0 });
        else if (to >= 0) setPlace({ ...place, index: to });
    };
    const swipe = useSwipe(go);

    const leave = async () => {
        if (
            view === "step" &&
            !(await askConfirm(t("Stop this prayer and go back to the list?"), t("Stop prayer")))
        )
            return;
        left.current = partId;
        setPlace(picker);
    };

    const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
        if (view !== "step" || hasModifier(e) || isTyping(e)) return;
        if (document.querySelector("dialog[open]")) return;
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        go(e.key === "ArrowRight" ? 1 : -1);
    });

    useEffect(() => {
        const restore = () => {
            const imam = getParam("imam") === "1";
            setWithImam(imam);
            setPlace(placeFromUrl(imam));
        };
        restore();
        document.documentElement.removeAttribute("data-pray-open");
        addEventListener("popstate", restore);
        const listener = (e: KeyboardEvent) => onKeyDown(e);
        document.addEventListener("keydown", listener);
        return () => {
            removeEventListener("popstate", restore);
            document.removeEventListener("keydown", listener);
        };
    }, []);

    useEffect(() => {
        if (!saved) return;
        const step = stepParam(saved);
        const moved = getParam("pray") !== saved.partId || getParam("step") !== step;
        const save = visited.current && moved ? pushParams : setParams;
        visited.current = true;
        save({ pray: saved.partId, step, imam: withImam ? "1" : null });
    }, [saved, withImam]);

    useEffect(() => {
        if (!saved) return;
        scrollTo({ top: 0 });
        if (prev.current?.disabled && document.activeElement === prev.current)
            next.current?.focus({ preventScroll: true });
    }, [saved]);

    useEffect(() => {
        keepAwake(view === "step");
        if (view === "step") next.current?.focus({ preventScroll: true });
        if (view === "done") finish.current?.focus({ preventScroll: true });
        if (view === "pick" && left.current)
            document
                .querySelector<HTMLElement>(`[data-pray-start="${left.current}"]`)
                ?.focus({ preventScroll: true });
    }, [view]);

    const progress = view === "done" ? 1 : slot ? (index + 1) / slots.length : 0;

    return (
        <div className="mx-auto w-full max-w-3xl">
            {view === "pick" && (
                <div className="in-data-pray-open:invisible">
                    <PrayPicker withImam={withImam} onImamChange={setWithImam} onStart={start} />
                </div>
            )}

            {prayer && view !== "pick" && (
                <div className="sticky top-0 z-20 -mx-4 border-b bg-background/90 px-4 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] backdrop-blur-md sm:mx-0 sm:px-0">
                    <div className="flex items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={leave}
                            className="-ml-2 grid size-8 flex-none cursor-pointer place-items-center text-muted-foreground hover:bg-accent hover:text-foreground"
                            aria-label={pick(t("Close"))}
                        >
                            <CloseIcon size={18} />
                        </button>
                        <p className="min-w-0 flex-1 truncate text-sm font-semibold">
                            <T t={prayer.prayer.name} /> · <T t={prayer.part.label} />
                            {prayer.behindImam && (
                                <>
                                    {" "}
                                    · <T t={t("Behind an imam")} />
                                </>
                            )}
                        </p>
                        <p
                            className="flex-none text-xs text-muted-foreground tabular-nums"
                            aria-live="polite"
                        >
                            {slot && (
                                <T
                                    t={tf("Step {n} of {total}", {
                                        n: index + 1,
                                        total: slots.length,
                                    })}
                                />
                            )}
                        </p>
                        <PrayTools />
                    </div>
                    <div className="mt-2 h-1 bg-primary/15" aria-hidden="true">
                        <span
                            style={{ "--p": progress } as CSSProperties}
                            className="block h-full w-[calc(var(--p,0)*100%)] bg-primary transition-[width] duration-300"
                        />
                    </div>
                </div>
            )}

            {prayer && slot && (
                <>
                    <section className="pt-5 pb-28" {...swipe}>
                        <p className="mb-3 inline-flex bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20">
                            <T t={phaseOf(slot, prayer.part.rakats)} />
                        </p>
                        <div key={`${after}-${index}`}>
                            {slot.step === "imam-listen" ? (
                                <ImamCard />
                            ) : (
                                <AnyCard
                                    id={slot.step}
                                    mode="pray"
                                    kind={prayer.part.kind === "fard" ? "fard" : "other"}
                                    follower={prayer.behindImam}
                                    nafl={prayer.part.nafl}
                                />
                            )}
                        </div>
                    </section>
                    <div className="fixed inset-x-0 bottom-[var(--player-h,0px)] z-20 flex gap-2.5 border-t bg-background/95 px-[max(1rem,calc((100%-48rem)/2))] py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md">
                        <button
                            ref={prev}
                            type="button"
                            className={`${btnOutline} min-h-12 flex-1 sm:flex-none sm:px-6`}
                            onClick={() => go(-1)}
                            disabled={!after && index === 0}
                        >
                            <ChevronLeftIcon size={18} />
                            <T t={t("Back")} />
                        </button>
                        <button
                            ref={next}
                            type="button"
                            className={`${btn} min-h-12 flex-2 border-transparent bg-primary text-base text-primary-foreground hover:bg-primary/90 sm:ml-auto sm:flex-none sm:px-10`}
                            onClick={() => go(1)}
                        >
                            <T t={index === slots.length - 1 ? t("Finish") : t("Next")} />
                            <ChevronRightIcon size={18} />
                        </button>
                    </div>
                </>
            )}

            {view === "done" && (
                <section className="py-12 text-center">
                    <span
                        className="mx-auto grid size-16 place-items-center bg-primary text-primary-foreground"
                        aria-hidden="true"
                    >
                        <CheckIcon size={34} strokeWidth={2.5} />
                    </span>
                    <h2 className="mt-5 text-2xl font-bold tracking-tight">
                        <T t={t("Your Salah is now complete.")} />
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        <T t={t("May Allah accept your Salah.")} />
                    </p>
                    <div className="mt-7 grid gap-2.5 sm:flex sm:justify-center">
                        {!after && (
                            <button
                                ref={finish}
                                type="button"
                                className={`${btnPrimary} min-h-11 px-6`}
                                onClick={() =>
                                    setPlace({ partId, view: "step", after: true, index: 0 })
                                }
                            >
                                <T t={t("After-Salah adhkar")} />
                            </button>
                        )}
                        <button
                            ref={after ? finish : undefined}
                            type="button"
                            className={`${btnOutline} min-h-11 px-6`}
                            onClick={leave}
                        >
                            <T t={t("Pray another")} />
                        </button>
                    </div>
                </section>
            )}
        </div>
    );
});
