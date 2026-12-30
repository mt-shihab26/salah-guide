# Plan: next ideas

In the order we plan to build them.

## 1. [x] Bangla interface

The recitation text is bilingual, but the buttons and headings are English only. A বাংলা / English switch would suit most readers.

## 2. [x] Works offline, installable on phones

Many people would open it right before or during prayer, sometimes without internet.

## 3. [x] "Pray along" mode

Pick Fajr, Maghrib, Isha and so on, and get a full-screen, one-step-at-a-time guide that skips steps that don't apply (for example, no 3rd and 4th rakat for Fajr). Built on top of the rakat chart.

## 4. [x] Spaced-repetition review

Something like "3 items to review today", which resurfaces memorized items after 1, 3 and 7 days in practice mode.

## 5. [x] Illustrated positions

A simple line drawing of each posture (standing, ruku, sujood, sitting) on its step card.

## 6. Extras

- [x] Prayer times and Qibla direction based on location — its own page (`/times`) with the place name and exact coordinates
- [x] A "Copy Arabic" button
- [x] A share link for a single step

## 7. [x] Zen mode for each card

Open any step or surah card on its own, full screen, with no distractions — so you can focus on reciting and memorizing one thing at a time.

- A "Zen" button on every card (and a keyboard shortcut, e.g. `Z`); `Esc` closes it
- Hides the header, sidebar, banner and other cards; only the card's recitations stay, centred, with larger Arabic text
- Calm background, nothing moving; respects the current display settings (layers, text size, theme) and practice mode
- Next / previous buttons (and `J` / `K`, arrow keys or swipe on phones) to move to the neighbouring card without leaving zen mode
- A "Memorized" tick inside zen mode, synced with the checklist
- Keeps the screen awake while open, so the phone doesn't dim mid-recitation
- The URL updates (e.g. `/salah?zen=sana`) so a zen view can be shared or reopened

## 8. Quran and Hadith references on each step

Show where each step and recitation comes from, so readers can trust it and look it up.

- [x] A small "Source" line on every step card: Quran verses (e.g. Al-Baqarah 2:255) and Hadith (collection, book and number, e.g. Sahih al-Bukhari 834)
- [ ] The grading of each Hadith (Sahih, Hasan, …), taken from a trusted source and set as `grade` in `src/data/refs.ts`
- [x] Each reference links to the original (quran.com, sunnah.com) and opens in a new tab
- [x] A short Bangla and English note where scholars differ (e.g. raising hands, saying Ameen aloud), naming the Hanafi position the guide follows
- [x] Stored in the data files next to each step (`refs: [{ type, source, ref, grade, url }]`) so references are easy to add and review
- [x] Every Quran and Hadith reference checked against quran.com and an open hadith dataset (source, number and wording), and shown on the live site
- [ ] The four "Scholars differ" notes in `src/data/refs.ts`, and whether each hadith fits the Hanafi ruling, checked by a qualified scholar (until then the notes show a "Not verified" badge, removed by setting `verified: true`)

## 9. [ ] Audio for each recitation

A play button on every card, with a slow, repeating mode for learners. Correct pronunciation is the biggest thing missing, and the site already warns that transliteration isn't enough.

- [x] A play button on every recitation that carries on to the next ones until paused, and a listen button that plays a whole card (sources in `docs/audio.md`)
- [x] A player at the bottom of the screen with pause, next and previous, a slower speed (0.75×, 0.5×) and repeat (3× or until stopped)
- [x] A recording of Ameen
- [ ] Every clip listened to and approved by someone who knows the recitations
- [ ] Permission or a licence confirmed for the EveryAyah, Hisn al-Muslim and Small Khadem recordings

## 10. [ ] SEO

Make the site as easy as possible to find in search engines, in both English and Bangla.

- [x] A unique, descriptive `<title>` and meta description on every page
- [x] Canonical URLs, `sitemap.xml` and `robots.txt`
- [x] Open Graph and Twitter card tags with a share image for each page
- [x] Structured data (JSON-LD): `WebSite`, `HowTo` for the Salah steps, `BreadcrumbList`
- [x] Bangla versions crawlable on their own URLs, linked with `hreflang`
- [x] One `h1` per page, logical heading order, descriptive link text and image `alt`
- [x] Main text font of each page preloaded
- [ ] Fast Core Web Vitals (fonts, LCP, layout shift) checked with Lighthouse
