# Clearway 24 — iOS Permission (tracking explainer) screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured mobile app screen from the Mobbin gallery as a pixel-faithful static replica.

## Goal
Build one self-contained `index.html` that shows a single iPhone portrait screen (about 390px wide, rounded corners) centred on a plain white page: the Clearway 24 pre-prompt screen explaining iOS 14+ tracking permission, ending in a red "Next" button. All UI text is English and must be copied verbatim.

## Rules
- Build only the phone screen. Do not build the full app, a public homepage, or any Mobbin gallery chrome.
- Copy every UI string verbatim; do not add, change or "fix" anything. Do not invent unobserved content.
- 0 `<video>`, 0 `<img>`, no external resources. Logo, doodles and icons are CSS shapes / glyphs / inline SVG.
- Colours described in words: plain white background; black and grey text; solid red brand logo; multicolour doodles; pale blue-grey bullet circles; green tick; dark blue open hand; vivid red "Next" button with white text.
- Font: a generic iOS-like system sans-serif stack (-apple-system, system-ui, sans-serif).
- No status bar: the capture's top edge cuts through the artwork. Build the doodles cropped as shown; the cropped top cannot be restored.
- The pointing-up hand emoji is written as the entity `&#128070;`.
- "Learn more here." is black/bold, with "here." wrapping onto its own line.
- Links and buttons have no destination: mark them `data-dead` and make them do nothing.
- No animation was observed; every motion row is unverified. Include a `prefers-reduced-motion` rule.
- Not present: status bar, notch/Dynamic Island, back/close button, navigation bar, tab bar, home indicator, second button, toggle, text field, and the iOS system tracking dialog itself ("Allow" / "Ask App Not to Track" only appear quoted in body text).

---

# Replica Specification

## §1 Screen structure
- Tall iPhone portrait screenshot, plain white. Top row: Clearway 24 logo plus multicolour hand-drawn doodles cropped by the top edge; two-line heading; body paragraph; bold line with pointing-up hand emoji; two bullet rows; second body paragraph with a bold closing phrase; large empty gap; red pill "Next" centred near the bottom.

## §2 Top artwork
- Top left: Clearway 24 logo — solid red circle with a stylised white "C" (about two text lines tall).
- Doodles across the top, partly cropped: pale blue "Y"-like stroke top left (cropped), dark teal leaf/flower, yellow spiral, large light-blue looping ribbon, lavender star top right (cropped), red-orange outline heart on the right, thick wavy yellow line, pale lavender starburst under the teal leaf, small dark teal asterisk at the cluster's lower right.

## §3 Content
- Heading (H1, large, bold, black, two lines, left-aligned): "You're using" / "Clearway 24 on iOS 14+".
- Body 1 (small, grey): "This version of iOS requires us to ask Clearway 24 to track activity received from apps and websites that you visit."
- Bold black two-line text, two pointing-up hands around "that": "OK, uh, 👆 that 👆 sounds intimidating." / "But here's the thing..."
- Bullet 1 (pale blue-grey circle with green tick; small grey text): "If you click "Allow" in the next prompt, you will continue to have the same personalized ads experience you have right now."
- Bullet 2 (pale blue-grey circle with dark blue open hand, palm forward; small grey text): "You can always change your selection in your iOS "Tracking" device settings."
- Body 2 (small grey, closing phrase black/bold, "here." on its own line): "If you click "Ask App Not to Track" in the next prompt, Clearway 24 will use this activity for ads in a way that's not connected to you. Learn more here."
- Large empty gap (about a third of the screen height).
- One button, centred near the bottom: vivid red pill with white text "Next"; then a short white strip and the rounded bottom corners.

## §4 Text in reading order
"You're using" / "Clearway 24 on iOS 14+" · body 1 · "OK, uh, 👆 that 👆 sounds intimidating." / "But here's the thing..." · bullet 1 · bullet 2 · body 2 · "Next". No other words on the screen.

## §5 Forms, pricing, media
- No forms. No prices ("USD" ×0). No testimonials. Video 0, iframe 0, `<img>` 0.

## §6 Notes
- Mobbin's own labels are not screen content and are not built: title "Clearway 24 iOS Permission Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tag "Permission", "See similar" pill, "Explore similar screens".
- The downloaded CSS belonged to Mobbin (page 546,208 bytes), not to the screen, so it is not used for §8A.
- The doodle crop exists in the source image itself. "Next" is not cropped; it was only covered by Mobbin's floating "See similar" pill at the initial scroll position.
- The washed-out look while scrolling is Mobbin's dimming, not the source: text is crisp black/grey and the button vivid red.
- Exact intended colours of the red button and doodles cannot be verified at pixel level (only their visual appearance).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Top doodles + Clearway 24 logo (static) | — | Unverified | not recorded |
| 2 | Heading "You're using" / "Clearway 24 on iOS 14+" (static) | — | Unverified | not recorded |
| 3 | Body paragraph 1 (static) | — | Unverified | not recorded |
| 4 | Bold line "OK, uh, 👆 that 👆 sounds intimidating." (static) | — | Unverified | not recorded |
| 5 | Bullet rows 1 and 2 (static) | — | Unverified | not recorded |
| 6 | Body paragraph 2 + "Next" button (static) | — | Unverified | not recorded |
| 7 | Screen-to-screen transition (single screen; not observed) | — | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule in the replica CSS (no animation to reduce) | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
- Only one portrait phone screen was observed. Build at 390px phone width inside a rounded phone frame centred on a white page; on narrow viewports the frame scales to the viewport width.
