import type { MouseEvent } from "react";
import { navigate } from "astro:transitions/client";
import { useEffect, useEffectEvent } from "react";
import { lessonsNear } from "@/data/lessons";
import { hasModifier, isTyping } from "@/lib/hotkeys";
import { t, withLang } from "@/lib/i18n";
import { keepAwake } from "@/lib/keep-awake";
import { useLang, usePick } from "@/lib/use-lang";
import { useSwipe } from "@/lib/use-swipe";
import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { CheckBox } from "@/components/elements/check-box";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { buttonVariants } from "@/components/ui/button";

type TProps = {
    id: string;
};

export const LessonBar = island(({ id }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const lessons = lessonsNear(id);
    const index = lessons.findIndex((x) => x.id === id);
    const prev = lessons[index - 1];
    const next = lessons[index + 1];
    const { check } = lessons[index];
    const list = withLang(lang, id.startsWith("surah-") ? "/learn/surahs" : "/learn/salah");

    const go = (delta: 1 | -1) => {
        const to = delta === 1 ? next : prev;
        if (to) navigate(withLang(lang, to.href), { history: "replace" });
    };

    const swipe = useSwipe(go);
    const onTouchStart = useEffectEvent((e: TouchEvent) => swipe.onTouchStart(e));
    const onTouchEnd = useEffectEvent((e: TouchEvent) => swipe.onTouchEnd(e));
    const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
        if (hasModifier(e) || isTyping(e)) return;
        if (document.querySelector("dialog[open], [role=dialog]")) return;
        if (["ArrowRight", "j"].includes(e.key)) go(1);
        if (["ArrowLeft", "k"].includes(e.key)) go(-1);
    });

    useEffect(() => {
        const main = document.getElementById("main")!;
        const start = (e: TouchEvent) => onTouchStart(e);
        const end = (e: TouchEvent) => onTouchEnd(e);
        const key = (e: KeyboardEvent) => onKeyDown(e);
        main.addEventListener("touchstart", start, { passive: true });
        main.addEventListener("touchend", end, { passive: true });
        document.addEventListener("keydown", key);
        keepAwake(true);
        return () => {
            main.removeEventListener("touchstart", start);
            main.removeEventListener("touchend", end);
            document.removeEventListener("keydown", key);
            keepAwake(false);
        };
    }, []);

    const onLink = (delta: 1 | -1) => (e: MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        go(delta);
    };

    return (
        <nav
            className="fixed inset-x-0 bottom-0 z-30 h-(--bar-h) border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg print:hidden"
            aria-label={pick(t("Lessons"))}
        >
            <div className="mx-auto flex h-full max-w-2xl items-center gap-2 px-4 lg:max-w-5xl xl:max-w-6xl">
                {prev && (
                    <a
                        href={withLang(lang, prev.href)}
                        onClick={onLink(-1)}
                        aria-label={pick(t("Previous"))}
                        className={buttonVariants({
                            variant: "outline",
                            className: "size-12 flex-none px-0!",
                        })}
                    >
                        <ChevronLeftIcon size={20} />
                    </a>
                )}
                {check && (
                    <label
                        className={buttonVariants({
                            variant: "outline",
                            className:
                                "relative min-h-12 flex-1 px-3! has-checked:border-primary/40 has-checked:bg-primary/12 has-checked:text-primary",
                        })}
                    >
                        <CheckBox id={check} />
                        <T t={t("Memorized")} />
                    </label>
                )}
                {next ? (
                    <a
                        href={withLang(lang, next.href)}
                        onClick={onLink(1)}
                        className={buttonVariants({ className: "min-h-12 flex-1" })}
                    >
                        <T t={t("Next")} />
                        <ChevronRightIcon size={18} />
                    </a>
                ) : (
                    <a href={list} className={buttonVariants({ className: "min-h-12 flex-1" })}>
                        <T t={t("Finish")} />
                    </a>
                )}
            </div>
        </nav>
    );
});
