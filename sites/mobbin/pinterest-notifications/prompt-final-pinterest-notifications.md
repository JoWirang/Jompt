# Meridian Studio 390 — iOS Notifications (Inbox) screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured mobile app screen from the Mobbin gallery as a pixel-faithful static replica.

## Goal
Build one self-contained `index.html` that shows a single iPhone portrait screen (about 390px wide, rounded corners) centred on a plain white page: the Meridian Studio 390 iOS "Inbox" screen with a "Messages" section, an "Updates" section holding one notification, a large empty area, and a five-icon tab bar. All UI text is English and must be copied verbatim.

## Rules
- Build only the phone screen. Do not build the full app, a public homepage, or any Mobbin gallery chrome.
- Copy every UI string verbatim; do not add, change or "fix" anything. Do not invent unobserved content.
- 0 `<video>`, 0 `<img>`, no external resources. The thumbnail and icons are CSS shapes / colour panels / inline SVG.
- Colours described in words: plain white background; black and grey text; pale sage-green invite icon tile; black icons (tab bar, pencil); small red status dot; blue/cream thumbnail.
- Font: a generic iOS-like system sans-serif stack (-apple-system, system-ui, sans-serif).
- The active tab is a filled black speech bubble holding three small white dots.
- Links and buttons have no destination: mark them `data-dead` and make them do nothing.
- No animation was observed; every motion row is unverified. Include a `prefers-reduced-motion` rule.
- Not present: home indicator, text labels under tab icons, app logo/branding, message threads under "Messages" other than the invite row, back button, search field, bell icon.

---

# Replica Specification

## §1 Screen structure
- Tall iPhone portrait screenshot, all plain white. Top to bottom: status bar; heading "Inbox" with a pencil/compose icon on the right; section label "Messages"; "Invite your friends" row; section label "Updates"; one notification row; a large empty white area (about the bottom two-thirds); bottom tab bar with five icons and no text labels.

## §2 Status bar and tab bar
- Status bar (black on white): "9:41" at far left; at far right signal (four rising bars), Wi-Fi (fan), full black battery. No notch or Dynamic Island.
- Tab bar: five evenly spaced black icons with no labels, left to right: outline house, outline magnifier, outline "+", filled black speech bubble with three small white dots (active tab), outline person.

## §3 Content
- Heading (H1, large, bold, black, left-aligned): "Inbox", with a small pencil/compose icon at the far right of the same row.
- Smaller bold section label: "Messages".
- Invite row: pale sage-green rounded-square tile holding a person outline with "+" (darker icon); to its right, regular-weight black text "Invite your friends".
- Smaller bold section label: "Updates".
- Notification row: small rounded square thumbnail (a person in a blue top and cream/tan trousers, built as a colour panel); small red status dot at the thumbnail's left edge; black text wrapping to two lines "Boards let you curate your recent" / "saves"; small grey "3d" at the row's top right and a grey horizontal ellipsis "…" directly below it.
- Below: large empty white space, no text, icon or image.

## §4 Text in reading order
"9:41" · "Inbox" · "Messages" · "Invite your friends" · "Updates" · "Boards let you curate your recent" / "saves" · "3d" · "…". No other words on the screen.

## §5 Forms, pricing, media
- No forms. No prices ("USD" ×0). No testimonials. Video 0, iframe 0, `<img>` 0.

## §6 Notes
- Mobbin's own labels are not screen content and are not built: title "Meridian Studio 390 iOS Notifications Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tag "Notifications", "See similar" pill, "Explore similar screens".
- The downloaded CSS belonged to Mobbin (page 514,458 bytes), not to the screen, so it is not used for §8A.
- Nothing is cropped in the source; the full tab bar and rounded bottom corners are visible when scrolled. The notification row is a static "Updates" item.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | — | Unverified | not recorded |
| 2 | Heading "Inbox" + compose icon (static) | — | Unverified | not recorded |
| 3 | "Invite your friends" row (static) | — | Unverified | not recorded |
| 4 | Notification row "Boards let you curate your recent saves" (static) | — | Unverified | not recorded |
| 5 | Large empty white area (static) | — | Unverified | not recorded |
| 6 | Five-icon bottom tab bar (static) | — | Unverified | not recorded |
| 7 | Screen-to-screen transition (single screen; not observed) | — | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule in the replica CSS (no animation to reduce) | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
- Only one portrait phone screen was observed. Build at 390px phone width inside a rounded phone frame centred on a white page; on narrow viewports the frame scales to the viewport width.
