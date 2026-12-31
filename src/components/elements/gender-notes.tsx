import type { TGenderNote } from "@/types/salah";

import { t } from "@/lib/i18n";

import { settingsStore } from "@/lib/settings";

import { useStore } from "@/lib/store";

import { Peek } from "@/components/elements/peek";

import { StepNote } from "@/components/elements/step-note";

type TProps = {
    notes: TGenderNote[];
};

const labels = { men: t("Men"), women: t("Women") };

export const GenderNotes = ({ notes }: TProps) => {
    const gender = useStore(settingsStore, (s) => s.gender);
    if (gender !== "both")
        return notes.map((n, i) => <StepNote key={i} label={labels[gender]} text={n[gender]} />);
    return (
        <Peek title={t("Posture for men and women")}>
            {notes.map((n, i) => (
                <div key={i} className="grid gap-2">
                    <StepNote label={labels.men} text={n.men} />
                    <StepNote label={labels.women} text={n.women} />
                </div>
            ))}
        </Peek>
    );
};
