import { t } from "@/lib/i18n";

import { tipStart } from "@/lib/ui";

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
            className={`${tipStart} absolute top-1.5 left-1.5 grid size-8 place-items-center font-sans text-muted-foreground transition-colors hover:bg-accent hover:text-primary data-copied:text-primary print:hidden`}
            dir="ltr"
            {...tipProps}
        >
            <CopyIcon className="in-data-copied:hidden" />
            <CheckIcon className="hidden in-data-copied:block" strokeWidth={2.5} />
        </button>
    );
};
