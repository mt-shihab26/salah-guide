import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/icons/check-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";

type TTriggerProps = SelectPrimitive.Trigger.Props & { className?: string };

type TContentProps = SelectPrimitive.Popup.Props &
    Pick<SelectPrimitive.Positioner.Props, "align" | "side" | "sideOffset"> & {
        className?: string;
    };

type TItemProps = SelectPrimitive.Item.Props & { className?: string };

export const Select = SelectPrimitive.Root;

export const SelectValue = SelectPrimitive.Value;

export const SelectTrigger = ({ className, children, ...props }: TTriggerProps) => (
    <SelectPrimitive.Trigger
        data-slot="select-trigger"
        className={cn(
            "flex w-fit cursor-pointer items-center justify-between gap-1 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
            className,
        )}
        {...props}
    >
        {children}
        <SelectPrimitive.Icon className="flex-none">
            <ChevronDownIcon size={14} />
        </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
);

export const SelectContent = ({
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "end",
    ...props
}: TContentProps) => (
    <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignItemWithTrigger={false}
            className="isolate z-80"
        >
            <SelectPrimitive.Popup
                data-slot="select-content"
                className={cn(
                    "max-h-(--available-height) min-w-36 overflow-x-hidden overflow-y-auto border bg-popover p-1 text-popover-foreground shadow-md outline-none",
                    className,
                )}
                {...props}
            >
                <SelectPrimitive.List>{children}</SelectPrimitive.List>
            </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
);

export const SelectItem = ({ className, children, ...props }: TItemProps) => (
    <SelectPrimitive.Item
        data-slot="select-item"
        className={cn(
            "relative flex min-h-11 w-full cursor-pointer items-center gap-2 py-1.5 pr-9 pl-3 text-sm font-medium outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[selected]:text-primary data-disabled:pointer-events-none data-disabled:opacity-50",
            className,
        )}
        {...props}
    >
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        <SelectPrimitive.ItemIndicator className="absolute right-3 flex items-center justify-center">
            <CheckIcon size={16} strokeWidth={3} />
        </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
);
