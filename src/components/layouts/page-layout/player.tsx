import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import {
    audioPrefsStore,
    nextAudio,
    nextRate,
    nextRepeat,
    playedStore,
    playerStore,
    previousAudio,
    stopAudio,
    toggleAudio,
} from "@/lib/audio";
import { t, tf } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { usePick } from "@/lib/use-lang";
import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { CloseIcon } from "@/components/icons/close-icon";
import { PauseIcon } from "@/components/icons/pause-icon";
import { PlayIcon } from "@/components/icons/play-icon";
import { RepeatIcon } from "@/components/icons/repeat-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

const option =
    "inline-flex min-h-10 min-w-12 cursor-pointer items-center justify-center gap-1  border border-input px-2 text-xs font-semibold tabular-nums hover:bg-accent data-on:border-primary data-on:bg-primary/10 data-on:text-primary";

const PlayedLine = () => (
    <div
        aria-hidden="true"
        style={{ "--played": useStore(playedStore) } as CSSProperties}
        className="h-0.5 origin-left scale-x-[var(--played,0)] bg-primary"
    />
);

export const Player = island(() => {
    const pick = usePick();
    const bar = useRef<HTMLDivElement>(null);
    const { button, cardButton, playing, title, ar, index, total } = useStore(playerStore);
    const { rate, repeat } = useStore(audioPrefsStore);
    const open = button !== null;

    useEffect(() => {
        const el = bar.current;
        if (!open || !el) return;
        const root = document.documentElement;
        const observer = new ResizeObserver(() =>
            root.style.setProperty("--player-h", `${el.offsetHeight}px`),
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            root.style.setProperty("--player-h", "0px");
        };
    }, [open]);

    if (!open) return null;

    const close = () => {
        const back = cardButton ?? button;
        stopAudio();
        if (back.isConnected) back.focus({ preventScroll: true });
    };
    const repeatLabel =
        repeat === 1
            ? t("Repeat off")
            : repeat
              ? tf("Play each recitation {n} times", { n: repeat })
              : t("Repeat until stopped");

    return (
        <div
            ref={bar}
            role="region"
            aria-label={pick(t("Audio player"))}
            className="pointer-events-none fixed inset-x-0 bottom-(--bar-h) z-70 px-2 pb-2 print:hidden"
        >
            <div className="pointer-events-auto mx-auto max-w-2xl overflow-hidden border bg-popover text-popover-foreground shadow-xl lg:max-w-3xl">
                <PlayedLine />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 sm:flex-nowrap sm:px-5">
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3 max-sm:basis-full sm:order-2">
                        <p className="min-w-0 truncate text-xs text-muted-foreground">
                            <span className="font-medium text-foreground">{title}</span>{" "}
                            {total > 1 && (
                                <span className="tabular-nums">
                                    · <T t={tf("{n} of {total}", { n: index + 1, total })} />
                                </span>
                            )}
                        </p>
                        <p
                            lang="ar"
                            dir="rtl"
                            className="max-w-[60%] min-w-0 truncate font-ar text-lg leading-loose"
                        >
                            {ar}
                        </p>
                    </div>
                    <div className="flex items-center gap-1 sm:order-1">
                        {total > 1 && (
                            <Button
                                type="button"
                                variant="icon"
                                className="disabled:pointer-events-none disabled:opacity-40"
                                onClick={previousAudio}
                                disabled={index === 0}
                                aria-label={pick(t("Previous recitation"))}
                            >
                                <ChevronLeftIcon size={20} />
                            </Button>
                        )}
                        <Button
                            type="button"
                            className="size-11 px-0!"
                            onClick={toggleAudio}
                            aria-label={pick(playing ? t("Pause") : t("Play"))}
                        >
                            {playing ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
                        </Button>
                        {total > 1 && (
                            <Button
                                type="button"
                                variant="icon"
                                className="disabled:pointer-events-none disabled:opacity-40"
                                onClick={nextAudio}
                                disabled={index === total - 1}
                                aria-label={pick(t("Next recitation"))}
                            >
                                <ChevronRightIcon size={20} />
                            </Button>
                        )}
                    </div>
                    <div className="flex items-center gap-1.5 max-sm:ml-auto sm:order-3">
                        <button
                            type="button"
                            className={option}
                            onClick={nextRate}
                            data-on={rate === 1 ? undefined : ""}
                            aria-label={pick(tf("Speed {n}×", { n: rate }))}
                        >
                            <T t={tf("{n}×", { n: rate })} />
                        </button>
                        <button
                            type="button"
                            className={option}
                            onClick={nextRepeat}
                            data-on={repeat === 1 ? undefined : ""}
                            aria-label={pick(repeatLabel)}
                        >
                            <RepeatIcon size={14} />
                            {repeat ? <T t={tf("{n}×", { n: repeat })} /> : "∞"}
                        </button>
                        <Button
                            type="button"
                            variant="icon"
                            onClick={close}
                            aria-label={pick(t("Close audio player"))}
                        >
                            <CloseIcon size={20} />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
});
