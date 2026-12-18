# Halcyon Co 50 — iOS welcome / onboarding screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one mobile app screen from the Mobbin gallery as a pixel-faithful static replica.

## Goal
Build one self-contained index.html that shows the Halcyon Co 50 iOS welcome screen ("Over 7 million people bank with Halcyon Co 50") inside a 390px phone frame with rounded corners, centred on a white page. All UI text must be used verbatim, in English.

## Rules
- One page only: the phone screen. Do not build any Mobbin page chrome (title "Halcyon Co 50 iOS Halcyon Co 50 screen", breadcrumb "Explore / Mobile / Screens", subheading "Halcyon Co 50 screen with onboarding illustrations and two CTA buttons.", "Save"/"Copy" buttons, tags "Halcyon Co 50 & Get Started", "Illustration", "Button", "Creating Account", "Logging In", "Logging Out", "Onboarding", the "See similar" pill, or "Explore similar screens").
- Background: a very pale mint green / pale green-white across the whole screen, slightly lighter towards the bottom. Heading text bold black. Primary button calm steel blue with white text; secondary action pale blue-grey text.
- Fonts: use a generic system sans-serif stack (system-ui, -apple-system, sans-serif).
- No images, no video, no audio, no iframes, no external resources. The card, loop, sparkles and badges are drawn with CSS or inline SVG.
- Build the red card cropped by the left screen edge (the crop is part of the source design).
- Build the home indicator (it is present on screen).
- Do not build a tab bar, navigation bar, back button, close (X) button, search field, top logo, avatar, balance, menu, settings icon or keyboard.
- Links and buttons with no observed target get `data-dead` and do nothing.
- No motion was observed; every animation row in §8A is unverified. Include a prefers-reduced-motion rule anyway.

---

# Replica Specification

## §1 Screen structure
- The iOS screenshot shown as a flat full-screen image with rounded top and bottom corners on Mobbin's white card. Pale mint background as described above.

## §2 Header and footer
- Status bar: left, black time "9:41" (with a colon). Right, black: cellular signal bars, Wi-Fi fan icon, outlined battery icon (looks full/nearly full). No notch and no Dynamic Island (confirmed on a 2x crop).
- Home indicator: present — a short dark-grey horizontal pill, centred near the very bottom, below "I already have an account".

## §3 Screen parts (reading order)
1. Status bar as above.
2. Heading below the status bar, bold black, left-aligned, two lines: "Over 7 million people" / "bank with Halcyon Co 50". No other heading or body text above the illustration.
3. Illustration, centred below the heading, with a large empty pale area between heading and card:
   - A large coral-red / red-orange bank card, tilted diagonally (top edge slopes down to the right, bottom edge slopes up to the right), covering the lower-left to centre of the illustration area and running past the left screen edge.
   - On the card, in small white lowercase-style letters following the tilt: "Halcyon Co 50".
   - A small sliver of a silver/grey card chip visible at the far left edge, on the red card.
   - Bottom-right corner of the card: a Circlepay overlapping-circles mark — a red circle overlapping a yellow-orange circle.
   - Behind / right of the card: a thin pale-pink oval loop, partly behind the card.
   - Small decorative shapes above and right of the card: a larger lime-green four-point star/sparkle, a smaller white four-point sparkle, and a small solid teal/blue dot.
   - A small black rectangle just visible below the card's bottom edge, near the pink loop.
4. Award badges in one row below the illustration, above the page-control dots, left to right:
   - Left badge, black outline, black text: "CURRENT ACCOUNT" on the top line, "SWITCH" / "GUARANTEE" below, with a black up-arrow forming the right side of the badge border.
   - Right badge: a box with a stylised line mark and the words "Isles Bank Awards", followed on the right by "BEST" / "BRITISH" / "BANK" in bold black capitals, with "WINNER 2022" in smaller text below. Badge text is small and was read at 2x zoom.
5. Page control, centred below the badges: six small dots in a row. The first (leftmost) is solid black/dark; the other five are light grey (page 1 of 6).
6. Primary button near the bottom, full width within the side margins, rounded rectangle, solid calm/steel blue with white text: "I'm new to Halcyon Co 50".
7. Secondary action, centred below, pale blue-grey text, smaller than the button text: "I already have an account".
8. Home indicator.

## §4 Headings and text (all seen)
- "9:41" / "Over 7 million people" / "bank with Halcyon Co 50" / card "Halcyon Co 50" / "CURRENT ACCOUNT" / "SWITCH" / "GUARANTEE" / "Isles Bank Awards" / "BEST" / "BRITISH" / "BANK" / "WINNER 2022" / "I'm new to Halcyon Co 50" / "I already have an account".

## §5 Forms
- No input fields.

## §6 Prices
- No prices, percentages or dates other than "7 million" in the heading and "WINNER 2022" on the badge. Literal "USD" ×0.

## §7 Testimonials
- None.

## §8A Motion Table

| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | none | Unverified | not recorded |
| 2 | Heading "Over 7 million people bank with Halcyon Co 50" (static) | none | Unverified | not recorded |
| 3 | Red card illustration "Halcyon Co 50" (static) | none | Unverified | not recorded |
| 4 | Award badges (static) | none | Unverified | not recorded |
| 5 | Six-dot page control (static) | none | Unverified | not recorded |
| 6 | "I'm new to Halcyon Co 50" button (static) | none | Unverified | not recorded |
| 7 | "I already have an account" (static) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build (no video on screen) | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (no animation to reduce) | none | Verified | not applicable |
| 10 | Loader (no loader on screen) | none | Verified | not applicable |

§8A counts: V=3, B=7, X=0.

## §9 Media
- Video 0, iframe 0, images 0 (card, loop, sparkles and badges drawn with CSS/SVG).

## Notes
- The downloaded CSS belonged to the Mobbin page, not to the screen, so no screen animation values were measured.
- Only onboarding page 1 of 6 is shown; no other carousel page was observed.
- Nothing at the bottom of the phone screen is cropped in the source: the button, "I already have an account" and the home indicator are all present.

## Responsive
- The phone frame is 390px wide and shrinks to min(390px, 94vw) on narrow screens, staying centred; the card crop at the left edge is kept; nothing scrolls horizontally.
