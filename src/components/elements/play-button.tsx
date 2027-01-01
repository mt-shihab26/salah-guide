import { useEffect, useRef } from "react";
import { audioErrorStore, playerStore, playRecitation } from "@/lib/audio";
import { t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { useFlash } from "@/lib/use-flash";
import { PauseIcon } from "@/components/icons/pause-icon";
import { PlayIcon } from "@/components/icons/play-icon";

type TProps = {
    audio: string;
    ar: string;
};

export const PlayButton = ({ audio, ar }: TProps) => {
    const ref = useRef<HTMLButtonElement>(null);
    const { show, tipProps } = useFlash(t("Play Arabic"));
    const playing = useStore(
        playerStore,
        (s) => s.playing && s.button !== null && s.button === ref.current,
    );
    const failed = useStore(audioErrorStore, (e) => (e && e.button === ref.current ? e : null));

    useEffect(() => {
        if (failed) show(t("Couldn't play the audio"), false);
    }, [failed, show]);

    return (
        <button
            ref={ref}
            type="button"
            onClick={(e) => playRecitation(e.currentTarget)}
            data-audio={`/audio/${audio}.mp3`}
            data-ar={ar}
            data-playing={playing ? "" : undefined}
            className="relative grid size-11 cursor-pointer place-items-center text-primary transition-colors after:pointer-events-none after:invisible after:absolute after:top-[calc(100%+6px)] after:left-0 after:z-[2147483647] after:bg-foreground after:px-2.25 after:py-1.25 after:text-xs after:leading-tight after:font-medium after:whitespace-nowrap after:text-background after:opacity-0 after:content-[attr(data-tip)] hover:bg-accent hover:text-primary hover:after:visible hover:after:opacity-100 focus-visible:after:visible focus-visible:after:opacity-100 data-playing:text-primary print:hidden"

            {...tipProps}
        >
            {playing ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
        </button>
    );
};
