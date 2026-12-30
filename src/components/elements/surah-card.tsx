import type { TCardView } from "@/lib/cards";

import { bismillah } from "@/data/recitations";

import { surahs } from "@/data/surahs";

import { checkIdOf } from "@/lib/cards";

import { cx } from "@/lib/cx";

import { num, t, tf } from "@/lib/i18n";

import { island } from "@/lib/island";

import { card, hide, viewIn } from "@/lib/ui";

import { CardCheck } from "@/components/elements/card-check";

import { ListenButton } from "@/components/elements/listen-button";

import { Peek } from "@/components/elements/peek";

import { Recitation } from "@/components/elements/recitation";

import { ShareButton } from "@/components/elements/share-button";

import { Sources } from "@/components/elements/sources";

import { T } from "@/components/elements/t";

import { ZenButton } from "@/components/elements/zen-button";

type TProps = Pick<Partial<TCardView>, "mode"> & {
    id: string;
};

export const SurahCard = island(({ id, mode = "page" }: TProps) => {
    const surah = surahs.find((s) => `surah-${s.id}` === id);
    if (!surah) return null;

    const onPage = mode === "page";
    const checkId = checkIdOf(id);

    return (
        <article
            className={cx(
                card,
                viewIn,
                onPage && "mb-3.5",
                "group/surah scroll-mt-20 px-4 pt-4.5 pb-5 transition-colors target:border-ring target:ring-3 target:ring-ring/20 has-[[data-check]:checked]:border-primary/40 sm:px-7 sm:pt-6 sm:pb-6.5 print:break-inside-avoid print:shadow-none",
            )}
            id={onPage ? id : undefined}
            aria-labelledby={onPage ? `${id}-title` : undefined}
        >
            <header className="flex flex-wrap items-center gap-3">
                <span
                    className="grid size-9 flex-none place-items-center border bg-secondary text-sm font-semibold text-secondary-foreground tabular-nums group-has-[[data-check]:checked]/surah:border-primary group-has-[[data-check]:checked]/surah:bg-primary group-has-[[data-check]:checked]/surah:text-primary-foreground"
                    aria-hidden="true"
                >
                    <T t={num(surah.number)} />
                </span>
                <div className="min-w-0 flex-1 max-sm:basis-[calc(100%-3rem)]">
                    <h3
                        id={onPage ? `${id}-title` : undefined}
                        className="text-lg font-semibold tracking-tight sm:text-xl"
                    >
                        <T t={surah.name} />
                    </h3>
                    <p className="mt-0.5 text-[0.8rem] text-muted-foreground">
                        <T
                            t={tf("Surah {number} · {verses} verses", {
                                number: surah.number,
                                verses: surah.recitations.length,
                            })}
                        />
                    </p>
                </div>
                <div className="flex flex-none items-center gap-2 max-sm:w-full max-sm:justify-end">
                    {onPage && checkId && <CardCheck id={checkId} label={surah.name} />}
                    <ListenButton />
                    {onPage && (
                        <ShareButton id={id} title={surah.name} label={t("Share this Surah")} />
                    )}
                    {onPage && <ZenButton id={id} />}
                </div>
            </header>
            <p className={`mt-3 text-[0.95rem] text-muted-foreground ${hide.instructions}`}>
                <T t={t("Recite Bismillah first.")} />
            </p>
            <Peek title={t("Show Bismillah")}>
                <Recitation rec={bismillah} />
            </Peek>
            <div className="mt-4 grid gap-3">
                {surah.recitations.map((r, i) => (
                    <Recitation key={i} rec={r} />
                ))}
            </div>
            <Sources
                refs={[
                    {
                        source: "quran",
                        ref: `${surah.number}:1-${surah.recitations.length}`,
                        verified: true,
                    },
                ]}
            />
        </article>
    );
});
