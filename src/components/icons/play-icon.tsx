import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const PlayIcon = (props: TIconProps) => (
    <Icon {...props} fill>
        <path d="M8 5v14l11-7z" />
    </Icon>
);
