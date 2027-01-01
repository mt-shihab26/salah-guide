import type { ReactNode } from "react";
import type { TLesson } from "@/data/lessons";
import type { TPageStep } from "@/lib/dialogs";
import type { TL } from "@/lib/i18n";
import { useEffect, useRef } from "react";
import { salahGroups, surahLessons } from "@/data/lessons";
import { closeOnBackdrop, contentsOpenStore, pageStepsStore } from "@/lib/dialogs";
import { num, t, withLang } from "@/lib/i18n";
import { memorizedStore } from "@/lib/memorized";
import { useStore } from "@/lib/store";
import { useLang, usePick } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/icons/check-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { CloseIcon } from "@/components/icons/close-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

const groupTitle = "mb-2 px-1 text-sm font-semibold text-muted-foreground";

type TLink = {
    href: string;
    label: TL;
};

type TProps = {
    path: string;
    about: TLink[];
    onPage: TLink[];
};

type TFoldProps = {
    title: TL;
    open: boolean;
    children: ReactNode;
};

const main: TLink[] = [
    { href: "/", label: t("Home") },
    { href: "/pray", label: t("Pray along") },
    { href: "/times", label: t("Prayer times & Qibla") },
    { href: "/progress", label: t("Your progress") },
    { href: "/more", label: t("More") },
];

const row =
    "flex min-h-11 w-full items-center gap-3  px-3 py-2 text-left text-[0.95rem] font-medium text-foreground no-underline transition-colors hover:bg-accent aria-[current]:bg-primary/12 aria-[current]:font-semibold aria-[current]:text-primary";

const rows = "m-0 grid list-none gap-0.5 p-0";

const Fold = ({ title, open, children }: TFoldProps) => (
    <details open={open} className="group/fold">
        <summary className={cn(row, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
            <span className="min-w-0 flex-1">
                <T t={title} />
            </span>
            <ChevronDownIcon
                size={18}
                className="flex-none text-muted-foreground transition-transform group-open/fold:rotate-180"
            />
        </summary>
        <ul className={cn(rows, "mb-2 ml-3 border-l pl-2")}>{children}</ul>
    </details>
);

export const Contents = island(({ path, about, onPage }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const open = useStore(contentsOpenStore);
    const page = useStore(pageStepsStore);
    const steps = page?.steps.map((step, i) => ({ ...step, num: i + 1 })) ?? [];
    const groups = [...new Set(steps.map((x) => x.group.en))].map((id) =>
        steps.filter((x) => x.group.en === id),
    );
    const memorized = useStore(memorizedStore);
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const el = dialog.current;
        if (!open || !el || el.open) return;
        el.showModal();
        if (!onPage.length) el.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
    }, [open]);

    const close = () => dialog.current?.close();

    const link = ({ href, label }: TLink) => (
        <li key={href}>
            <a
                href={href.startsWith("#") ? href : withLang(lang, href)}
                aria-current={href === path ? "page" : undefined}
                onClick={close}
                className={row}
            >
                <T t={label} />
            </a>
        </li>
    );

    const stepButton = ({ label, current, go, num: n }: TPageStep & { num: number }) => (
        <li key={n}>
            <button
                type="button"
                aria-current={current ? "step" : undefined}
                onClick={() => {
                    close();
                    go();
                }}
                className={cn(row, "cursor-pointer")}
            >
                <span className="w-6 flex-none text-xs text-muted-foreground tabular-nums">
                    <T t={num(n)} />
                </span>
                <span className="min-w-0 flex-1">
                    <T t={label} />
                </span>
            </button>
        </li>
    );

    const lessonLink = ({ id, href, title, num: n, check }: TLesson) => (
        <li key={id}>
            <a
                href={withLang(lang, href)}
                aria-current={href === path ? "page" : undefined}
                onClick={close}
                className={row}
            >
                {n && (
                    <span className="w-6 flex-none text-xs text-muted-foreground tabular-nums">
                        <T t={num(n)} />
                    </span>
                )}
                <span className="min-w-0 flex-1">
                    <T t={title} />
                </span>
                {check && memorized.has(check) && (
                    <>
                        <CheckIcon size={16} strokeWidth={3} className="flex-none text-primary" />
                        <span className="sr-only">
                            <T t={t("(memorized)")} />
                        </span>
                    </>
                )}
            </a>
        </li>
    );

    return (
        <dialog
            ref={dialog}
            onClick={closeOnBackdrop}
            onClose={() => contentsOpenStore.set(false)}
            aria-labelledby="contents-title"
            className="m-0 h-dvh max-h-none w-[min(21rem,86vw)] max-w-none flex-col border-0 bg-popover p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-popover-foreground shadow-2xl not-open:-translate-x-full backdrop:bg-black/50 not-open:backdrop:opacity-0 open:flex motion-safe:transition-[translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-250 motion-safe:ease-out motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-200 starting:open:-translate-x-full starting:open:backdrop:opacity-0 print:hidden"
        >
            <form
                method="dialog"
                className="flex flex-none items-center justify-between gap-4 py-2 pr-2 pl-6"
            >
                <h2 id="contents-title" className="text-xl font-bold tracking-tight">
                    <T t={t("Contents")} />
                </h2>
                <Button variant="icon" aria-label={pick(t("Close"))}>
                    <CloseIcon size={22} />
                </Button>
            </form>
            <nav
                aria-labelledby="contents-title"
                className="scrollbar-slim grid min-h-0 flex-1 content-start gap-5 overflow-y-auto overscroll-contain px-3 pt-1 pb-6"
            >
                {page && (
                    <section>
                        <h3 className={cn(groupTitle, "px-3!")}>
                            <T t={page.title} />
                        </h3>
                        {groups.map((group) => (
                            <Fold
                                key={group[0].num}
                                title={group[0].group}
                                open={group.some((x) => x.current)}
                            >
                                {group.map(stepButton)}
                            </Fold>
                        ))}
                    </section>
                )}
                {onPage.length > 0 && (
                    <section>
                        <h3 className={cn(groupTitle, "px-3!")}>
                            <T t={t("On this page")} />
                        </h3>
                        <ul className={rows}>{onPage.map(link)}</ul>
                    </section>
                )}
                <ul className={rows}>{main.map(link)}</ul>
                <section>
                    <h3 className={cn(groupTitle, "px-3!")}>
                        <T t={t("Learn")} />
                    </h3>
                    <ul className={rows}>
                        {link({ href: "/learn/salah", label: t("Salah Steps") })}
                    </ul>
                    {salahGroups.map((g) => (
                        <Fold
                            key={g.id}
                            title={g.title}
                            open={g.lessons.some((x) => x.href === path)}
                        >
                            {g.lessons.map(lessonLink)}
                        </Fold>
                    ))}
                    <Fold title={t("Short Surahs")} open={path.startsWith("/learn/surahs")}>
                        {surahLessons.map(lessonLink)}
                    </Fold>
                </section>
                <section>
                    <h3 className={cn(groupTitle, "px-3!")}>
                        <T t={t("About")} />
                    </h3>
                    <ul className={rows}>{about.map(link)}</ul>
                </section>
            </nav>
        </dialog>
    );
});
