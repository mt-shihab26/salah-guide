import type { TIconProps } from "@/types/icon";

export const HistoryIcon = ({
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
        <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v4l3 2" />
    </svg>
);
