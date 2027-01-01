import type { TL } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { iconBtn, tipEnd } from "@/lib/ui";
import { useFlash } from "@/lib/use-flash";
import { usePick } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { ShareIcon } from "@/components/icons/share-icon";

type TProps = {
    title: TL;
    label?: TL;
};

export const ShareButton = ({ title, label = t("Share this step") }: TProps) => {
    const pick = usePick();
    const { show, tipProps } = useFlash(label);

    const share = async () => {
        const url = `${location.origin}${location.pathname}`;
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
            className={cn(
                "relative",
                tipEnd,
                iconBtn,
                "border border-input bg-card data-copied:text-primary print:hidden",
            )}
            {...tipProps}
        >
            <ShareIcon size={18} />
        </button>
    );
};
