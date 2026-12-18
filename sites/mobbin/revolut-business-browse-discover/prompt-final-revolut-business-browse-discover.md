# Solstice Works 61 Business — iOS "Rewards" browse & discover screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single mobile app screen pixel-for-pixel as a static web page.

## Goal
Build one self-contained index.html showing the Solstice Works 61 Business iOS "Rewards" browse & discover screen inside an iPhone-sized frame (390px wide, rounded corners) centred on a white page. All English UI text must appear verbatim.

## Rules
- Only the screen content is built; Mobbin page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tags, the "See similar" pill, "Explore similar screens") is NOT built.
- No external resources of any kind: no fonts, images, scripts or stylesheets from the network. Use a generic system sans-serif stack (system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif).
- 0 `<video>`, 0 `<img>`, 0 `<iframe>`; all pictures, logos and icons are drawn with CSS shapes or inline SVG.
- Buttons and links with no real target carry `data-dead` and do nothing.
- Colours below are estimated from the screenshot, not measured from source files.
- No screen motion was observed; every animation in §8A is marked unverified. Include a `prefers-reduced-motion` rule.
- Source inspection note: the downloaded CSS (5 files) belongs to the Mobbin page, not to this screen (font "saans", Mobbin animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spinner .8s); none of it is used for this screen.
- The whale illustration and the Trending icons are CSS panels.
- Prices and percentages are statistic text, NOT durations.
- Build exactly truncated: the "Operation" chip at the right edge, the banner subtitle with its ellipsis, the third Trending row cut through the middle, and a sliver of a second carousel card (empty panel, content unreadable).
- Do NOT build a tab bar, bottom navigation, home indicator, profile, notifications or settings icons.

---

# Replica Specification

## §1 Screen structure
- Tall portrait screenshot, edge-to-edge, rounded corners, no device bezel. Top part (status bar, back button, "Rewards", search field, filter chips) is black; the hero banner card is pale/light blue; the lower "Trending" area is medium grey, with the rows on a slightly lighter rounded grey panel.

## §2 Status bar
- "9:41" in white at the left (with a colon). Right: cellular bars (four rising), Wi-Fi fan, horizontal battery (white outline, filled), no percentage. No notch, no Dynamic Island.

## §3 Header
- Back button: dark grey circle at top left with a white left-pointing arrow.
- H1: "Rewards" — large, bold, white, left-aligned.
- Search field: dark rounded pill with a magnifying glass on the left and light grey placeholder "Search rewards".
- Horizontally scrolling filter chips: "All" (white pill, black text, selected); "Finance · 1" (dark grey pill, light text, middle dot between word and number); "Marketing · 6" (same style); a fourth chip cut off at the right edge reading "Operation".

## §4 Hero banner carousel
- Large rounded rectangle, pale blue with soft white/pale-blue wave shapes and a small fish silhouette on the left. A large dark blue whale illustration dominates (white belly, one small round eye, tail raised to the right).
- Bold white text stacked at bottom left, two lines: "Driftcloud by" / "Orvane". Below, smaller white text: "Sign up for Driftcloud and receive U..." (truncated with an ellipsis).
- A sliver of a second pale/beige card at the right edge, content unreadable.

## §5 Trending
- Section heading "Trending" — white/light grey, smaller than "Rewards", on medium grey.
- Row 1: white circular icon on the left (faint logo, unreadable), "Nimbus Workspace" bold white, "Discount · 25%" lighter grey below.
- Row 2: white circular icon, "Nimbus Ads Credits" bold white, "Credit · SGD 600" lighter grey below.
- Row 3: only the top of the row is visible at the bottom edge — the top of a white circular icon and the upper half of "Driftcloud by Orvane"; its subtitle is not visible.

## §6 Text in reading order
- "9:41", "Rewards", "Search rewards", "All", "Finance · 1", "Marketing · 6", "Operation" (cut off), "Driftcloud by" / "Orvane", "Sign up for Driftcloud and receive U...", "Trending", "Nimbus Workspace", "Discount · 25%", "Nimbus Ads Credits", "Credit · SGD 600", "Driftcloud by Orvane" (upper half only).
- The only form is the search field. No testimonials. Literal "USD" appears 0 times.

## §7 Notes
- Mobbin page title: "Solstice Works 61 Business iOS Browse & Discover Screen"; tags "Browse & Discover", "Banner", "Carousel" — not built.
- The small logos inside the two white Trending icons are unreadable; build them as empty white circles.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Unverified | not recorded |
| 2 | Back button + H1 "Rewards" (static) | none | Unverified | not recorded |
| 3 | Search field + filter chips (static; horizontal scroll not observed) | none | Unverified | not recorded |
| 4 | Whale hero banner "Driftcloud by / Orvane" (static; carousel motion not observed) | none | Unverified | not recorded |
| 5 | "Trending" heading + "Nimbus Workspace" row (static) | none | Unverified | not recorded |
| 6 | "Nimbus Ads Credits" row (static) | none | Unverified | not recorded |
| 7 | Cut-off third Trending row (static) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML (no video on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule in the replica (present; no animation to reduce) | n/a | Verified | n/a |
| 10 | Loader (no loader on screen) | n/a | Verified | n/a |

§8A counts: V=3, B=7, X=0.

## Responsive
- The phone frame is 390px wide with rounded corners, centred on a neutral page; below 430px viewport width the frame fills the width and drops its outer shadow and radius.
