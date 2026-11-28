import { t } from "@/lib/i18n";
import type { TRef, TRefSource, TStepRefs } from "@/types/salah";

/**
 * Sources for each step, keyed by step id.
 *
 * REVIEW RULE: every reference and note starts as `verified: false` and is hidden on the live site.
 * A qualified scholar checks each one against the original and sets `verified: true` before it goes live.
 * Unverified entries are shown in the dev server with a "Needs review" badge.
 */
const q = (ref: string): TRef => ({ source: "quran", ref, verified: false });
const h = (source: Exclude<TRefSource, "quran">, ref: string): TRef => ({
    source,
    ref,
    verified: false,
});

export const stepRefs: Record<string, TStepRefs> = {
    niyyah: { refs: [h("bukhari", "1")] },
    takbir: {
        refs: [h("abudawud", "61"), h("tirmidhi", "3")],
        notes: [
            {
                text: t(
                    "Hanafis raise the hands only at the opening Takbir (and in Witr and the Eid prayers); some other schools also raise them before and after Ruku.",
                ),
                verified: false,
            },
            {
                text: t(
                    "Hanafi men fold the hands below the navel; some other schools place them on the chest.",
                ),
                verified: false,
            },
        ],
    },
    sana: { refs: [h("abudawud", "775"), h("tirmidhi", "242")] },
    taawwudh: { refs: [q("16:98")] },
    tasmiyah: { refs: [q("27:30")] },
    fatiha: {
        refs: [q("1:1-7"), h("bukhari", "756"), h("bukhari", "780")],
        notes: [
            {
                text: t(
                    "Hanafis say Ameen quietly after Al-Fatihah; some other schools say it aloud in the prayers recited aloud.",
                ),
                verified: false,
            },
        ],
    },
    kawthar: { refs: [q("108:1-3")] },
    ruku: { refs: [h("muslim", "772")] },
    qawma: { refs: [h("bukhari", "789")] },
    "sujood-1": { refs: [h("muslim", "772")] },
    jalsa: { refs: [h("abudawud", "850"), h("tirmidhi", "284")] },
    "sujood-2": { refs: [h("muslim", "772")] },
    "fatiha-2": { refs: [q("1:1-7"), h("bukhari", "756")] },
    ikhlas: { refs: [q("112:1-4")] },
    "qaida-ula": { refs: [h("bukhari", "831"), h("muslim", "402")] },
    "fatiha-34": { refs: [q("1:1-7"), h("bukhari", "756")] },
    qunut: {
        refs: [],
        notes: [
            {
                text: t(
                    "Hanafis recite Dua Qunut in the 3rd rakat of Witr, before Ruku; some other schools recite it after Ruku, or also in Fajr.",
                ),
                verified: false,
            },
        ],
    },
    tashahhud: { refs: [h("bukhari", "831"), h("muslim", "402")] },
    durood: { refs: [h("bukhari", "3370"), h("muslim", "406")] },
    "dua-masura": { refs: [h("bukhari", "834"), h("muslim", "2705")] },
    taslim: { refs: [h("abudawud", "996"), h("tirmidhi", "295")] },
    istighfar: { refs: [h("muslim", "591")] },
    tasbih: { refs: [h("muslim", "597")] },
    "ayatul-kursi": { refs: [q("2:255")] },
};

/** Link to the original text. */
export const refUrl = (r: TRef) => {
    if (r.source === "quran") {
        const [surah, verses] = r.ref.split(":");
        return `https://quran.com/${surah}/${verses}`;
    }
    return `https://sunnah.com/${r.source}:${r.ref}`;
};
