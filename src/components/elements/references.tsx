import type { TL } from "@/lib/i18n";
import type { TRef, TRefNote } from "@/types/content";
import { t } from "@/lib/i18n";
import { NotVerified } from "@/components/elements/not-verified";
import { Peek } from "@/components/elements/peek";
import { RefLinks } from "@/components/elements/ref-links";
import { T } from "@/components/elements/t";

type TProps = {
    refs?: TRef[];
    notes?: TRefNote[];
    about?: TL;
};

export const References = ({ refs = [], notes = [], about }: TProps) => {
    const shown = refs.filter((r) => r.verified || import.meta.env.DEV);
    if (!shown.length && !notes.length) return null;

    return (
        <Peek title={notes.length ? t("References and notes") : t("References")}>
            {notes.map((n, i) => (
                <p key={i} className="border-l-2 border-gold pl-2.5 text-sm text-muted-foreground">
                    <strong className="font-semibold text-foreground">
                        <T t={t("Scholars differ")} />:
                    </strong>{" "}
                    <T t={n.text} />
                    {!n.verified && <NotVerified />}
                </p>
            ))}
            <RefLinks refs={shown} open />
            {about && (
                <p className="text-sm text-muted-foreground">
                    <T t={about} />
                </p>
            )}
        </Peek>
    );
};
