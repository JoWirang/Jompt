# Vespera 94 — iOS investing app homepage feed screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single mobile app screen exactly, as one static HTML file, from the specification below.

## Goal
Build one self-contained `index.html`: an iPhone screen replica (390px wide, rounded corners) centred on a plain white/neutral page, showing the Vespera 94 "Homepage Feed" screen (Mobbin gallery, batch 269, #1342). Screen only — no Mobbin page chrome. All UI text is English and reproduced verbatim as quoted below.

## Rules
- Every quoted string verbatim. The single H1 is "Build your personalized feed"; the "Vespera 94" wordmark in the top nav is not the H1.
- Colours in words: white / very light grey screen; black bold headings; grey secondary text; pale blue-grey onboarding card; light blue pill button with blue text; lime / yellow-green sparkle circle; blue verified badges, hashtags and active tab; a red "?".
- Typography: generic system sans-serif stack (system-ui, -apple-system, "Segoe UI", Arial, sans-serif).
- 0 `<video>`, 0 `<img>`, no iframes, no external resources. Avatars and icons are drawn with CSS shapes or inline SVG (the photo avatar becomes a CSS placeholder circle).
- Controls with no target get `data-dead` and do nothing.
- Build the poll row TRUNCATED as in the source: only the top of "Yes" and "56%" is visible, cut off by the tab bar. Do not guess a second option, percentage or vote total.
- Write "$" in "$100k" and "$BTC" as is (no literal "USD").
- Do NOT build Mobbin's own labels (title "Vespera 94 iOS Homepage Feed", description, breadcrumb "Explore › Mobile › Screens", "Save"/"Copy", tags, "See similar", "Explore similar screens") or the dark charcoal watermark strip under the phone.
- No motion was observed; build none. Include a `prefers-reduced-motion: reduce` rule anyway.
- No like/reply counts under the posts; nothing below the poll.

---

# Replica Specification

## §1 Screen structure
Tall portrait iPhone screen, white / very light grey background. Top to bottom: status bar, top nav, filter-chip row, onboarding card, two posts (Alpha, Ethan), bottom tab bar with five items, home indicator.

## §2 Status bar
"9:41" at far left, black on white; at far right three icons: cellular signal, Wi-Fi (fan), battery (almost full, filled black). No carrier name, no date.

## §3 Top navigation bar
One row: at far left a small hamburger icon (three horizontal lines) inside a very light grey circle; right of it the bold black word "Vespera 94"; at far right three small circles: a black heart in a light grey circle; a lime / yellow-green circle with a black sparkle / star; a magnifying-glass (search) icon in a light grey circle.

## §4 Filter chips
Small pills in a horizontal row: "Trending" (bold black text, light border — selected); "Alpha", "News", "Following", "Saved" (regular dark blue-grey text on white with light grey border).

## §5 Onboarding card
Large pale blue-grey rounded card filling most of the width:
- H1, large bold black: "Build your personalized feed"
- Body, two lines: "Follow companies, people and themes. We'll show you activity from things you care about."
- Small light blue pill with blue text: "Get Started ›" (the words followed by a right chevron).

## §6 Post 1 — Alpha
- Avatar: lime circle with a small black sparkle, overlapped at bottom right by a small blue circle with a white "+".
- Header: "Alpha" bold black, small blue verified tick, "@vespera94" grey, grey dot, "1h" grey — full line "Alpha @vespera94 • 1h".
- Body: "US retail sales rose 0.4% in Sept 2024, surpassing forecasts, driven by e-commerce. Jobless claims fell by 19,000, signaling economic strength. Important data ahead of Fed's next meeting. #AI" — the final "#AI" in blue.
- Action row: three grey icons spread across: comment bubble (left), heart outline (centre), share arrow (right). No counts.
- Then a thin light grey full-width divider.

## §7 Post 2 — Ethan
- Small line above the name: pin icon + "Pinned by Vespera 94" in small grey text.
- Avatar: round photo placeholder (man with glasses, green outdoor background) with the same blue "+" circle.
- Header: "Ethan" bold, blue tick, "@vespera94" grey, dot, "03/05/24" grey — full line "Ethan @vespera94 • 03/05/24".
- Body: "Will Bitcoin cross $100k by the end of this year ?" — a space before the question mark, and the "?" is red.
- Second paragraph: "Year-to-date the cryptocurrency is up 62%".
- Blue tag line: "#crypto #strawpoll #bitcoin $BTC".
- Poll option row in a very pale blue-grey rounded rectangle: only the top of "Yes" (left) and "56%" (right) is visible; the row is cut off by the tab bar.

## §8 Bottom tab bar and home indicator
White bar pinned to the bottom, five evenly spaced items with grey icons and grey labels: "Portfolio" (chart icon), "Markets" (globe), "Trade" (two opposite arrows), "Inbox" (tray), "Feed" (blue icon of three horizontal lines with the middle one shorter, blue label — active tab). Below it a short thick black home indicator bar, centred.

## §9 Media, forms, prices
- Video 0, iframe 0, `<img>` 0. No forms, no prices, no testimonials. Literal "USD" 0 times.

## §10 Notes
- Terminal check (1 Dec 2026): the downloaded page (487,245 bytes, 5 CSS files, 216,117 characters) belongs to the Mobbin gallery, not to the screen, so none of its values (its own font, ease / ease-out / ease-in-out, slide .3s, shimmer 2.5s, pulse 1.5s, spinner .8s) apply to §8A.
- While scrolling the gallery, a white "See similar" pill and a dimming overlay covered the phone image — gallery effects, not screen content.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | none | NOT VERIFIED | not recorded |
| 2 | Top nav "Vespera 94" + header icons (static) | none | NOT VERIFIED | not recorded |
| 3 | Filter-chip row (static) | none | NOT VERIFIED | not recorded |
| 4 | Card "Build your personalized feed" (static) | none | NOT VERIFIED | not recorded |
| 5 | Alpha post + Ethan post (static) | none | NOT VERIFIED | not recorded |
| 6 | Bottom tab bar + home indicator (static) | none | NOT VERIFIED | not recorded |
| 7 | Screen-to-screen transition (single screen; not observed) | navigation | NOT VERIFIED | not recorded |
| 8 | 0 `<video>` in the build (no video on screen) | — | VERIFIED | not applicable |
| 9 | `prefers-reduced-motion` rule present (nothing to reduce) | — | VERIFIED | not applicable |
| 10 | Loader (no loader on screen) | — | VERIFIED | not applicable |

Counts: verified 3, not verified 7.

## Responsive
The phone frame stays 390px wide and centred; on viewports narrower than the frame it scales to the viewport width. The page around it stays plain.
