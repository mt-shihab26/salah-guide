import type { TL } from "@/lib/i18n";

import { card, viewIn } from "@/lib/ui";

import { t } from "@/lib/i18n";

import { T } from "@/components/elements";

import { island } from "@/lib/island";

type TProps = {
    note?: TL;
};

const body = t(
    "Bangla and English transliteration cannot perfectly represent every Arabic sound. Use it as a memorization aid, but learn the correct Arabic pronunciation from a qualified Quran teacher or reliable recitation.",
);

export const Disclaimer = island(({ note }: TProps) => {
    const text = note ? { en: `${body.en} ${note.en}`, bn: `${body.bn} ${note.bn}` } : body;
    return (
        <aside className={`${card} ${viewIn} mt-10 px-5 py-4.5`} aria-labelledby="important-title">
            <h2 id="important-title" className="mb-1.5 text-base font-semibold">
                <T t={t("Important")} />
            </h2>
            <p className="text-[0.92rem] text-muted-foreground">
                <T t={text} />
            </p>
        </aside>
    );
});
