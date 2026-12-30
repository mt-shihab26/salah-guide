import type { ReactNode } from "react";

import type { TRecitation } from "@/types/salah";

import type { TL } from "@/lib/i18n";

import { useContext } from "react";

import { FollowerContext } from "@/lib/cards";

import { t, tf } from "@/lib/i18n";

import { island } from "@/lib/island";

import { hide, practice } from "@/lib/ui";

import { useReveal } from "@/lib/use-reveal";

import { RepeatIcon } from "@/components/icons/repeat-icon";

import { CopyButton } from "@/components/elements/copy-button";

import { PlayButton } from "@/components/elements/play-button";

import { RevealButton } from "@/components/elements/reveal-button";

import { T } from "@/components/elements/t";

type TProps = {
    rec: TRecitation;
};

type TLayerProps = {
    label: TL;
    hidden: string;
    children: ReactNode;
};

const Layer = ({ label, hidden, children }: TLayerProps) => (
    <div className={`grid gap-1 ${hidden}`}>
        <dt
            className={`text-[0.7rem] font-semibold tracking-wide text-muted-foreground uppercase ${hide.labels}`}
        >
            <T t={label} />
        </dt>
        {children}
    </div>
);

export const Recitation = island(({ rec }: TProps) => {
    const { revealed, concealed, toggle } = useReveal();
    const follower = useContext(FollowerContext);
    if (follower && rec.followerSkips) return null;

    return (
        <div
            data-revealed={revealed ? "" : undefined}
            className="relative border border-l-2 border-l-primary/50 bg-muted/60 px-3.5 py-4 sm:px-5 sm:py-5"
        >
            {rec.lead && (
                <p
                    className={`mb-2.5 text-sm font-medium text-muted-foreground [&_strong]:text-foreground ${hide.instructions}`}
                >
                    <T t={rec.lead} md />
                </p>
            )}
            {rec.repeat && (
                <p className="mb-2.5 inline-flex items-center gap-1.5 bg-gold px-2.5 py-0.5 text-xs font-semibold text-black/80">
                    <RepeatIcon size={14} />
                    <T t={tf("Recite {n} times", { n: rec.repeat })} />
                </p>
            )}
            <div className="relative">
                <RevealButton revealed={revealed} onToggle={toggle} />
                <dl inert={concealed} className={`m-0 grid gap-3.5 ${practice.body}`}>
                    <Layer label={t("Arabic")} hidden={hide.ar}>
                        <dd
                            className="relative m-0 min-h-19 border-r-2 border-primary bg-background/70 py-2 pr-4 pl-11 text-right font-ar text-[calc(1.75rem*var(--ar-scale))] leading-loose"
                            lang="ar"
                            dir="rtl"
                        >
                            {rec.ar}
                            <CopyButton text={rec.ar} />
                            {rec.audio && <PlayButton audio={rec.audio} ar={rec.ar} />}
                        </dd>
                    </Layer>
                    <Layer label={t("Bangla pronunciation")} hidden={hide.bnPron}>
                        <dd
                            className="m-0 text-[calc(1.05rem*var(--pr-scale))] font-semibold whitespace-pre-line text-primary"
                            lang="bn"
                        >
                            {rec.bnPron}
                        </dd>
                    </Layer>
                    <Layer label={t("English pronunciation")} hidden={hide.enPron}>
                        <dd
                            lang="en"
                            className="m-0 text-[calc(1.05rem*var(--pr-scale))] font-medium whitespace-pre-line italic"
                        >
                            {rec.enPron}
                        </dd>
                    </Layer>
                    <Layer label={t("Bangla meaning")} hidden={hide.bnMean}>
                        <dd className="m-0" lang="bn">
                            {rec.bnMean}
                        </dd>
                    </Layer>
                    <Layer label={t("English meaning")} hidden={hide.enMean}>
                        <dd lang="en" className="m-0 text-muted-foreground">
                            {rec.enMean}
                        </dd>
                    </Layer>
                </dl>
            </div>
        </div>
    );
});
