import type { ReactNode } from "react";

import type { TL } from "@/lib/i18n";

import { openSettings } from "@/lib/dialogs";

import { t } from "@/lib/i18n";

import { island, usePick } from "@/lib/island";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { SlidersIcon } from "@/components/icons/sliders-icon";

import { rowIcon } from "@/lib/ui";

import { T } from "@/components/elements/t";

type TProps = {
    className: string;
    label?: TL;
    row?: boolean;
    children?: ReactNode;
};

export const SettingsButton = island(({ className, label, row, children }: TProps) => {
    const name = usePick()(t("Settings"));
    return (
        <button
            type="button"
            onClick={(e) => openSettings(e.currentTarget)}
            aria-haspopup="dialog"
            aria-label={label ? undefined : name}
            data-tip={label ? undefined : name}
            className={className}
        >
            {children}
            {row && (
                <span className={rowIcon} aria-hidden="true">
                    <SlidersIcon size={20} />
                </span>
            )}
            {label && (
                <span className="flex-1">
                    <T t={label} />
                </span>
            )}
            {row && <ChevronRightIcon size={18} className="flex-none text-muted-foreground" />}
        </button>
    );
});
