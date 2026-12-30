import { checklist } from "@/data/checklist";

import { t } from "@/lib/i18n";

import { island } from "@/lib/island";

import { memorizedStore } from "@/lib/memorized";

import { useStore } from "@/lib/store";

import { btn } from "@/lib/ui";

import { ArrowRightIcon } from "@/components/icons/arrow-right-icon";

import { T } from "@/components/elements/t";

type TProps = {
    scope: "salah" | "surahs";
    base?: string;
    first: string;
};

export const ContinueLink = island(({ scope, base = "", first }: TProps) => {
    const done = useStore(memorizedStore);
    const items = checklist
        .flatMap((g) => g.items)
        .filter((it) => it.step.startsWith("surah-") === (scope === "surahs"));
    const started = items.some((it) => done.has(it.id));
    const next = started ? items.find((it) => !done.has(it.id)) : undefined;

    return (
        <a
            className={`${btn} min-h-11 border-transparent bg-white px-6 text-[0.95rem] text-emerald-900 hover:bg-white/90`}
            href={`${base}#${next?.step ?? first}`}
        >
            <span>
                {next ? (
                    <>
                        <T t={t("Continue")} />: <T t={next.label} />
                    </>
                ) : (
                    <T t={started ? t("Review from the start") : t("Start learning")} />
                )}
            </span>
            <ArrowRightIcon />
        </a>
    );
});
