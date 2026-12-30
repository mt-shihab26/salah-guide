import { card, viewIn } from "@/lib/ui";

import { t } from "@/lib/i18n";

import { CheckIcon } from "@/components/icons";

import { SectionHead, T } from "@/components/elements";

import { island } from "@/lib/island";

const points = [
    t("**Intention:** intend in your heart to follow the imam."),
    t(
        "**Start:** say the opening Takbir after the imam, then recite Sana quietly. If he has already started reciting, skip Sana and listen.",
    ),
    t(
        "**Recitation:** stay silent in every rakat, whether the imam recites aloud or quietly. Do not recite Ta'awwudh, Bismillah, Al-Fatihah or another Surah. When he finishes Al-Fatihah aloud, say Ameen quietly.",
    ),
    t(
        "**Rising from Ruku:** the imam says Sami'allahu liman hamidah. You say only Rabbana lakal hamd.",
    ),
    t(
        "**Everything else:** recite it yourself, quietly: every Takbir, the tasbih in Ruku and Sujood, the dua between Sujood, Tashahhud, Durood Ibrahim, Dua Masura and the Salam.",
    ),
    t("**Movement:** move after the imam, never before him."),
    t(
        "**Joining late:** a rakat counts if you join the imam before he rises from Ruku. After he finishes both Salams, stand up and complete the rakats you missed.",
    ),
];

export const WithImam = island(() => {
    return (
        <section
            id="imam"
            className="mt-11 scroll-mt-20"
            aria-labelledby="imam-title"
            tabIndex={-1}
        >
            <SectionHead id="imam-title" badge="#" title={t("Praying behind an imam")} />
            <div className={`${card} ${viewIn} px-4 py-5 sm:px-7 sm:py-6`}>
                <p className="text-[0.95rem]">
                    <T
                        t={t(
                            "The steps on this page are for praying alone. In congregation, including every Jumu'ah, these things change:",
                        )}
                    />
                </p>
                <ul className="mt-3.5 grid list-none gap-2.5 p-0 text-[0.95rem] text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">
                    {points.map((p) => (
                        <li key={p.en} className="flex gap-2.5">
                            <CheckIcon className="mt-1 flex-none text-primary" strokeWidth={2.5} />
                            <span>
                                <T t={p} md />
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 border-t border-dashed pt-3.5 text-[0.9rem] text-muted-foreground">
                    <T
                        t={t(
                            "This is the Hanafi position. Some other schools say the follower also recites Al-Fatihah.",
                        )}
                    />
                </p>
            </div>
        </section>
    );
});
