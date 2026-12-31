import { cn } from "@/lib/utils";
import type { TText } from "@/lib/i18n";
import { T } from "@/components/elements/t";

type TProps<V extends string> = {
    name: string;
    value: V;
    options: readonly { id: V; label: TText; lang?: string }[];
    onChange: (value: V) => void;
};

export const Segmented = <V extends string>({ name, value, options, onChange }: TProps<V>) => (
    <div
        className={cn(
            "grid gap-1 bg-muted p-1",
            options.length === 2 ? "grid-cols-2" : "grid-cols-3",
        )}
    >
        {options.map((o) => (
            <label key={o.id} className="relative">
                <input
                    type="radio"
                    name={name}
                    value={o.id}
                    checked={o.id === value}
                    onChange={() => onChange(o.id)}
                    className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
                />
                <span
                    lang={o.lang}
                    className="pointer-events-none grid min-h-10 place-items-center px-1 text-center text-sm leading-tight font-medium text-muted-foreground peer-checked:bg-card peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-ring"
                >
                    <T t={o.label} />
                </span>
            </label>
        ))}
    </div>
);
