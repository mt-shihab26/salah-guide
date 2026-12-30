import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const FoldIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M7 20l5-5 5 5M7 4l5 5 5-5" />
    </Icon>
);
