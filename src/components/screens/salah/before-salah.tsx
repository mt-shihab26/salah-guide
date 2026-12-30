import { readyRefs, wuduRefs } from "@/data/refs";

import { card, viewIn } from "@/lib/ui";

import { t, num, withLang } from "@/lib/i18n";

import { RefLinks, SectionHead, T } from "@/components/elements";

import { CheckIcon } from "@/components/icons";

import { island, useLang } from "@/lib/island";

const ready = [
    {
        refs: readyRefs.purity,
        text: t("**Purity:** be in wudu. If ghusl is required, do that first."),
    },
    {
        refs: readyRefs.cleanliness,
        text: t("**Cleanliness:** your body, your clothes and the place where you pray are clean."),
    },
    {
        refs: readyRefs.covering,
        text: t(
            "**Covering:** men cover at least from the navel to below the knees. Women cover the whole body, including the hair, except the face, hands and feet.",
        ),
    },
    {
        refs: readyRefs.time,
        text: t("**Time:** the time for this prayer has started."),
        link: { href: "/times", label: t("Prayer times") },
    },
    {
        refs: readyRefs.qibla,
        text: t("**Qibla:** you are facing the Kaaba in Makkah."),
        link: { href: "/times#qibla", label: t("Qibla") },
    },
    {
        refs: readyRefs.intention,
        text: t("**Intention:** you know in your heart which prayer you are about to pray."),
    },
];
const wudu = [
    { refs: wuduRefs.bismillah, text: t("Make the intention and say Bismillah.") },
    { refs: wuduRefs.hands, text: t("Wash both hands up to the wrists, 3 times.") },
    { refs: wuduRefs.mouth, text: t("Rinse your mouth 3 times.") },
    { refs: wuduRefs.nose, text: t("Rinse your nose 3 times.") },
    {
        refs: wuduRefs.face,
        text: t("Wash your whole face 3 times, from hairline to chin and from ear to ear."),
        fard: true,
    },
    {
        refs: wuduRefs.arms,
        text: t("Wash your right arm, then your left, including the elbows, 3 times."),
        fard: true,
    },
    {
        refs: wuduRefs.head,
        text: t("Wipe your head with wet hands, at least a quarter of it."),
        fard: true,
    },
    { refs: wuduRefs.ears, text: t("Wipe your ears with wet hands.") },
    {
        refs: wuduRefs.feet,
        text: t("Wash your right foot, then your left, including the ankles, 3 times."),
        fard: true,
    },
];
const box = `${card} ${viewIn} mb-3.5 scroll-mt-20 px-4 pt-4.5 pb-5 sm:px-7 sm:pt-6 sm:pb-6.5`;
const title = "text-lg font-semibold tracking-tight sm:text-xl";
const body =
    "text-[0.95rem] text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground";

export const BeforeSalah = island(() => {
    const lang = useLang();
    return (
        <section
            id="before"
            className="mt-11 scroll-mt-20"
            aria-labelledby="before-title"
            tabIndex={-1}
        >
            <SectionHead id="before-title" badge="۞" title={t("Before Salah")} />

            <div id="ready" className={box}>
                <h3 className={title}>
                    <T t={t("Be ready to pray")} />
                </h3>
                <ul className={`mt-3 grid list-none gap-2.5 p-0 ${body}`}>
                    {ready.map((r) => (
                        <li key={r.text.en} className="flex gap-2.5">
                            <CheckIcon className="mt-1 flex-none text-primary" strokeWidth={2.5} />
                            <div>
                                <T t={r.text} md />
                                {r.link && (
                                    <>
                                        {" "}
                                        <a
                                            href={withLang(lang, r.link.href)}
                                            className="font-medium text-primary no-underline hover:underline"
                                        >
                                            <T t={r.link.label} />
                                        </a>
                                    </>
                                )}
                                <RefLinks refs={r.refs} />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div id="wudu" className={box}>
                <h3 className={title}>
                    <T t={t("How to make wudu")} />
                </h3>
                <ol className={`mt-3 grid list-none gap-2.5 p-0 ${body}`}>
                    {wudu.map((w, i) => (
                        <li key={w.text.en} className="flex gap-3">
                            <span
                                className="w-4 flex-none text-right font-semibold text-primary tabular-nums"
                                aria-hidden="true"
                            >
                                <T t={num(i + 1)} />
                            </span>
                            <div>
                                <T t={w.text} />
                                {w.fard && (
                                    <span className="ml-1.5 inline-flex border border-primary/30 bg-primary/10 px-1.5 text-xs font-semibold text-primary">
                                        <T t={t("Fard")} />
                                    </span>
                                )}
                                <RefLinks refs={w.refs} />
                            </div>
                        </li>
                    ))}
                </ol>
                <p className="mt-4 border-t border-dashed pt-3.5 text-[0.9rem] text-muted-foreground">
                    <T
                        t={t(
                            "In the Hanafi school, wudu is not valid without the four parts marked Fard (Quran 5:6). Washing each part 3 times and the other steps are Sunnah.",
                        )}
                    />
                </p>
            </div>
        </section>
    );
});
