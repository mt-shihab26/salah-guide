import type { ReactNode } from "react";

import type { TText } from "@/lib/i18n";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { T } from "@/components/elements/t";

type TProps = {
    title: TText;
    children: ReactNode;
};

export const Peek = ({ title, children }: TProps) => (
    <details className="group/peek mt-3.5 border bg-background">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-3.5 text-[0.9rem] font-medium [&::-webkit-details-marker]:hidden">
            <ChevronRightIcon className="text-muted-foreground transition-transform group-open/peek:rotate-90" />
            <T t={title} />
        </summary>
        <div className="grid gap-3 px-3 pb-3">{children}</div>
    </details>
);
