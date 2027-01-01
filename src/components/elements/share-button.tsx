import type { TL } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { useFlash } from "@/lib/use-flash";
import { usePick } from "@/lib/use-lang";
import { ShareIcon } from "@/components/icons/share-icon";
import { Button } from "@/components/ui/button";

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
        <Button
            type="button"
            onClick={share}
            variant="icon"
            className="relative border border-input bg-card after:pointer-events-none after:invisible after:absolute after:top-[calc(100%+6px)] after:right-0 after:z-[2147483647] after:bg-foreground after:px-2.25 after:py-1.25 after:text-xs after:leading-tight after:font-medium after:whitespace-nowrap after:text-background after:opacity-0 after:content-[attr(data-tip)] hover:after:visible hover:after:opacity-100 focus-visible:after:visible focus-visible:after:opacity-100 data-copied:text-primary print:hidden"
            {...tipProps}
        >
            <ShareIcon size={18} />
        </Button>
    );
};
