import type { TIconProps } from "@/types/icon";

export const ListIcon = ({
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
        <path d="M10 6h10M10 12h10M10 18h10M4 5h2v3M4 8h2.5M4.2 13.5a1.2 1.2 0 1 1 2 1L4 18h2.5" />
    </svg>
);
