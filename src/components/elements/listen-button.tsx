import { useRef } from "react";

import { playCard, playerStore } from "@/lib/audio";

import { t } from "@/lib/i18n";

import { usePick } from "@/lib/island";

import { useStore } from "@/lib/store";

import { hide, tipEnd } from "@/lib/ui";

import { PauseIcon } from "@/components/icons/pause-icon";

import { VolumeIcon } from "@/components/icons/volume-icon";

export const ListenButton = () => {
    const ref = useRef<HTMLButtonElement>(null);
    const label = usePick()(t("Listen to the whole card"));
    const playing = useStore(
        playerStore,
        (s) => s.playing && s.cardButton !== null && s.cardButton === ref.current,
    );
    return (
        <button
            ref={ref}
            type="button"
            onClick={(e) => playCard(e.currentTarget)}
            aria-label={label}
            data-tip={label}
            data-playing={playing ? "" : undefined}
            className={`relative ${tipEnd} ${hide.ar} inline-grid size-9 flex-none cursor-pointer place-items-center self-start border border-input bg-background text-muted-foreground shadow-xs transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-primary active:scale-90 data-playing:text-primary motion-reduce:active:scale-100 print:hidden`}
        >
            {playing ? <PauseIcon /> : <VolumeIcon />}
        </button>
    );
};
