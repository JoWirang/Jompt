# Meridian Studio 345 — iOS Delete & Deactivate Account screen (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured mobile app screen from the Mobbin gallery as a pixel-faithful static replica.

## Goal
Build one self-contained `index.html` that shows a single iPhone portrait screen (about 390px wide, rounded corners) centred on a plain white page. The screen is the Meridian Studio 345 iOS "Delete your account" page dimmed by a dark modal scrim, with a white bottom sheet "Tell us why you're leaving" covering roughly the bottom 45%. All UI text is English and must be copied verbatim.

## Rules
- Build only the phone screen. Do not build the full app, a public homepage, or any Mobbin gallery chrome.
- Copy every UI string verbatim; do not add, change or "fix" anything. Do not invent unobserved content.
- 0 `<video>`, 0 `<img>`, no external resources. Icons, scrim and controls are drawn with CSS / inline SVG.
- Colours are described in words: charcoal/near-black status bar strip with white text and icons; pale grey-green/off-white underlying page darkened by a dark scrim; white sheet; grey disabled "Continue" pill; solid blue selected radio; light grey "Cancel"; bright red "Send email" with white text.
- Font: a generic iOS-like system sans-serif stack (-apple-system, system-ui, sans-serif).
- The modal scrim is part of the captured screen and is built as a dim layer over the underlying page. Mobbin's own scroll dimming is not built.
- "Continue" looks grey and disabled and is built as a disabled button.
- "Cancel" and "Send email" are built in full (not "Cance…" / "…d email", which was only Mobbin's "See similar" pill covering them).
- Links and buttons have no destination: mark them `data-dead` and make them do nothing.
- No animation was observed; every motion row is unverified. Include a `prefers-reduced-motion` rule.
- Not present: tab bar / bottom navigation, home indicator, close "X" on the sheet, search field, profile photo, Pin or board imagery, notch or Dynamic Island.

---

# Replica Specification

## §1 Screen structure
- Tall iPhone portrait screenshot with two layers: the "Delete your account" page underneath, dimmed by a dark scrim, and a white bottom sheet with rounded top corners covering roughly the bottom 45% of the phone. Status bar at the very top on a charcoal/near-black background.

## §2 Status bar
- "9:41" white at the far left; at the far right three white icons: cellular signal (four rising bars), Wi-Fi (fan), battery (rounded rectangle with a small nub). No notch or Dynamic Island cut-out.
- No other app header, no app footer, no tab bar, no home indicator.

## §3 Underlying page (dimmed but readable)
- Small back chevron "<" at top left, below the status bar.
- Large bold centred heading (H1): "Delete your account".
- Centred body text: "Deleting your account is permanent and means you won't be able to get your Pins or boards back. All your Meridian Studio 345 account data will be deleted."
- Second centred paragraph: "MobbinShop, if you're ready to leave forever, we'll send you an email with the final step to:"
- Centred email: "hello@meridianstudio345.example".
- Small centred grey pill that appears disabled: "Continue".
- Page background pale grey-green/off-white, darkened by the scrim.

## §4 Bottom sheet
- Bold left-aligned heading: "Tell us why you're leaving".
- Four left-aligned radio rows; empty grey circles except the second:
  - "I'm getting too many emails"
  - "I accidentally made another account" — selected: solid filled blue circle with a white centre dot
  - "I'm concerned about privacy"
  - "Other"
- Bold left-aligned note: "Don't worry about it! If you need it, here's more info on multiple accounts".
- Two pill buttons side by side at the bottom: "Cancel" (left, light grey fill, dark text) and "Send email" (right, bright red/pink-red fill, white text).
- No other text, icons, photos or illustrations on the phone screen.

## §5 Text in reading order
"9:41" · "Delete your account" · "Deleting your account is permanent and means you won't be able to get your Pins or boards back. All your Meridian Studio 345 account data will be deleted." · "MobbinShop, if you're ready to leave forever, we'll send you an email with the final step to:" · "hello@meridianstudio345.example" · "Continue" · "Tell us why you're leaving" · "I'm getting too many emails" · "I accidentally made another account" · "I'm concerned about privacy" · "Other" · "Don't worry about it! If you need it, here's more info on multiple accounts" · "Cancel" · "Send email".

## §6 Forms, pricing, media
- Four radio rows (second selected); no text inputs. No prices ("USD" ×0). No testimonials. Video 0, iframe 0, `<img>` 0.

## §7 Notes
- Mobbin's own labels are not screen content and are not built: title "Meridian Studio 345 iOS Delete & Deactivate Account Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Delete & Deactivate Account", "Deleting & Deactivating Account", "See similar" pill, "Explore similar screens".
- The downloaded CSS belonged to Mobbin (page 512,478 bytes), not to the screen, so it is not used for §8A.
- The email is the demo address shown on the capture and is built as displayed.
- Nothing is cropped in the source: scrolled, the whole phone including its rounded bottom corners and the full "Cancel" / "Send email" row is visible.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | — | Unverified | not recorded |
| 2 | Dimmed "Delete your account" page (static) | — | Unverified | not recorded |
| 3 | Heading "Delete your account" (static) | — | Unverified | not recorded |
| 4 | Bottom sheet "Tell us why you're leaving" + radio rows (static) | — | Unverified | not recorded |
| 5 | Sheet note + "Cancel" / "Send email" buttons (static) | — | Unverified | not recorded |
| 6 | Modal scrim over the underlying page (static) | — | Unverified | not recorded |
| 7 | Screen-to-screen transition (single screen; not observed) | — | Unverified | not recorded |
| 8 | 0 `<video>` in the built HTML | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule in the replica CSS (no animation to reduce) | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
- Only one portrait phone screen was observed. Build at 390px phone width inside a rounded phone frame centred on a white page; on narrow viewports the frame scales to the viewport width.
