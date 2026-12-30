import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const ZenIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </Icon>
);
