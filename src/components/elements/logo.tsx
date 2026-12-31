type TProps = {
    size: number;
};

export const Logo = ({ size }: TProps) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" width={size} height={size} className="flex-none">
        <path d="M0 0h64v64H0z" fill="var(--primary)" />
        <path
            d="M32 10l19 10.5L32 31 13 20.5zM11.5 23.5l19 10.5v20l-19-10.5zM52.5 23.5L33.5 34v20l19-10.5z"
            fill="var(--primary-foreground)"
        />
        <path d="M11.5 29l19 10.5v5l-19-10.5zM52.5 29l-19 10.5v5l19-10.5z" fill="var(--gold)" />
    </svg>
);
