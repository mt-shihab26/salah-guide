import { t } from "@/lib/i18n";

import { practice } from "@/lib/ui";

import { EyeIcon } from "@/components/icons/eye-icon";

import { T } from "@/components/elements/t";

type TProps = {
    revealed: boolean;
    onToggle: () => void;
};

export const RevealButton = ({ revealed, onToggle }: TProps) => (
    <button type="button" onClick={onToggle} aria-pressed={revealed} className={practice.btn}>
        <EyeIcon className={practice.icon} />
        <span className={practice.show}>
            <T t={t("Tap to reveal")} />
        </span>
        <span className={practice.hide}>
            <T t={t("Hide")} />
        </span>
    </button>
);
