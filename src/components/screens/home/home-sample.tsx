import { fatiha } from "@/data/recitations";

import { t, withLang } from "@/lib/i18n";

import { btnOutline } from "@/lib/ui";

import { ArrowRightIcon } from "@/components/icons";

import { Recitation, T } from "@/components/elements";

import { island, useLang } from "@/lib/island";

export const HomeSample = island(() => {
    const lang = useLang();
    return (
        <section
            className="mt-12 grid items-center gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10"
            aria-labelledby="home-sample-title"
        >
            <div>
                <h2
                    id="home-sample-title"
                    className="text-[clamp(1.4rem,5vw,1.875rem)] font-bold tracking-tight"
                >
                    <T t={t("Know what you are saying")} />
                </h2>
                <p className="mt-1.5 text-muted-foreground">
                    <T
                        t={t(
                            "Every recitation looks like this one, from the opening of Al-Fatihah. Show only the lines you need, and change the text size, in the settings.",
                        )}
                    />
                </p>
                <a
                    href={`${withLang(lang, "/salah")}#fatiha`}
                    className={`${btnOutline} mt-4 min-h-11`}
                >
                    <T t={t("Read all of Al-Fatihah")} />
                    <ArrowRightIcon />
                </a>
            </div>
            <Recitation rec={fatiha[0]} />
        </section>
    );
});
