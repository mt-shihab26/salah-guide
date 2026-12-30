import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const VolumeIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </Icon>
);
