import type { TL } from "@/lib/i18n";

import { t } from "@/lib/i18n";

import { island } from "@/lib/island";

import { T } from "@/components/elements/t";

type TProps = {
    label?: TL;
};

export const FardBadge = island(({ label = t("Fard") }: TProps) => (
    <span className="inline-flex border border-primary/30 bg-primary/10 px-1.5 text-xs font-semibold text-primary">
        <T t={label} />
    </span>
));
