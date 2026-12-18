# Lumen Craft 37 — Mobile App Screen: Time List (1:1 Replica Prompt)

## Role
Rebuild one captured mobile app screen — the Lumen Craft 37 "Time" selection list — as a faithful, self-contained single page. This is a screen replica only, not a full app or public website.

## Goal
Show a tall portrait phone frame (390 px wide, rounded corners) centred on a white page, containing the status bar, app header with search, filters row, `Time` heading, summary row, the full list of time rows, the in-capture browser toolbar and the home indicator, in that order.

## Rules
- Build only from this prompt and the companion specification file. Copy text verbatim; do not change times.
- Do not add any time after `8:00 PM`, and no call-to-action, date picker, prices, ratings, photos, maps, tab bar or illustrations.
- The gallery's own labels (title, description, breadcrumb, Save/Copy buttons, tags, "See similar" pill, "Explore similar screens") are not screen content; do not build them.
- No video, audio, image files, external fonts, scripts or network requests. The app logo is a CSS shape; icons are inline SVG.
- Use generic system sans-serif font stacks.
- Support `prefers-reduced-motion` (the screen is static).

---

# Replica Specification

## §1 Identity
Lumen Craft 37 is a travel/booking app. The screen is a list of times for selection. Language: English. Domain shown only as plain text: `lumencraft37.example`. Everything is black text on white, with thin light-grey hairline dividers between list rows and no photos or illustrations inside the screen.

Colours (visual estimates): background `#FFFFFF`; text `#111111` / dark grey `#2B2B2B`; logo and `1 of 1 available` green `#00AA6C`; `See more` link teal green `#00897B`; hairlines `#E6E6E6`; search field `#F2F2F2`; toolbar `#F7F7F7` with grey icons `#8E8E93`.

## §2 Status bar
White background, black text and icons. Left: bold `9:41`. Right: four rising signal bars, Wi-Fi fan, battery outline nearly full. No notch and no camera pill visible — plain white top edge inside rounded phone corners.

## §3 App header
Directly below the status bar. Left: a green round logo mark followed by the dark green/black wordmark `Lumen Craft 37`. Right: a rounded light-grey search field with a magnifier icon on the left, placeholder `Search`, and a microphone icon on the right. The search field is static (no submit).

## §4 Filters row
A left-pointing back chevron, then the bold label `Filters`, with a small funnel glyph at the far right of the row.

## §5 Heading and summary row
- H1 (large, bold, left aligned): `Time`
- Summary row, left to right: bold `1:00 PM`; small green `1 of 1 available` below/next to it; right-aligned teal-green link `See more`.

## §6 Time list
Single-column vertical list, each row left aligned in regular-weight dark text, separated by hairlines, evenly spaced, in exactly this order:
`11:30 AM`, `12:00 PM`, `12:30 PM`, `1:00 PM`, `1:30 PM`, `2:00 PM`, `2:30 PM`, `3:00 PM`, `3:30 PM`, `4:00 PM`, `4:30 PM`, `5:00 PM`, `5:15 PM`, `5:30 PM`, `5:45 PM`, `6:00 PM`, `6:15 PM`, `6:30 PM`, `6:45 PM`, `7:00 PM`, `7:15 PM`, `7:30 PM`, `7:45 PM`, `8:00 PM`.
Steps are 30 minutes, then 15 minutes from 5:00 PM. `1:00 PM` appears twice (summary row and list row). The source note counts 25 rows; the recorded values above are the list to build. The list ends at `8:00 PM`.

## §7 Browser toolbar and home indicator
The captured screenshot itself includes a mobile browser toolbar on a very pale grey/white bar: light-grey `<` (back), `>` (forward), share icon (square with up arrow), circular reload arrow — four small grey icons, evenly spaced. At the very bottom: a white strip with a thick dark-grey home-indicator pill centred.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static text) | Not recorded | Not recorded | Not verified |
| 2 | Header (logo + search field, static) | Not recorded | Not recorded | Not verified |
| 3 | `Filters` row (static) | Not recorded | Not recorded | Not verified |
| 4 | `Time` heading (static) | Not recorded | Not recorded | Not verified |
| 5 | Time list 11:30 AM–8:00 PM (static) | Not recorded | Not recorded | Not verified |
| 6 | Browser toolbar (static) | Not recorded | Not recorded | Not verified |
| 7 | Home indicator (static) | Not recorded | Not recorded | Not verified |
| 8 | No `<video>` in the build | Not applicable | Not applicable | Verified |
| 9 | `prefers-reduced-motion` rule present; nothing animates | Not applicable | Not applicable | Verified |
| 10 | No loader on the screen | Not applicable | Not applicable | Verified |

Counts: verified 3, not verified 7. The gallery page CSS that was downloadable belongs to the gallery, not to this screen, so no screen timings exist. A subtle hover/press tint on rows is acceptable as a local affordance.

## Responsive
The screen exists only as a portrait phone capture. Keep the 390 px frame centred; on viewports narrower than the frame, let the frame fill the width.

## What Does Not Exist
No app tab bar, no Book/Reserve/Done/Confirm/Select buttons, no calendar, no venue name, no price, no rating, no map, no photos, no scroll indicator, no times after 8:00 PM, no cookie banner, loader or modal.

## Build
One self-contained `index.html` with inline CSS (and optional tiny inline JS). Phone frame and every element in CSS/inline SVG. No external URLs, media tags or web fonts.

## Verify
Confirm reading order §2–§7, the exact time sequence ending at `8:00 PM`, `1:00 PM` shown twice, green/teal accents, no gallery chrome, no external requests, and that the frame scales on narrow screens.
