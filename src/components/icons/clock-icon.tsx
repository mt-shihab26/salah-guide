import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const ClockIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />
    </Icon>
);
