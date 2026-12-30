import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const FlagBdIcon = (props: TIconProps) => (
    <Icon {...props} fill>
        <rect y="3" width="24" height="18" fill="#006a4e" />
        <circle cx="10.8" cy="12" r="4.8" fill="#f42a41" />
    </Icon>
);
