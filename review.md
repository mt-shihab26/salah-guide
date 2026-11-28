# Code review

I reviewed every file in `src/`. Nothing was run or built while reviewing.

Status: all 25 items are fixed (see the "Fix review issues" commits).

## Bugs (wrong behaviour)

1. **The "Copy Arabic" button is out of position.** `[data-tip] { position: relative }` in `src/styles/main.css` is outside any layer, so it beats Tailwind's `absolute` class. The button in `src/components/elements/recitation.astro` falls into the text flow instead of sitting in the top-left corner. Fix: wrap the tooltip CSS in `@layer components`, or use `[data-tip]:not(.absolute)`.
2. **Pray along can get stuck in practice mode.** `/pray` has no Header, so the Practice button and the `P` shortcut don't exist there. If practice mode was on, every recitation is blurred and the only way through is tapping "Tap to reveal" on each one. Settings can't be opened on `/pray` either.
3. **The review "more elsewhere" link can point to the wrong page** (`src/components/elements/review.astro`, `renderDone`). Anywhere except `/surahs` (for example `/times`) it always links to `/surahs`, even when the due items are Salah steps. On those pages "Start review" goes straight to "Review complete" without reviewing anything.
4. **Sharing a step gives a garbled title** (`src/components/elements/share-button.astro`). `h3.textContent` picks up both languages plus the hidden "Step N:" text, giving something like "Step 2: ধাপ ২: TakbirTakbir…". It should use only the visible language.
5. **"Start learning" skips Niyyah** (`src/lib/resume.ts`, `src/components/screens/salah/hero.astro`). Niyyah has no checklist item, so the first resume target is `#takbir`, not step 1.
6. **Updating your location offline erases the place name** (`src/components/screens/times/prayer-times.astro`, `locate`). When the lookup fails, the name is saved as `null` and the page shows "Unknown place".
7. **No "Next" prayer after Isha** (`src/components/screens/times/prayer-times.astro`, `render`). It should be tomorrow's Fajr, with a countdown.
8. **The Qibla arrow can spin a full circle** (`src/components/screens/times/prayer-times.astro`, `turnArrow`). As the compass heading crosses 0°/360°, the CSS transition rotates it all the way round. The angle needs to be kept continuous.
9. **Swiping inside a horizontally scrolling area changes the card.** In Pray along and Zen, scrolling a wide table sideways triggers next/previous (`src/components/screens/pray/pray-along.astro`, `src/components/elements/zen.astro`, `touchend` handlers).
10. **Wrong checklist state on `/pray`.** With no Header, `ids` is empty (`src/components/elements/check-box.astro`), so the hidden checklist drawer would show "Masha'Allah, you memorized every part" at 0/N. Nobody can open that drawer there, but Settings, Checklist and Review are all loaded on that page for nothing.
11. **Type error** (`src/components/elements/settings.astro`, `themeLabels`): `ReturnType<typeof L>` refers to `L`, which doesn't exist. It doesn't break the build, but `astro check` will fail. Use `TL`.
12. **Review intervals text is wrong** (`src/components/elements/checklist.astro`). It says "1, 3, 7, 14 and 30 days", but `INTERVALS` in `src/lib/review.ts` also includes 60.

## Logic and content in Pray along

13. **Sunnah, Nafl and Witr in rakats 3–4 have no extra-Surah step** (`src/data/prayers.ts`, `sequenceFor`). In the Hanafi method an extra Surah is needed there. The `fatiha-34` card shows both the Fard and the Sunnah rule, but the sequence knows which kind of prayer it is. It should add a Surah step for Sunnah and Witr, and hide the line that doesn't apply.
14. **Leftover "where you go next" text.** `cloneCard` removes the branch links, but `ruku-sujood-2` and `ruku-sujood-34` still end with "Where you go next depends on your prayer:" with nothing after it.
15. **Prayer times at high latitudes** (`src/lib/prayer-times.ts`, `angleTime`). `acos` is clamped, so where the 18° angle never happens (above about 48° in summer) it shows plausible but wrong Fajr and Isha times instead of "—". The `NaN` check never fires.
16. **Times use the device's timezone, not the location's** (`src/lib/prayer-times.ts`). This is fine with GPS, but wrong if the device's timezone setting differs from where you are.

## UX and accessibility

17. **Numbers aren't shown in Bangla digits** in several places: Hero stats, Sidebar totals, header `0/N`, checklist counts, the `%` values in Settings, `3×` in the Ruku table, and the coordinates' N/E letters.
18. **English "Start learning" flashes for Bangla users.** It's hard-coded in `src/components/screens/salah/hero.astro` and `src/components/screens/surahs/surahs-hero.astro` until the script runs.
19. **Screen readers re-read whole cards.** `aria-live="polite"` on whole cards (`data-pray-card`, `data-zen-card`) reads the entire card on every step. A short "Step n of N" announcement would be better.
20. **Focus is lost when Pray along finishes.** The Next button it was on gets hidden.
21. **Practice mode doesn't hide the Ruku/Sujood table recitations** (`src/components/elements/ruku-table.astro`). They aren't `[data-rec]`, so they stay visible.
22. **Some tooltips are clipped.** Those inside scrolling containers, like the Sidebar's "Memorized" count, get cut off.
23. **No checklist sync between tabs.** There's no `storage` listener, so two tabs drift apart. The review count also doesn't refresh after midnight.
24. **The iPad install hint never shows** (`src/components/elements/settings.astro`). iPadOS reports itself as a Mac.
25. **The compass ignores screen rotation.** Holding the phone in landscape points the Qibla arrow the wrong way.
