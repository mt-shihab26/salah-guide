import type { TRef, TRefNote } from "@/types/salah";

import { t } from "@/lib/i18n";

import { NotVerified } from "@/components/elements/not-verified";

import { RefLinks } from "@/components/elements/ref-links";

import { T } from "@/components/elements/t";

type TProps = {
    refs?: TRef[];
    notes?: TRefNote[];
};

export const Sources = ({ refs = [], notes = [] }: TProps) => {
    const shown = refs.filter((r) => r.verified || import.meta.env.DEV);
    if (!shown.length && !notes.length) return null;

    return (
        <div className="mt-4 grid gap-2 border-t border-dashed pt-3 text-[0.82rem] text-muted-foreground">
            {notes.map((n, i) => (
                <p key={i} className="border-l-2 border-gold pl-2.5">
                    <strong className="font-semibold text-foreground">
                        <T t={t("Scholars differ")} />:
                    </strong>{" "}
                    <T t={n.text} />
                    {!n.verified && <NotVerified />}
                </p>
            ))}
            <RefLinks refs={shown} />
        </div>
    );
};
