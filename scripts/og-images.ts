import type { TKey } from "@/i18n/en";

import { mkdirSync, writeFileSync } from "fs";

import { tmpdir } from "os";

import { join } from "path";

import { bn } from "@/i18n/bn";

const pages: { id: string; title: TKey; sub: TKey }[] = [
    { id: "home", title: "Salah Guide", sub: "Learn to pray, one step at a time" },
    { id: "salah", title: "Salah Steps", sub: "Every recitation of Salah, step by step" },
    { id: "surahs", title: "Short Surahs", sub: "Surahs to recite after Al-Fatihah" },
    {
        id: "times",
        title: "Prayer times & Qibla",
        sub: "Today's times and the Qibla, for where you are",
    },
    { id: "pray", title: "Pray along", sub: "Which prayer are you praying?" },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const svg = (title: string, sub: string, brand: string, font: string) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d6b52"/>
      <stop offset="1" stop-color="#083d31"/>
    </linearGradient>
    <radialGradient id="glow" cx="1" cy="0" r="0.6">
      <stop offset="0" stop-color="#f5c542" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#f5c542" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M0 .5H40M.5 0V40" fill="none" stroke="#fff" stroke-opacity="0.08"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(80 80)">
    <rect width="72" height="72" fill="#009966"/>
    <path d="M21.4 57.4V34.9C21.4 25.9 28.1 19.7 36 12.4C43.9 19.7 50.6 25.9 50.6 34.9V57.4Z" fill="none" stroke="#ecfdf5" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M38.8 30.4a7.3 7.3 0 1 0 0 14.6a9 9 0 0 1 0-14.6Z" fill="#ecfdf5"/>
    <text x="96" y="48" font-family="${font}" font-size="34" font-weight="600" fill="#ffffff" fill-opacity="0.9">${esc(brand)}</text>
  </g>
  <rect x="80" y="300" width="96" height="6" fill="#f5c542"/>
  <text x="80" y="400" font-family="${font}" font-size="88" font-weight="700" fill="#ffffff">${esc(title)}</text>
  <text x="80" y="470" font-family="${font}" font-size="36" fill="#ffffff" fill-opacity="0.8">${esc(sub)}</text>
</svg>`;

if (!Bun.which("rsvg-convert")) {
    console.warn("rsvg-convert not found; keeping the committed images in public/og.");
    process.exit(0);
}

const dir = join(tmpdir(), "salah-og");
mkdirSync(dir, { recursive: true });
const outDir = "public/og";
mkdirSync(outDir, { recursive: true });
for (const p of pages) {
    for (const lang of ["en", "bn"] as const) {
        const pick = (k: TKey) => (lang === "bn" ? bn[k] : k);
        const font = lang === "bn" ? "Noto Sans Bengali, Noto Sans" : "Noto Sans";
        const src = join(dir, `${p.id}-${lang}.svg`);
        writeFileSync(src, svg(pick(p.title), pick(p.sub), pick("Salah Guide"), font));
        const out = join(outDir, `${p.id}-${lang}.png`);
        const res = Bun.spawnSync(["rsvg-convert", "-w", "1200", "-h", "630", "-o", out, src]);
        if (res.exitCode !== 0) throw new Error(res.stderr.toString());
        console.log(out);
    }
}
