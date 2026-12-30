import type { TL } from "@/lib/i18n";

import { num } from "@/lib/i18n";

import { usePick } from "@/lib/island";

import { T } from "@/components/elements/t";

type TProps = {
    id: string;
    label: TL;
    min: number;
    max: number;
    step: number;
    value: number;
    onChange: (value: number) => void;
};

export const SizeRange = ({ id, label, min, max, step, value, onChange }: TProps) => (
    <label className="mb-3 block last:mb-0">
        <span className="mb-1 flex justify-between text-sm font-medium">
            <span>
                <T t={label} />
            </span>
            <output htmlFor={id} className="text-muted-foreground tabular-nums">
                {usePick()(num(value))}%
            </output>
        </span>
        <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.currentTarget.value))}
            className="h-9 w-full cursor-pointer accent-primary"
        />
    </label>
);
