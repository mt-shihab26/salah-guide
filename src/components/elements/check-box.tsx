import { setMemorized, useMemorized, usePop } from "@/lib/memorized";

import { CheckIcon } from "@/components/icons/check-icon";

type TProps = {
    id: string;
};

export const CheckBox = ({ id }: TProps) => {
    const done = useMemorized(id);
    const pop = usePop(id);
    return (
        <>
            <input
                type="checkbox"
                data-check={id}
                checked={done}
                onChange={(e) => setMemorized(id, e.currentTarget.checked)}
                className="peer sr-only"
            />
            <span
                aria-hidden="true"
                {...pop}
                className="grid size-6 flex-none place-items-center rounded-full border border-input bg-background text-transparent transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring motion-safe:data-pop:animate-pop"
            >
                <CheckIcon size={15} strokeWidth={3} />
            </span>
        </>
    );
};
