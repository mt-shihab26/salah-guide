import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const SidebarIcon = (props: TIconProps) => (
    <Icon {...props}>
        <rect x="3" y="3" width="18" height="18" strokeLinejoin="miter" />
        <path d="M9 3v18" />
    </Icon>
);
