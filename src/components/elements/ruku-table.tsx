import { useContext } from "react";
import { rukuSujoodTable } from "@/data/tables";
import { FollowerContext } from "@/lib/cards";
import { num, t } from "@/lib/i18n";
import { hide, practice } from "@/lib/ui";
import { usePick } from "@/lib/use-lang";
import { useReveal } from "@/lib/use-reveal";
import { cn } from "@/lib/utils";
import { FardBadge } from "@/components/elements/fard-badge";
import { RevealButton } from "@/components/elements/reveal-button";
import { T } from "@/components/elements/t";

export const RukuTable = () => {
    const pick = usePick();
    const { revealed, concealed, toggle } = useReveal();
    const follower = useContext(FollowerContext);
    const rows = rukuSujoodTable.filter((row) => !(follower && row.rec.followerSkips));

    return (
        <div data-revealed={revealed ? "" : undefined} className="relative mt-5">
            <RevealButton revealed={revealed} onToggle={toggle} />
            <ul
                inert={concealed}
                className={cn(
                    "list-none divide-y overflow-hidden border bg-card p-0",
                    practice.body,
                )}
                aria-label={pick(t("Ruku and Sujood summary"))}
            >
                {rows.map((row, i) => (
                    <li
                        key={i}
                        className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 px-3.5 py-3 sm:grid-cols-[10rem_1fr_auto] sm:items-start"
                    >
                        <p className="flex flex-wrap items-center gap-1.5 font-semibold">
                            <T t={row.pos} />
                            {row.fard && <FardBadge />}
                        </p>
                        <div className="col-span-full row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                            <p
                                className={cn(
                                    "text-right font-ar text-[calc(1.3rem*var(--ar-scale))] leading-loose",
                                    hide.ar,
                                )}
                                lang="ar"
                                dir="rtl"
                            >
                                {row.rec.ar}
                            </p>
                            <p
                                className={cn(
                                    "text-[calc(1em*var(--pr-scale))] font-semibold text-primary",
                                    hide.bnPron,
                                )}
                                lang="bn"
                            >
                                {row.rec.bnPron}
                            </p>
                            <p
                                lang="en"
                                className={cn(
                                    "text-[calc(1em*var(--pr-scale))] italic",
                                    hide.enPron,
                                )}
                            >
                                {row.rec.enPron}
                            </p>
                        </div>
                        <p className="text-right font-semibold whitespace-nowrap tabular-nums sm:col-start-3 sm:row-start-1">
                            <T t={num(row.rec.repeat ?? 1)} />×
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
};
