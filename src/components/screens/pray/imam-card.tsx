import { card } from "@/lib/ui";

import { t } from "@/lib/i18n";

import { Posture } from "@/components/elements/posture";

import { T } from "@/components/elements/t";

import { island } from "@/lib/island";

export const ImamCard = island(() => {
    return (
        <article
            id="imam-listen"
            className={`${card} px-4 pt-4.5 pb-5 sm:px-7 sm:pt-6 sm:pb-6.5`}
            aria-labelledby="imam-listen-title"
        >
            <h3 id="imam-listen-title" className="text-lg font-semibold tracking-tight sm:text-xl">
                <T t={t("Stay silent and listen to the imam")} />
            </h3>
            <div className="mt-3 flex items-start gap-4">
                <Posture posture="standing" />
                <div className="grid min-w-0 flex-1 gap-1.5 text-[0.95rem] text-muted-foreground">
                    <p>
                        <T
                            t={t(
                                "The imam recites for you. Do not recite Al-Fatihah or a Surah yourself, even when he recites quietly.",
                            )}
                        />
                    </p>
                    <p>
                        <T t={t("When he finishes Al-Fatihah aloud, say Ameen quietly.")} />
                    </p>
                    <p>
                        <T t={t("Follow him into Ruku. Move after the imam, never before him.")} />
                    </p>
                </div>
            </div>
        </article>
    );
});
