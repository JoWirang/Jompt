# Ridgeline 60 — iOS goal-selection onboarding screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one mobile app screen from the Mobbin gallery as a pixel-faithful static replica.

## Goal
Build one self-contained index.html that shows the Ridgeline 60 iOS account-setup screen "What are your goals right now?" inside a 390px phone frame with rounded corners, centred on a white page. All UI text must be used verbatim, in English.

## Rules
- One page only: the phone screen. Do not build any Mobbin page chrome (title "Ridgeline 60 iOS Account Ridgeline 60 Screen", breadcrumb "Explore / Mobile / Screens", "Save"/"Copy" buttons, tags "Account Ridgeline 60", "Chip", "Subscribing & Upgrading", the "See similar" pill, or the "Explore similar screens" section).
- Background: a very pale mint/off-white, almost white, slightly greener at the top and fading to near-white lower down. Heading and chip text are black/dark grey. The "Next" button is pale blue-grey with white text.
- Fonts: use a generic system sans-serif stack (system-ui, -apple-system, sans-serif).
- No images, no video, no audio, no iframes, no external resources. Chip icons are drawn with CSS or inline SVG (icon descriptions are a best-effort reading of tiny icons, see Notes).
- Build no chip in a selected state. Build the "Next" button in its dimmed/disabled state (no goal selected).
- Do not build a home indicator, a progress indicator, a step counter, a tab bar, a back button, a search field, a keyboard, checkboxes or toggles.
- Links and buttons with no observed target get `data-dead` and do nothing.
- No motion was observed on the screen; every animation row in §8A is unverified. Include a prefers-reduced-motion rule anyway.

---

# Replica Specification

## §1 Screen structure
- A rounded-corner iOS screenshot shown on Mobbin's white page. Pale mint/off-white screen background as described above.

## §2 Header and footer
- Status bar: left "9:41" (black text, with colon); right, from left to right: cellular signal bars, Wi-Fi icon, filled black battery icon. No carrier name, no other status text, no notch and no Dynamic Island; the top edge is a plain rounded corner.
- No home indicator anywhere below "Next".

## §3 Screen parts (reading order)
1. Status bar "9:41" with signal, Wi-Fi and battery icons.
2. Top right, small text: "Skip".
3. Heading, large bold black, left-aligned, two lines: "What are your goals right now?"
4. Body text, smaller, left-aligned, two lines: "We ask because it'll help us give you a better experience. Choose up to 3 goals" (no final full stop, as shown).
5. Eight selectable pill chips, each with a small multicolour icon on the left and black text, white/light-grey fill with a thin light border, none selected, in a loose wrapping two-column layout, in this order:
   1. "Paying friends" — icon looks like two hands/handshake, pale blue/pink
   2. "Spending abroad" — aeroplane icon, pale blue
   3. "Saving money" — money bag/pot icon, pink/red tones
   4. "Growing my money" — green sprout/plant icon
   5. "Controlling my spending" — shopping bag icon, pink with a yellow tag
   6. "Paying off debts" — small figure/person icon, pink tones
   7. "Borrowing money" — money bag icon
   8. "Improving my credit score" — small rising chart icon, red/pink
6. A large empty pale area below the last chip.
7. Near the bottom, a full-width rounded pill button with centred text: "Next" — pale blue-grey (dimmed/disabled look), white text, inset from the left and right edges, with a short strip of pale background below it before the rounded bottom corner.

## §4 Headings and text (all seen)
- "9:41" / "Skip" / "What are your goals right now?" / "We ask because it'll help us give you a better experience. Choose up to 3 goals" / the eight chip labels above / "Next".

## §5 Forms
- Eight selectable chips (none selected) and the "Next" button (dimmed/disabled).

## §6 Prices
- No prices, percentages, dates, currencies or account numbers on screen. Literal "USD" ×0.

## §7 Testimonials
- None.

## §8A Motion Table

| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | none | Unverified | not recorded |
| 2 | "Skip" (static) | none | Unverified | not recorded |
| 3 | Heading "What are your goals right now?" (static) | none | Unverified | not recorded |
| 4 | Body "We ask because it'll help us give you a better experience. Choose up to 3 goals" (static) | none | Unverified | not recorded |
| 5 | Eight goal chips (static) | none | Unverified | not recorded |
| 6 | Large empty area (static) | none | Unverified | not recorded |
| 7 | "Next" button (static) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build (no video on screen) | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (no animation to reduce) | none | Verified | not applicable |
| 10 | Loader (no loader on screen) | none | Verified | not applicable |

§8A counts: V=3, B=7, X=0.

## §9 Media
- Video 0, iframe 0, images 0 (chip icons drawn with CSS/SVG).

## Notes
- The downloaded CSS belonged to the Mobbin page, not to the screen, so no screen animation values could be measured (Mobbin page used font "saans", easing ease/ease-out/ease-in-out; these are NOT used for §8A).
- Chip icons are tiny and low-resolution; their descriptions are best-effort visual readings, not source labels.
- The exact pale tint (mint vs off-white) is a visual impression, not a value from a file.
- "Choose up to 3 goals" is statistic text, not a duration.

## Responsive
- The phone frame is 390px wide and shrinks to the viewport width on narrow screens (min(390px, 94vw)); the page stays centred. Text and chips wrap inside the frame; nothing scrolls horizontally.
