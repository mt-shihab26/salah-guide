import { prayers } from "@/data/prayers";

import { btnOutline, card, viewIn } from "@/lib/ui";

import { t, withLang } from "@/lib/i18n";

import { cx } from "@/lib/cx";

import { T } from "@/components/elements";

import { island, useLang } from "@/lib/island";

const daily = prayers.filter((p) => p.id !== "other");

export const HomePrayers = island(() => {
    const lang = useLang();
    return (
        <section className="mt-12" aria-labelledby="home-prayers-title">
            <h2
                id="home-prayers-title"
                className="text-[clamp(1.4rem,5vw,1.875rem)] font-bold tracking-tight"
            >
                <T t={t("Which prayer are you praying?")} />
            </h2>
            <p className="mt-1.5 max-w-2xl text-muted-foreground">
                <T t={t("Tap a prayer to follow it step by step, from Niyyah to Salam.")} />
            </p>
            <ul className={`${card} ${viewIn} mt-4 list-none divide-y p-0`}>
                {daily.map((p) => (
                    <li
                        key={p.id}
                        className="grid gap-2.5 px-4 py-3.5 sm:grid-cols-[8rem_1fr] sm:items-center sm:px-5"
                    >
                        <h3 className="font-semibold" id={`home-prayer-${p.id}`}>
                            <T t={p.name} />
                        </h3>
                        <ul
                            className="flex list-none flex-wrap gap-2 p-0"
                            aria-labelledby={`home-prayer-${p.id}`}
                        >
                            {p.parts.map((part) => (
                                <li key={part.id}>
                                    <a
                                        href={`${withLang(lang, "/pray")}?pray=${part.id}&step=1`}
                                        className={cx(
                                            btnOutline,
                                            part.kind === "fard" &&
                                                "border-primary/50! text-primary!",
                                        )}
                                    >
                                        <T t={part.label} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-sm">
                <a
                    href={`${withLang(lang, "/salah")}#rakats`}
                    className="font-medium text-primary no-underline hover:underline"
                >
                    <T t={t("Rakats of each prayer")} />
                </a>
            </p>
        </section>
    );
});
