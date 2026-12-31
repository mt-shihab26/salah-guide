import type { TIcon } from "@/types/utils";

export const ChevronDownIcon: TIcon = ({
    size = 16,
    class: cls,
    className = cls,
    strokeWidth = 2,
}) => (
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
        <path d="M6 9l6 6 6-6" />
    </svg>
);
