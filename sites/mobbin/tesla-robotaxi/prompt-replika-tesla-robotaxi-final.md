# PixelDrift Craft — iOS Ride Checkout Screen (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens pixel-for-pixel from a verified specification. You do not guess, add or "fix" anything the specification does not contain.

## Goal
Build one self-contained `index.html` (inline CSS and JS, no external assets) that replicates the "PixelDrift Craft iOS Checkout Screen" shown on Mobbin (https://pixeldriftcraft.example): a single ride-booking checkout screen of a fictional robotaxi app, inside one portrait phone frame centred on a neutral page. All text verbatim; colours described in words; every unobserved motion marked unobserved.

## Rules
1. Exact replica, not a redesign. Copy all text verbatim, including demo data (times, address, price).
2. Colours: use descriptive colour names in CSS (pale grey, light grey, black, tan/wheat); never invent hex codes. No hex values were published for the app.
3. Fonts: generic sans-serif family only; never invent font names.
4. One portrait phone frame centred on a neutral light-grey page. Replicate only the app screen inside the frame — do NOT replicate the Mobbin page chrome (header, breadcrumb "Explore > Mobile > Screens", Save/Copy buttons, tag pills, "Explore similar screens", footer, floating white round button, "See similar" pill).
5. Do not fill in the location at the centre of the map (it is covered by a grey blur circle in the source) and do not add input fields (none are visible).
6. Links/buttons whose destination was not observed (back chevron, "Pickup" pill, "Book Ride · $6.21") carry `data-dead` and go nowhere.
7. Motion: replicate only verified motion. Nothing was verified (static capture); any transition duration in the build is a placeholder.
8. Observation: 26 Nov 2026, live browser, each Mobbin page loaded twice. Mobbin tags: Checkout, Top Navigation Bar, Booking & Reserving, Editing & Updating, Searching & Finding, Selecting & Choosing.

---

# Replica Specification

## §1 Identity
- App: PixelDrift Craft (fictional robotaxi app). Screen: iOS checkout, one screen only. Language: English.
- Other screens of the flow (after tapping "Book Ride", the pickup edit screen) were not opened and are not built. No login is involved.

## §2 Status bar
Top of the screen: "9:41" on the left (the time captured in the screenshot, not live); cellular bars, Wi-Fi icon and battery icon on the right.

## §3 Top bar
One row under the status bar: back chevron "<" on the left; title "Dropoff" in bold black, centred on the same row. No other icons.

## §4 Map
- Occupies roughly the top 55% of the screen. Background pale grey / ivory with white roads and faint grey street labels.
- Visible labels, verbatim: "17th St", "Marigold St", "18th St", "19th St", "PORTERA HILL", "DOCKSIDE", "PIER 17" (positions only described; approximate them).
- A soft grey blurred circle in the middle of the map, under the "Pickup" pill — the exact location is hidden in the source.
- The map is a static image in the source; build it as a descriptive colour placeholder.

## §5 "Pickup" pill
White floating pill over the map: small pencil/edit icon left of the text "Pickup". Its edit screen was not opened.

## §6 Bottom sheet text
White bottom sheet with rounded top corners overlapping the map. Line 1, bold black: "A ride can arrive in 11 min". Line 2, smaller grey: "Prepare to meet at the pickup spot".

## §7 Route card
White rounded card with a thin light-grey border, two rows joined by a thin vertical dotted line between the pin icons:
- Row 1: outline pin icon, "Pickup" on the left, "8:18 pm" on the right.
- Row 2: solid pin icon, bold "1225 Harbor St" on the left, grey "Bayport" below the address, "8:25 pm" on the right.

## §8 Book button and home indicator
- Full-width (with side margins), very rounded button with a light brown / gold-beige gradient and dark centred text: "Book Ride · $6.21". The next screen was not opened.
- Thin black home indicator at the bottom centre.

## §8A Motion Table
| # | Motion / element | Trigger / location | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Tap feedback on "Book Ride · $6.21" | Tap — button under the card | unobserved | not recorded |
| 2 | Tap feedback on "Pickup" pill (edit) | Tap — pill over the map | unobserved | not recorded |
| 3 | Tap feedback on back chevron | Tap — top bar left | unobserved | not recorded |
| 4 | Map motion (pan / zoom / location animation) | Screen load / interaction — map | unobserved | not recorded |
| 5 | Bottom sheet slide-up on load | Screen load — white sheet | unobserved | not recorded |

Documented: 0. Unobserved: 5. The terminal inspection only measured the Mobbin page chrome (its fonts, colour tokens and durations such as 150ms default transitions); none of it belongs to the app screen and none is used in the build.

## Responsive
Only the phone capture (portrait frame) was observed; frame and element sizes were not measured. Tablet and desktop are not verified. Keep the phone frame portrait and centred at any viewport width.

## What Does Not Exist
Input fields, toggles, checkboxes; the exact location under the blur; the pickup edit screen and the post-booking screen; any Mobbin chrome inside the replica.

## Build
One `index.html`: neutral light-grey page, centred portrait phone frame with rounded corners containing, in order, status bar, top bar, map placeholder with street labels, blur circle and "Pickup" pill, white bottom sheet with the two text lines, the two-row route card with dotted connector, the gradient "Book Ride · $6.21" button and the home indicator. Descriptive colour names, generic sans-serif, `data-dead` on unobserved targets, `prefers-reduced-motion` respected.

## Verify
- All strings verbatim: "Dropoff", "Pickup", "A ride can arrive in 11 min", "Prepare to meet at the pickup spot", "8:18 pm", "1225 Harbor St", "Bayport", "8:25 pm", "Book Ride · $6.21", "9:41".
- No Mobbin chrome, no input fields, no hex codes for app colours, no `<video>`, no external requests.
