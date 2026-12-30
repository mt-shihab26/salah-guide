import type { ReactNode } from "react";

import type { TL } from "@/lib/i18n";

import { openSettings } from "@/lib/dialogs";

import { t } from "@/lib/i18n";

import { island, usePick } from "@/lib/island";

import { T } from "@/components/elements/t";

type TProps = {
    className: string;
    label?: TL;
    children?: ReactNode;
};

export const SettingsButton = island(({ className, label, children }: TProps) => {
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
            {label && <T t={label} />}
        </button>
    );
});
