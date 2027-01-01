import { t } from "@/lib/i18n";
import { EyeIcon } from "@/components/icons/eye-icon";
import { T } from "@/components/elements/t";

type TProps = {
    revealed: boolean;
    onToggle: () => void;
};

export const RevealButton = ({ revealed, onToggle }: TProps) => (
    <button
        type="button"
        onClick={onToggle}
        aria-pressed={revealed}
        className="hidden cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring print:hidden [[data-practice]_&]:absolute [[data-practice]_&]:inset-0 [[data-practice]_&]:z-1 [[data-practice]_&]:flex [[data-practice]_[data-revealed]_&]:inset-auto [[data-practice]_[data-revealed]_&]:-top-2 [[data-practice]_[data-revealed]_&]:right-0 [[data-practice]_[data-revealed]_&]:border [[data-practice]_[data-revealed]_&]:bg-card [[data-practice]_[data-revealed]_&]:px-2 [[data-practice]_[data-revealed]_&]:py-1 [[data-practice]_[data-revealed]_&]:text-xs [[data-practice]_[data-revealed]_&]:text-muted-foreground"
    >
        <EyeIcon className="hidden [[data-practice]_[data-revealed]_&]:block" />
        <span className="border border-primary/40 bg-card px-3.25 py-1.5 shadow-xs [[data-revealed]_&]:hidden">
            <T t={t("Tap to reveal")} />
        </span>
        <span className="hidden [[data-revealed]_&]:inline">
            <T t={t("Hide")} />
        </span>
    </button>
);
