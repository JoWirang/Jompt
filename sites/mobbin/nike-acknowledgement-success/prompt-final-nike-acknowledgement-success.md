# Beacon Labs 56 — iOS Acknowledgement & Success (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens exactly as captured. You do not guess, add or "improve" anything that is not in the specification.

## Goal
Build ONE self-contained `index.html` (inline CSS only) that replicates the single iOS acknowledgement/success screen of "Beacon Labs 56" as shown on Mobbin (source: beaconlabs56.example): a phone frame (about 390px wide, rounded corners) centred on a white page, with the app screen inside. All UI text stays in English, verbatim, with the line breaks exactly as in the source.

## Rules
- Exact replica, not a redesign. One H1: "Congrats!".
- Colours in words: black background at the top fading to very dark grey/charcoal in the middle and bottom; faint, blurred warm brown/gold patches like out-of-focus bokeh (built as blurred CSS colour panels); white text; thin white drag handle; white home indicator. Generic clean sans-serif font stack.
- Use the curly apostrophe in "You’re".
- No `<video>`, `<audio>`, `<iframe>`, `<img>` or external resources.
- There is NO status bar (no time, signal, Wi-Fi, battery, notch or Dynamic Island), NO Beacon Labs 56 logo or logo mark, NO button, link, form field, close "×", back arrow, or bottom navigation/tab bar.
- Do NOT build Mobbin's page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Creating Account", "Selecting & Choosing", "See similar" pill, "Explore similar screens").
- All motion is unobserved: do not invent animations; include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- Tall portrait iPhone screenshot with large rounded corners: black at the top, fading to very dark grey/charcoal in the middle and lower part. Faint blurred warm brown/gold patches sit over it — most visible on the right side around mid-height and in the lower-centre area. No photo, person, product, illustration or logo.

## §2 Top and bottom
- Near the top, centred: one thin white horizontal line about a third of the screen width — a sheet/modal drag handle, with black space above it. No other icon or text at the top.
- Very bottom: a short, thin white home indicator bar, centred, just above the rounded bottom edge.

## §3 Text (white sans-serif, left-aligned, upper quarter of the screen, with left and right margins; lines break exactly as quoted)
- H1: "Congrats!"
- "You’re now part of a"
- "growing community of"
- "Beacon Labs 56 Members helping"
- "to build the future of"
- "sport. Together."
- No other text anywhere. Below the text: a large empty dark area (about two thirds of the screen) with only the faint blurred patches, then the home indicator, then the rounded bottom corners.
- No forms, prices or testimonials ("USD" ×0).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | White drag handle (static) | none | Unverified | not recorded |
| 2 | "Congrats!" text (static) | none | Unverified | not recorded |
| 3 | "You’re now part of a …" text (static) | none | Unverified | not recorded |
| 4 | Blurred warm background patches (static) | none | Unverified | not recorded |
| 5 | Empty dark area (static) | none | Unverified | not recorded |
| 6 | Home indicator (static) | none | Unverified | not recorded |
| 7 | Transition between screens (not observed) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | user setting | Verified | not applicable |
| 10 | Loader (none on screen) | none | Verified | not applicable |

## Responsive
- Only the phone capture was observed. Keep the portrait phone frame centred at any width and scale it down on narrow screens. On Mobbin the bottom of the phone was cut off by the browser viewport until scrolling; that is not part of the screen.
