import type { TPosture } from "@/types/content";
import { capPath, menFigures, scarfPath, womenFigures } from "@/data/figures";
import { genderOnly, hide } from "@/lib/ui";
import { usePick } from "@/lib/use-lang";
import { cn } from "@/lib/utils";

type TProps = {
    posture: TPosture;
};

export const Posture = ({ posture }: TProps) => {
    const pick = usePick();
    const figures = [
        { fig: menFigures[posture], woman: false, show: genderOnly.men },
        {
            fig: womenFigures[posture],
            woman: true,
            show: "hidden [[data-gender=women]_&]:block",
        },
    ];

    return (
        <div
            className={cn(
                "size-22 flex-none bg-primary/10 p-1.5 text-primary sm:size-24",
                hide.illustrations,
            )}
        >
            {figures.map(({ fig, woman, show }) => {
                const place = `translate(${fig.head.join(" ")}) rotate(${fig.tilt})`;
                return (
                    <svg
                        key={String(woman)}
                        viewBox="0 0 100 100"
                        role="img"
                        aria-label={pick(fig.label)}
                        className={cn("size-full", show)}
                    >
                        <path
                            d="M8 94H92"
                            stroke="currentColor"
                            strokeOpacity="0.3"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <g
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {fig.robe && (
                                <path d={fig.robe} fill="currentColor" fillOpacity="0.15" />
                            )}
                            {woman ? (
                                <g transform={place} stroke="none">
                                    <path d={scarfPath} fill="currentColor" />
                                    <circle cx="1.5" cy="-1" r="4.5" className="fill-card" />
                                </g>
                            ) : (
                                <>
                                    <circle cx={fig.head[0]} cy={fig.head[1]} r="7" />
                                    <path
                                        d={capPath}
                                        transform={place}
                                        fill="currentColor"
                                        stroke="none"
                                        className="hidden [[data-gender=men]_&]:block"
                                    />
                                </>
                            )}
                            {fig.lines.map((d) => (
                                <path key={d} d={d} />
                            ))}
                        </g>
                    </svg>
                );
            })}
        </div>
    );
};
