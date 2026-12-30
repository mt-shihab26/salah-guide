import type { TL } from "@/lib/i18n";

import { t } from "@/lib/i18n";

import { usePick } from "@/lib/island";

import { tipEnd } from "@/lib/ui";

import { useFlash } from "@/lib/use-flash";

import { ShareIcon } from "@/components/icons/share-icon";

type TProps = {
    id: string;
    title: TL;
    label?: TL;
};

export const ShareButton = ({ id, title, label = t("Share this step") }: TProps) => {
    const pick = usePick();
    const { show, tipProps } = useFlash(label);

    const share = async () => {
        const url = `${location.origin}${location.pathname}#${id}`;
        if (navigator.share && matchMedia("(pointer: coarse)").matches) {
            try {
                await navigator.share({ title: pick(title), url });
            } catch {}
            return;
        }
        try {
            await navigator.clipboard.writeText(url);
            show(t("Link copied"), true);
        } catch {
            show(t("Couldn't copy"), false);
        }
    };

    return (
        <button
            type="button"
            onClick={share}
            className={`relative ${tipEnd} inline-grid size-9 flex-none cursor-pointer place-items-center self-start border border-input bg-background text-muted-foreground shadow-xs transition-[color,background-color,scale] duration-150 hover:bg-accent hover:text-primary active:scale-90 data-copied:text-primary motion-reduce:active:scale-100 print:hidden`}
            {...tipProps}
        >
            <ShareIcon />
        </button>
    );
};
