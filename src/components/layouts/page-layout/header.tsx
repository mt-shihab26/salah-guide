import type { CSSProperties } from "react";

import { useEffect, useRef } from "react";

import { pages } from "@/data/pages";

import { checkIds } from "@/lib/cards";

import { drawerStore, toggleDrawer } from "@/lib/drawer";

import { num, t, withLang } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { useMemorizedCount } from "@/lib/memorized";

import { useDueIds } from "@/lib/review";

import { useStore } from "@/lib/store";

import { iconBtn, tip } from "@/lib/ui";

import { BookIcon } from "@/components/icons/book-icon";

import { ClockIcon } from "@/components/icons/clock-icon";

import { ListIcon } from "@/components/icons/list-icon";

import { MenuIcon } from "@/components/icons/menu-icon";

import { PlayIcon } from "@/components/icons/play-icon";

import { SlidersIcon } from "@/components/icons/sliders-icon";

import { Logo } from "@/components/elements/logo";

import { PracticeButton } from "@/components/elements/practice-button";

import { SettingsButton } from "@/components/elements/settings-button";

import { T } from "@/components/elements/t";

import { LangMenu } from "@/components/layouts/page-layout/lang-menu";

import { ThemeMenu } from "@/components/layouts/page-layout/theme-menu";

type TProps = {
    current: string;
    path: string;
    sidebar?: boolean;
};

const pageIcons: Record<string, typeof BookIcon> = { salah: ListIcon, times: ClockIcon };

const toolBtn = `relative ${tip} inline-grid size-10 cursor-pointer place-items-center border border-input bg-background text-foreground shadow-xs hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary max-sm:hidden`;

export const Header = island(({ current, path, sidebar = true }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const drawer = useStore(drawerStore);
    const done = useMemorizedCount(checkIds);
    const due = useDueIds();
    const readBar = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const root = document.documentElement;
        let lastY = scrollY;
        let frame = 0;

        const update = () => {
            frame = 0;
            const y = scrollY;
            const max = root.scrollHeight - innerHeight;
            readBar.current?.style.setProperty(
                "--read",
                String(max > 0 ? Math.min(1, y / max) : 0),
            );
            const delta = y - lastY;
            if (y < 80 || delta < -4) root.removeAttribute("data-header-hidden");
            else if (delta > 4 && !drawerStore.get()) root.setAttribute("data-header-hidden", "");
            if (Math.abs(delta) > 4) lastY = y;
        };
        const onScroll = () => {
            frame ||= requestAnimationFrame(update);
        };

        update();
        addEventListener("scroll", onScroll, { passive: true });
        return () => {
            removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <header
            onFocus={() => document.documentElement.removeAttribute("data-header-hidden")}
            className="sticky top-0 z-30 h-15 border-b bg-background/85 backdrop-blur-md transition-transform duration-300 in-data-header-hidden:-translate-y-full motion-reduce:transition-none print:hidden"
        >
            <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 lg:px-6">
                <div className="flex min-w-0 items-center gap-1">
                    {sidebar && (
                        <button
                            className={`${iconBtn} lg:hidden`}
                            type="button"
                            data-drawer-open
                            aria-controls="toc"
                            aria-expanded={drawer === "toc"}
                            aria-label={pick(t("Toggle sidebar"))}
                            onClick={(e) => toggleDrawer("toc", e.currentTarget)}
                        >
                            <MenuIcon size={22} />
                        </button>
                    )}
                    <a
                        className="flex min-w-0 items-center gap-2.5 text-foreground no-underline"
                        href={withLang(lang, "/")}
                        aria-label={pick(t("Salah Guide, home"))}
                    >
                        <Logo size={30} />
                        <span className="flex flex-col text-[0.95rem] leading-tight font-semibold tracking-tight whitespace-nowrap">
                            <span>
                                <T t={t("Salah Guide")} />
                            </span>
                        </span>
                    </a>
                </div>
                <nav
                    aria-label={pick(t("Pages"))}
                    className="mr-auto ml-4 hidden items-center gap-1 xl:flex"
                >
                    {pages.map((p) => {
                        const PageIcon = pageIcons[p.id] ?? BookIcon;
                        return (
                            <a
                                key={p.id}
                                href={withLang(lang, p.href)}
                                aria-current={current === p.id ? "page" : undefined}
                                className="group/nav inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground no-underline transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
                            >
                                <PageIcon
                                    className="flex-none group-aria-[current=page]/nav:text-primary"
                                    strokeWidth={1.8}
                                />
                                <T t={p.label} />
                                <span className="sr-only">
                                    : <T t={p.desc} />
                                </span>
                            </a>
                        );
                    })}
                </nav>
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <LangMenu path={path} className={sidebar ? "max-sm:hidden" : undefined} />
                    <ThemeMenu className="max-sm:hidden" />
                    <PracticeButton className={toolBtn} />
                    <button
                        type="button"
                        data-drawer-open
                        aria-controls="checklist"
                        aria-expanded={drawer === "checklist"}
                        onClick={(e) => toggleDrawer("checklist", e.currentTarget)}
                        className="relative inline-flex min-h-10 cursor-pointer items-center gap-2 border border-input bg-background pr-3 pl-2 text-sm font-medium text-foreground tabular-nums shadow-xs hover:bg-accent"
                    >
                        <span className="sr-only">
                            <T t={t("Memorization checklist")} />:
                        </span>
                        <span
                            style={{ "--p": done / checkIds.length } as CSSProperties}
                            className="block h-2 w-8 overflow-hidden bg-muted max-[400px]:hidden"
                            aria-hidden="true"
                        >
                            <span className="block h-full w-[calc(var(--p)*100%)] bg-primary transition-[width] duration-300" />
                        </span>
                        <span>
                            <T t={num(done)} />/<T t={num(checkIds.length)} />{" "}
                            <span className="sr-only">
                                <T t={t("items memorized")} />
                            </span>
                        </span>
                        {due.length > 0 && (
                            <span className="absolute -top-1 -right-1 size-2.5 bg-gold ring-2 ring-background">
                                <span className="sr-only">
                                    <T t={t("Items due for review")} />
                                </span>
                            </span>
                        )}
                    </button>
                    <SettingsButton className={toolBtn}>
                        <SlidersIcon size={18} />
                    </SettingsButton>
                    <a
                        href={withLang(lang, "/pray")}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 border border-transparent bg-primary px-3.5 text-sm font-semibold text-primary-foreground no-underline shadow-xs transition-[background-color,scale] duration-150 hover:bg-primary/90 active:scale-[0.97] max-lg:w-10 max-lg:justify-center max-lg:px-0"
                        aria-current={current === "pray" ? "page" : undefined}
                    >
                        <PlayIcon />
                        <span className="max-lg:sr-only">
                            <T t={t("Pray along")} />
                        </span>
                    </a>
                </div>
            </div>
            <span
                ref={readBar}
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-(--read,0) bg-primary"
            />
        </header>
    );
});
