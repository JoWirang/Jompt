# EchoShift Press — iOS pen pal profile (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the profile screen of a letter-writing pen pal app, showing writing preferences, topics and languages.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Imagery and icons as CSS shapes or inline SVG; no `<img>`, `<video>` or `<audio>`.
- Use a system sans-serif stack (-apple-system, system-ui); the exact typeface was not recorded.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, similar screens) is not part of the screen and is not built.
- Colours are visual estimates from the capture.

---

# Replica Specification

## §1 Identity
- Product: EchoShift Press (fictional stand-in), iOS app.
- Screen: iOS pen pal profile.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Status bar "9:41" with signal, Wi-Fi and battery icons.
- Back chevron "<", title "Arin", menu "..." on the right. No greeting, avatar or bio.

## §3 Stats rows
- "Sent:Received Ratio ( ≈1:1 )" with a small crown icon.
- "Stamp Collection" — "89 >" (tappable row).

## §4 Writing Preferences
- "Letter Length: Long".
- "Reply Time: As Soon As Possible".

## §5 Topics
- Filled amber chips (Common Topics): "Adventure", "Casual", "Climate", "Depression", "Family", "Fitness", "Food", "Future", "Health", "Life", "Movies", "Nature", "Psychology", "Relationships", "Travel".
- Outline chips (Others): "Anime", "Astrology", "Business", "Career", "COVID-19", "Culture", "Fantasy", "Humor", "Language", "Martial Arts", "Pets", "Philosophy", "Reading", "Religion", "Writing".
- Legend: "Common Topics" (amber square), "Others" (outline square).

## §6 Languages
- "বাংলা" — 5 of 5 amber dots filled.
- "English" — 4 of 5 filled, 1 empty.
- Dark navy floating "+" button at the lower right and the iPhone home indicator. No tab bar.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Screen content (static capture) | Page load | not recorded | B |
| 2 | Button taps | Tap | not tested | B |
| 3 | Transitions between screens | Navigation | not observed (single screen) | B |
| 4 | Loader / preloader | Page load | none | X |
| 5 | Video or autoplay media | Page load | none | X |
| 6 | Pop-up or cookie banner | Page load | none | X |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Above 420px wide: the phone frame is centred with a soft outline and shadow.
- At 420px and below: the frame fills the viewport edge to edge with no rounded corners.

## What Does Not Exist
- No prices, balances or currency.
- No avatar, bio or tab bar.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
