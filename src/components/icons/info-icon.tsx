import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const InfoIcon = (props: TIconProps) => (
    <Icon {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8v.01" />
    </Icon>
);
