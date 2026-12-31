import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const MoreIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
    </Icon>
);
