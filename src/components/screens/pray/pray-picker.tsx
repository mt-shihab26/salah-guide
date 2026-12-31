import { prayers } from "@/data/prayers";

import { cx } from "@/lib/cx";

import { t, withLang } from "@/lib/i18n";

import { useLang } from "@/lib/island";

import { btnOutline } from "@/lib/ui";

import { ChevronLeftIcon } from "@/components/icons/chevron-left-icon";

import { T } from "@/components/elements/t";

import { PrayTools } from "@/components/screens/pray/pray-tools";

type TProps = {
    withImam: boolean;
    onImamChange: (withImam: boolean) => void;
    onStart: (partId: string) => void;
};

const modes = [
    { imam: false, label: t("Alone") },
    { imam: true, label: t("Behind an imam") },
];

export const PrayPicker = ({ withImam, onImamChange, onStart }: TProps) => {
    const lang = useLang();
    return (
        <section className="pt-[max(1.5rem,env(safe-area-inset-top))] sm:pt-8">
            <div className="mb-5 flex items-center justify-between gap-3">
                <a
                    href={withLang(lang, "/")}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground no-underline hover:text-foreground"
                >
                    <ChevronLeftIcon />
                    <T t={t("Salah Guide")} />
                </a>
                <PrayTools />
            </div>
            <h1 className="text-[clamp(1.9rem,6vw,2.6rem)] leading-tight font-bold tracking-tight">
                <T t={t("Pray along")} />
            </h1>
            <p className="mt-1.5 text-lg font-semibold">
                <T t={t("Which prayer are you praying?")} />
            </p>
            <p className="mt-1 text-muted-foreground">
                <T
                    t={t(
                        "Follow each step full screen, one at a time. Steps that don't apply to your prayer are skipped.",
                    )}
                />
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
                <T t={t("First time?")} />{" "}
                <a
                    href={`${withLang(lang, "/salah")}#before`}
                    className="font-medium text-primary no-underline hover:underline"
                >
                    <T t={t("See wudu and what to do before Salah")} />
                </a>
            </p>
            <div className="mt-6">
                <p id="pray-mode" className="text-sm font-semibold">
                    <T t={t("How are you praying?")} />
                </p>
                <div
                    className="mt-2 grid grid-cols-2 gap-2"
                    role="group"
                    aria-labelledby="pray-mode"
                >
                    {modes.map((m) => (
                        <button
                            key={String(m.imam)}
                            type="button"
                            className={`${btnOutline} min-h-11 aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary`}
                            aria-pressed={m.imam === withImam}
                            onClick={() => onImamChange(m.imam)}
                        >
                            <T t={m.label} />
                        </button>
                    ))}
                </div>
                <p className="mt-2 text-[0.82rem] text-muted-foreground">
                    <T
                        t={t(
                            "This applies to the Fard prayers. Jumu'ah Fard is always prayed behind an imam.",
                        )}
                    />
                </p>
            </div>
            <div className="mt-6 grid gap-3">
                {prayers.map((p) => (
                    <div key={p.id} className="border bg-card p-3.5 sm:p-4">
                        <p className="mb-2.5 font-semibold">
                            <T t={p.name} />
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {p.parts.map((part) => (
                                <button
                                    key={part.id}
                                    type="button"
                                    data-pray-start={part.id}
                                    className={cx(
                                        btnOutline,
                                        "min-h-11 flex-1 basis-28 justify-center px-3 text-[0.95rem]",
                                        part.kind === "fard" &&
                                            "border-primary/50! bg-primary/10! text-primary!",
                                    )}
                                    onClick={() => onStart(part.id)}
                                >
                                    <T t={part.label} />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
