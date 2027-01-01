import type { CSSProperties } from "react";
import { checklist } from "@/data/checklist";
import { salahGroups, surahLessons } from "@/data/lessons";
import { askConfirm } from "@/lib/confirm";
import { reviewOpenStore } from "@/lib/dialogs";
import { num, t, tf, withLang } from "@/lib/i18n";
import { memorizedStore, poppedStore } from "@/lib/memorized";
import { useDueIds } from "@/lib/review";
import { useStore } from "@/lib/store";
import { useLang } from "@/lib/use-lang";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { ResetIcon } from "@/components/icons/reset-icon";
import { island } from "@/components/elements/island";
import { T } from "@/components/elements/t";
import { Button } from "@/components/ui/button";

const checkIds = checklist.flatMap((g) => g.items.map((it) => it.id));

const resetMemorized = () => {
    poppedStore.set(null);
    memorizedStore.set(new Set());
};

const card = "border bg-card text-card-foreground";

const parts = [
    ...salahGroups.map((g) => ({
        id: g.id as string,
        title: g.title,
        href: `/learn/salah?part=${g.id}`,
        checks: g.lessons.flatMap((x) => x.check ?? []),
    })),
    {
        id: "surahs",
        title: t("Short Surahs"),
        href: "/learn/surahs",
        checks: surahLessons.flatMap((x) => x.check ?? []),
    },
].filter((p) => p.checks.length > 0);

const total = checkIds.length;

type TBarProps = {
    value: number;
};

const Bar = ({ value }: TBarProps) => (
    <span className="block h-2 overflow-hidden bg-primary/15" aria-hidden="true">
        <span
            style={{ "--p": value } as CSSProperties}
            className="block h-full w-[calc(var(--p)*100%)] bg-primary transition-[width] duration-300"
        />
    </span>
);

export const Progress = island(() => {
    const lang = useLang();
    const memorized = useStore(memorizedStore);
    const due = useDueIds();
    const done = checkIds.filter((id) => memorized.has(id)).length;

    const reset = async () => {
        if (await askConfirm(t("Reset your memorization checklist?"), t("Reset"))) resetMemorized();
    };

    return (
        <div className="grid items-start gap-4 lg:grid-cols-2">
            <div className="grid gap-4">
                <section className={cn(card, "p-5")}>
                    <p className="mb-3 flex items-baseline gap-2">
                        <span className="text-4xl font-bold tracking-tight tabular-nums">
                            <T t={num(done)} />
                        </span>
                        <span className="text-muted-foreground">
                            <T t={tf("of {total} memorized", { total })} />
                        </span>
                    </p>
                    <Bar value={done / total} />
                    <p className="mt-3 text-sm text-muted-foreground">
                        {done === total ? (
                            <T t={t("**Masha’Allah!** You have memorized every part.")} md />
                        ) : (
                            <T
                                t={t(
                                    "Tick each part once you can recite it from memory. Saved on this device.",
                                )}
                            />
                        )}
                    </p>
                </section>
                <section className={cn(card, "p-5")}>
                    <h2 className="text-lg font-semibold">
                        <T
                            t={
                                due.length
                                    ? tf("{n} to review today", { n: due.length })
                                    : t("Nothing to review today — come back tomorrow.")
                            }
                        />
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        <T
                            t={t(
                                "Memorized items come back after 1, 3, 7, 14, 30 and 60 days so you don't forget them.",
                            )}
                        />
                    </p>
                    {due.length > 0 && (
                        <Button
                            type="button"
                            className="mt-4 min-h-12 w-full"
                            onClick={() => reviewOpenStore.set(true)}
                            aria-haspopup="dialog"
                        >
                            <T t={t("Start review")} />
                        </Button>
                    )}
                </section>
            </div>
            <ul className="m-0 list-none divide-y overflow-hidden border bg-card p-0 text-card-foreground">
                {parts.map((p) => {
                    const n = p.checks.filter((id) => memorized.has(id)).length;
                    return (
                        <li key={p.id}>
                            <a
                                href={withLang(lang, p.href)}
                                className="flex min-h-14 w-full items-center gap-3.5 px-4 py-2.5 text-left text-foreground no-underline transition-colors hover:bg-accent active:bg-accent"
                            >
                                <span className="min-w-0 flex-1">
                                    <span className="mb-1.5 flex items-baseline justify-between gap-3 text-[0.95rem] font-medium">
                                        <T t={p.title} />
                                        <span className="flex-none text-sm text-muted-foreground tabular-nums">
                                            <T t={num(n)} />/<T t={num(p.checks.length)} />
                                        </span>
                                    </span>
                                    <Bar value={n / p.checks.length} />
                                </span>
                                <ChevronRightIcon
                                    size={18}
                                    className="flex-none text-muted-foreground"
                                />
                            </a>
                        </li>
                    );
                })}
            </ul>
            {done > 0 && (
                <Button
                    type="button"
                    variant="outline"
                    className="justify-self-center lg:col-span-2"
                    onClick={reset}
                >
                    <ResetIcon />
                    <T t={t("Reset checklist")} />
                </Button>
            )}
        </div>
    );
});
