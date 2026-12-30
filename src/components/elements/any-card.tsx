import type { TCardView } from "@/lib/cards";

import { StepCard } from "@/components/elements/step-card";

import { SurahCard } from "@/components/elements/surah-card";

type TProps = TCardView & {
    id: string;
};

export const AnyCard = ({ id, ...view }: TProps) =>
    id.startsWith("surah-") ? (
        <SurahCard id={id} mode={view.mode} />
    ) : (
        <StepCard id={id} {...view} />
    );
