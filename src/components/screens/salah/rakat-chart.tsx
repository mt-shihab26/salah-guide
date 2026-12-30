import { rakatChart } from "@/data/tables";

import { t, tf, withLang } from "@/lib/i18n";

import { btnPrimary, viewIn } from "@/lib/ui";

import { PlayIcon } from "@/components/icons";

import { SectionHead, T } from "@/components/elements";

import { island, useLang, usePick } from "@/lib/island";

const cell = "border-b px-3.5 py-3 text-left align-top";

export const RakatChart = island(() => {
    const lang = useLang();
    const pick = usePick();
    return (
        <section
            id="rakats"
            className="mt-11 scroll-mt-20"
            aria-labelledby="rakats-title"
            tabIndex={-1}
        >
            <SectionHead id="rakats-title" badge="#" title={t("Rakats of each prayer")} />
            <div
                className={`${viewIn} scrollbar-slim overflow-x-auto border bg-card`}
                role="region"
                aria-label={pick(t("Rakat chart"))}
                tabIndex={0}
            >
                <table className="w-full border-collapse text-sm">
                    <thead className="bg-muted text-xs text-muted-foreground">
                        <tr>
                            <th scope="col" className={`${cell} font-medium`}>
                                <T t={t("Prayer")} />
                            </th>
                            <th scope="col" className={`${cell} font-medium`}>
                                <T t={t("Before")} />
                            </th>
                            <th scope="col" className={`${cell} font-medium`}>
                                <T t={t("Fard")} />
                            </th>
                            <th scope="col" className={`${cell} font-medium`}>
                                <T t={t("After")} />
                            </th>
                        </tr>
                    </thead>
                    <tbody className="[&_tr:last-child>*]:border-b-0">
                        {rakatChart.map((r) => (
                            <tr key={r.prayer.en} className="hover:bg-muted/60">
                                <th
                                    scope="row"
                                    className={`${cell} font-semibold whitespace-nowrap`}
                                >
                                    <T t={r.prayer} />
                                </th>
                                <td className={cell}>
                                    <T t={r.before} />
                                </td>
                                <td
                                    className={`${cell} font-semibold whitespace-nowrap text-primary`}
                                >
                                    <T t={tf("{n} Fard", { n: r.fard })} />
                                </td>
                                <td className={cell}>
                                    <T t={r.after} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="mt-2.5 text-[0.82rem] text-muted-foreground">
                <T
                    t={t(
                        "* Sunnah Ghair Mu'akkadah (recommended, not emphasised). Witr (3 rakat, Wajib) is prayed after Isha. On Friday, Jumu'ah replaces Dhuhr.",
                    )}
                />
            </p>
            <a
                className={`${btnPrimary} mt-4 min-h-11 px-6 print:hidden`}
                href={withLang(lang, "/pray")}
            >
                <PlayIcon />
                <T t={t("Pray along")} />
            </a>
        </section>
    );
});
