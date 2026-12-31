import type { ReactElement } from "react";

export type TIcon = (props: {
    size?: number;
    class?: string;
    className?: string;
    strokeWidth?: number;
}) => ReactElement;
