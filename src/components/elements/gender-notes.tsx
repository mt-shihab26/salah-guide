import type { TGenderNote } from "@/types/salah";

import { t } from "@/lib/i18n";

import { setGender, settingsStore } from "@/lib/settings";

import { useStore } from "@/lib/store";

import { genderOnly } from "@/lib/ui";

import { StepNote } from "@/components/elements/step-note";

import { T } from "@/components/elements/t";

type TProps = {
    notes: TGenderNote[];
};

const options = [
    { id: "men", label: t("Men") },
    { id: "women", label: t("Women") },
] as const;

export const GenderNotes = ({ notes }: TProps) => {
    const gender = useStore(settingsStore, (s) => s.gender);
    return (
        <div className="grid gap-2">
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                <span className="text-sm font-medium" aria-hidden="true">
                    <T t={t("Posture for")} />
                </span>
                <div className="flex gap-1.5">
                    {options.map((o) => (
                        <button
                            key={o.id}
                            type="button"
                            onClick={() => setGender(gender === o.id ? "both" : o.id)}
                            aria-pressed={gender === o.id}
                            className="min-h-9 cursor-pointer border border-input bg-background px-3.5 text-sm font-medium shadow-xs transition-colors hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary"
                        >
                            <span className="sr-only">
                                <T t={t("Posture for")} />:{" "}
                            </span>
                            <T t={o.label} />
                        </button>
                    ))}
                </div>
            </div>
            {options.map((o) =>
                notes.map((n, i) => (
                    <div key={`${o.id}-${i}`} className={genderOnly[o.id]}>
                        <StepNote label={o.label} text={n[o.id]} />
                    </div>
                )),
            )}
        </div>
    );
};
