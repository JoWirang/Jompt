# Halcyon Co 58 — iOS Welcome Screen (1:1 Replica Prompt)

## Role
You are a UI engineer who rebuilds single mobile app screens exactly, as one static HTML page, without adding anything the capture does not show.

## Goal
Build a 1:1 replica of the "Halcyon Co 58 iOS Halcyon Co 58 Screen" shown on Mobbin (https://halcyonco58.example): the welcome / call-to-action screen of a fictional visual day-planner app, rendered as one iPhone frame (390px wide, rounded corners, dark bezel) centred on a white page. English copy verbatim.

## Rules
- Replicate only the app screen. Mobbin's own labels are not screen content and are not built: title "Halcyon Co 58 iOS Halcyon Co 58 Screen", description "Halcyon Co 58 screen with a call to action to create an account.", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags ("Halcyon Co 58 & Get Started", "Illustration", "Button", "Adding & Creating", "Creating Account", "Deleting & Deactivating Account", "Logging In", "Logging Out", "Onboarding", "Selecting & Choosing"), "See similar", "Explore similar screens".
- The only `<h1>` is "Own your day". No logo or wordmark on the screen (the name only appears inside the body sentence). No price, back button, "Skip" or social sign-in options.
- The illustration is built from CSS/SVG shapes, not an image. No `<video>`, no `<img>`.
- The screen is static: no motion was observed (§8A). The terminal inspection only measured Mobbin's page CSS, which is not used.
- Colours observed in words; generic font stacks only (a serif for the heading and body sentence, a sans for the status bar and buttons); no font names.

---

# Replica Specification

## §1 Identity
- App: Halcyon Co 58 (fictional visual planner). Screen: iOS welcome / create-account call to action. One screen, portrait. No forms, prices or testimonials.

## §2 Layout and background
- Tall phone screen with rounded corners, centred text, generous white space.
- Order top to bottom: status bar, heading, two-line body text, a large vertical gap, a large centred illustration (about the middle 40% of the screen), a gap, two stacked full-width pill buttons, home indicator.
- Vertical gradient: warm white / cream at the top, fading through very pale lavender in the middle to a medium lilac purple at the bottom. The illustration and buttons sit on the purple part.

## §3 Status bar
"9:41" in small black sans-serif on the left; black cellular bars, Wi-Fi and an almost full battery on the right. No notch or island.

## §4 Heading and body
- Large black serif heading, centred: "Own your day".
- Small two-line serif body, centred, exactly: "500,000 people worldwide plan, learn, and grow with Halcyon Co 58. Join us."

## §5 Illustration
An abstract barefoot figure in profile facing left, long black hair, one arm raised with an open hand at the upper left, the other hand resting low at the lower right, bare feet at the bottom. The figure holds/frames a large thick orange ring across its body; inside the ring a pale lavender disc holds a small orange-and-black hourglass. A small solid orange circle sits above the ring.

## §6 Buttons and home indicator
- Primary: solid dark charcoal full pill, white sans text "Make it happen".
- Secondary: transparent pill with a thin dark-grey outline, dark-grey text "Have an account? Log in".
- Home indicator: short thin dark bar centred just below the second button.
- Button destinations were not observed; they go nowhere.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Figure + orange ring illustration (static) | not recorded | not recorded | unverified |
| 2 | "Make it happen" button (static) | not recorded | not recorded | unverified |
| 3 | "Have an account? Log in" button (static) | not recorded | not recorded | unverified |
| 4 | Background gradient (static) | not recorded | not recorded | unverified |
| 5 | Heading "Own your day" (static) | not recorded | not recorded | unverified |
| 6 | Body text (static) | not recorded | not recorded | unverified |
| 7 | Screen-to-screen transition (one screen only) | not recorded | not recorded | unverified |
| 8 | No `<video>` in the build | n/a | n/a | verified |
| 9 | `prefers-reduced-motion` rule present (nothing to reduce) | n/a | n/a | verified |
| 10 | No loader on the screen | n/a | n/a | verified |

## Responsive
Single phone capture only. Keep the 390px portrait frame centred and let it shrink to the viewport width on small screens.

## What Does Not Exist
Logo, back button, "Skip", social sign-in, forms, prices, testimonials, loader, any Mobbin chrome, any animation.

## Build
One `index.html`, inline CSS (and a tiny inline script only to neutralise button clicks): white page, dark-bezel phone frame with the gradient screen, status bar, serif heading and body, SVG illustration, two pill buttons, home indicator.

## Verify
- Exactly one `<h1>`: "Own your day"; body sentence verbatim; button labels verbatim.
- No `<img>`, no `<video>`, no external requests, no Mobbin labels inside the frame.
