import type { TL } from "@/lib/i18n";
import type { TRef } from "@/types/content";
import { RefLinks } from "@/components/elements/ref-links";
import { T } from "@/components/elements/t";

type TProps = {
    label: TL;
    text: TL;
    refs?: TRef[];
};

export const StepNote = ({ label, text, refs }: TProps) => (
    <div className="bg-primary/8 px-3.5 py-2.5 text-[0.92rem] text-foreground [&_strong]:text-foreground">
        <p>
            <strong className="font-semibold">
                <T t={label} />:
            </strong>{" "}
            <T t={text} md />
        </p>
        <RefLinks refs={refs} />
    </div>
);
