import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const MonitorIcon = (props: TIconProps) => (
    <Icon {...props}>
        <rect x="2" y="3" width="20" height="14" />
        <path d="M8 21h8M12 17v4" />
    </Icon>
);
