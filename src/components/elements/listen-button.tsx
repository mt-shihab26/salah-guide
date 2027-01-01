import { useRef } from "react";
import { playCard, playerStore } from "@/lib/audio";
import { t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { usePick } from "@/lib/use-lang";
import { PauseIcon } from "@/components/icons/pause-icon";
import { VolumeIcon } from "@/components/icons/volume-icon";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

export const ListenButton = () => {
    const ref = useRef<HTMLButtonElement>(null);
    const label = usePick()(t("Listen to the whole card"));
    const playing = useStore(
        playerStore,
        (s) => s.playing && s.cardButton !== null && s.cardButton === ref.current,
    );
    return (
        <Button
            ref={ref}
            type="button"
            onClick={(e) => playCard(e.currentTarget)}
            aria-label={label}
            data-playing={playing ? "" : undefined}
            variant="plain"
            className="border-transparent bg-primary/12 text-primary hover:bg-primary/20 print:hidden [[data-hide~=ar]_&]:hidden"
        >
            {playing ? <PauseIcon size={18} /> : <VolumeIcon size={18} />}
            <T t={playing ? t("Pause") : t("Listen")} />
        </Button>
    );
};
