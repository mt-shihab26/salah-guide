import type { ReactNode } from "react";

import { useRef } from "react";

import { t } from "@/lib/i18n";

import { KaabaIcon } from "@/components/icons/kaaba-icon";

import { T } from "@/components/elements/t";

type TProps = {
    bearing: number | null;
    heading: number | null;
    facing: boolean;
    children: ReactNode;
};

const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

const layer =
    "absolute inset-0 transition-transform duration-200 ease-linear motion-reduce:transition-none";

const useShortestTurn = (target: number) => {
    const shown = useRef(0);
    shown.current += ((((target - shown.current) % 360) + 540) % 360) - 180;
    return shown.current;
};

export const QiblaDial = ({ bearing, heading, facing, children }: TProps) => {
    const arrow = useShortestTurn((bearing ?? 0) - (heading ?? 0));
    const dial = useShortestTurn(-(heading ?? 0));

    return (
        <div
            data-facing={facing ? "" : undefined}
            className="relative size-[min(100cqw,100cqh,28rem)] rounded-full border bg-card shadow-sm transition-colors data-facing:border-primary data-facing:bg-primary/5"
        >
            <div className={layer} style={{ transform: `rotate(${dial}deg)` }} aria-hidden="true">
                <svg viewBox="0 0 100 100" className="size-full text-muted-foreground">
                    {ticks.map((deg) => (
                        <path
                            key={deg}
                            d={deg % 45 ? "M50 3v2" : "M50 3v4"}
                            transform={`rotate(${deg} 50 50)`}
                            stroke="currentColor"
                            strokeWidth={deg % 45 ? 0.4 : 0.9}
                            strokeOpacity={deg % 45 ? 0.5 : 0.9}
                        />
                    ))}
                </svg>
                <span className="absolute inset-x-0 top-[9%] text-center text-xs font-bold text-muted-foreground">
                    <T t={t("N")} />
                </span>
            </div>

            {bearing !== null && (
                <div
                    className={layer}
                    style={{ transform: `rotate(${arrow}deg)` }}
                    aria-hidden="true"
                >
                    <svg viewBox="0 0 100 100" className="size-full text-primary">
                        <path
                            d="M50 50L38 9A43 43 0 0 1 62 9z"
                            fill="currentColor"
                            opacity="0.12"
                        />
                    </svg>
                    <span className="absolute top-[7%] left-1/2 grid size-[15%] -translate-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-md ring-4 ring-background">
                        <span
                            className="grid size-3/5 place-items-center transition-transform duration-200 ease-linear motion-reduce:transition-none"
                            style={{ transform: `rotate(${-arrow}deg)` }}
                        >
                            <KaabaIcon className="size-full" />
                        </span>
                    </span>
                </div>
            )}

            <div className="absolute inset-[19%] flex flex-col items-center justify-center text-center">
                {children}
            </div>
        </div>
    );
};
