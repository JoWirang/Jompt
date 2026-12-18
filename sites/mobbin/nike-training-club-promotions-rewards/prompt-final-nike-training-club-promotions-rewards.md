# Halcyon Co 20 Training Club — Member Rewards Carousel, iOS (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding nothing.

## Goal
Build one self-contained `index.html` that shows a single tall portrait phone screen (about 390px wide, rounded corners) centred on a plain white page: the Halcyon Co 20 Training Club "YOUR Halcyon Co 20 MEMBER REWARDS" carousel with the "MEMBER SHOP" card in view. All UI text is English and must be copied verbatim.

## Rules
- Copy every UI string verbatim. Exactly one H1: "MEMBER SHOP" (shown on two lines "MEMBER" / "SHOP").
- Colours in words: medium/light-grey screen background; white status bar text; bold black uppercase header; photo cards with rounded corners; white card text; small white/grey pagination text; white home indicator.
- Generic system sans-serif stack (bold, condensed uppercase for headings is fine); no web fonts.
- No external resources: no images, `<video>`, `<audio>` or `<iframe>`. Build the photos as labelled CSS colour panels (iridescent purple/magenta jacket with pink diagonal stripes on a warm peach wall; a runner against a pale blue sky).
- The back chevron "<" is the only control; it has no target, so mark it `data-dead`.
- STRICTLY do NOT build the birthday card (card 01) seen once and not reproducible: no "Your Birthday Treat", "CODE: TRAINING15", "SHOP NOW", "15% OFF" or any other birthday-card text. It is only noted in §12.
- Do NOT build prices, discount codes, a "SHOP NOW" button, a bottom navigation/tab bar, search bar, settings/profile icons, or any call-to-action on the cards.
- Mobbin gallery labels and the viewer's footer bar are not screen content. No motion was observed; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- Tall portrait phone screenshot with rounded corners; light/medium-grey screen background. No notch, no Dynamic Island.

## §2 Header, status bar and home indicator
- Status bar (white over grey): left "9:41"; right cellular bars, Wi-Fi fan, battery (almost full). No carrier name.
- Header below: back chevron "<" on the left and, centred, a bold black uppercase title "YOUR Halcyon Co 20 MEMBER REWARDS".
- Home indicator: a short thin white/light-grey bar at the bottom of the runner card, just above the phone's bottom edge, overlapping the photo.

## §3 Carousel
- Just below the header, a thin horizontal sliver (about 15px) of the previous card peeks out: skin/blonde-hair tones and a pale strip, no readable text (bottom edge of card 01).
- Card 02 — "MEMBER SHOP" (fully visible main card), rounded photo filling most of the width:
  - A woman photographed from the chin/neck down, curly brown hair at the sides, wearing an iridescent purple/magenta hooded jacket with pink diagonal stripes and "KEEP MOVING" on the chest in yellow with a pink outline (partly hidden by stripes and folds), matching iridescent purple shorts with a black waistband, a small black-and-white "Halcyon Co 20" label at the waist and a zip pocket on the right leg; left hand hanging at her side with a thin gold bracelet; warm peach/tan studio wall behind.
  - White text bottom-left, in order: small "Member Access", then large bold two-line "MEMBER" / "SHOP".
  - No buttons or other text on this card.
- Pagination centred below the card in small white/grey text: "02 / 03".
- Card 03 — only partly visible: a man running in left-facing profile against a pale blue sky, short dark hair, black sleeveless athletic top, a watch on his left wrist, left arm bent with an open hand at the card's lower left. No text. Cropped at the bottom edge of the phone.

## §4 Text (reading order, all seen)
- "9:41" — "YOUR Halcyon Co 20 MEMBER REWARDS" — "KEEP MOVING" (on the jacket) — "Member Access" — H1 "MEMBER SHOP" — "Halcyon Co 20" (waistband label) — "02 / 03".

## §5 Forms, prices, testimonials, media
- No inputs or links besides the back chevron. No prices ("USD" ×0). No testimonials. 0 videos, 0 iframes, 0 `<img>`.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Not verified | not recorded |
| 2 | Header "YOUR Halcyon Co 20 MEMBER REWARDS" (static) | none | Not verified | not recorded |
| 3 | Card 01 sliver (static, no readable text) | none | Not verified | not recorded |
| 4 | "MEMBER SHOP" card (static photo) | none | Not verified | not recorded |
| 5 | Pagination "02 / 03" (static) | none | Not verified | not recorded |
| 6 | Runner card 03 (static photo, cropped) | none | Not verified | not recorded |
| 7 | Home indicator (static) | none | Not verified | not recorded |
| 8 | Video (none; 0 `<video>` in build) | — | Verified absent | not applicable |
| 9 | prefers-reduced-motion rule (present; nothing animates) | — | Verified | not applicable |
| 10 | Loader (none) | — | Verified absent | not applicable |

The downloaded stylesheet belongs to the Mobbin gallery page, so no screen durations could be measured.

## §12 Notes
- Mobbin gallery chrome (not built): title "Halcyon Co 20 Training Club iOS Promotions & Rewards Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tag "Promotions & Rewards", "See similar", "Explore similar screens".
- A birthday card (card 01) was read once in a single zoomed crop but could not be reproduced after reloads, a new tab or opening the source image (720 × 1679 px WebP starting at the Member Shop card). It is an unverified single observation and is NOT built.
- The source image itself ends mid-way through card 03 and holds only the bottom edge of card 01.
- A black viewer footer bar seen only when the image file was opened directly is not part of the screen and is not built.

## Responsive
- Only the portrait phone screen was observed. Keep the frame about 390px wide and centred; shrink to the viewport width on narrower screens.
