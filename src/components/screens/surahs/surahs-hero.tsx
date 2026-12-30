import { surahs } from "@/data/surahs";

import { checkIdFor } from "@/data/checklist";

import { btn } from "@/lib/ui";

import { t, tf, num, withLang } from "@/lib/i18n";

import { ContinueLink, DoneCount, HeroSurface, SettingsButton, T } from "@/components/elements";

import { island, useLang } from "@/lib/island";

const ids = surahs.flatMap((s) => checkIdFor(`surah-${s.id}`) ?? []);
const verses = surahs.reduce((n, s) => n + s.recitations.length, 0);

export const SurahsHero = island(() => {
    const lang = useLang();
    return (
        <HeroSurface labelledby="surahs-hero-title">
            <div>
                <div>
                    <p className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/20 backdrop-blur">
                        <span className="size-1.5 bg-gold"></span>
                        <T t={t("Recite after Al-Fatihah")} />
                    </p>
                    <h1
                        id="surahs-hero-title"
                        className="mt-5 text-[clamp(2.25rem,7vw,3.5rem)] leading-[1.05] font-bold tracking-tight"
                    >
                        <T t={t("Short")} />{" "}
                        <span className="text-gold">
                            <T t={t("Surahs")} />
                        </span>
                    </h1>
                    <p className="mt-4 text-[1.05rem] text-white/80">
                        <T
                            t={tf(
                                "{n} short Surahs from the end of the Quran to recite in Salah — each with the Arabic, pronunciation and meaning.",
                                { n: surahs.length },
                            )}
                        />
                    </p>
                    <div className="mt-7 grid gap-2.5 sm:flex sm:flex-wrap print:hidden">
                        <ContinueLink scope="surahs" first={`surah-${surahs[0].id}`} />
                        <a
                            className={`${btn} min-h-11 border-white/25 bg-white/5 px-6 text-[0.95rem] text-white shadow-none hover:bg-white/15`}
                            href={withLang(lang, "/salah")}
                        >
                            <T t={t("Salah steps")} />
                        </a>
                        <SettingsButton
                            className={`${btn} min-h-11 border-white/25 bg-white/5 px-6 text-[0.95rem] text-white shadow-none hover:bg-white/15`}
                            label={t("Customize display")}
                        />
                    </div>
                </div>
            </div>

            <dl className="mt-9 grid grid-cols-3 divide-x divide-white/15 bg-black/15 py-3.5 ring-1 ring-white/10">
                <div className="px-3 text-center">
                    <dt className="text-xs text-white/70">
                        <T t={t("Surahs")} />
                    </dt>
                    <dd className="m-0 mt-0.5 text-2xl font-bold tabular-nums">
                        <T t={num(surahs.length)} />
                    </dd>
                </div>
                <div className="px-3 text-center">
                    <dt className="text-xs text-white/70">
                        <T t={t("Verses")} />
                    </dt>
                    <dd className="m-0 mt-0.5 text-2xl font-bold tabular-nums">
                        <T t={num(verses)} />
                    </dd>
                </div>
                <div className="px-3 text-center">
                    <dt className="text-xs text-white/70">
                        <T t={t("Memorized")} />
                    </dt>
                    <dd className="m-0 mt-0.5 text-2xl font-bold tabular-nums">
                        <DoneCount ids={ids} />
                        <span className="text-base font-semibold text-white/60">
                            /<T t={num(ids.length)} />
                        </span>
                    </dd>
                </div>
            </dl>
        </HeroSurface>
    );
});
