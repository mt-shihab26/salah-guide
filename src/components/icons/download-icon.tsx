import type { TIcon } from "@/types/utils";

export const DownloadIcon: TIcon = ({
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
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
);
