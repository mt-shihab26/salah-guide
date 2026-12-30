import type { TText } from "@/lib/i18n";

import { t } from "@/lib/i18n";

import { CheckBox } from "@/components/elements/check-box";

import { T } from "@/components/elements/t";

type TProps = {
    id: string;
    label: TText;
};

export const CardCheck = ({ id, label }: TProps) => (
    <label className="relative inline-flex h-9 flex-none cursor-pointer items-center gap-2 self-start border border-input bg-background pr-3 pl-2 text-[0.8rem] leading-none font-medium whitespace-nowrap shadow-xs transition-colors hover:bg-accent has-checked:border-primary/50 has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring print:hidden">
        <CheckBox id={id} />
        <span>
            <T t={t("Memorized")} />
        </span>
        <span className="sr-only">
            : <T t={label} />
        </span>
    </label>
);
