import type { TL } from "@/lib/i18n";

import { T } from "@/components/elements/t";

type TProps = {
    label: TL;
    text: TL;
};

export const StepNote = ({ label, text }: TProps) => (
    <p className="border-l-2 border-primary/50 bg-primary/5 px-3 py-2 text-[0.9rem] text-muted-foreground [&_strong]:text-foreground">
        <strong className="font-semibold">
            <T t={label} />:
        </strong>{" "}
        <T t={text} md />
    </p>
);
