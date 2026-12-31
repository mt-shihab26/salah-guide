import type { TIconProps } from "@/types/icon";

export const PauseIcon = ({ size = 16, class: cls, className = cls }: TIconProps) => (
    <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="currentColor"
    >
        <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
    </svg>
);
