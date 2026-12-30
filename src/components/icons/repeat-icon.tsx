import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const RepeatIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />
    </Icon>
);
