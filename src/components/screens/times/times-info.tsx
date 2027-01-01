import type { RefObject } from "react";
import type { TPlaceFix } from "@/lib/location";
import { timesRefs } from "@/data/refs";
import { closeOnBackdrop } from "@/lib/dialogs";
import { num, t, tf } from "@/lib/i18n";
import { iconBtn, sheet } from "@/lib/ui";
import { setParams } from "@/lib/url";
import { usePick } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/icons/close-icon";
import { RefLinks } from "@/components/elements/ref-links";
import { T } from "@/components/elements/t";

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
        className={cn(sheet, "p-5")}
    >
        <form method="dialog" className="flex items-center justify-between gap-3">
            <h2 id="times-info-title" className="text-lg font-semibold tracking-tight">
                <T t={t("About these times")} />
            </h2>
            <button className={iconBtn} aria-label={usePick()(t("Close"))}>
                <CloseIcon size={20} />
            </button>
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
