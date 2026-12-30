import type { TText } from "@/lib/i18n";

import { cx } from "@/lib/cx";

import { num } from "@/lib/i18n";

import { T } from "@/components/elements";

import { island } from "@/lib/island";

type TProps = {
    id: string;
    badge: string;
    title: TText;
};

export const SectionHead = island(({ id, badge, title }: TProps) => {
    return (
        <div className="mb-4 flex items-center gap-3.5">
            <span
                className={cx(
                    "grid size-11 flex-none place-items-center bg-[linear-gradient(135deg,var(--primary),oklch(0.43_0.09_166))] font-bold text-primary-foreground shadow-sm ring-1 ring-primary/30 [animation-range:entry_0%_entry_80px]! [animation-timeline:view()]! motion-safe:supports-[animation-timeline:view()]:animate-badge-in print:animate-none!",
                    badge.length > 1 ? "text-sm" : "text-xl",
                )}
                aria-hidden="true"
            >
                <T t={num(badge)} />
            </span>
            <h2
                id={id}
                className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.4rem,5vw,1.875rem)] font-bold tracking-tight"
            >
                <T t={title} />
            </h2>
            <span
                aria-hidden="true"
                className="h-px flex-1 origin-left bg-[linear-gradient(90deg,var(--border),transparent)] [animation-range:entry_0%_cover_30%]! [animation-timeline:view()]! motion-safe:supports-[animation-timeline:view()]:animate-line-in print:animate-none!"
            ></span>
        </div>
    );
});
