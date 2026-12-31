import type { TL } from "@/lib/i18n";

import { T } from "@/components/elements/t";

type TProps = {
    label: TL;
    sub?: TL;
    checked: boolean;
    disabled?: boolean;
    describedBy?: string;
    onChange: (checked: boolean) => void;
};

export const SwitchRow = ({ label, sub, checked, disabled, describedBy, onChange }: TProps) => (
    <li>
        <label className="relative flex min-h-13 cursor-pointer items-center justify-between gap-4 px-3.5 py-2 hover:bg-accent/60">
            <span className="grid">
                <span className="text-sm font-medium">
                    <T t={label} />
                </span>
                {sub && (
                    <span className="text-xs text-muted-foreground">
                        <T t={sub} />
                    </span>
                )}
            </span>
            <input
                type="checkbox"
                role="switch"
                checked={checked}
                disabled={disabled}
                aria-describedby={describedBy}
                onChange={(e) => onChange(e.currentTarget.checked)}
                className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span
                aria-hidden="true"
                className="relative h-7 w-12 flex-none rounded-full bg-input transition-colors peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring peer-disabled:opacity-50 after:absolute after:top-0.5 after:left-0.5 after:size-6 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:after:translate-x-5"
            />
        </label>
    </li>
);
