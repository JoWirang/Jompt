# Kestrel Works 53 — iOS home-screen widgets (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single mobile screen pixel-for-pixel as a static web page.

## Goal
Build one self-contained index.html showing the Kestrel Works 53 iOS widgets screen inside an iPhone-sized frame (390px wide, rounded corners) centred on a white page. All English UI text must appear verbatim.

## Rules
- Only the screen content is built; Mobbin page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tags, the "See similar" pill, "Explore similar screens") is NOT built.
- No external resources of any kind: no fonts, images, scripts or stylesheets from the network. Use a generic system sans-serif stack (system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif).
- 0 `<video>`, 0 `<img>`, 0 `<iframe>`; all pictures, logos and icons are drawn with CSS shapes or inline SVG.
- Buttons and links with no real target carry `data-dead` and do nothing.
- Colours below are estimated from the screenshot, not measured from source files.
- No screen motion was observed; every animation in §8A is marked unverified. Include a `prefers-reduced-motion` rule.
- Source inspection note: the downloaded CSS (5 files) belongs to the Mobbin page, not to this screen (font "saans", Mobbin animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spinner .8s); none of it is used for this screen.
- No heading exists on the screen: do NOT build an `<h1>`.
- The two widget photos are built as CSS colour panels (concentric stripes, cat silhouettes, mirror) because the real photos cannot be reproduced without images.
- "ITAP of cat while tr..." is built truncated exactly as in the source.
- Do NOT build a logo, navigation, feed, search bar, buttons, home-screen app grid, dock, home indicator or bottom navigation.

---

# Replica Specification

## §1 Screen structure
- Tall portrait iPhone screenshot, flat plain light-grey background (about #D3D3D3), no wallpaper pattern, gradient or texture. Two photo widgets under the status bar; the rest of the screen is empty grey.

## §2 Status bar
- Dark grey/black text and icons on the light grey. Left: "9:41". Right, in order: cellular bars, Wi-Fi fan, horizontal pill battery (almost full). No notch, no Dynamic Island. No app header or footer, no dock, no home indicator.

## §3 Widget row
- Two square widgets side by side with large rounded corners and a small gap, filling roughly the top quarter of the screen.
- Left widget: full-bleed photo of a black cat seen from above/behind, lying in the centre on fabric with thick wavy concentric black, white and grey stripes. White sans-serif text at the bottom left, two lines: "ITAP of cat while tr..." / "k/itookapicture" (first line truncated with an ellipsis in the source).
- Right widget: full-bleed photo of a black-and-white cat sitting on a pale cream/beige bathroom counter, in profile facing left toward a round mirror; the cat's face/reflection shows in the mirror at the top left; pale wall/tiles behind. Bold white sans-serif text on the left, lower middle: "Sep" (small) above "8" (much larger).

## §4 Rest of screen
- Plain light grey, completely empty, from below the widgets to the rounded bottom corners: no app icons, dock, text, illustrations, navigation or other widgets.

## §5 Text in reading order
- "9:41", "ITAP of cat while tr...", "k/itookapicture", "Sep", "8". No H1. No forms, prices or testimonials. No time or date other than "9:41" and "Sep 8".

## §6 Notes
- Mobbin page title: "Kestrel Works 53 iOS Widgets Screen" — not built; no tags shown on this page.
- The full post title of the left widget cannot be recovered.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Unverified | not recorded |
| 2 | Left widget, black cat + caption (static) | none | Unverified | not recorded |
| 3 | Right widget, black-and-white cat + "Sep / 8" (static) | none | Unverified | not recorded |
| 4 | Empty grey background (static) | none | Unverified | not recorded |
| 5 | Rounded corners / phone frame (static) | none | Unverified | not recorded |
| 6 | Widget photos (static CSS panels) | none | Unverified | not recorded |
| 7 | Transition between screens (single screen; not observed) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML (no video on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule in the replica (present; no animation to reduce) | n/a | Verified | n/a |
| 10 | Loader (no loader on screen) | n/a | Verified | n/a |

§8A counts: V=3, B=7, X=0.

## Responsive
- The phone frame is 390px wide with rounded corners, centred on a neutral page; below 430px viewport width the frame fills the width and drops its outer shadow and radius.
