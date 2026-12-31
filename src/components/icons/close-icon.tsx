import type { TIconProps } from "@/types/icon";

export const CloseIcon = ({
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
        <path d="M6 6l12 12M18 6L6 18" />
    </svg>
);
