import type { TIcon } from "@/types/utils";

export const VolumeIcon: TIcon = ({ size = 16, class: cls, className = cls, strokeWidth = 2 }) => (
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
        <path d="M11 5L6 9H3v6h3l5 4zM15 9v6M19 6v12" />
    </svg>
);
