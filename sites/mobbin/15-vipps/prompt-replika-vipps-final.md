# GridRunner North — Mobile payments app home screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one mobile app screen of GridRunner North exactly 1:1: layout, copy, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the GridRunner North "Home Page" screen (peer-to-peer payments app, captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained portrait HTML page at phone width (~390 px), without a phone frame. Replicate the English app capture, not the brand's Norwegian-language website.

## Rules
- Copy text verbatim, including the original "sorry wrong person · Today".
- Do not change numbers: "09:41", "1 €".
- Greyed-out values (the amount under "RR", the name in the first "Latest" row) stay as grey bars; do not invent them.
- Two bottom-bar labels are hidden in the capture; leave them unlabelled, do not guess.
- Add nothing: no app header, extra sections, popups, cookie banners or badges.
- Replace the "Birthday" photo with a gradient stand-in.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
GridRunner North — mobile Home Page. Gallery description: "Homepage displaying recent activities, split amount options, and a wish list section." Screen language English; static snapshot; no video, audio, maps or 3D.

## §2 Palette and Type
White #FFFFFF; ink #111111; secondary grey #8A8A8A; "RR" circle pale peach #FDE9DC with orange letters #F26A1B; split circle pale lavender #E9E7F2 with dark purple icon #4B2E83; bottom bar orange #FF5B24 with white icons; purple labels #6A3FA0 ("Add wish", "Wish lists"); "1 €" pill #F0F0F0; greyed-out bars #D9D9D9; "TOV" logo blue cross #2B5EA7. One clean rounded system sans-serif; small bold black section headings; bold "RR" and "TOV"; small grey sub-text. Large radii, full circles, wide pills.

## §3 Status Bar
"09:41" top left.

## §4 Now
Heading "Now". Two large circles side by side. Left: pale peach circle with bold orange "RR"; below it a greyed-out amount bar and small grey "owes you". Right: pale lavender circle with a dark purple Y-shaped split icon; below it "Split an amount".

## §5 Latest
Heading "Latest". One white card with two rows, each ending with a chevron (>). Row 1: small "RR" avatar, greyed-out name, "sorry wrong person · Today", chevron. Row 2: "TOV" logo (text + blue cross), "TOV", "Paid · Today", grey pill "1 €", chevron.

## §6 Wish list
Heading "Wish list". Horizontal row of three tiles, the third cut off at the right edge: "Add wish" (purple star + purple label), "Wish lists" (purple gift + purple label), photo card "Birthday" (gradient stand-in, label "Birthday").

## §7 Bottom Action Bar
Wide orange pill with four icons: up arrow "Send"; down arrow (label hidden); scan frame (label hidden); QR grid "Show QR".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Wish list carousel | swipe | Horizontal row, third tile cut off | Not verified |
| 2 | Row chevrons | tap | Static | Not verified |
| 3 | Split an amount | tap | Static | Not verified |
| 4 | Bottom bar actions | tap | Static | Not verified |
| 5 | Load animation | load | None observed | Not observed |
| 6 | Hover | hover | Not applicable on touch | Not observed |
Source was a single static capture: build no animation from this table beyond a plain horizontal scroll on the wish list.

## Responsive
Observed only as one mobile portrait screen. Build phone width only.

## What Does Not Exist
No app header or web navigation; no balances or full transaction history; no forms, keypad or payment flow; no popups, modals or cookie banners; no video, audio or maps; no loader.

## Build
One self-contained HTML file (inline CSS and JS), portrait phone width, white background, single column, orange pill action bar fixed at the bottom. Icons as inline SVG. System fonts only, no external requests.

## Verify
Compare replica and capture side by side. Report: No. | Screen | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased text or changed numbers; small spacing and colour details.
