import type { TCardView } from "@/lib/cards";
import { bismillah } from "@/data/recitations";
import { surahs } from "@/data/surahs";
import { cx } from "@/lib/cx";
import { t, tf } from "@/lib/i18n";
import { island } from "@/lib/island";
import { sideBySide } from "@/lib/ui";
import { ListenButton } from "@/components/elements/listen-button";
import { Peek } from "@/components/elements/peek";
import { Recitations } from "@/components/elements/recitations";
import { ShareButton } from "@/components/elements/share-button";
import { Sources } from "@/components/elements/sources";
import { T } from "@/components/elements/t";

type TProps = Pick<Partial<TCardView>, "mode"> & {
    id: string;
};

export const SurahCard = island(({ id, mode = "page" }: TProps) => {
    const surah = surahs.find((s) => `surah-${s.id}` === id);
    if (!surah) return null;

    const onPage = mode === "page";
    const Heading = onPage ? "h1" : "h2";

    return (
        <article className={cx(mode !== "pray" && sideBySide)}>
            <div className="min-w-0">
                <header>
                    <p className="text-sm font-medium text-muted-foreground">
                        <T
                            t={tf("Surah {number} · {verses} verses", {
                                number: surah.number,
                                verses: surah.recitations.length,
                            })}
                        />
                    </p>
                    <Heading className="text-[1.65rem] leading-tight font-bold tracking-tight sm:text-3xl">
                        <T t={surah.name} />
                    </Heading>
                </header>
                <div className="mt-4 flex items-center gap-2">
                    <ListenButton />
                    {onPage && <ShareButton title={surah.name} label={t("Share this Surah")} />}
                </div>
            </div>
            <div className={cx("mt-5", mode !== "pray" && "lg:mt-0")}>
                <Peek title={t("Recite Bismillah first.")} flush>
                    <Recitations recs={[bismillah]} plain />
                </Peek>
            </div>
            <div className="min-w-0">
                <Recitations recs={surah.recitations} />
            </div>
            <div className="mt-5">
                <Sources
                    refs={[
                        {
                            source: "quran",
                            ref: `${surah.number}:1-${surah.recitations.length}`,
                            verified: true,
                        },
                    ]}
                />
            </div>
        </article>
    );
});
