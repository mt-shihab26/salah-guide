import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const CopyIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M9 9h10v11H9zM5 15V4h10" />
    </Icon>
);
