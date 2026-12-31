import type { TIconProps } from "@/types/icon";

export const DropletIcon = ({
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
        <path d="M12 3s6.5 6.6 6.5 11a6.5 6.5 0 0 1-13 0C5.500 9.600 12 3 12 3z" />
    </svg>
);
