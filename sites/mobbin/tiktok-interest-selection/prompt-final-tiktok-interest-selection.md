# Beacon Labs 736 — iOS Interest Selection Screen (1:1 Replica Prompt)

## Role
You are a UI engineer who rebuilds single mobile app screens exactly, as one static HTML page, without adding anything the capture does not show.

## Goal
Build a 1:1 replica of the "Beacon Labs 736 iOS Beacon Labs 736" screen shown on Mobbin (https://beaconlabs736.example): the onboarding interest picker of a fictional short-video app, rendered as one portrait iPhone screenshot (390px wide, rounded corners) centred on a white page. English copy verbatim.

## Rules
- Replicate only the app screen. Mobbin's own labels are not built: title "Beacon Labs 736 iOS Beacon Labs 736", description "Beacon Labs 736 screen with selectable options.", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Browsing Tutorial", "Creating Account", "Onboarding", "Selecting & Choosing", "Watching Video", "See similar", "Explore similar screens".
- The only `<h1>` is "Choose your interests" (two lines).
- None of the 14 chips is selected: no filled background, tick or check mark on any chip.
- The pale pink "Next" button looks disabled (visual judgement only, consistent with nothing selected).
- Mobbin's "See similar" pill and its scroll dimming are page effects, not screen content — build the bottom row in full.
- Chips are CSS pills with the emoji as text characters. No `<video>`, no `<img>`.
- The screen is static: no motion was observed (§8A). The terminal inspection only measured Mobbin's page CSS, which is not used.
- Colours observed in words; generic sans-serif stack only; no font names.

---

# Replica Specification

## §1 Identity
- App: Beacon Labs 736 (fictional short-video app). Screen: onboarding interest selection. One screen, portrait, plain white background. No logo, back arrow, search field, progress dots, prices or testimonials.

## §2 Status bar
Black on white: "9:41" semibold at the far left; at the far right cellular signal (four rising bars), Wi-Fi fan and an almost full battery. No notch or island; the white top edge is unbroken with rounded corners. No app header, no tab bar.

## §3 Heading block
Left-aligned with large white space above and below: large bold black heading on two lines "Choose your" / "interests"; directly below, smaller regular grey subtitle "Get better video recommendations".

## §4 Interest chips
White pills with a very light grey border, black text and a coloured emoji left of each label, in a loose left-aligned two-column flow of varying widths (the right side beside shorter chips is empty white space). In visual order:
1. 🐱 "Animals" | 🤣 "Comedy"
2. 🏖️ "Travel" | 🍔 "Food"
3. 🏀 "Sports" | 💄 "Beauty & Style"
4. 🎨 "Art" | 🎮 "Gaming"
5. 🤓 "Science & Education" (one wide chip)
6. 💃 "Dance" | ✂️ "DIY"
7. 🚗 "Auto" | 🎵 "Music"
8. 💡 "Life Hacks" (one chip)
Total 14 chips. A thin pale vertical scrollbar track runs along the right edge of the chip list. Nothing is cut inside the source; the list ends with "Life Hacks" followed directly by the action row.

## §5 Action row and home indicator
- Left: plain dark-grey/black text button "Skip" (no border or background).
- Right: wide fully rounded button in pale pink / light brand red with white text "Next", washed-out and disabled-looking.
- Home indicator: short dark-grey bar centred at the very bottom.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | not recorded | not recorded | unverified |
| 2 | Heading "Choose your interests" (static) | not recorded | not recorded | unverified |
| 3 | Interest chip list (static) | not recorded | not recorded | unverified |
| 4 | Chip list scrollbar track (static) | not recorded | not recorded | unverified |
| 5 | Pale pink "Next" button (static) | not recorded | not recorded | unverified |
| 6 | Home indicator (static) | not recorded | not recorded | unverified |
| 7 | Screen-to-screen transition (one screen only) | not recorded | not recorded | unverified |
| 8 | No `<video>` in the build | n/a | n/a | verified |
| 9 | `prefers-reduced-motion` rule present (nothing to reduce) | n/a | n/a | verified |
| 10 | No loader on the screen | n/a | n/a | verified |

## Responsive
Single phone capture only. Keep the 390px portrait screen centred and let it shrink to the viewport width on small screens.

## What Does Not Exist
Selected chips, logo, back arrow, search field, progress dots, tab bar, prices, testimonials, loader, any Mobbin chrome, any animation. Exact emoji variants and the exact pink shade are described qualitatively from a small source image.

## Build
One `index.html`, inline CSS (and a tiny inline script only to neutralise the two buttons): white page, rounded screen with status bar, heading block, 14 unselected chips with a faint scrollbar track, "Skip" / "Next" row, home indicator.

## Verify
- Exactly one `<h1>`; 14 chips in the order above; none selected; "Next" pale pink.
- No `<img>`, no `<video>`, no external requests, no Mobbin labels inside the screen.
