import { useEffect, useState } from "react";
import { dayTimes, labelOf, timeLeft } from "@/lib/day-times";
import { reviewOpenStore } from "@/lib/dialogs";
import { t, tf, withLang } from "@/lib/i18n";
import { locationStore } from "@/lib/location";
import { useDueIds } from "@/lib/review";
import { useStore } from "@/lib/store";
import { useLang } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { ClockIcon } from "@/components/icons/clock-icon";
import { HistoryIcon } from "@/components/icons/history-icon";
import { KaabaIcon } from "@/components/icons/kaaba-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";

const listRow =
    "flex min-h-14 w-full items-center gap-3.5 px-4 py-2.5 text-left text-foreground no-underline transition-colors hover:bg-accent active:bg-accent";

const rowIcon = "grid size-10 flex-none place-items-center bg-primary/10 text-primary";

const chevron = <ChevronRightIcon size={18} className="flex-none text-muted-foreground" />;

const sub = "block text-sm font-normal text-muted-foreground";

export const Today = island(() => {
    const lang = useLang();
    const place = useStore(locationStore);
    const due = useDueIds();
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        const tick = () => setNow(new Date());
        tick();
        const timer = setInterval(tick, 30_000);
        return () => clearInterval(timer);
    }, []);

    const day = place && now ? dayTimes(now, place.lat, place.lng) : null;
    const next = day?.next;
    const clock = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
        hour: "numeric",
        minute: "2-digit",
    });

    return (
        <ul className="m-0 list-none divide-y overflow-hidden border bg-card p-0 text-card-foreground">
            <li>
                <a href={withLang(lang, "/times")} className={listRow}>
                    <span className={rowIcon} aria-hidden="true">
                        <ClockIcon size={20} />
                    </span>
                    {day && now && next ? (
                        <>
                            <span className="min-w-0 flex-1 font-semibold">
                                <T t={labelOf(next.id)} />
                                <span className={sub}>
                                    <T t={timeLeft(day.times[next.id], now)} />
                                </span>
                            </span>
                            <span className="text-lg font-bold tabular-nums">
                                {clock.format(day.times[next.id])}
                            </span>
                        </>
                    ) : (
                        <span className="min-w-0 flex-1 font-semibold">
                            <T t={t("Prayer times & Qibla")} />
                            <span className={sub}>
                                <T t={t("For where you are")} />
                            </span>
                        </span>
                    )}
                    {chevron}
                </a>
            </li>
            <li>
                <a href={withLang(lang, "/pray")} className={listRow}>
                    <span className={rowIcon} aria-hidden="true">
                        <KaabaIcon size={20} />
                    </span>
                    <span className="min-w-0 flex-1 font-semibold">
                        <T t={t("Pray along")} />
                        <span className={sub}>
                            <T t={t("Follow it step by step")} />
                        </span>
                    </span>
                    {chevron}
                </a>
            </li>
            {due.length > 0 && (
                <li>
                    <button
                        type="button"
                        className={cn(listRow, "cursor-pointer")}
                        onClick={() => reviewOpenStore.set(true)}
                        aria-haspopup="dialog"
                    >
                        <span
                            className={cn(rowIcon, "bg-gold/20! text-foreground!")}
                            aria-hidden="true"
                        >
                            <HistoryIcon size={20} />
                        </span>
                        <span className="min-w-0 flex-1 font-semibold">
                            <T t={t("Review")} />
                            <span className={sub}>
                                <T t={tf("{n} to review today", { n: due.length })} />
                            </span>
                        </span>
                        {chevron}
                    </button>
                </li>
            )}
        </ul>
    );
});
