import type { ReactNode } from "react";
import type { TL } from "@/lib/i18n";
import type { TRecitation } from "@/types/content";
import { useContext } from "react";
import { FollowerContext } from "@/lib/cards";
import { t, tf } from "@/lib/i18n";
import { useReveal } from "@/lib/use-reveal";
import { cn } from "@/lib/utils";
import { RepeatIcon } from "@/components/icons/repeat-icon";
import { CopyButton } from "@/components/elements/copy-button";
import { PlayButton } from "@/components/elements/play-button";
import { RevealButton } from "@/components/elements/reveal-button";
import { T } from "@/components/elements/t";

type TProps = {
    recs: TRecitation[];
    plain?: boolean;
};

type TItemProps = {
    rec: TRecitation;
};

type TLayerProps = {
    label: TL;
    hidden: string;
    children: ReactNode;
};

const Layer = ({ label, hidden, children }: TLayerProps) => (
    <div className={hidden}>
        <dt className="mb-1 text-xs font-medium text-muted-foreground [[data-hide~=labels]_&]:hidden">
            <T t={label} />
        </dt>
        {children}
    </div>
);

const Item = ({ rec }: TItemProps) => {
    const { revealed, concealed, toggle } = useReveal();
    return (
        <li data-revealed={revealed ? "" : undefined} className="px-4 pt-4 pb-3 sm:px-6 sm:pt-5">
            {rec.lead && (
                <p className="mb-2 text-sm font-medium text-muted-foreground [&_strong]:text-foreground [[data-hide~=instructions]_&]:hidden">
                    <T t={rec.lead} md />
                </p>
            )}
            <div className="relative">
                <RevealButton revealed={revealed} onToggle={toggle} />
                <dl
                    inert={concealed}
                    className="m-0 grid gap-2.5 transition-[filter] duration-200 print:blur-none! [[data-practice]_&]:blur-[9px] [[data-practice]_&]:select-none [[data-practice]_[data-revealed]_&]:pt-6 [[data-practice]_[data-revealed]_&]:blur-none [[data-practice]_[data-revealed]_&]:select-auto"
                >
                    <Layer label={t("Arabic")} hidden="[[data-hide~=ar]_&]:hidden">
                        <dd
                            className="m-0 text-right font-ar text-[calc(1.85rem*var(--ar-scale))] leading-[1.95]"
                            lang="ar"
                            dir="rtl"
                        >
                            {rec.ar}
                        </dd>
                    </Layer>
                    <Layer
                        label={t("Bangla pronunciation")}
                        hidden="[[data-hide~=bnPron]_&]:hidden"
                    >
                        <dd
                            className="m-0 text-[calc(1.05rem*var(--pr-scale))] font-semibold whitespace-pre-line text-primary"
                            lang="bn"
                        >
                            {rec.bnPron}
                        </dd>
                    </Layer>
                    <Layer
                        label={t("English pronunciation")}
                        hidden="[[data-hide~=enPron]_&]:hidden"
                    >
                        <dd
                            lang="en"
                            className="m-0 text-[calc(1.05rem*var(--pr-scale))] font-semibold whitespace-pre-line text-primary"
                        >
                            {rec.enPron}
                        </dd>
                    </Layer>
                    <Layer label={t("Bangla meaning")} hidden="[[data-hide~=bnMean]_&]:hidden">
                        <dd className="m-0 text-[0.95rem] text-muted-foreground" lang="bn">
                            {rec.bnMean}
                        </dd>
                    </Layer>
                    <Layer label={t("English meaning")} hidden="[[data-hide~=enMean]_&]:hidden">
                        <dd lang="en" className="m-0 text-[0.95rem] text-muted-foreground">
                            {rec.enMean}
                        </dd>
                    </Layer>
                </dl>
            </div>
            <div className="mt-1 -ml-2.5 flex items-center print:hidden">
                <div className="flex [[data-hide~=ar]_&]:hidden">
                    {rec.audio && <PlayButton audio={rec.audio} ar={rec.ar} />}
                    <CopyButton text={rec.ar} />
                </div>
                {rec.repeat && (
                    <p className="ml-auto inline-flex items-center gap-1.5 bg-gold px-3 py-1 text-xs font-semibold text-black/80">
                        <RepeatIcon size={14} />
                        <T t={tf("Recite {n} times", { n: rec.repeat })} />
                    </p>
                )}
            </div>
        </li>
    );
};

export const Recitations = ({ recs, plain = false }: TProps) => {
    const follower = useContext(FollowerContext);
    const shown = recs.filter((rec) => !(follower && rec.followerSkips));
    if (!shown.length) return null;
    return (
        <ol
            className={cn(
                "m-0 list-none divide-y p-0",
                plain ? "border-t" : cn("border bg-card text-card-foreground", "mt-5"),
            )}
        >
            {shown.map((rec, i) => (
                <Item key={i} rec={rec} />
            ))}
        </ol>
    );
};
