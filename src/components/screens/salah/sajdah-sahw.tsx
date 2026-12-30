import { card, viewIn } from "@/lib/ui";

import { t } from "@/lib/i18n";

import { T } from "@/components/elements";

import { island } from "@/lib/island";

export const SajdahSahw = island(() => {
    return (
        <aside className={`${card} ${viewIn} mb-3.5 px-5 py-4.5`} aria-labelledby="sahw-title">
            <h3 id="sahw-title" className="mb-1.5 text-base font-semibold">
                <T t={t("Made a mistake? Sajdah Sahw")} />
            </h3>
            <div className="grid gap-2 text-[0.92rem] text-muted-foreground">
                <p>
                    <T
                        md
                        t={t(
                            "If you miss a wajib part of Salah by mistake — for example the First Sitting — perform Sajdah Sahw before you finish: in the final sitting, recite Tashahhud, then give one Salam to the right, make two Sujood (with **Subhana rabbiyal a'la** ×3 in each), sit again and recite Tashahhud, Durood Ibrahim and Dua Masura, then finish with Salam on both sides.",
                        )}
                    />
                </p>
                <p>
                    <T
                        t={t(
                            "Sajdah Sahw does not make up for a missed Fard part, such as Ruku or Sujood. If you leave one out completely, pray the Salah again.",
                        )}
                    />
                </p>
            </div>
        </aside>
    );
});
