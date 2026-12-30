import type { TL } from "@/lib/i18n";

import { useEffect, useRef, useState } from "react";

import { pages } from "@/data/pages";

import { sections, steps } from "@/data/steps";

import { surahs } from "@/data/surahs";

import { checkIdOf } from "@/lib/cards";

import { closeDrawer, dismissDrawer, toggleDrawer, useDrawer } from "@/lib/drawer";

import { num, t, withLang } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { leaveByLink } from "@/lib/use-back-close";

import { createSavedStore, useStore } from "@/lib/store";

import { iconBtn, tip, tipRight } from "@/lib/ui";

import { CheckIcon } from "@/components/icons/check-icon";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { CloseIcon } from "@/components/icons/close-icon";

import { FoldIcon } from "@/components/icons/fold-icon";

import { SidebarCollapseIcon } from "@/components/icons/sidebar-collapse-icon";

import { SidebarExpandIcon } from "@/components/icons/sidebar-expand-icon";

import { SlidersIcon } from "@/components/icons/sliders-icon";

import { UnfoldIcon } from "@/components/icons/unfold-icon";

import { DoneCount } from "@/components/elements/done-count";

import { PracticeButton } from "@/components/elements/practice-button";

import { SettingsButton } from "@/components/elements/settings-button";

import { T } from "@/components/elements/t";

import { LangMenu } from "@/components/layouts/page-layout/lang-menu";

import { MemorizedMark } from "@/components/layouts/page-layout/memorized-mark";

import { ThemeMenu } from "@/components/layouts/page-layout/theme-menu";

type TProps = {
    current: string;
    path: string;
};

type TItem = { id: string; num: string; label: TL; check?: string };

type TGroup = { id: string; badge: string; title: TL; items: TItem[] };

const surahGroups: TGroup[] = [
    {
        id: "surahs",
        badge: "۞",
        title: t("Short Surahs"),
        items: surahs.map((s) => ({
            id: `surah-${s.id}`,
            num: String(s.number),
            label: s.name,
            check: checkIdOf(`surah-${s.id}`),
        })),
    },
];

const stepGroups: TGroup[] = [
    {
        id: "before",
        badge: "۞",
        title: t("Before Salah"),
        items: [
            { id: "ready", num: "#", label: t("Be ready to pray") },
            { id: "wudu", num: "#", label: t("How to make wudu") },
            { id: "rakats", num: "#", label: t("Rakat chart") },
            { id: "imam", num: "#", label: t("Praying behind an imam") },
            { id: "women", num: "#", label: t("Women's prayer") },
        ],
    },
    ...sections.map((sec) => ({
        id: sec.id,
        badge: sec.badge,
        title: sec.title,
        items: steps
            .filter((s) => s.section === sec.id)
            .map((s) => ({
                id: s.id,
                num: String(s.num),
                label: s.tocTitle ?? s.title,
                check: checkIdOf(s.id),
            })),
    })),
];

const closedGroupsStore = createSavedStore<string[]>({
    key: "salah:toc-groups",
    initial: [],
    parse: (raw) => JSON.parse(raw) ?? [],
});

const drawerBtn =
    "inline-flex min-h-10 w-full cursor-pointer items-center gap-2 border border-input bg-background px-2.5 text-sm font-medium text-foreground shadow-xs hover:bg-accent";

