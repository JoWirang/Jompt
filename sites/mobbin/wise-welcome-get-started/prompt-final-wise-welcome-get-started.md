# Larkspur Remit — Money Transfer App Welcome Screen (1:1 Replica Prompt)

## Role
Rebuild the welcome / get-started screen of the Larkspur Remit money transfer app as a self-contained, accessible replica of a static gallery capture. This is a reference reconstruction, not a redesign.

## Goal
Show a single tall portrait phone screen (390px wide, rounded corners, dark frame) centred on a plain white page: status bar `9:41`, a thin dark line under it, a large painted globe with six gold coins orbiting diagonally, the three-line headline `ONE ACCOUNT FOR / ALL THE MONEY IN / THE WORLD`, two pale-lime pill buttons `Log in` and `Register`, a full-width black pill `Sign in with Orchard`, and a black home indicator.

## Rules
- Copy text verbatim; the headline is all caps.
- One H1 only: `ONE ACCOUNT FOR ALL THE MONEY IN THE WORLD`.
- No Larkspur Remit wordmark, logo or name text inside the app screen. The dark attribution strip found under the exported image file belongs to the gallery, not the screen — do not build it.
- Globe and coins are CSS shapes or inline SVG; the sign-in mark is a small generic leaf glyph. No video, audio, image files, external fonts, scripts or requests. System sans-serif only.
- Do not invent coin emboss symbols, continents, currency signs or text on the globe.
- Do not build gallery chrome (page title, breadcrumb, Save/Copy, tags `Welcome & Get Started`, `Illustration`, `Button`, `Creating Account`, `Logging In`, `Onboarding`, "See similar", "Explore similar screens").
- No prices, input fields or forms. Support narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Larkspur Remit (`larkspurremit.example`), international money account app, English onboarding screen. Captured as one static screen in a design gallery (ScreenShelf). The gallery page's own CSS belongs to the gallery and is not used. No screen animation values were recorded.

Palette (visual): background white `#FFFFFF`; thin line dark olive / near black `#1E2A12`; globe turquoise `#2EC4D6`, deep blue `#163C8C`, green `#3BAA5C` with a purple-pink stroke `#B65BB8`; coins gold `#F5C542` with orange shading `#D9861E`; lime buttons `#A6EB7A` with dark-green text `#1A3A06`; sign-in button black `#000000` with white text; headline black.

## §2 Status bar and line
Black on white: `9:41` at left; cellular signal, Wi-Fi and battery icons at right. Directly below, inside the screen image, a thin dark-olive / near-black horizontal line with slightly rounded ends, running almost the full width with small side margins. It has no text, icon or label and its function is not stated — build it as a line only, with no assumed function.

## §3 Illustration
After a large empty white gap: one big globe, centred slightly left, with a painterly texture — turquoise/cyan on top, dark blue in the middle, green at the lower right, with a purple-pink brush stroke across the centre; no continents, borders, labels or legible text.
Six gold coins arranged diagonally across the globe from lower left to upper right, as if orbiting: two overlapping front-facing coins at lower left; two thin side-on coins in the middle (one over the globe's left side, one over its centre-right); two overlapping front-facing coins at upper right. Each front-facing coin carries an embossed flag-like mark that is not legible at this resolution — keep it an abstract emboss. Bright gold/yellow-gold with orange shading.

## §4 Headline
After another large white gap, centred, very bold, condensed, all caps, black sans-serif, three lines with tight leading: `ONE ACCOUNT FOR` / `ALL THE MONEY IN` / `THE WORLD`. This is the H1.

## §5 Buttons and home indicator
Near the bottom, with a medium gap above:
- A row of two equal-width, fully rounded (pill) pale-lime buttons with dark green/black text: left `Log in`, right `Register`.
- Below, with a small gap, one full-width black pill with white text: a small white mark left of the words `Sign in with Orchard`, the whole label centred.
Home indicator: short, thick black bar centred just above the bottom edge.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Globe + gold coins illustration (static; animation not measured) | not recorded | not recorded | Unverified |
| 2 | Headline `ONE ACCOUNT FOR ALL THE MONEY IN THE WORLD` (static text) | not recorded | not recorded | Unverified |
| 3 | `Log in` / `Register` buttons (static; transitions not measured) | not recorded | not recorded | Unverified |
| 4 | `Sign in with Orchard` button (static; transition not measured) | not recorded | not recorded | Unverified |
| 5 | Thin line under the status bar (static) | not recorded | not recorded | Unverified |
| 6 | Status bar `9:41` (static text) | not recorded | not recorded | Unverified |
| 7 | Transitions between screens (single screen; not observed) | not recorded | not recorded | Unverified |
| 8 | Video (none on the screen) | n/a | n/a | Verified |
| 9 | `prefers-reduced-motion` support | n/a | n/a | Verified |
| 10 | Loader (none on the screen) | n/a | n/a | Verified |

A very gentle float on the coins is allowed as an embellishment only if it is fully disabled under reduced motion; the source showed none.

## Responsive
Only the phone screen was observed. Keep the 390px framed screen centred on wide screens; on narrower viewports let it fill the width with no horizontal scroll and keep the two lime buttons side by side.

## What Does Not Exist
No navigation bar, back button, search, input fields, forms, footer text, prices, testimonials, app wordmark or logo inside the screen, legible coin symbols or globe text, video or loader. The exported file's attribution strip (brand flag, name, "curated by" and gallery logo) is not part of the screen.

## Build
Create one self-contained `index.html` with inline CSS and optional small inline JavaScript. Globe as layered radial/conic gradients or inline SVG; coins as gradient ellipses. No external requests, image/audio/video tags or external fonts.

## Verify
Check the reading order: `9:41`, thin line, globe and coins, H1 `ONE ACCOUNT FOR ALL THE MONEY IN THE WORLD`, `Log in`, `Register`, `Sign in with Orchard`, home indicator. Confirm a single H1, no brand name inside the screen, lime and black pills, mobile reflow, and no external URLs or media tags.
