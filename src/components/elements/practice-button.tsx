import type { ReactNode } from "react";

import { t } from "@/lib/i18n";

import { usePick } from "@/lib/island";

import { practiceStore, togglePractice } from "@/lib/practice";

import { useStore } from "@/lib/store";

import { EyeOffIcon } from "@/components/icons/eye-off-icon";

type TProps = {
    className: string;
    children?: ReactNode;
};

export const PracticeButton = ({ className, children }: TProps) => {
    const label = usePick()(t("Practice"));
    const on = useStore(practiceStore);
    return (
        <button
            type="button"
            onClick={togglePractice}
            aria-pressed={on}
            aria-label={children ? undefined : label}
            data-tip={children ? undefined : label}
            className={className}
        >
            <EyeOffIcon size={18} />
            {children}
        </button>
    );
};
