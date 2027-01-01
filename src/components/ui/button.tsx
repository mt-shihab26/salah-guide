import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const base =
    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border px-5 text-sm font-semibold whitespace-nowrap no-underline transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 motion-reduce:active:scale-100";

const styles = cva("", {
    variants: {
        variant: {
            default: [
                base,
                "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
            ],
            outline: [
                base,
                "border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground",
            ],
            plain: base,
            icon: "inline-grid size-11 flex-none cursor-pointer place-items-center text-foreground transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-accent-foreground active:scale-90 aria-pressed:bg-primary/12 aria-pressed:text-primary motion-reduce:active:scale-100",
        },
    },
    defaultVariants: { variant: "default" },
});

type TVariantProps = VariantProps<typeof styles> & { className?: string };

export const buttonVariants = ({ variant, className }: TVariantProps = {}) =>
    cn(styles({ variant }), className);

export const Button = ({
    variant,
    className,
    ...props
}: ComponentProps<"button"> & TVariantProps) => (
    <button className={buttonVariants({ variant, className })} {...props} />
);
