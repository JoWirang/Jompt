# VectorView — iOS Weekly Dashboard (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens pixel for pixel from a verified specification. You do not guess, add or "improve" anything that is not in the specification.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) that replicates the VectorView iOS weekly dashboard screen as shown in the Mobbin gallery: one portrait phone frame centred on a neutral light grey page, with only the app screen inside. Every UI string is English and must be copied verbatim.

## Rules
- Exact replica, not a redesign. Do not add, remove or "fix" elements.
- Verbatim text: the values below are demo content; keep each value exactly as written.
- Colours: describe them with named or word-level colours (pale mint green, light grey, black); never invent hex codes.
- Fonts: use a generic sans-serif stack (for example `system-ui, sans-serif`); never invent font names.
- No images, no external resources, no preview chrome.
- Do NOT replicate the Mobbin page chrome (header, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tag pills, "Explore similar screens", footer, floating white round button, "See similar" pill).
- Do not invent daily bar values (only the weekly totals are verbatim) and do not change the chart line shapes beyond the described trend direction.
- Every link or button whose destination was not observed gets `data-dead` and goes nowhere.
- Motion: only replicate verified motion. Everything unobserved is marked UNOBSERVED with duration "not recorded"; transition durations in the build are placeholders and must be logged as such in the diff report.
- Honour `prefers-reduced-motion: reduce`.
- Unresolved items in the specification must not be resolved by invention.

---

# Replica Specification

Observed 26 Nov 2026 in a live browser (each Mobbin page loaded twice). Gallery title: "VectorView iOS Weekly Dashboard". Gallery description: "Dashboard displaying nutrition & targets, insights & analytics with weekly tracking." Tags: "Home", "Logging In". One screen only; the bottom navigation is fully visible.

## §1 Status bar
- Left: "9:41" (the time in the capture, not live time).
- Right: cellular signal bars, Wi-Fi icon, battery icon.

## §2 Header
- Title, large, bold, black, left-aligned: "Dashboard".
- Date below it, small, grey, all caps, letter-spaced: "SUNDAY, 25 AUGUST".
- A small green dot at the top right of the header area (meaning not documented).

## §3 Card "Nutrition & Targets"
- White card, softly rounded corners, very faint shadow. Section heading (bold): "Nutrition & Targets".
- Four horizontal rows of small vertical bars: one bar per day plus a "WEEK" summary bar. Row colours: row 1 blue, row 2 orange/red, row 3 yellow, row 4 green. The "WEEK" bar in each row is taller/darker than the daily bars.
- Weekly totals, right-aligned, dark bold, with a smaller grey "of ..." line below:
  - "6690" (with a small flame-like icon) / "of 8784"
  - "403 P" / "of 539"
  - "274 F" / "of 288"
  - "684 C" / "of 988"
- Day labels under the bars, left to right: "M" "T" "W" "T" "F" "S" "S" "WEEK" (small, grey).
- Daily bar heights are not recorded; heights in the build are visual estimates.
- Small centred segmented control on a light grey track: "Consumed" (selected: filled black pill, white text) / "Remaining" (unselected: dark text on white).
- Pagination dots below the card, centred: one dark dot and two pale grey dots.

## §4 Heading "Insights & Analytics"
- Bold section heading: "Insights & Analytics".

## §5 Two insight cards (side by side, on a pale background)
- Left: "Expenditure" (bold, dark), "19 Aug – Now" (small, grey), thin orange line chart trending slightly down then flat.
- Right: "Weight Trend" (bold, dark), "19 Aug – Now" (small, grey), thin purple/blue line chart trending down.
- Exact line shapes are not recorded; draw an estimate following the described trend.

## §6 Search field
- Full-width rounded light grey pill: magnifier icon left, grey placeholder "Search for a food", small barcode/scan icon right.

## §7 Bottom navigation
- White bar, left to right: "Dashboard" (four-square grid icon, active/dark), "Food Log" (small apple-like icon), a large black circular "+" button in the centre raised above the bar (no label), "Strategy" (connected-dots/network icon), "More" (three dots in a circle).
- Dark home indicator centred below the navigation.

## §8 Components and interactions
- Segmented control, insight cards, search field, "+" button and nav items all look tappable; none were tested. All get `data-dead`.
- No toggles, checkboxes or filled forms on this screen.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Chart change when "Remaining" is selected | Tap — segmented control | UNOBSERVED | not recorded |
| 2 | Tap feedback on insight card | Tap — "Expenditure" / "Weight Trend" | UNOBSERVED | not recorded |
| 3 | Tap feedback on search field | Tap — "Search for a food" | UNOBSERVED | not recorded |
| 4 | Tap feedback on centre "+" button | Tap — black "+" in bottom navigation | UNOBSERVED | not recorded |
| 5 | Page change via bottom navigation | Tap — nav item | UNOBSERVED | not recorded |

Documented: 0 motions. Unobserved: 5.

## §9 Not certain
- Daily bar heights, exact chart line shapes, "Remaining" state, insight detail pages, other nav destinations, "+" destination, meaning of the green dot, all durations, exact frame and element sizes.
- Measured CSS from the gallery URL belongs to the Mobbin page chrome (its own font and colour tokens, 150–300ms transitions), not to the app; do not use it in the build.

## Responsive
- Only the phone capture was observed. Keep the portrait phone frame centred and tidy at any viewport width; tablet and desktop layouts of the app are not verified.
