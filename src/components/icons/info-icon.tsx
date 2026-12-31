import type { TIconProps } from "@/types/icon";

export const InfoIcon = ({
    size = 16,
    class: cls,
    className = cls,
    strokeWidth = 2,
}: TIconProps) => (
    <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8v.01" />
    </svg>
);
