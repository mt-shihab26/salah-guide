import type { TIcon } from "@/types/utils";

export const RepeatIcon: TIcon = ({ size = 16, class: cls, className = cls, strokeWidth = 2 }) => (
    <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
    >
        <path d="M17 2l4 4-4 4M3 11V6h17M7 22l-4-4 4-4M21 13v5H4" />
    </svg>
);
