# Bramble Labs 41 — iOS In-App Help Center Screen (1:1 Replica Prompt)

## Role
You are a UI engineer who rebuilds single mobile app screens exactly, as one static HTML page, without adding anything the capture does not show.

## Goal
Build a 1:1 replica of the "Bramble Labs 41 iOS Bramble Labs 41 Screen" shown on Mobbin (https://bramblelabs41.example): the Help Center page of a fictional short-video app, opened inside the app's in-app browser, rendered as one portrait iPhone screenshot (390px wide, rounded corners, no hardware bezel) centred on a white page. English copy verbatim.

## Rules
- Replicate only the app screen. Mobbin's own labels are not built: title "Bramble Labs 41 iOS Bramble Labs 41 Screen", breadcrumb "Explore › Mobile › Screens", "Save"/"Copy", tags "Bramble Labs 41" and "Help & Support", "See similar", "Explore similar screens".
- The only `<h1>` is "Popular articles".
- The third card's breadcrumb is cut in the source image: build it exactly as "Getting started › Setting up your profil" — do not fix it. Its title below reads in full "Setting up your profile".
- A fourth card shows only its thin top edge with no readable text — build the edge only; never guess its text.
- Mobbin dims the card area when its page scrolls; ignore that effect and build the screen in full colour.
- The hero illustration is built as CSS/SVG colour shapes, not an image. No `<video>`, no `<img>`.
- The screen is static: no motion was observed (§8A). The terminal inspection only measured Mobbin's page CSS, which is not used.
- Colours observed in words; generic sans-serif stack only; no font names.

---

# Replica Specification

## §1 Identity
- App: Bramble Labs 41 (fictional). Screen: Help Center inside the app. One screen, portrait. No prices, testimonials or filled forms.
- No bottom navigation, no tab bar and no browser chrome (no URL bar, tabs, share or refresh buttons) are visible.

## §2 Status bar and header
- Status bar on plain white: black "9:41" on the left; black cellular bars, Wi-Fi fan and an almost full battery on the right. No notch or island; no notification icons.
- White header bar: black left-pointing chevron "<" at the far left; bold black centred text "Help Center". No other header icons.

## §3 Hero illustration band
White band, illustration cropped at both side edges:
- Left: a smiling person with brown skin and brown hair tied back, wearing a light blue/cyan T-shirt with a small white logo mark on the chest and white bottoms; left shoulder/arm cut by the screen edge.
- Right: a smiling person with brown hair in a pink T-shirt and teal/green trousers, holding a grey tabby cat (grey with darker stripes, facing forward); right side cut by the screen edge.
- Centred between them, two lines: smaller regular "Help Center" above larger bold "Hi, how can we help?".

## §4 Search bar
White rounded pill with a thin grey outline, overlapping the bottom of the illustration; light-grey placeholder 'Try "create account"' and a black magnifier icon at the right end. Not filled in.

## §5 Popular articles
- Large bold centred heading "Popular articles".
- Three white cards with soft shadows, stacked with gaps; each has a small pale-grey breadcrumb line above a bold black title:
  - Card 1: "Getting started › Creating an account" / "Creating an account"
  - Card 2: "Getting started › For You" / "For You"
  - Card 3: "Getting started › Setting up your profil" [cut in the source] / "Setting up your profile"
- At the very bottom, only the thin top edge of a fourth white card, above the home indicator.

## §6 Home indicator and colours
- Short dark-grey/black pill centred at the bottom.
- White background at the top, very pale grey/off-white lower down; black/grey text; cyan and pink illustration with a grey cat. No buttons near the home indicator, no floating action button, no other text below the third card.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | not recorded | not recorded | unverified |
| 2 | Hero illustration (static) | not recorded | not recorded | unverified |
| 3 | Search bar (static) | not recorded | not recorded | unverified |
| 4 | Heading "Popular articles" (static) | not recorded | not recorded | unverified |
| 5 | Article cards (static) | not recorded | not recorded | unverified |
| 6 | Home indicator (static) | not recorded | not recorded | unverified |
| 7 | Screen-to-screen transition (one screen only) | not recorded | not recorded | unverified |
| 8 | No `<video>` in the build | n/a | n/a | verified |
| 9 | `prefers-reduced-motion` rule present (nothing to reduce) | n/a | n/a | verified |
| 10 | No loader on the screen | n/a | n/a | verified |

## Responsive
Single phone capture only. Keep the 390px portrait screen centred and let it shrink to the viewport width on small screens.

## What Does Not Exist
Tab bar, bottom navigation, browser chrome, floating buttons, text on the fourth card, prices, testimonials, loader, any Mobbin chrome, any animation.

## Build
One `index.html`, inline CSS (and a tiny inline script only to neutralise the back button): white page, rounded screenshot-style screen with status bar, header, SVG hero band, search pill, heading, three cards plus the edge of a fourth, home indicator.

## Verify
- Exactly one `<h1>`: "Popular articles"; third breadcrumb reads "Setting up your profil".
- No `<img>`, no `<video>`, no external requests, no Mobbin labels inside the screen.
