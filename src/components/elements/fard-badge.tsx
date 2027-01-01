import type { TL } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";

type TProps = {
    label?: TL;
};

export const FardBadge = island(({ label = t("Fard") }: TProps) => (
    <span className="inline-flex bg-primary/12 px-2 py-0.5 text-xs leading-tight font-semibold text-primary">
        <T t={label} />
    </span>
));
