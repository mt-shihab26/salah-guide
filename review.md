# Code review

I reviewed every file in `src/` and the config. Nothing was run or built while reviewing. Tick each item once it's fixed.

## Bugs (wrong behaviour)

- [ ] 1. **Bangla users see a blank sentence in the checklist drawer.** `src/components/elements/checklist.astro` still uses the old "…1, 3, 7, 14 and 30 days…" key, but `en.ts` now has "…14, 30 and 60 days…". `bn[key]` is `undefined`, so the Bangla text is empty, and `astro check` fails. This is the only `t()` key missing from `en.ts`.
- [ ] 2. **Offline, any address with `?…` probably shows the Salah steps page.** Workbox only ignores `utm_` / `fbclid` parameters by default, so `/pray?pray=fajr-fard&step=3`, `?zen=`, `?review` and `?panel=` don't match the cached page and fall back to `/salah` (`astro.config.ts`). Fix: add `ignoreURLParametersMatching: [/./]` to `generateSW`.
- [ ] 3. **The privacy text is wrong.** "Your location stays on this device" (`src/components/screens/times/prayer-times.astro`, three places) isn't true: `lookupName` sends the exact coordinates to BigDataCloud. Round them to about 2 decimals before sending, or change the sentence.
- [ ] 4. **With the compass on, the "N" on the dial stays at the top** (`prayer-times.astro`). Only the arrow rotates, so once the phone turns, the dial shows north in the wrong place. Rotate the dial by `-heading` too.
- [ ] 5. **Closing Review unlocks page scrolling while the checklist drawer is still open.** "Start review" is inside the drawer, and `lockPage(root, false)` (`src/components/elements/review.astro` → `src/lib/overlay.ts`) clears `body.style.overflow` while the drawer and backdrop are still showing.
- [ ] 6. **The checklist button's `aria-label` hides its contents from screen readers** (`src/components/elements/header.astro`). The `0/N` count and "Items due for review" are never read out.
- [ ] 7. **Screen readers repeat the Qibla text every 30 seconds.** `render()` runs every 30 s and rewrites `[data-qibla-deg]`, which is `aria-live` (`prayer-times.astro`). Only update the text when it changes.

## UX gaps

- [ ] 8. **Zen mode has no next / previous buttons** (`src/components/elements/zen.astro`). You can only move with J/K, arrow keys or a swipe, so mouse users can't move at all, and the swipe is easy to miss.
- [ ] 9. **Pray along: Space skips to the next step** (`src/components/screens/pray/pray-along.astro`). It calls `preventDefault`, so you can't scroll a long card (e.g. Durood) with Space.
- [ ] 10. **Pray along: one tap loses your place.** The ✕ button and "Back" on step 1 go straight to the prayer list without asking.
- [ ] 11. **Pray along: After-Salah adhkar has no ending screen.** Finishing the last adhkar goes straight back to the prayer list.
- [ ] 12. **The hero "Continue: …" button doesn't update when you tick an item** (`src/lib/resume.ts`). It only listens for `langchange`, so the label stays the same until you reload or switch language.
- [ ] 13. **"Start learning" never shows if you've only memorized Surahs.** The Salah hero checks `done.size` over every item, so it says "Continue: Takbir" instead.
- [ ] 14. **The mobile sidebar and checklist drawers don't keep focus inside** (`src/layouts/page.astro`). They have no focus trap, no `inert` on the page behind and no `aria-modal`, so Tab moves to the page under the backdrop. Zen and Review use `lockPage` for this; the drawers should too.
- [ ] 15. **Prayer times: "Unknown place" flashes on first use** while the place name is still being looked up. Show "…" instead.
- [ ] 16. **Prayer times: tomorrow's Fajr has no label.** After Isha, the Fajr row quietly shows tomorrow's time under today's date.
- [ ] 17. **Prayer times: "Update location" can be tapped again while it's still working.** It isn't disabled, so it sends repeated requests. A timeout and a denied permission also show the same message.
- [ ] 18. **The compass button gives no feedback.** If permission is denied, or the device has no absolute heading, nothing happens. There's also no way to turn it off.
- [ ] 19. **The "Copy Arabic" tooltip opens the wrong way** (`src/components/elements/recitation.astro`). `data-tip-align="end"` makes it grow to the left, but the button is on the card's left edge, so the tooltip is cut off on phones. A failed copy also shows nothing.

## Small issues

- [ ] 20. Surah cards say "Share this step" (`src/components/elements/share-button.astro`).
- [ ] 21. The shortcuts line in Settings leaves out **Z**, and mentions J/K on `/pray` and `/times`, where they do nothing.
- [ ] 22. The Rakat chart lists Jumu'ah after as "4 Sunnah (+ 2)", but Pray along only offers 4 (`src/data/tables.ts`, `src/data/prayers.ts`).
- [ ] 23. The app's home-screen shortcuts list only Salah Steps and Short Surahs, not Pray along or Prayer times (`astro.config.ts`).
- [ ] 24. Page `<title>`s stay in English when the interface is in Bangla.
