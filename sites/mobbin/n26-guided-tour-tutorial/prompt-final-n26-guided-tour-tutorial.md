# Harbor Craft 10 — iOS Investments onboarding checklist screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding nothing that was not observed.

## Goal
Build one self-contained `index.html` that shows the Harbor Craft 10 iOS "Investments" screen (Mobbin tag "Guided Tour & Tutorial") inside a rounded iPhone-style frame (about 390px wide) centred on a plain white page. All UI text is English and must be copied verbatim.

## Rules
- Build only this one screen; no full app, no public homepage, no Mobbin gallery chrome (title, breadcrumb "Explore / Mobile / Screens", "Save"/"Copy", "See similar", "Explore similar screens").
- Copy every string verbatim; do not change numbers; do not invent content.
- Colours in words: white background; very light grey search field; white "Get started" card with light-grey border; dark teal/green "Let’s go!" button with white text; teal active tab. Use a generic system sans-serif stack.
- No images, video, audio, iframes or external resources; draw icons and the fund card graphic with CSS or inline SVG.
- The third tile is built clipped exactly ("Crea" / "Inves"); the "Mindful" fund card is built sliced by the top of the tab bar. Never complete truncated text.
- Do not build any guided-tour overlay, coach-mark arrow, spotlight ring, step dots, "Skip" or dismiss control — none exists on this screen.
- No home indicator (none on the screen).
- Links and buttons with no destination are marked `data-dead` and do nothing.
- All motion is unobserved; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
Flat iOS screenshot with rounded corners on a white page; white phone background; the image ends just below the bottom navigation labels with rounded corners.

## §2 Status bar
Left "9:41" in black, no leading zero. Right: cellular bars, Wi-Fi symbol, black battery nearly full. No location arrow, no notch, no Dynamic Island.

## §3 App header
H1 "Investments" on the left; on the right a gear/settings icon, a "?" help icon with a small teal dot, and a plain light-grey circular avatar with no text.

## §4 Search field
Placeholder "Search by name, ticker, or ISIN" with a magnifier icon (no submit button).

## §5 "Get started" checklist
- Item 1 "Update personal information" (filled teal marker with white centre), sub-text "This should only take 1 minute.", teal button "Let’s go!".
- Item 2 "Explore our ready-made funds" (light-grey outline marker).
- Item 3 "Celebrate your first investment" (light-grey outline marker).

## §6 "How would you like to start?"
- Tile 1 "Search" / "4000+ assets" (icon in a pale green-grey circle).
- Tile 2 "Create watchlist" / "Track your favorites" (icon in a pale cream/beige circle).
- Tile 3 clipped at the right edge — only "Crea" / "Inves" are readable.

## §7 "Funds managed by experts"
Body (two lines): "Pick one of three ready-made funds and let trusted experts manage your investments for you." Fund card "Mindful" sliced by the top of the tab bar — only the top of the word shows.

## §8 Tab bar
"Home" / "Finances" / "Investments" (active, teal) / "Benefits" / "Cards".

## §9 Forms, prices, testimonials
Only the search field. No prices ("1 minute", "4000+ assets" are content figures). No testimonials. "USD" appears 0 times.

## §10 Notes
- No guided-tour overlay exists even though the Mobbin tag says "Guided Tour & Tutorial"; this is the Investments onboarding checklist.
- The Mobbin carousel held 15 cards (not 18); no extra cards were invented. Opening the raw source image failed (DNS on the image host).
- The "See similar" pill and a cursor partly covered the tab bar in some crops — viewport effects, not part of the screen.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Not verified | not recorded |
| 2 | "Investments" heading + header icons (static) | none | Not verified | not recorded |
| 3 | Search field (static) | none | Not verified | not recorded |
| 4 | "Get started" section + "Let’s go!" button (static) | none | Not verified | not recorded |
| 5 | "How would you like to start?" tiles (static) | none | Not verified | not recorded |
| 6 | "Funds managed by experts" + "Mindful" card (static) | none | Not verified | not recorded |
| 7 | Tab bar (static) | none | Not verified | not recorded |
| 8 | Video (0 in build; none on screen) | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule present | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
Observed only as one portrait phone screen. Keep the ~390px phone frame centred; on narrower viewports let it fill the width. The tile row overflows the right edge as in the source.
