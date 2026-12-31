type TProps = {
    size: number;
};

export const Logo = ({ size }: TProps) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" width={size} height={size} className="flex-none">
        <rect width="64" height="64" rx="16" fill="var(--primary)" />
        <path
            d="M19 51V31C19 23 25 17.5 32 11C39 17.5 45 23 45 31V51Z"
            fill="none"
            stroke="var(--primary-foreground)"
            strokeWidth="3"
            strokeLinejoin="round"
        />
        <path d="M34.5 27a6.5 6.5 0 1 0 0 13a8 8 0 0 1 0-13Z" fill="var(--primary-foreground)" />
    </svg>
);
