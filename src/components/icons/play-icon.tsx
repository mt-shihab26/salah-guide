import type { TIcon } from "@/types/utils";

export const PlayIcon: TIcon = ({ size = 16, class: cls, className = cls }) => (
    <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="currentColor"
    >
        <path d="M8 5v14l11-7z" />
    </svg>
);
