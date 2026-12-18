# Sprigly Eats — Mobile Splash Screen (1:1 Replica Prompt)

## Role
Rebuild one captured mobile screen of the Sprigly Eats food-delivery app as a faithful, self-contained replica. This is a reference reconstruction of a single static frame, not a redesign and not the full app.

## Goal
Recreate the splash screen exactly: a tall portrait phone frame with strongly rounded corners, centred on a plain white page, filled edge to edge with flat bright mint green, a white status bar, a black two-line wordmark set slightly above the vertical centre, and a black home indicator at the bottom. Nothing else.

## Rules
- Build only from this prompt and the companion specification; do not browse or copy source assets.
- Copy text verbatim. The only words on the screen are `9:41` and the wordmark `Sprigly` / `Eats`.
- Do not add headlines, taglines, buttons, loaders, progress bars, version numbers, legal text, food imagery, maps, logos or icons beyond the status-bar glyphs.
- Do not build the gallery's own chrome (page title, breadcrumb `Explore > Mobile > Screens`, `Save` / `Copy` buttons, tags, `See similar` pill, `Explore similar screens`). It is not screen content.
- No video, audio, image files, external fonts, scripts or network requests. Wordmark is live text; status-bar icons are inline SVG or CSS shapes.
- The green hex value is an estimate from appearance; no colour value was stated by the source.
- Use generic system sans-serif stacks only.

---

# Replica Specification

## §1 Identity
Sprigly Eats is a fictional food-delivery app. The captured frame is its launch (splash) screen. Palette: bright mint green `#06C167` (estimate) for the whole screen, white `#FFFFFF` for status-bar items and the page around the phone, black `#000000` for the wordmark and home indicator. Typography: generic sans-serif; line 1 medium/regular weight, line 2 visibly heavier.

## §2 Page and phone frame
- Single page, white background, phone frame centred horizontally and vertically.
- Frame: portrait, about 390 px wide with a tall aspect (about 390 × 844), very rounded top and bottom corners. No device bezel art is required.
- One flat mint-green surface fills the entire screen: no gradient, pattern, photo, illustration, shadow or texture. The same green fills top, middle and bottom.

## §3 Status bar
- Top edge, white on green.
- Left: `9:41` in small white sans-serif.
- Right, left to right: cellular signal (four rising white bars), Wi-Fi fan icon (white), battery (white outline, appears full or nearly full).
- No location arrow, alarm, VPN or other icons. No notch or camera cutout interrupts the status bar.
- No app header and no app footer.

## §4 Wordmark (H1)
- Centred horizontally, slightly above the vertical centre, with large empty green space above and below.
- Two stacked lines, left-aligned to each other, black:
  - Line 1: `Sprigly` — medium/regular weight sans-serif.
  - Line 2: `Eats` — heavier/bolder sans-serif.
- Mark the wordmark up as the screen's single H1 (`Sprigly Eats`).
- No graphic logo mark, no icon variant, no tagline.

## §5 Lower screen and home indicator
- Large empty green area below the wordmark continuing to the bottom edge.
- At the very bottom, centred: a short, thin, black horizontal home-indicator bar a few pixels above the rounded bottom edge.
- No bottom text, buttons or tab bar.

## §6 Forms, pricing, testimonials, media
- No forms. No prices (literal `USD` appears 0 times). No testimonials.
- Video 0, iframe 0, raster images 0.

## §7 Gallery notes (not built)
The gallery labels the frame with a title, the description `Sprigly Eats logo displayed on a solid green background.`, breadcrumb `Explore > Mobile > Screens`, tags `Splash Screen`, `Creating Account`, `Favoriting & Pinning`, `Logging In`, `Onboarding`, and a `See similar` pill. None of these are part of the screen.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static text) | not recorded | not recorded | Unverified |
| 2 | Wordmark line `Sprigly` (static) | not recorded | not recorded | Unverified |
| 3 | Wordmark line `Eats` (static) | not recorded | not recorded | Unverified |
| 4 | Empty green area, top (static) | not recorded | not recorded | Unverified |
| 5 | Empty green area, bottom (static) | not recorded | not recorded | Unverified |
| 6 | Home indicator (static) | not recorded | not recorded | Unverified |
| 7 | Screen-to-screen transition (single screen, not observed) | not recorded | not recorded | Unverified |
| 8 | Video in build | n/a (0 video) | n/a | Verified |
| 9 | prefers-reduced-motion rule present | n/a (nothing animates) | n/a | Verified |
| 10 | Loader (none on screen) | n/a | n/a | Verified |

The measured CSS on the capture page belonged to the gallery, not to this screen, so no screen motion values exist. Render the frame statically.

## Responsive
Source responsive behaviour was not observed. Keep the phone frame centred; below ~420 px viewport width, scale the frame to fit the viewport width while keeping its aspect and the wordmark position.

## What Does Not Exist
No headline, body copy, call to action (`Continue`, `Log in`, `Sign up`, `Get started`), food, restaurant, delivery, map, photo, illustration, icon mark, search field, input, keyboard, tab bar, navigation bar, back/close button, footer, spinner, progress bar, version number, copyright line, legal text, social proof, second state, animation, transition or interactive element. No status-bar time other than `9:41`. Nothing is cropped or blurred.

## Build
One self-contained `index.html` with inline CSS (and optional inline JS). No external requests, media tags or external fonts. Wordmark as live text, status-bar glyphs as inline SVG. Include a `prefers-reduced-motion` rule even though nothing animates.

## Verify
Confirm: only `9:41` and `Sprigly` / `Eats` appear on the screen; one H1; flat green fill with no gradient; four signal bars, Wi-Fi and battery icons in white; centred black home indicator; frame centred on white; no gallery chrome; no external URLs or media tags; frame scales on narrow screens.
