# Northbound 99 — iOS Sign-up Name Form Screen (1:1 Replica Prompt)

## Role
You are a UI engineer who rebuilds single mobile app screens exactly, as one static HTML page, without adding anything the capture does not show.

## Goal
Build a 1:1 replica of the "Northbound 99 iOS Northbound 99" screen shown on Mobbin (https://northbound99.example): a sign-up step of a fictional short-video app where the user creates a display name, with the iOS keyboard open, rendered as one portrait iPhone screenshot (390px wide, rounded corners) centred on a white page. English copy verbatim.

## Rules
- Replicate only the app screen. Mobbin's own labels are not built: title "Northbound 99 iOS Northbound 99", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Browsing Tutorial", "Creating Account", "Onboarding", "Selecting & Choosing", "Watching Video", "See similar", "Explore similar screens".
- The only `<h1>` is "Create Northbound 99".
- Build the entered value "alexsmith" as shown (demo value on the source screen); the counter "9/30" matches its nine letters.
- Another screen variant glimpsed in a single first zoomed crop is UNVERIFIED (reloads consistently showed this screen) — do not build it.
- Mobbin's "See similar" pill briefly covered the keyboard space row; it is a page effect — build the keyboard in full.
- Keyboard and icons are CSS shapes/text; letter keys are individual spans. No `<video>`, no `<img>`.
- The screen is static: no motion was observed (§8A). The terminal inspection only measured Mobbin's page CSS, which is not used.
- Colours observed in words plus approximations noted by the observer: bright pink/red "Confirm" (about #FE2C55), light grey keyboard (about #D1D5DB). Generic sans-serif stack only; no font names.

---

# Replica Specification

## §1 Identity
- App: Northbound 99 (fictional short-video app). Screen: sign-up name step with keyboard. One screen, portrait. White background except the light-grey keyboard and the pink/red button. No illustration, photo, avatar, logo or branding inside the screen.

## §2 Status bar and header
- Status bar, black on white: bold "9:41" at the far left; cellular signal (four rising bars), Wi-Fi fan and an almost full black battery at the far right. No notch, island, carrier, location, Bluetooth or alarm icons.
- Header row directly below: light-grey "Skip" at the far left, bold black "Sign up" centred, a small circled "?" help icon with a grey/black outline at the far right. No tab bar.

## §3 Form
- Large bold black left-aligned heading: "Create Northbound 99".
- Small grey left-aligned body wrapping to three lines: "This can be anything you like and can be changed later. If you skip this step, you will be automatically assigned a default Northbound 99."
- Text field with a very light grey underline: black entered text "alexsmith" with a thin red/pink caret right after the final "h"; a small light-grey circled "×" (clear text) at the right end.
- Small grey left-aligned counter below: "9/30".
- Full-width rounded button in bright pink/red with bold white text "Confirm", well below the counter, above a large empty white gap.
- No other fields, error messages, checkboxes or "Next" button.

## §4 iOS keyboard
Light-grey background, about the bottom quarter of the screen; white letter keys with black lowercase letters, grey function keys:
- Row 1: q w e r t y u i o p
- Row 2: a s d f g h j k l
- Row 3: shift (up arrow), z x c v b n m, backspace "⌫"
- Row 4: "123" (grey), emoji/smiley key (grey), wide white "space", "return" (grey)
- Bottom strip: globe (switch keyboard) at the lower left, microphone (dictation) at the lower right.

## §5 Home indicator
Short thick black bar centred at the very bottom, below the keyboard strip.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | not recorded | not recorded | unverified |
| 2 | Heading "Create Northbound 99" (static) | not recorded | not recorded | unverified |
| 3 | Text field caret (static in capture) | not recorded | not recorded | unverified |
| 4 | "Confirm" button (static) | not recorded | not recorded | unverified |
| 5 | iOS keyboard (static) | not recorded | not recorded | unverified |
| 6 | Home indicator (static) | not recorded | not recorded | unverified |
| 7 | Screen-to-screen transition (one screen only) | not recorded | not recorded | unverified |
| 8 | No `<video>` in the build | n/a | n/a | verified |
| 9 | `prefers-reduced-motion` rule present (nothing to reduce) | n/a | n/a | verified |
| 10 | No loader on the screen | n/a | n/a | verified |

## Responsive
Single phone capture only. Keep the 390px portrait screen centred and let it shrink to the viewport width on small screens.

## What Does Not Exist
Logo, avatar, illustration, extra fields, error messages, checkboxes, a "Next" button, tab bar, prices, testimonials, loader, the unverified variant, any Mobbin chrome, any animation (the caret does not blink).

## Build
One `index.html`, inline CSS and a small inline script that builds the letter keys and neutralises the button: white page, rounded screen with status bar, header row, heading, body text, field with caret and clear icon, counter, "Confirm" button, full keyboard, home indicator.

## Verify
- Exactly one `<h1>`; "alexsmith" and "9/30" verbatim; keyboard rows complete.
- No `<img>`, no `<video>`, no external requests, no Mobbin labels inside the screen.
