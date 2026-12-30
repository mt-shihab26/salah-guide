import type { TIconProps } from "@/types/icon";

import { Icon } from "@/components/icons/icon";

export const ListIcon = (props: TIconProps) => (
    <Icon {...props}>
        <path d="M10 6h10M10 12h10M10 18h10M4 5h2v3M4 8h2.5M4.2 13.5a1.2 1.2 0 1 1 2 1L4 18h2.5" />
    </Icon>
);
