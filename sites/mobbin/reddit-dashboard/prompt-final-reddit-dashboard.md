# ScopeMetrics — iOS community insights dashboard screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single mobile app screen exactly, as one static HTML file, from the specification below.

## Goal
Build one self-contained `index.html`: an iPhone screen replica (390px wide, rounded corners) centred on a plain white/neutral page, showing the ScopeMetrics "Dashboard" insights screen (Mobbin gallery, batch 270, #1346). Screen only — no Mobbin page chrome. All UI text is English and reproduced verbatim as quoted below.

## Rules
- Every quoted string verbatim. The single H1 is the section heading "Days with most visits".
- Build the third tab TRUNCATED as "Team Healt…", exactly as in the source; never write the full word.
- Colours in words: plain white screen; four white stat cards with very light grey borders and rounded corners; all text black or grey; light grey pills.
- Typography: generic system sans-serif stack (system-ui, -apple-system, "Segoe UI", Arial, sans-serif).
- 0 `<video>`, 0 `<img>`, no iframes, no external resources; icons drawn with inline SVG or CSS.
- Controls with no target get `data-dead` and do nothing.
- Do NOT build: a bottom navigation bar, tab bar, home indicator, search bar, any feed or posts, community name, avatar, settings gear, "Create"/"+" button or logo inside the screen.
- Do NOT build Mobbin's own labels (title "ScopeMetrics iOS Dashboard Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Dashboard" and "Date & Time", "See similar", "Explore similar screens").
- No motion was observed; build none. Include a `prefers-reduced-motion: reduce` rule anyway.

---

# Replica Specification

## §1 Screen structure
Tall portrait iPhone screen, plain white. No photo, illustration, avatar or logo. No notch or island visible — the middle of the status bar is plain white.

## §2 Status bar
"9:41" bold black at far left; at far right cellular bars, Wi-Fi fan and battery.

## §3 Header row
Back arrow "←" in a white circular button; light grey rounded pill "Insights" with a small down chevron "⌄"; white / light grey pill "Last 30 days" with "⌄" on the right.

## §4 Tabs
"Activity" (bold black, black underline — selected), "Reports & Removals" (grey), "Team Healt…" (grey, cut off at the right edge of the source image).

## §5 Stat cards (2 × 2 grid)
Each card: small grey label on top, large bold black number, small grey caption below.
- Top left: "Visits" / "0" / "0 avg daily unique visitors"
- Top right: "Members" / "1" / "0 joined and 0 left" (the only non-zero value on the screen)
- Bottom left: "Posts" / "0" / "0 removed"
- Bottom right: "Comments" / "0" / "0 removed"

## §6 Days with most visits
- Heading row: "Days with most visits" (bold black, left) and "All visits ⌄" dropdown (right).
- Five date rows, each with the bold date on the left, a bold "0" at the far right, and below the date a small grey two-line breakdown "Desktop: 0, old ScopeMetrics: 0, mobile web: 0, android: 0, and iOS: 0":
  "Sep 6, 2026", "Sep 5, 2026", "Sep 4, 2026", "Sep 3, 2026", "Sep 2, 2026".
- Plain white space below the last row down to the rounded bottom edge.

## §7 Media, forms, prices
Video 0, iframe 0, `<img>` 0. No forms, no prices, no testimonials. Literal "USD" 0 times.

## §8 Notes
- Terminal check (1 Dec 2026): the downloaded page (453,151 bytes, 5 CSS files, 216,117 characters) belongs to the Mobbin gallery, not to the screen; its values (own font, ease / ease-out / ease-in-out, slide .3s, shimmer 2.5s, pulse 1.5s, spinner .8s) do not apply to §8A.
- An earlier misread layout (large "Insights", "Last 28 Days", "Total Views / Total Upvotes" cards) is NOT on the verified screen and is not built.
- The "Sep 2, 2026" breakdown was partly covered by the gallery's floating "See similar" pill; it reads the same as the four rows above and is built in full.
- The dimming overlay seen while scrolling the gallery is a gallery effect; build the screen with crisp colours.
- The stat numbers are statistics, not durations.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | none | NOT VERIFIED | not recorded |
| 2 | Header row "Insights" / "Last 30 days" (static) | none | NOT VERIFIED | not recorded |
| 3 | Tab row "Activity" / "Reports & Removals" / "Team Healt…" (static; truncated in source) | none | NOT VERIFIED | not recorded |
| 4 | Stat-card grid "Visits" / "Members" / "Posts" / "Comments" (static) | none | NOT VERIFIED | not recorded |
| 5 | Heading "Days with most visits" + "All visits" dropdown (static) | none | NOT VERIFIED | not recorded |
| 6 | Five date rows with platform breakdown (static) | none | NOT VERIFIED | not recorded |
| 7 | Screen-to-screen transition (single screen; not observed) | navigation | NOT VERIFIED | not recorded |
| 8 | 0 `<video>` in the build (no video on screen) | — | VERIFIED | not applicable |
| 9 | `prefers-reduced-motion` rule present (nothing to reduce) | — | VERIFIED | not applicable |
| 10 | Loader (no loader on screen) | — | VERIFIED | not applicable |

Counts: verified 3, not verified 7.

## Responsive
The phone frame stays 390px wide and centred; on viewports narrower than the frame it scales to the viewport width.
