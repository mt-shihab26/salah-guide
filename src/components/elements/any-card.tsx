import type { TCardView } from "@/lib/cards";

import { StepCard, SurahCard } from "@/components/elements";

type TProps = TCardView & {
    id: string;
};

export const AnyCard = ({ id, ...view }: TProps) =>
    id.startsWith("surah-") ? (
        <SurahCard id={id} mode={view.mode} />
    ) : (
        <StepCard id={id} {...view} />
    );
