import type { TRef, TRefSource, TStepRefs } from "@/types/salah";

import { t } from "@/lib/i18n";

const q = (ref: string): TRef => ({ source: "quran", ref, verified: true });
const h = (source: Exclude<TRefSource, "quran">, ref: string): TRef => ({
    source,
    ref,
    verified: true,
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
    tasmiyah: { refs: [q("1:1")] },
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
    jalsa: { refs: [h("abudawud", "874"), h("ibnmajah", "897")] },
    "sujood-2": { refs: [h("muslim", "772")] },
    "fatiha-2": { refs: [q("1:1-7")] },
    ikhlas: { refs: [q("112:1-4")] },
    "qaida-ula": { refs: [h("bukhari", "831"), h("muslim", "402")] },
    "fatiha-34": { refs: [q("1:1-7")] },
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
    istighfar: { refs: [h("muslim", "591"), h("muslim", "592")] },
    tasbih: { refs: [h("tirmidhi", "3412")] },
    "ayatul-kursi": { refs: [q("2:255")] },
};

export const readyRefs = {
    purity: [q("5:6"), h("bukhari", "135"), h("muslim", "224")],
    cleanliness: [q("74:4"), h("bukhari", "220"), h("abudawud", "650")],
    covering: [q("7:31"), q("24:31"), h("abudawud", "4114"), h("abudawud", "641")],
    time: [q("4:103"), h("tirmidhi", "149")],
    qibla: [q("2:144"), h("bukhari", "6251")],
    intention: [h("bukhari", "1")],
} satisfies Record<string, TRef[]>;

export const wuduRefs = {
    bismillah: [h("bukhari", "1"), h("tirmidhi", "25")],
    hands: [h("bukhari", "164")],
    mouth: [h("bukhari", "185")],
    nose: [h("bukhari", "185")],
    face: [q("5:6"), h("bukhari", "164")],
    arms: [q("5:6"), h("abudawud", "106")],
    head: [q("5:6"), h("abudawud", "150")],
    ears: [h("tirmidhi", "36"), h("abudawud", "135")],
    feet: [q("5:6"), h("abudawud", "106")],
} satisfies Record<string, TRef[]>;

export const refUrl = (r: TRef) => {
    if (r.source === "quran") {
        const [surah, verses] = r.ref.split(":");
        return `https://quran.com/${surah}/${verses}`;
    }
    return `https://sunnah.com/${r.source}:${r.ref}`;
};
