import type { TIcon } from "@/types/utils";

export const HistoryIcon: TIcon = ({ size = 16, class: cls, className = cls, strokeWidth = 2 }) => (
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
        <path d="M4 4v5h5M5 9l4-4h11v15H4v-6M13 9v4h3" />
    </svg>
);
