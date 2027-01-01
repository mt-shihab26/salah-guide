import type { RefObject } from "react";
import type { TPlaceFix } from "@/lib/location";
import { timesRefs } from "@/data/refs";
import { closeOnBackdrop } from "@/lib/dialogs";
import { num, t, tf } from "@/lib/i18n";
import { setParams } from "@/lib/url";
import { usePick } from "@/lib/use-lang";
import { CloseIcon } from "@/components/icons/close-icon";
import { RefLinks } from "@/components/elements/ref-links";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

type TProps = {
    dialog: RefObject<HTMLDialogElement | null>;
    place: TPlaceFix | null;
};

export const TimesInfo = ({ dialog, place }: TProps) => (
    <dialog
        ref={dialog}
        onClick={closeOnBackdrop}
        onClose={() => setParams({ panel: null })}
        aria-labelledby="times-info-title"
        className="m-auto max-h-[88dvh] w-[min(28rem,calc(100vw-2rem))] max-w-none flex-col border-0 bg-popover p-5 text-popover-foreground shadow-2xl not-open:opacity-0 backdrop:bg-black/50 not-open:backdrop:opacity-0 open:flex motion-safe:transition-[opacity,translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 max-sm:mb-0 max-sm:w-full max-sm:pb-[env(safe-area-inset-bottom)] max-sm:not-open:translate-y-full starting:open:opacity-0 starting:open:backdrop:opacity-0 max-sm:starting:open:translate-y-full print:hidden"
    >
        <form method="dialog" className="flex items-center justify-between gap-3">
            <h2 id="times-info-title" className="text-lg font-semibold tracking-tight">
                <T t={t("About these times")} />
            </h2>
            <Button variant="icon" aria-label={usePick()(t("Close"))}>
                <CloseIcon size={20} />
            </Button>
        </form>
        <div className="mt-3 grid gap-3 text-sm text-muted-foreground">
            {place && (
                <div>
                    <p>
                        <T t={t("Coordinates")} />:{" "}
                        <span className="font-medium text-foreground tabular-nums">
                            <T t={num(Math.abs(place.lat).toFixed(6))} />°{" "}
                            <T t={place.lat >= 0 ? t("N") : t("S")} />,{" "}
                            <T t={num(Math.abs(place.lng).toFixed(6))} />°{" "}
                            <T t={place.lng >= 0 ? t("E") : t("W")} />
                        </span>
                    </p>
                    {!!place.acc && (
                        <p>
                            <T t={tf("Accurate to about {m} m", { m: Math.round(place.acc) })} />
                        </p>
                    )}
                </div>
            )}
            <p>
                <T
                    t={t(
                        "Times are calculated on this device (Karachi method, Hanafi Asr). Check with your local mosque.",
                    )}
                />
            </p>
            <p>
                <T
                    t={t(
                        "The place name is looked up online (BigDataCloud) from your approximate coordinates; your exact location, the times and the Qibla stay on this device.",
                    )}
                />
            </p>
            <div>
                <p>
                    <T
                        t={t(
                            "The Quran says that prayer has set times. The hadiths describe when each one begins and ends.",
                        )}
                    />
                </p>
                <RefLinks refs={timesRefs} />
            </div>
        </div>
    </dialog>
);
