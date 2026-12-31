import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const HomeIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
    </Icon>
);
