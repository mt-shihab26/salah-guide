import type { CSSProperties } from "react";
import { salahLessons } from "@/data/lessons";
import { homeRef, refUrl } from "@/data/refs";
import { t, tf, withLang } from "@/lib/i18n";
import { useNextLesson } from "@/lib/next-lesson";
import { useLang } from "@/lib/use-lang";
import { ArrowRightIcon } from "@/components/icons/arrow-right-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { buttonVariants } from "@/components/ui/button";

export const ContinueCard = island(() => {
    const lang = useLang();
    const { next, done, total } = useNextLesson(salahLessons);
    const href = done ? next.href : salahLessons[0].href;

    return (
        <section
            className="flex h-full flex-col bg-[oklch(0.37_0.075_168)] p-5 text-white sm:p-6 dark:bg-[oklch(0.31_0.06_170)]"
            aria-labelledby="home-title"
        >
            <p lang="ar" dir="rtl" className="font-ar text-3xl leading-relaxed text-gold">
                وَأَقِيمُوا الصَّلَاةَ
            </p>
            <p className="text-right text-xs">
                <a
                    href={refUrl(homeRef)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 underline decoration-dotted underline-offset-2 hover:text-white"
                >
                    <T t={tf("Quran {ref}", { ref: homeRef.ref })} />
                    <span className="sr-only">
                        {" "}
                        (<T t={t("Opens in a new tab")} />)
                    </span>
                </a>
            </p>
            <h1
                id="home-title"
                className="mt-1 text-[1.75rem] leading-tight font-bold tracking-tight text-balance"
            >
                <T t={t("Learn to pray, one step at a time")} />
            </h1>
            <div className="mt-auto pt-6">
                <div className="flex items-baseline justify-between gap-3 text-sm text-white/85">
                    <span>
                        {done ? (
                            <>
                                <T t={t("Next")} />: <T t={next.title} />
                            </>
                        ) : (
                            <T t={t("Salah Steps")} />
                        )}
                    </span>
                    <span className="flex-none tabular-nums">
                        <T t={tf("{n} of {total} memorized", { n: done, total })} />
                    </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden bg-white/20" aria-hidden="true">
                    <span
                        style={{ "--p": done / total } as CSSProperties}
                        className="block h-full w-[calc(var(--p)*100%)] bg-gold transition-[width] duration-300"
                    />
                </div>
                <a
                    href={withLang(lang, href)}
                    className={buttonVariants({
                        variant: "plain",
                        className:
                            "mt-5 min-h-12 w-full border-transparent bg-white text-base text-emerald-950 hover:bg-white/90",
                    })}
                >
                    <T t={done ? t("Continue") : t("Start learning")} />
                    <ArrowRightIcon size={18} />
                </a>
            </div>
        </section>
    );
});
