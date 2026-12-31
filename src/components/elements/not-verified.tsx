import { t } from "@/lib/i18n";

import { T } from "@/components/elements/t";

export const NotVerified = () => (
    <span className="ml-1 rounded border border-dashed border-destructive/60 px-1 py-px text-[0.65rem] font-semibold tracking-wide whitespace-nowrap text-destructive uppercase">
        <T t={t("Not verified")} />
    </span>
);
