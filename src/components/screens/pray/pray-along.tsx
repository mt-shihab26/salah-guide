import type { CSSProperties } from "react";
import type { TPraySlot } from "@/data/prayers";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { salahLessons, surahLessons } from "@/data/lessons";
import { afterSalah, prayers, sequenceFor } from "@/data/prayers";
import { askConfirm } from "@/lib/confirm";
import { contentsOpenStore, pageStepsStore } from "@/lib/dialogs";
import { hasModifier, isTyping } from "@/lib/hotkeys";
import { t, tf } from "@/lib/i18n";
import { keepAwake } from "@/lib/keep-awake";
import { getParam, IN_PAGE_BACK, pushParams, setParams } from "@/lib/url";
import { usePick } from "@/lib/use-lang";
import { useSwipe } from "@/lib/use-swipe";
import { CheckIcon } from "@/components/icons/check-icon";
import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { CloseIcon } from "@/components/icons/close-icon";
import { MenuIcon } from "@/components/icons/menu-icon";
import { SlidersIcon } from "@/components/icons/sliders-icon";
import { AnyCard } from "@/components/elements/any-card";
import { island } from "@/components/elements/island";
import { LangSelect } from "@/components/elements/lang-select";
import { Logo } from "@/components/elements/logo";
import { SettingsButton } from "@/components/elements/settings-button";
import { T } from "@/components/elements/t";
import { ImamCard } from "@/components/screens/pray/imam-card";
import { PrayPicker } from "@/components/screens/pray/pray-picker";
import { Button, buttonVariants } from "@/components/ui/button";

type TPlace = {
    partId: string | null;
    view: "pick" | "step" | "done";
    after: boolean;
    index: number;
};

const picker: TPlace = { partId: null, view: "pick", after: false, index: 0 };

const parts = prayers.flatMap((prayer) => prayer.parts.map((part) => ({ prayer, part })));

const lessons = [...salahLessons, ...surahLessons];

const titleOf = (step: string) =>
    lessons.find((x) => x.id === step)?.title ?? t("Stay silent and listen to the imam");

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
        addEventListener(IN_PAGE_BACK, restore);
        const listener = (e: KeyboardEvent) => onKeyDown(e);
        document.addEventListener("keydown", listener);
        return () => {
            removeEventListener(IN_PAGE_BACK, restore);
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
        if (saved) document.body.dataset.bar = view === "pick" ? "tabs" : "focus";
        if (view === "step") next.current?.focus({ preventScroll: true });
        if (view === "done") finish.current?.focus({ preventScroll: true });
        if (view === "pick" && left.current)
            document
                .querySelector<HTMLElement>(`[data-pray-start="${left.current}"]`)
                ?.focus({ preventScroll: true });
    }, [view, !saved]);

    useEffect(() => {
        if (!prayer || view === "pick") return;
        pageStepsStore.set({
            title: after ? t("After Salah") : prayer.prayer.name,
            steps: slots.map((x, i) => ({
                label: titleOf(x.step),
                group: phaseOf(x, prayer.part.rakats),
                current: view === "step" && i === index,
                go: () => setPlace({ partId, view: "step", after, index: i }),
            })),
        });
        return () => pageStepsStore.set(null);
    }, [saved, withImam]);

    const progress = view === "done" ? 1 : slot ? (index + 1) / slots.length : 0;

    return (
        <>
            {view === "pick" && (
                <div className="in-data-pray-open:invisible">
                    <PrayPicker
                        withImam={withImam}
                        lastPart={left.current}
                        onImamChange={setWithImam}
                        onStart={start}
                    />
                </div>
            )}

            {prayer && view !== "pick" && (
                <div className="sticky top-0 z-20 -mx-4 -mt-2 bg-background/90 px-4 pt-[env(safe-area-inset-top)] pb-2 backdrop-blur-lg">
                    <div className="flex h-14 items-center gap-1">
                        <Button
                            type="button"
                            onClick={() => contentsOpenStore.set(true)}
                            aria-haspopup="dialog"
                            aria-label={pick(t("Contents"))}
                            variant="icon"
                            className="-ml-2.5"
                        >
                            <MenuIcon size={22} />
                        </Button>
                        <Button
                            type="button"
                            onClick={leave}
                            variant="icon"
                            className="-mx-1.5"
                            aria-label={pick(t("Close"))}
                        >
                            <CloseIcon size={22} />
                        </Button>
                        <Logo size={30} />
                        <div className="min-w-0 flex-1 pl-1.5 leading-tight max-[22rem]:pl-0.5">
                            <p className="truncate text-sm font-semibold max-[22rem]:text-xs">
                                <T t={prayer.prayer.name} /> · <T t={prayer.part.label} />
                            </p>
                            <p
                                className="truncate text-xs text-muted-foreground tabular-nums empty:hidden"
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
                                {slot && prayer.behindImam && (
                                    <>
                                        {" "}
                                        · <T t={t("Behind an imam")} />
                                    </>
                                )}
                            </p>
                        </div>
                        <LangSelect />
                        <SettingsButton
                            className={buttonVariants({ variant: "icon", className: "-mr-3" })}
                        >
                            <SlidersIcon size={20} />
                        </SettingsButton>
                    </div>
                    <div className="h-1.5 overflow-hidden bg-primary/15" aria-hidden="true">
                        <span
                            style={{ "--p": progress } as CSSProperties}
                            className="block h-full w-[calc(var(--p,0)*100%)] bg-primary transition-[width] duration-300"
                        />
                    </div>
                </div>
            )}

            {prayer && slot && (
                <>
                    <section className="min-h-[60dvh] pt-4" {...swipe}>
                        <p className="mb-3 text-sm font-semibold text-primary">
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
                    <div className="fixed inset-x-0 bottom-0 z-30 h-(--bar-h) border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg print:hidden">
                        <div className="mx-auto flex h-full max-w-2xl items-center gap-2 px-4 lg:max-w-5xl xl:max-w-6xl">
                            <Button
                                ref={prev}
                                type="button"
                                variant="outline"
                                className="min-h-12 flex-1"
                                onClick={() => go(-1)}
                                disabled={!after && index === 0}
                            >
                                <ChevronLeftIcon size={18} />
                                <T t={t("Back")} />
                            </Button>
                            <Button
                                ref={next}
                                type="button"
                                className="min-h-12 flex-2 text-base"
                                onClick={() => go(1)}
                            >
                                <T t={index === slots.length - 1 ? t("Finish") : t("Next")} />
                                <ChevronRightIcon size={18} />
                            </Button>
                        </div>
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
                            <Button
                                ref={finish}
                                type="button"
                                className="min-h-11 px-6"
                                onClick={() =>
                                    setPlace({ partId, view: "step", after: true, index: 0 })
                                }
                            >
                                <T t={t("After-Salah adhkar")} />
                            </Button>
                        )}
                        <Button
                            ref={after ? finish : undefined}
                            type="button"
                            variant="outline"
                            className="min-h-11 px-6"
                            onClick={leave}
                        >
                            <T t={t("Pray another")} />
                        </Button>
                    </div>
                </section>
            )}
        </>
    );
});
