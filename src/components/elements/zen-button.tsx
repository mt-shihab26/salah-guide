import { t } from "@/lib/i18n";

import { usePick } from "@/lib/island";

import { tipEnd } from "@/lib/ui";

import { openZen } from "@/lib/zen";

import { ZenIcon } from "@/components/icons/zen-icon";

type TProps = {
    id: string;
};

export const ZenButton = ({ id }: TProps) => {
    const label = usePick()(t("Open in zen mode (Z)"));
    return (
        <button
            type="button"
            onClick={(e) => openZen(id, e.currentTarget)}
            aria-label={label}
            data-tip={label}
            className={`relative ${tipEnd} inline-grid size-9 flex-none cursor-pointer place-items-center self-start border border-input bg-background text-muted-foreground shadow-xs transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-primary active:scale-90 motion-reduce:active:scale-100 print:hidden`}
        >
            <ZenIcon />
        </button>
    );
};
