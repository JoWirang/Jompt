# Vespera 48 Run Club — Home Screen Widgets, iOS (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding nothing.

## Goal
Build one self-contained `index.html` that shows a single tall portrait phone screen (about 390px wide, rounded corners) centred on a plain white page: a pale light-grey screen with two bright orange Vespera 48 Run Club "Total Miles" widgets at the top. All UI text is English and must be copied verbatim.

## Rules
- Copy every UI string verbatim; do not change any number.
- There is NO H1 on this screen: "40.53" is a statistic, not a heading. Use a visually hidden page title if needed, but no visible H1.
- Colours in words: pale light-grey screen background; bright orange widgets; black text; very large bold condensed black numerals; thin brownish-grey progress tracks with a short black filled segment; a small white marker dot on the large widget's track.
- Generic system sans-serif stack (a condensed bold sans for the numerals is fine); no web fonts.
- No external resources: no images, `<video>`, `<audio>` or `<iframe>`. Build the widgets and the shield "RUN" logo as CSS/inline SVG.
- Do NOT build: a home indicator, tab bar, navigation bar, back button, search, dock, app icons, date, weather or calendar widgets, run controls, map, charts, lists, profile/settings content, or any button.
- "40.53", "52.05 mi to 1st milestone" and "114.8 mi to Green" are statistics, not durations.
- Exact battery level and exact progress-bar proportions could not be read; do not invent them (keep segments short as described).
- Mobbin gallery labels are not screen content. No motion was observed; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- Tall portrait phone screenshot, plain pale light-grey throughout; two bright orange widgets near the top; the lower two thirds are empty light grey. Top and bottom corners rounded. No home indicator.

## §2 Status bar
- Light-grey background: left "9:41" in black; right cellular signal bars, Wi-Fi fan and a horizontal pill battery icon (filled dark), all black. No notch, no Dynamic Island.

## §3 Widgets
- Large widget: bright orange rounded rectangle, almost full width, near the top. Top left a small label "Total Miles", below it very large, bold, condensed black "40.53". Top right an outline shield-shaped logo containing the word "RUN" above a curved tick mark. Under the number the label "Orange", then a thin horizontal progress track with a short black filled segment at its left end and a small white marker dot along it, and under the track "52.05 mi to 1st milestone".
- Small widget: bright orange square below the large one, on the left, taking about the left half of the width. Same layout: "Total Miles", large bold black "40.53", "Orange", a thin track with a very short black filled segment at its left end, and "114.8 mi to Green". No logo. The right half of this row is empty grey.
- Below both widgets the remaining screen (about the lower two thirds) is completely empty pale light grey.

## §4 Text (reading order, all seen)
- "9:41" — large widget: "Total Miles", "40.53", "RUN", "Orange", "52.05 mi to 1st milestone" — small widget: "Total Miles", "40.53", "Orange", "114.8 mi to Green".

## §5 Forms, prices, testimonials, media
- No inputs or buttons. No prices ("USD" ×0). No testimonials. 0 videos, 0 iframes, 0 `<img>`.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Not verified | not recorded |
| 2 | Large widget "Total Miles" + "40.53" (static) | none | Not verified | not recorded |
| 3 | Shield "RUN" logo + curved tick (static) | none | Not verified | not recorded |
| 4 | Small widget "Total Miles" + "40.53" (static) | none | Not verified | not recorded |
| 5 | Progress tracks on both widgets (static) | none | Not verified | not recorded |
| 6 | "52.05 mi to 1st milestone" + "114.8 mi to Green" (static) | none | Not verified | not recorded |
| 7 | Empty light-grey lower two thirds (static) | none | Not verified | not recorded |
| 8 | Video (none; 0 `<video>` in build) | — | Verified absent | not applicable |
| 9 | prefers-reduced-motion rule (present; nothing animates) | — | Verified | not applicable |
| 10 | Loader (none) | — | Verified absent | not applicable |

The downloaded stylesheet belongs to the Mobbin gallery page, not to this screen, so no screen durations could be measured.

## §12 Notes
- Mobbin gallery chrome (not built): title "Vespera 48 Run Club iOS Widgets Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", "See similar", "Explore similar screens". This screen has no tags on the gallery page.

## Responsive
- Only the portrait phone screen was observed. Keep the frame about 390px wide and centred; shrink to the viewport width on narrower screens.
