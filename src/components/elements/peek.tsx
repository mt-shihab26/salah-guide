import type { ReactNode } from "react";
import type { TText } from "@/lib/i18n";
import { card } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";

type TProps = {
    title: TText;
    flush?: boolean;
    children: ReactNode;
};

export const Peek = island(({ title, flush = false, children }: TProps) => (
    <details className={cn("group/peek", card)}>
        <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[0.95rem] font-medium hover:bg-accent [&::-webkit-details-marker]:hidden">
            <T t={title} />
            <ChevronDownIcon
                size={18}
                className="flex-none text-muted-foreground transition-transform group-open/peek:rotate-180"
            />
        </summary>
        <div className={cn(!flush && "grid gap-3 px-4 pb-4")}>{children}</div>
    </details>
));
