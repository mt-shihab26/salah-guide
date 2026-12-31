import type { TL } from "@/lib/i18n";

import { T } from "@/components/elements/t";

type TProps = {
    label: TL;
    text: TL;
};

export const StepNote = ({ label, text }: TProps) => (
    <p className="rounded-xl bg-primary/8 px-3.5 py-2.5 text-[0.92rem] text-foreground [&_strong]:text-foreground">
        <strong className="font-semibold">
            <T t={label} />:
        </strong>{" "}
        <T t={text} md />
    </p>
);