export const Sidebar = island(({ current, path }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const panel = useRef<HTMLElement>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const open = useDrawer("toc", panel);
    const closed = useStore(closedGroupsStore);
    const [active, setActive] = useState<string | null>(null);

    const groups = current === "surahs" ? surahGroups : stepGroups;
    const single = groups.length === 1;
    const heading = current === "surahs" ? t("Surahs") : t("Steps");
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    const allClosed = groups.every((g) => closed.includes(g.id));
    const foldLabel = pick(allClosed ? t("Expand all sections") : t("Collapse all sections"));
    const rail = single
        ? groups[0].items.map((it) => ({
              id: it.id,
              badge: it.num,
              label: it.label,
              on: it.id === active,
          }))
        : groups.map((g) => ({
              id: g.items[0].id,
              badge: g.badge,
              label: g.title,
              on: g.items.some((it) => it.id === active),
          }));

    const setGroupOpen = (id: string, isOpen: boolean) => {
        const now = closedGroupsStore.get();
        if (isOpen === !now.includes(id)) return;
        closedGroupsStore.set(isOpen ? now.filter((x) => x !== id) : [...now, id]);
    };

    const foldAll = () => {
        const ids = groups.map((g) => g.id);
        const rest = closed.filter((id) => !ids.includes(id));
        closedGroupsStore.set(allClosed ? rest : [...rest, ...ids]);
    };

    useEffect(() => {
        const targets = groups
            .flatMap((g) => g.items.map((it) => document.getElementById(it.id)))
            .filter((el) => el !== null);
        const visible = new Set<string>();
        let scrolled = false;

        const setReading = (id: string | null) => {
            const hash = id ? `#${id}` : "";
            if (location.hash === hash) return;
            history.replaceState(
                history.state,
                "",
                `${location.pathname}${location.search}${hash}`,
            );
        };

        const events = new AbortController();
        for (const type of ["wheel", "touchmove", "keydown"])
            addEventListener(type, () => (scrolled = true), {
                once: true,
                passive: true,
                signal: events.signal,
            });

        const observer = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (e.isIntersecting) visible.add(e.target.id);
                    else visible.delete(e.target.id);
                }
                const first = targets.find((el) => visible.has(el.id));
                if (!first) return;
                setActive(first.id);
                if (scrolled) setReading(scrollY < 200 ? null : first.id);
            },
            { rootMargin: "-35% 0px -55% 0px" },
        );
        targets.forEach((el) => observer.observe(el));
        return () => {
            observer.disconnect();
            events.abort();
        };
    }, [groups]);

    useEffect(() => {
        const box = scroller.current;
        const link = box?.querySelector<HTMLElement>("a[aria-current]");
        if (!box || !link?.offsetParent) return;
        const top =
            link.getBoundingClientRect().top -
            box.getBoundingClientRect().top +
            box.scrollTop -
            box.clientHeight / 2 +
            link.offsetHeight / 2;
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        box.scrollTo({ top, behavior: calm ? "auto" : "smooth" });
    }, [active]);

    return (
        <nav
            ref={panel}
            id="toc"
            aria-label={pick(heading)}
            data-drawer
            data-open={open ? "" : undefined}
            onClickCapture={(e) => {
                const target = e.target as HTMLElement;
                if (target.closest("a")) leaveByLink();
                if (target.closest("a, [aria-haspopup=dialog]")) closeDrawer(false);
            }}
            className="invisible fixed inset-y-0 left-0 z-50 flex w-[min(20rem,86vw)] -translate-x-full flex-col border-r border-sidebar-border bg-sidebar pt-[env(safe-area-inset-top)] pb-[max(env(safe-area-inset-bottom),var(--player-h,0px))] text-sidebar-foreground shadow-lg transition-[translate,visibility] duration-250 data-open:visible data-open:translate-x-0 lg:visible lg:sticky lg:top-21 lg:z-20 lg:mt-6 lg:max-h-[calc(100dvh-6.75rem)] lg:w-auto lg:translate-x-0 lg:self-start lg:border lg:bg-sidebar/80 lg:shadow-xs lg:backdrop-blur lg:transition-[top,max-height] lg:duration-300 lg:in-data-header-hidden:top-6 lg:in-data-header-hidden:max-h-[calc(100dvh-3rem)] print:hidden"
        >
            <div className="contents lg:in-data-toc-collapsed:hidden">
                <div className="flex min-h-15 flex-none items-center justify-between gap-2 border-b border-sidebar-border pr-2 pl-4 lg:min-h-12 lg:pl-3">
                    <p className="flex items-baseline gap-2" id="toc-title">
                        <span className="text-sm font-semibold">
                            <T t={heading} />
                        </span>
                        <span className="text-xs text-muted-foreground tabular-nums">
                            <T t={num(total)} />
                        </span>
                    </p>
                    <div className="flex items-center">
                        <button
                            type="button"
                            aria-label={foldLabel}
                            data-tip={foldLabel}
                            onClick={foldAll}
                            className={`relative ${tip} ${iconBtn} size-8 text-muted-foreground`}
                            hidden={single}
                        >
                            {allClosed ? <UnfoldIcon /> : <FoldIcon />}
                        </button>
                        <button
                            className={`relative ${tip} ${iconBtn} lg:size-8 lg:text-muted-foreground`}
                            aria-label={pick(t("Collapse sidebar"))}
                            data-tip={pick(t("Collapse sidebar"))}
                            type="button"
                            data-drawer-close
                            onClick={() => dismissDrawer("toc")}
                        >
                            <CloseIcon size={18} className="lg:hidden" />
                            <SidebarCollapseIcon size={18} className="hidden lg:block" />
                        </button>
                    </div>
                </div>

                <ul
                    className="m-0 flex list-none gap-1 border-b border-sidebar-border p-2 xl:hidden"
                    aria-label={pick(t("Pages"))}
                >
                    {pages.map((p) => (
                        <li key={p.id} className="flex-1">
                            <a
                                href={withLang(lang, p.href)}
                                aria-current={current === p.id ? "page" : undefined}
                                className="block px-2 py-2 text-center text-xs leading-tight font-medium text-muted-foreground no-underline hover:bg-sidebar-accent aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground"
                            >
                                <T t={p.label} />
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="grid grid-cols-2 gap-2 border-b border-sidebar-border p-2 sm:hidden">
                    <LangMenu path={path} wide align="start" listId="lang-menu-drawer" />
                    <ThemeMenu wide align="end" listId="theme-menu-drawer" />
                    <PracticeButton
                        className={`${drawerBtn} aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary`}
                    >
                        <T t={t("Practice")} />
                    </PracticeButton>
                    <SettingsButton className={drawerBtn} label={t("Settings")}>
                        <SlidersIcon size={18} />
                    </SettingsButton>
                </div>

                <div
                    ref={scroller}
                    className="scrollbar-slim flex-1 overflow-y-auto overscroll-contain p-2 pb-6 lg:pb-3"
                    aria-labelledby="toc-title"
                >
                    {groups.map((g) => {
                        const checks = g.items.flatMap((it) => it.check ?? []);
                        return (
                            <details
                                key={g.id}
                                className="group/grp [&+&]:mt-1"
                                open={!closed.includes(g.id)}
                                onToggle={(e) => setGroupOpen(g.id, e.currentTarget.open)}
                            >
                                <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2.5 px-2 text-sm font-semibold transition-colors select-none hover:bg-sidebar-accent [&::-webkit-details-marker]:hidden">
                                    <span
                                        className="grid h-6 min-w-6 flex-none place-items-center bg-primary/10 px-1 text-[0.7rem] font-bold text-primary tabular-nums ring-1 ring-primary/20 group-has-[a[aria-current]]/grp:bg-primary group-has-[a[aria-current]]/grp:text-primary-foreground"
                                        aria-hidden="true"
                                    >
                                        <T t={num(g.badge)} />
                                    </span>
                                    <span className="min-w-0 flex-1 truncate group-has-[a[aria-current]]/grp:text-primary">
                                        <T t={g.title} />
                                    </span>
                                    {checks.length > 0 && (
                                        <span className="inline-flex items-center gap-1 text-[0.7rem] font-medium text-muted-foreground tabular-nums">
                                            <CheckIcon
                                                size={11}
                                                className="text-primary"
                                                strokeWidth={3}
                                            />
                                            <span>
                                                <DoneCount ids={checks} />/
                                                <T t={num(checks.length)} />
                                            </span>
                                            <span className="sr-only">
                                                <T t={t("memorized")} />
                                            </span>
                                        </span>
                                    )}
                                    <ChevronRightIcon
                                        size={14}
                                        className="flex-none text-muted-foreground transition-transform group-open/grp:rotate-90 motion-reduce:transition-none"
                                    />
                                </summary>
                                <ol className="m-0 mt-0.5 mb-2 ml-[1.15rem] list-none border-l border-sidebar-border p-0">
                                    {g.items.map((it) => (
                                        <li key={it.id}>
                                            <a
                                                href={`#${it.id}`}
                                                aria-current={it.id === active ? "step" : undefined}
                                                className="group/link relative -ml-px flex min-h-9 items-center gap-2.5 border-l-2 border-transparent py-1 pr-2 pl-3 text-sm text-muted-foreground no-underline transition-colors hover:border-sidebar-border hover:bg-sidebar-accent hover:text-sidebar-foreground aria-[current]:border-primary aria-[current]:bg-primary/10 aria-[current]:font-medium aria-[current]:text-foreground"
                                            >
                                                <span
                                                    className="w-5 flex-none text-right text-[0.7rem] font-semibold text-muted-foreground/70 tabular-nums group-aria-[current]/link:text-primary"
                                                    aria-hidden="true"
                                                >
                                                    <T t={num(it.num)} />
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <T t={it.label} />
                                                </span>
                                                {it.check && <MemorizedMark id={it.check} />}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </details>
                        );
                    })}
                </div>
            </div>

            <div className="hidden flex-col items-center gap-1 p-1.5 lg:in-data-toc-collapsed:flex">
                <button
                    type="button"
                    aria-controls="toc"
                    aria-label={pick(t("Expand sidebar"))}
                    data-tip={pick(t("Expand sidebar"))}
                    aria-expanded="false"
                    onClick={(e) => toggleDrawer("toc", e.currentTarget)}
                    className={`relative ${tipRight} ${iconBtn} mb-1 text-muted-foreground`}
                >
                    <SidebarExpandIcon size={18} />
                </button>
                <span className="mb-1 h-px w-6 bg-sidebar-border" aria-hidden="true" />
                {rail.map((r) => (
                    <a
                        key={r.id}
                        href={`#${r.id}`}
                        aria-current={r.on ? "true" : undefined}
                        data-tip={pick(r.label)}
                        className={`relative ${tipRight} grid size-10 place-items-center text-xs font-bold text-muted-foreground tabular-nums no-underline ring-1 ring-transparent transition-colors hover:bg-sidebar-accent hover:text-foreground aria-[current]:bg-primary aria-[current]:text-primary-foreground`}
                    >
                        <span aria-hidden="true">
                            <T t={num(r.badge)} />
                        </span>
                        <span className="sr-only">
                            <T t={r.label} />
                        </span>
                    </a>
                ))}
            </div>
        </nav>
    );
});
