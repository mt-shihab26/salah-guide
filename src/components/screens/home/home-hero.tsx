import { btn } from "@/lib/ui";

import { t, tf, withLang } from "@/lib/i18n";

import { ContinueLink, HeroSurface, SettingsButton, T } from "@/components/elements";

import { InfoIcon, PlayIcon } from "@/components/icons";

import { island, useLang } from "@/lib/island";

const ghost = `${btn} min-h-11 border-white/25 bg-white/5 px-6 text-[0.95rem] text-white shadow-none hover:bg-white/15`;

export const HomeHero = island(() => {
    const lang = useLang();
    return (
        <HeroSurface labelledby="home-title">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-14">
                <div>
                    <h1
                        id="home-title"
                        className="max-w-2xl text-[clamp(2.25rem,7vw,3.75rem)] leading-[1.1] font-bold tracking-tight text-balance"
                    >
                        <T t={t("Learn to pray, one step at a time")} />
                    </h1>
                    <p className="mt-4 max-w-xl text-[1.05rem] text-white/80">
                        <T
                            t={t(
                                "Everything you recite in Salah, in Arabic, with pronunciation and meaning in Bangla and English. Free, with no account needed.",
                            )}
                        />
                    </p>
                    <div className="mt-7 grid gap-2.5 sm:flex sm:flex-wrap print:hidden">
                        <ContinueLink
                            scope="salah"
                            base={withLang(lang, "/salah")}
                            first="niyyah"
                        />
                        <a
                            className={`${btn} min-h-11 border-gold/60 bg-gold/15 px-6 text-[0.95rem] text-white shadow-none hover:bg-gold/25`}
                            href={withLang(lang, "/pray")}
                        >
                            <PlayIcon />
                            <T t={t("Pray along")} />
                        </a>
                        <SettingsButton className={ghost} label={t("Customize display")} />
                    </div>
                </div>

                <figure className="m-0 border-t border-white/15 pt-6 text-center lg:border-t-0 lg:pt-0">
                    <blockquote
                        className="m-0 font-ar text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.7] text-gold"
                        lang="ar"
                        dir="rtl"
                    >
                        وَأَقِيمُوا الصَّلَاةَ
                    </blockquote>
                    <figcaption className="mt-1 text-sm text-white/80">
                        <T t={t("“And establish the prayer”")} />
                        <span className="mt-0.5 block text-xs text-white/70">
                            <T t={tf("Quran {ref}", { ref: "2:43" })} />
                        </span>
                    </figcaption>
                </figure>
            </div>

            <p className="mt-8 flex gap-2.5 text-[0.82rem] text-white/70">
                <InfoIcon className="mt-0.5 flex-none" />
                <span>
                    <T
                        t={t(
                            "Follows the commonly practised Sunni Hanafi method in Bangladesh. Some practices may vary between madhhabs.",
                        )}
                    />
                </span>
            </p>
        </HeroSurface>
    );
});
