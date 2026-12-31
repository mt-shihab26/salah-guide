import type { TIconProps } from "@/types/icon";

export const ShareIcon = ({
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
        <path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7" />
    </svg>
);
