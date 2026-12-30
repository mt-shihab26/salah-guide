import { steps } from "@/data/steps";

import { surahs } from "@/data/surahs";

import { checklist } from "@/data/checklist";

import { btn } from "@/lib/ui";

import { t, num, withLang } from "@/lib/i18n";

import { InfoIcon, PlayIcon } from "@/components/icons";

import { ContinueLink, HeroSurface, SettingsButton, T } from "@/components/elements";

import { island, useLang, usePick } from "@/lib/island";

const stats = [
    { value: steps.length, label: t("Steps") },
    { value: surahs.length, label: t("Short Surahs") },
    {
        value: checklist.reduce((n, g) => n + g.items.length, 0),
        label: t("To memorize"),
    },
];
const tags = [
    t("Arabic"),
    t("Bangla pronunciation"),
    t("English pronunciation"),
    t("Bangla meaning"),
    t("English meaning"),
];

export const Hero = island(() => {
    const lang = useLang();
    const pick = usePick();
    return (
        <HeroSurface labelledby="hero-title">
            <div>
                <div>
                    <p className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/20 backdrop-blur">
                        <span className="size-1.5 bg-gold"></span>
                        <T t={t("Step-by-step guide")} />
                    </p>
                    <h1
                        id="hero-title"
                        className="mt-5 text-[clamp(2.5rem,8vw,4rem)] leading-[1.05] font-bold tracking-tight"
                    >
                        <T t={t("Salah")} />{" "}
                        <span className="text-gold">
                            <T t={t("Guide")} />
                        </span>
                    </h1>
                    <p className="mt-4 text-[1.05rem] text-white/80">
                        <T
                            t={t(
                                "Every recitation of Salah — 2, 3 and 4 rakat prayers, Witr, and the adhkar after Salah — with the original Arabic, pronunciation and meaning.",
                            )}
                        />
                    </p>
                    <ul
                        className="mt-5 flex list-none flex-wrap gap-1.5 p-0"
                        aria-label={pick(t("Included on every recitation"))}
                    >
                        {tags.map((t) => (
                            <li
                                key={t.en}
                                className="bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 ring-1 ring-white/15"
                            >
                                <T t={t} />
                            </li>
                        ))}
                    </ul>
                    <div className="mt-7 grid gap-2.5 sm:flex sm:flex-wrap print:hidden">
                        <ContinueLink scope="salah" first="niyyah" />
                        <a
                            className={`${btn} min-h-11 border-gold/60 bg-gold/15 px-6 text-[0.95rem] text-white shadow-none hover:bg-gold/25`}
                            href={withLang(lang, "/pray")}
                        >
                            <PlayIcon />
                            <T t={t("Pray along")} />
                        </a>
                        <a
                            className={`${btn} min-h-11 border-white/25 bg-white/5 px-6 text-[0.95rem] text-white shadow-none hover:bg-white/15`}
                            href={withLang(lang, "/surahs")}
                        >
                            <T t={t("Short Surahs")} />
                        </a>
                        <SettingsButton
                            className={`${btn} min-h-11 border-white/25 bg-white/5 px-6 text-[0.95rem] text-white shadow-none hover:bg-white/15`}
                            label={t("Customize display")}
                        />
                    </div>
                </div>
            </div>

            <dl className="mt-9 grid grid-cols-3 divide-x divide-white/15 bg-black/15 py-3.5 ring-1 ring-white/10">
                {stats.map((s) => (
                    <div key={s.label.en} className="px-3 text-center">
                        <dt className="text-xs text-white/70">
                            <T t={s.label} />
                        </dt>
                        <dd className="m-0 mt-0.5 text-2xl font-bold tabular-nums">
                            <T t={num(s.value)} />
                        </dd>
                    </div>
                ))}
            </dl>

            <p className="mt-5 flex gap-2.5 text-[0.82rem] text-white/70">
                <InfoIcon className="mt-0.5" />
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
