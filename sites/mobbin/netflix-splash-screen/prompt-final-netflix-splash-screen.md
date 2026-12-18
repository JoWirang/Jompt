# Lumen Craft 23 — iOS Splash Screen (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens exactly as captured. You do not guess, add or "improve" anything that is not in the specification.

## Goal
Build ONE self-contained `index.html` (inline CSS only) that replicates the single iOS splash screen of the "Lumen Craft 23" app as shown on Mobbin (source: lumencraft23.example): a phone frame (about 390px wide, rounded corners) centred on a plain white page, with the app screen inside. All UI text stays in English, verbatim.

## Rules
- Exact replica, not a redesign. The only words on the screen are "9:23" and "Lumen Craft 23".
- One H1: "Lumen Craft 23" (the wordmark is the main heading of the screen), built as CSS-styled text, not an image.
- Colours in words: pure solid black background; white status bar text and icons; bright red wordmark; white home indicator; a very dark grey, low-contrast reflection band under the wordmark. Use a generic sans-serif font stack (bold, condensed, all caps for the wordmark).
- No `<video>`, `<audio>`, `<iframe>`, `<img>` or any external resource (fonts, images, scripts, stylesheets).
- Do NOT build Mobbin's own page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tags, "See similar" pill, "Explore similar screens").
- Mobbin's "Button" tag is only a classification: do NOT add any button, link, call-to-action, tagline, spinner, progress indicator or navigation. No "Get started", "Sign in" or "Skip".
- Build the screen BLACK. Ignore Mobbin's grey dimming overlay that appears while scrolling.
- No notch, Dynamic Island, carrier name, location arrow, Bluetooth or alarm icon in the status bar.
- All motion on this screen is unobserved: do not invent animations. Include a `prefers-reduced-motion` rule even though nothing animates.
- Measured CSS from the Mobbin page belongs to Mobbin, not to the app; do not use it for the screen.

---

# Replica Specification

## §1 Screen structure
- Tall portrait iPhone screenshot: the whole screen is solid pure black. Large empty black space above and below the logo — roughly the top 45% and bottom 35% of the screen are fully empty.
- The "Lumen Craft 23" wordmark sits centred horizontally, just below the vertical midpoint. A white home indicator sits near the bottom.

## §2 Status bar
- Top, white on black: time "9:23" at the far left; at the far right three white icons in a row — cellular signal (four rising bars), Wi-Fi (fan icon) and a battery (rounded rectangle with a small nub, nearly full).
- No app header and no app footer.

## §3 Wordmark and reflection
- The word "Lumen Craft 23" in large, bold, condensed, all-caps sans-serif letters, bright red. The letters sit on a very gentle arc: the outer letters ("L" and "3") sit slightly lower than the middle letters. It is the only text or graphic in the body of the screen.
- Directly below the wordmark: a faint, wide horizontal gradient band of very dark grey (soft, low-contrast stroke spanning almost the full width, fading at the edges), like a floor reflection or soft shadow. It is barely lighter than the black background.

## §4 Home indicator
- A short, thin white horizontal pill centred near the bottom edge, just above the rounded bottom corners, with only a narrow black strip below it.

## §5 Text in reading order
- "9:23"
- "Lumen Craft 23" (H1)
- No other words appear on the phone screen. No forms, prices or testimonials ("USD" ×0).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Status bar "9:23" (static text) | none | Unverified | not recorded |
| 2 | Wordmark "Lumen Craft 23" (static) | none | Unverified | not recorded |
| 3 | Reflection band under the wordmark (static) | none | Unverified | not recorded |
| 4 | Home indicator (static) | none | Unverified | not recorded |
| 5 | Empty black top area (static) | none | Unverified | not recorded |
| 6 | Empty black bottom area (static) | none | Unverified | not recorded |
| 7 | Transition between screens (single screen; not observed) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build (no video on screen) | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | user setting | Verified | not applicable |
| 10 | Loader (none on screen) | none | Verified | not applicable |

## Responsive
- Only the phone capture was observed. Keep the phone frame portrait and centred at any viewport width; scale it down on narrow screens. Tablet and desktop layouts of the app are not verified.
