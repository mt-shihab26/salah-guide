import { imamRefs } from "@/data/refs";
import { t } from "@/lib/i18n";
import { island } from "@/components/elements/island";
import { Posture } from "@/components/elements/posture";
import { References } from "@/components/elements/references";
import { T } from "@/components/elements/t";

export const ImamCard = island(() => {
    return (
        <article>
            <h2 className="text-[1.65rem] leading-tight font-bold tracking-tight text-balance sm:text-3xl">
                <T t={t("Stay silent and listen to the imam")} />
            </h2>
            <div className="mt-5 flex items-start gap-4">
                <Posture posture="standing" />
                <div className="grid min-w-0 flex-1 gap-1.5">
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
            <div className="mt-5">
                <References refs={[...imamRefs.recitation, ...imamRefs.movement]} />
            </div>
        </article>
    );
});
