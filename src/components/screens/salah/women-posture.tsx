import { postureList } from "@/data/postures";

import { card, viewIn } from "@/lib/ui";

import { t } from "@/lib/i18n";

import { SectionHead, T } from "@/components/elements";

import { island } from "@/lib/island";

export const WomenPosture = island(() => {
    return (
        <section
            id="women"
            className="mt-11 scroll-mt-20"
            aria-labelledby="women-title"
            tabIndex={-1}
        >
            <SectionHead id="women-title" badge="#" title={t("Women's prayer")} />
            <div className={`${card} ${viewIn} px-4 py-5 sm:px-7 sm:py-6`}>
                <p className="text-[0.95rem]">
                    <T
                        t={t(
                            "The recitations and the number of rakats are the same for everyone. In the Hanafi school, these postures differ:",
                        )}
                    />
                </p>
                <dl className="m-0 mt-3.5 divide-y border">
                    {postureList.map((p) => (
                        <div
                            key={p.pos.en}
                            className="grid gap-1 px-3.5 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4"
                        >
                            <dt className="font-semibold">
                                <T t={p.pos} />
                            </dt>
                            <dd className="m-0 grid gap-1.5 text-[0.95rem] text-muted-foreground">
                                <p>
                                    <strong className="font-semibold text-foreground">
                                        <T t={t("Women")} />:
                                    </strong>{" "}
                                    <T t={p.note.women} />
                                </p>
                                <p>
                                    <strong className="font-semibold text-foreground">
                                        <T t={t("Men")} />:
                                    </strong>{" "}
                                    <T t={p.note.men} />
                                </p>
                            </dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-4 text-[0.9rem] text-muted-foreground">
                    <T
                        t={t(
                            "Women do not pray during menstruation or postnatal bleeding, and do not make up those prayers.",
                        )}
                    />
                </p>
                <p className="mt-3 border-t border-dashed pt-3.5 text-[0.9rem] text-muted-foreground">
                    <T
                        t={t(
                            "These differences are recommended, and the prayer is valid without them. Some scholars say men and women pray in the same posture.",
                        )}
                    />
                </p>
            </div>
        </section>
    );
});
