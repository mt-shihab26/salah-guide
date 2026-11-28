import { jalsaDua, qawmaRecs, rukuTasbih, sujoodTasbih } from "@/data/recitations";

export const rukuSujoodTable = [
    { pos: "Ruku", rec: rukuTasbih },
    { pos: "Rising from Ruku", rec: qawmaRecs[0] },
    { pos: "Standing", rec: qawmaRecs[1] },
    { pos: "First Sujood", rec: sujoodTasbih },
    { pos: "Sitting", rec: jalsaDua },
    { pos: "Second Sujood", rec: sujoodTasbih },
];

export const rakatChart = [
    { prayer: "Fajr", before: "2 Sunnah", fard: 2, after: "—" },
    { prayer: "Dhuhr", before: "4 Sunnah", fard: 4, after: "2 Sunnah" },
    { prayer: "Asr", before: "4 Sunnah*", fard: 4, after: "—" },
    { prayer: "Maghrib", before: "—", fard: 3, after: "2 Sunnah" },
    { prayer: "Isha", before: "4 Sunnah*", fard: 4, after: "2 Sunnah + 3 Witr" },
    { prayer: "Jumu'ah", before: "4 Sunnah", fard: 2, after: "4 Sunnah (+ 2)" },
];
