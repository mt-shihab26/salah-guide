import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const CloseIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
);
