import { t } from "@/lib/i18n";

import { useMemorized, usePop } from "@/lib/memorized";

import { CheckIcon } from "@/components/icons/check-icon";

import { T } from "@/components/elements/t";

type TProps = {
    id: string;
};

export const MemorizedMark = ({ id }: TProps) => {
    const done = useMemorized(id);
    const pop = usePop(id);
    if (!done) return null;
    return (
        <span
            {...pop}
            className="grid size-4 flex-none place-items-center bg-primary text-primary-foreground motion-safe:data-pop:animate-pop"
        >
            <CheckIcon size={11} strokeWidth={3.5} />
            <span className="sr-only">
                <T t={t("(memorized)")} />
            </span>
        </span>
    );
};
