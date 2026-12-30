import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const PauseIcon = (props: TIconProps) => (
    <Icon {...props} fill>
        <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
    </Icon>
);
