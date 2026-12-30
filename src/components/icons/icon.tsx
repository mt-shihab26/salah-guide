import type { ReactNode } from "react";

import type { TIconProps } from "@/types/icon";

type TProps = TIconProps & { fill?: boolean; children?: ReactNode };

export const Icon = ({
    size = 16,
    class: cls,
    className = cls,
    strokeWidth = 2,
    fill = false,
    children,
}: TProps) => (
    <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill={fill ? "currentColor" : "none"}
        stroke={fill ? undefined : "currentColor"}
        strokeWidth={fill ? undefined : strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        {children}
    </svg>
);
