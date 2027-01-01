import { useRef } from "react";
import { playCard, playerStore } from "@/lib/audio";
import { t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { btn, hide } from "@/lib/ui";
import { usePick } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { PauseIcon } from "@/components/icons/pause-icon";
import { VolumeIcon } from "@/components/icons/volume-icon";
import { T } from "@/components/elements/t";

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
            data-playing={playing ? "" : undefined}
            className={cn(
                btn,
                hide.ar,
                "border-transparent bg-primary/12 text-primary hover:bg-primary/20 print:hidden",
            )}
        >
            {playing ? <PauseIcon size={18} /> : <VolumeIcon size={18} />}
            <T t={playing ? t("Pause") : t("Listen")} />
        </button>
    );
};
