import type { TIcon } from "@/types/utils";

export const KaabaIcon: TIcon = ({ size = 16, class: cls, className = cls, strokeWidth = 2 }) => (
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
        <path d="M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10M4 11l8 4 8-4" />
    </svg>
);
