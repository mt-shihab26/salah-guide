import type { TIcon } from "@/types/utils";

export const BookIcon: TIcon = ({ size = 16, class: cls, className = cls, strokeWidth = 2 }) => (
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
        <path d="M12 7L8 5H4v13h4l4 2 4-2h4V5h-4zM12 7v13" />
    </svg>
);
