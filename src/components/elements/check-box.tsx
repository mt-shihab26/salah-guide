import { memorizedStore, poppedStore, useMemorized } from "@/lib/memorized";
import { useStore } from "@/lib/store";
import { CheckIcon } from "@/components/icons/check-icon";

const setMemorized = (id: string, on: boolean) => {
    const next = new Set(memorizedStore.get());
    if (on) next.add(id);
    else next.delete(id);
    memorizedStore.set(next);
    poppedStore.set(on ? id : null);
};

const usePop = (id: string) => ({
    "data-pop": useStore(poppedStore, (popped) => popped === id) ? "" : undefined,
    onAnimationEnd: () => poppedStore.set(null),
});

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
                className="grid size-6 flex-none place-items-center border border-input bg-background text-transparent transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring motion-safe:data-pop:animate-pop"
            >
                <CheckIcon size={15} strokeWidth={3} />
            </span>
        </>
    );
};
