import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const ShareIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7" />
    </Icon>
);
