import type { TKey, TL } from "@/lib/i18n";
import type { TRef, TRefSource } from "@/types/content";
import { refUrl } from "@/data/refs";
import { t, tf } from "@/lib/i18n";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { island } from "@/components/elements/island";
import { NotVerified } from "@/components/elements/not-verified";
import { T } from "@/components/elements/t";

type TProps = {
    refs?: TRef[];
    open?: boolean;
};

const collection: Record<Exclude<TRefSource, "quran">, TKey> = {
    bukhari: "Sahih al-Bukhari {n}",
    muslim: "Sahih Muslim {n}",
    abudawud: "Sunan Abi Dawud {n}",
    tirmidhi: "Jami' at-Tirmidhi {n}",
    nasai: "Sunan an-Nasa'i {n}",
    ibnmajah: "Sunan Ibn Majah {n}",
};

const grades = {
    sahih: t("Sahih"),
    hasan: t("Hasan"),
    daif: t("Da'if"),
    disputed: t("Grading disputed"),
};

const label = (r: TRef) =>
    r.source === "quran"
        ? tf("Quran {ref}", { ref: r.ref })
        : tf(collection[r.source], { n: r.ref });

type TGroupProps = {
    title: TL;
    refs: TRef[];
};

const RefGroup = ({ title, refs }: TGroupProps) => (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-muted-foreground">
        <span>
            <T t={title} />:
        </span>
        {refs.map((r, i) => (
            <span key={i} className="inline-flex items-center">
                <a
                    href={refUrl(r)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground underline decoration-dotted underline-offset-2 hover:text-primary"
                >
                    <T t={label(r)} />
                    <span className="sr-only">
                        {" "}
                        (<T t={t("Opens in a new tab")} />)
                    </span>
                </a>
                {r.grade && (
                    <span className="ml-1 bg-primary/10 px-1 py-px text-[0.68rem] font-semibold text-primary">
                        <T t={grades[r.grade]} />
                    </span>
                )}
                {!r.verified && <NotVerified />}
                {i < refs.length - 1 && (
                    <span aria-hidden="true" className="ml-2">
                        ·
                    </span>
                )}
            </span>
        ))}
    </p>
);

export const RefLinks = island(({ refs = [], open = false }: TProps) => {
    const shown = refs.filter((r) => r.verified || import.meta.env.DEV);
    const direct = shown.filter((r) => !r.related);
    const related = shown.filter((r) => r.related);
    if (!shown.length) return null;

    const groups = (
        <div className="grid gap-1">
            {direct.length > 0 && <RefGroup title={t("References")} refs={direct} />}
            {related.length > 0 && <RefGroup title={t("Related")} refs={related} />}
        </div>
    );
    if (open) return groups;
    return (
        <details className="group/refs">
            <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary [&::-webkit-details-marker]:hidden">
                <T t={tf("References ({n})", { n: shown.length })} />
                <ChevronDownIcon
                    size={14}
                    className="transition-transform group-open/refs:rotate-180"
                />
            </summary>
            {groups}
        </details>
    );
});
