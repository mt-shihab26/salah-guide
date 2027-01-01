import type { TL } from "@/lib/i18n";
import type { TRef, TRefNote, TRefSource } from "@/types/content";
import { t } from "@/lib/i18n";

type TStepRefs = {
    refs: TRef[];
    notes?: TRefNote[];
    about?: TL;
};

const q = (ref: string): TRef => ({ source: "quran", ref, verified: true });
const h = (source: Exclude<TRefSource, "quran">, ref: string, grade?: TRef["grade"]): TRef => ({
    grade,
    source,
    ref,
    verified: true,
});

const related = (ref: TRef): TRef => ({ ...ref, related: true });

const rukuSujood = [h("bukhari", "789"), h("muslim", "772"), h("abudawud", "874")];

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
    kawthar: { refs: [q("108:1-3"), q("73:20"), h("bukhari", "776")] },
    ruku: { refs: [h("muslim", "772")] },
    qawma: { refs: [h("bukhari", "789")] },
    "sujood-1": { refs: [h("bukhari", "812"), h("muslim", "772")] },
    jalsa: { refs: [h("abudawud", "874"), h("ibnmajah", "897")] },
    "sujood-2": { refs: [h("muslim", "772")] },
    "fatiha-2": { refs: [q("1:1-7"), h("bukhari", "776")] },
    ikhlas: { refs: [q("112:1-4"), h("bukhari", "776")] },
    "ruku-sujood-2": { refs: rukuSujood },
    "qaida-ula": { refs: [h("bukhari", "831"), h("muslim", "402a"), related(h("muslim", "580a"))] },
    "fatiha-34": { refs: [q("1:1-7"), h("bukhari", "776")] },
    "ruku-sujood-34": { refs: rukuSujood },
    qunut: {
        refs: [h("ibnmajah", "1182", "sahih"), h("nasai", "1699", "sahih"), h("bukhari", "1002")],
        about: t("These references are about when to recite Dua Qunut, not its wording."),
        notes: [
            {
                text: t(
                    "Hanafis recite Dua Qunut in the 3rd rakat of Witr, before Ruku; some other schools recite it after Ruku, or also in Fajr.",
                ),
                verified: false,
            },
        ],
    },
    tashahhud: { refs: [h("bukhari", "831"), h("muslim", "402a"), related(h("muslim", "580a"))] },
    durood: { refs: [h("bukhari", "3370"), h("muslim", "406a")] },
    "dua-masura": { refs: [h("bukhari", "834"), h("muslim", "2705a")] },
    taslim: { refs: [h("abudawud", "996"), h("tirmidhi", "295")] },
    istighfar: { refs: [h("muslim", "591"), h("muslim", "592a")] },
    tasbih: { refs: [h("muslim", "596a"), h("tirmidhi", "3412")] },
    "ayatul-kursi": { refs: [q("2:255")] },
};

export const readyRefs = {
    purity: [q("5:6"), h("bukhari", "135"), h("muslim", "224a")],
    cleanliness: [q("74:4"), h("bukhari", "220"), h("abudawud", "650")],
    covering: [
        q("7:31"),
        q("24:31"),
        h("abudawud", "641"),
        h("abudawud", "4104", "disputed"),
        h("abudawud", "4014"),
        related(h("abudawud", "4114")),
    ],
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
    head: [q("5:6"), related(h("abudawud", "150"))],
    ears: [h("tirmidhi", "36"), h("abudawud", "135")],
    feet: [q("5:6"), h("abudawud", "106")],
} satisfies Record<string, TRef[]>;

export const rakatRefs = {
    fajr: [h("tirmidhi", "415"), h("bukhari", "1182"), h("abudawud", "1267")],
    dhuhr: [h("tirmidhi", "415"), h("bukhari", "1182"), h("bukhari", "1089")],
    asr: [h("tirmidhi", "430", "hasan"), h("muslim", "574a")],
    maghrib: [h("bukhari", "1092"), h("tirmidhi", "415")],
    isha: [h("bukhari", "755"), h("tirmidhi", "415"), h("nasai", "1699", "sahih")],
    jumuah: [
        h("ibnmajah", "1129", "daif"),
        h("nasai", "1420", "sahih"),
        h("muslim", "881a"),
        h("abudawud", "1130", "sahih"),
    ],
} satisfies Record<string, TRef[]>;

export const imamRefs = {
    intention: [h("bukhari", "1")],
    start: [h("bukhari", "734"), q("7:204"), related(h("abudawud", "775"))],
    recitation: [
        q("7:204"),
        h("nasai", "921"),
        h("ibnmajah", "850", "disputed"),
        h("bukhari", "782"),
        related(h("muslim", "398b")),
    ],
    rising: [h("bukhari", "796")],
    rest: [
        h("bukhari", "734"),
        h("ibnmajah", "847", "sahih"),
        h("bukhari", "838"),
        related(h("bukhari", "631")),
    ],
    movement: [h("bukhari", "690"), h("bukhari", "691"), h("muslim", "426a")],
    late: [h("bukhari", "636"), h("muslim", "607b"), related(h("bukhari", "783"))],
    otherSchools: [h("bukhari", "756")],
} satisfies Record<string, TRef[]>;

export const stepImamRefs: Record<string, TRef[]> = {
    niyyah: imamRefs.intention,
    takbir: [h("bukhari", "734")],
    sana: [q("7:204")],
    taawwudh: imamRefs.recitation,
    fatiha: imamRefs.recitation,
    qawma: imamRefs.rising,
    "ruku-sujood-2": imamRefs.rising,
    "ruku-sujood-34": imamRefs.rising,
    taslim: [h("bukhari", "838"), h("muslim", "426a")],
};

export const sahwRefs = {
    missedWajib: [
        h("bukhari", "1224"),
        h("abudawud", "1036", "sahih"),
        h("bukhari", "401"),
        h("abudawud", "1038", "hasan"),
        h("tirmidhi", "395", "disputed"),
    ],
    missedFard: [h("bukhari", "757")],
} satisfies Record<string, TRef[]>;

export const timesRefs = [q("4:103"), h("muslim", "612a"), h("tirmidhi", "149")];

export const homeRef = q("2:43");

export const postureRefs = {
    takbir: { men: [h("muslim", "391b")], women: [related(h("bukhari", "735"))] },
    standing: {
        men: [h("bukhari", "740"), h("abudawud", "756", "daif")],
        women: [h("bukhari", "740"), related(h("abudawud", "759"))],
    },
    ruku: { men: [h("bukhari", "828"), h("abudawud", "731")], women: [] },
    sujood: {
        men: [h("bukhari", "807"), h("bukhari", "822"), h("abudawud", "735", "daif")],
        women: [],
    },
    sitting: {
        men: [h("bukhari", "827"), h("muslim", "498")],
        women: [related(h("abudawud", "731"))],
    },
} satisfies Record<string, { men: TRef[]; women: TRef[] }>;

export const womenRefs = {
    menstruation: [h("bukhari", "321"), h("muslim", "335c"), h("abudawud", "312")],
    samePosture: [h("bukhari", "631")],
} satisfies Record<string, TRef[]>;

export const refUrl = (r: TRef) => {
    if (r.source === "quran") {
        const [surah, verses] = r.ref.split(":");
        return `https://quran.com/${surah}/${verses}`;
    }
    return `https://sunnah.com/${r.source}:${r.ref}`;
};
