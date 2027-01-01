import type { TL } from "@/lib/i18n";
import { num } from "@/lib/i18n";
import { usePick } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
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
            className={cn(
                "h-9 w-full cursor-pointer appearance-none bg-transparent",
                "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:bg-input",
                "[&::-webkit-slider-thumb]:-mt-1.75 [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-primary",
                "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:bg-input",
                "[&::-moz-range-progress]:h-1.5 [&::-moz-range-progress]:bg-primary",
                "[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary",
            )}
        />
    </label>
);
