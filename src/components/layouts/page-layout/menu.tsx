import type { KeyboardEvent, ReactNode } from "react";

import type { TL } from "@/lib/i18n";

import { useEffect, useRef, useState } from "react";

import { cx } from "@/lib/cx";

import { usePick } from "@/lib/island";

import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";

type TProps = {
    label: TL;
    listId: string;
    align: "start" | "end";
    className?: string;
    buttonClass: string;
    listClass: string;
    trigger: ReactNode;
    children: (close: () => void) => ReactNode;
};

export const Menu = ({
    label,
    listId,
    align,
    className,
    buttonClass,
    listClass,
    trigger,
    children,
}: TProps) => {
    const pick = usePick();
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const button = useRef<HTMLButtonElement>(null);
    const list = useRef<HTMLUListElement>(null);

    const options = () => [
        ...(list.current?.querySelectorAll<HTMLElement>("[data-menu-option]") ?? []),
    ];

    const close = () => {
        setOpen(false);
        button.current?.focus();
    };

    useEffect(() => {
        if (!open) return;
        const all = options();
        (all.find((o) => o.hasAttribute("aria-current")) ?? all[0])?.focus();

        const onClick = (e: MouseEvent) => {
            if (!root.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKeyDown = (e: globalThis.KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        document.addEventListener("click", onClick);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("click", onClick);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    const onListKeyDown = (e: KeyboardEvent) => {
        const all = options();
        const i = all.indexOf(document.activeElement as HTMLElement);
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const step = e.key === "ArrowDown" ? 1 : -1;
            all[(i + step + all.length) % all.length].focus();
        } else if (e.key === "Escape") {
            e.stopPropagation();
            close();
        } else if (e.key === "Tab") setOpen(false);
    };

    return (
        <div ref={root} className={cx("relative", className)}>
            <button
                ref={button}
                type="button"
                className={cx(
                    "inline-flex min-h-10 cursor-pointer items-center border border-input bg-background text-sm font-medium text-foreground shadow-xs hover:bg-accent aria-expanded:bg-accent",
                    buttonClass,
                )}
                aria-haspopup="true"
                aria-expanded={open}
                aria-controls={listId}
                aria-label={pick(label)}
                onClick={() => setOpen(!open)}
                onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    setOpen(true);
                }}
            >
                {trigger}
                <ChevronDownIcon
                    size={14}
                    className={cx(
                        "text-muted-foreground transition-transform motion-reduce:transition-none",
                        open && "rotate-180",
                    )}
                />
            </button>
            <ul
                ref={list}
                id={listId}
                hidden={!open}
                onKeyDown={onListKeyDown}
                className={cx(
                    "absolute top-full z-50 m-0 mt-1.5 list-none border bg-popover p-1 text-popover-foreground shadow-lg",
                    listClass,
                    align === "end" ? "right-0" : "left-0",
                )}
            >
                {children(close)}
            </ul>
        </div>
    );
};
