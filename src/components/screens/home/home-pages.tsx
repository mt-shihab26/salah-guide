import { pages } from "@/data/pages";

import { steps } from "@/data/steps";

import { surahs } from "@/data/surahs";

import { card, viewIn } from "@/lib/ui";

import { t, tf, withLang } from "@/lib/i18n";

import { T } from "@/components/elements";

import { ArrowRightIcon, BookIcon, ClockIcon, ListIcon, PlayIcon } from "@/components/icons";

import { island, useLang } from "@/lib/island";

const icons = { salah: ListIcon, surahs: BookIcon, times: ClockIcon, pray: PlayIcon };
const counts = {
    salah: tf("{n} steps", { n: steps.length }),
    surahs: tf("{n} Surahs", { n: surahs.length }),
};
const items = [
    ...pages,
    {
        id: "pray",
        label: t("Pray along"),
        desc: t(
            "Pick your prayer and follow every step of Salah one at a time, skipping the steps that don't apply.",
        ),
        href: "/pray",
    },
].map((p) => ({
    ...p,
    icon: icons[p.id as keyof typeof icons],
    count: counts[p.id as keyof typeof counts],
}));

export const HomePages = island(() => {
    const lang = useLang();
    return (
        <section className="mt-11" aria-labelledby="home-pages-title">
            <h2
                id="home-pages-title"
                className="text-[clamp(1.4rem,5vw,1.875rem)] font-bold tracking-tight"
            >
                <T t={t("What would you like to do?")} />
            </h2>
            <ul className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
                {items.map((p) => (
                    <li key={p.id} className={`${viewIn} flex`}>
                        <a
                            href={withLang(lang, p.href)}
                            className={`${card} group flex flex-1 items-start gap-4 p-5 no-underline transition-colors hover:border-primary/50 hover:bg-accent`}
                        >
                            <span
                                className="grid size-11 flex-none place-items-center bg-primary/10 text-primary ring-1 ring-primary/20"
                                aria-hidden="true"
                            >
                                <p.icon size={22} strokeWidth={1.8} />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-baseline gap-x-2.5">
                                    <span className="text-lg font-semibold">
                                        <T t={p.label} />
                                    </span>
                                    {p.count && (
                                        <span className="text-xs text-muted-foreground tabular-nums">
                                            <T t={p.count} />
                                        </span>
                                    )}
                                </span>
                                <span className="mt-1 block text-[0.93rem] text-muted-foreground">
                                    <T t={p.desc} />
                                </span>
                            </span>
                            <ArrowRightIcon className="mt-1.5 flex-none text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none" />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
});
