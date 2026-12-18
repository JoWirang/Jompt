# Bramble & Oak Collective — Book Publisher E-commerce (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds editorial storefronts exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the Bramble & Oak Collective homepage, a fictional book publisher and online bookstore whose catalogue is browsed on an interactive 3D bookshelf. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Book pages, FAQ and cart exist on the real site but are only stubs here.

## Rules
- Copy every text string verbatim: same case, punctuation and numbers ("Cart (0)" stays "Cart (0)", "21" books stays 21). No prices were recorded: do not invent any.
- Add nothing: no extra sections, buttons, popups, cookie banner, newsletter, badges or eyebrow labels. No preloader.
- Keep the interaction model: the shelf is a slowly panning scene where a selected book tilts and moves forward; the title marquee keeps running; the Multimedia tabs swap the grid in place.
- Serif type is elegant, regular to medium weight, never bold. Use generic font stacks only.
- Replace all photos and book covers with CSS-drawn spines and covers in the recorded colour moods.
- Colours are visual estimates, not stylesheet values. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Bramble & Oak Collective" (brambleoakcollective.example). Type: e-commerce, book publisher / online bookstore, multi-page (home, /book/<slug>, /faq, /cart). Light theme with a day-part theme switcher. Palette: warm off-white page ~#F7F2E9, peach-to-pink sky inside the shelf scene ~#F6C9A8 → #F2A9B8, muted spines (olive ~#6B6B3A, mustard ~#C9A227, deep blue ~#2E4A6B, burgundy ~#7A2E3A, grey ~#8A8A8A, taupe ~#A89B8C), near-black text ~#1A1A1A. Type: large elegant serif for titles and headings, italic serif in the marquee, small monospace for bracketed labels. "+ Book details" and "+ Open book" are rounded pills.

## §2 Header (one row, three zones)
Left: wordmark "Bramble & Oak Collective" and link "Cart (0)" (→ /cart). Centre: country selector "United States (ID)". Right: link "Library" (opens the Library overlay) and theme switcher "Theme: Morning / Noon / Night" with Morning selected. No other nav, search or account icon.

## §3 Hero — interactive 3D bookshelf
Full-width, slowly panning shelf of 21 standing books (a listbox of 21 items). Recorded titles: "The Craft of Patient Invention", "The Roots of Good Work", "Upkeep of All Things", "The Quiet Ledger Almanac", "The Making of Lantern Run, 1985–1993". The other 16 titles were not recorded: render them as untitled spines. A marquee of book titles runs across the top of the scene. Bracketed label "[ ALL BOOKS ]". Bottom strip: "OPEN BOOK [+] VIEW DETAILS [+]". The front book is "The Craft of Patient Invention". Clicking a spine (e.g. "The Quiet Ledger Almanac") slides the whole shelf left, the counter becomes "13 of 21", the bottom label shows the title in capitals and the page ground shifts from dark olive to a dark navy/gold. No sentence headline, subtext or other CTA.

## §4 Book detail overlay
Selecting a book shows its cover large and diagonal (observed for "Wanderer Letters") with pill buttons "+ Book details" (→ /book/<slug>, e.g. /book/the-craft-of-patient-invention) and "+ Open book". Hovering a book reveals these controls.

## §5 Multimedia
Section title "Multimedia" with tabs "Films", "Digital", "Podcasts" that change the grid of cards (documentary films by the collective, digital pieces, podcasts). Card titles and counts were not recorded; use neutral placeholder cards without invented titles.

## §6 Featured detail
Bracketed label "[ NEW & FEATURED ]" and the highlighted book "Unspoken". Its description was not recorded.

## §7 Footer and Library overlay
Footer: email field "Get Updates", link "Library", links About / Press / Contact and the note "Published by Bramble & Oak Collective". Keyboard shortcuts: "B" bookshelf, "M" multimedia, "Esc" home. Library overlay: full-screen catalogue of books, films and podcasts; audiobook entries carry "Play" buttons. No address, phone, social links or copyright year.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Shelf pan | auto | Camera drifts slowly along the 21 books |
| 2 | Book select | click | Book tilts and moves forward; cover shown large and diagonal |
| 3 | Title marquee | auto | Italic titles drift across the top of the scene |
| 4 | Pill reveal | hover | "+ Book details" / "+ Open book" appear on hover |
| 5 | Theme switch | click | Morning / Noon / Night change the sky and lighting |
| 6 | Spine click | click | Shelf slides, counter and bottom label update, ground colour changes |
| 7 | Tabs | click | Multimedia grid swaps between Films / Digital / Podcasts |
| 8 | Library | click | Full-screen overlay opens from the header |
Durations and easings were not measured: choose calm values.

## Responsive
Observed on desktop only. Keep three header zones on wide screens; under 800px stack the header and let the shelf scroll horizontally. No hamburger was observed.

## What Does Not Exist
No preloader, hero headline, cookie banner, popup, account/login, prices, pagination, language switcher or dark/light toggle (only the day-part switcher). No address, phone or social links in the footer.

## Build
Single `index.html`, inline CSS and JS. Spines and covers drawn with CSS gradients. Overlays toggled with JS; Esc closes them. Shortcuts B / M / Esc scroll to the shelf, multimedia and top.

## Verify
- All copy above appears verbatim; no invented prices or titles.
- Marquee runs, shelf pans, spine click updates "13 of 21" style counter.
- Tabs swap the grid; Library overlay opens and closes.
- No external requests; motion stops under `prefers-reduced-motion`.
