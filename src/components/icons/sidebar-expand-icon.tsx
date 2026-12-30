import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const SidebarExpandIcon = (props: TIconProps) => (
    <Icon {...props}>
        <rect x="3" y="4" width="18" height="16" strokeLinejoin="miter" />
        <path d="M9 4v16M14 10l2 2-2 2" />
    </Icon>
);
