import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const FlagUsIcon = (props: TIconProps) => (
    <Icon {...props} fill>
        <rect y="3" width="24" height="18" fill="#b22234" />
        <path
            d="M0 4.385h24v1.385H0zM0 7.154h24v1.385H0zM0 9.923h24v1.385H0zM0 12.692h24v1.385H0zM0 15.462h24v1.385H0zM0 18.231h24v1.385H0z"
            fill="#fff"
        />
        <rect y="3" width="9.6" height="9.692" fill="#3c3b6e" />
    </Icon>
);
