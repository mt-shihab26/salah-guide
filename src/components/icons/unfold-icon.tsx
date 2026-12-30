import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const UnfoldIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />
    </Icon>
);
