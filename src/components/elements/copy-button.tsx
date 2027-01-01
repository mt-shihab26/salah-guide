import { t } from "@/lib/i18n";
import { useFlash } from "@/lib/use-flash";
import { CheckIcon } from "@/components/icons/check-icon";
import { CopyIcon } from "@/components/icons/copy-icon";

type TProps = {
    text: string;
};

export const CopyButton = ({ text }: TProps) => {
    const { show, tipProps } = useFlash(t("Copy Arabic"));

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            show(t("Copied"), true);
        } catch {
            show(t("Couldn't copy"), false);
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="relative grid size-11 cursor-pointer place-items-center text-muted-foreground transition-colors after:pointer-events-none after:invisible after:absolute after:top-[calc(100%+6px)] after:left-0 after:z-[2147483647] after:bg-foreground after:px-2.25 after:py-1.25 after:text-xs after:leading-tight after:font-medium after:whitespace-nowrap after:text-background after:opacity-0 after:content-[attr(data-tip)] hover:bg-accent hover:text-primary hover:after:visible hover:after:opacity-100 focus-visible:after:visible focus-visible:after:opacity-100 data-copied:text-primary print:hidden"

            {...tipProps}
        >
            <CopyIcon size={18} className="in-data-copied:hidden" />
            <CheckIcon size={18} className="hidden in-data-copied:block" strokeWidth={2.5} />
        </button>
    );
};
