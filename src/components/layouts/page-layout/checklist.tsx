import type { CSSProperties } from "react";

import { useRef } from "react";

import { checklist } from "@/data/checklist";

import { checkIds } from "@/lib/cards";

import { askConfirm } from "@/lib/confirm";

import { reviewOpenStore } from "@/lib/dialogs";

import { closeDrawer, dismissDrawer, useDrawer } from "@/lib/drawer";

import { num, t, tf, withLang } from "@/lib/i18n";

import { island, useLang, usePick } from "@/lib/island";

import { leaveByLink } from "@/lib/use-back-close";

import { memorizedStore, resetMemorized, useMemorizedCount } from "@/lib/memorized";

import { useDueIds } from "@/lib/review";

import { btnOutline, btnPrimary, iconBtn } from "@/lib/ui";

import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";

import { CloseIcon } from "@/components/icons/close-icon";

import { HistoryIcon } from "@/components/icons/history-icon";

import { ResetIcon } from "@/components/icons/reset-icon";

import { CheckBox } from "@/components/elements/check-box";

import { T } from "@/components/elements/t";

type TProps = {
    home: string;
};

const total = checkIds.length;

export const Checklist = island(({ home }: TProps) => {
    const lang = useLang();
    const pick = usePick();
    const panel = useRef<HTMLElement>(null);
    const open = useDrawer("checklist", panel);
    const done = useMemorizedCount(checkIds);
    const due = useDueIds();

    const reset = async () => {
        if (!memorizedStore.get().size) return;
        if (await askConfirm(t("Reset your memorization checklist?"), t("Reset"))) resetMemorized();
    };

    return (
        <aside
            ref={panel}
            id="checklist"
            aria-labelledby="checklist-title"
            tabIndex={-1}
            data-drawer
            data-open={open ? "" : undefined}
            onClickCapture={(e) => {
                if (!(e.target as HTMLElement).closest("a")) return;
                leaveByLink();
                closeDrawer(false);
            }}
            className="invisible fixed inset-y-0 right-0 z-50 flex w-[min(22rem,90vw)] translate-x-full flex-col border-l border-sidebar-border bg-sidebar pt-[env(safe-area-inset-top)] pb-[max(env(safe-area-inset-bottom),var(--player-h,0px))] text-sidebar-foreground shadow-lg transition-[translate,visibility] duration-250 outline-none data-open:visible data-open:translate-x-0 print:hidden"
        >
            <div className="flex min-h-15 items-center justify-between gap-2 border-b border-sidebar-border pr-2 pl-4">
                <h2 id="checklist-title" className="text-sm font-semibold">
                    <T t={t("Memorization checklist")} />
                </h2>
                <button
                    className={iconBtn}
                    type="button"
                    data-drawer-close
                    onClick={() => dismissDrawer("checklist")}
                    aria-label={pick(t("Close checklist"))}
                >
                    <CloseIcon size={20} />
                </button>
            </div>

            <div className="scrollbar-slim flex-1 overflow-y-auto overscroll-contain px-3 pt-3 pb-5">
                <p className="px-1 text-xs text-muted-foreground">
                    <T
                        t={t(
                            "Tick each part once you can recite it from memory. Saved on this device.",
                        )}
                    />
                </p>

                <div className="mt-3 border bg-background px-3.5 py-3">
                    <div className="mb-2 flex items-baseline justify-between text-sm">
                        <span className="font-medium" id="progress-label">
                            <T t={t("Progress")} />
                        </span>
                        <span
                            className="font-semibold tabular-nums"
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            <T t={num(done)} />/<T t={num(total)} />{" "}
                            <span className="sr-only">
                                <T t={t("items memorized")} />
                            </span>
                        </span>
                    </div>
                    <div
                        className="h-2 overflow-hidden bg-primary/20"
                        role="progressbar"
                        aria-labelledby="progress-label"
                        aria-valuemin={0}
                        aria-valuemax={total}
                        aria-valuenow={done}
                    >
                        <span
                            style={{ "--p": done / total } as CSSProperties}
                            className="block h-full w-[calc(var(--p)*100%)] bg-primary transition-[width] duration-300"
                        />
                    </div>
                    {done === total && (
                        <p className="mt-2.5 text-sm text-primary">
                            <T t={t("**Masha’Allah!** You have memorized every part.")} md />
                        </p>
                    )}
                </div>

                <div className="mt-3 border border-gold/50 bg-gold/10 px-3.5 py-3">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                        <HistoryIcon className="text-gold" />
                        <T t={t("Review")} />
                    </p>
                    <p className="mt-1 text-sm" aria-live="polite">
                        <T
                            t={
                                due.length
                                    ? tf("{n} to review today", { n: due.length })
                                    : t("Nothing to review today — come back tomorrow.")
                            }
                        />
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        <T
                            t={t(
                                "Memorized items come back after 1, 3, 7, 14, 30 and 60 days so you don't forget them.",
                            )}
                        />
                    </p>
                    {due.length > 0 && (
                        <button
                            type="button"
                            className={`${btnPrimary} mt-2.5 w-full`}
                            onClick={() => reviewOpenStore.set(true)}
                            aria-haspopup="dialog"
                        >
                            <T t={t("Start review")} />
                        </button>
                    )}
                </div>

                {checklist.map((g) => (
                    <fieldset key={g.group.en} className="m-0 mt-4 min-w-0 border-0 p-0">
                        <legend className="mb-1 px-1 text-xs font-medium text-muted-foreground">
                            <T t={g.group} />
                        </legend>
                        <ul className="m-0 list-none p-0">
                            {g.items.map((it) => (
                                <li
                                    key={it.id}
                                    className="group/item flex items-center hover:bg-sidebar-accent"
                                >
                                    <label className="flex min-h-9 flex-1 cursor-pointer items-center gap-2.5 px-1.5 py-1">
                                        <CheckBox id={it.id} />
                                        <span className="text-sm peer-checked:text-muted-foreground peer-checked:line-through">
                                            <T t={it.label} />
                                        </span>
                                    </label>
                                    <a
                                        className="grid size-8 place-items-center text-muted-foreground opacity-60 group-hover/item:opacity-100 hover:text-foreground focus-visible:opacity-100"
                                        href={
                                            it.step.startsWith("surah-")
                                                ? withLang(lang, `/surahs#${it.step}`)
                                                : `${home}#${it.step}`
                                        }
                                    >
                                        <span className="sr-only">
                                            <T t={t("Go to ")} />
                                            <T t={it.label} />
                                        </span>
                                        <ChevronRightIcon />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </fieldset>
                ))}

                <button type="button" className={`${btnOutline} mt-5 w-full`} onClick={reset}>
                    <ResetIcon />
                    <T t={t("Reset checklist")} />
                </button>
            </div>
        </aside>
    );
});
