# NightRun 69 — Mobile Account Opening Screen (1:1 Replica Prompt)

## Role
Rebuild one captured mobile app screen of the NightRun 69 money app — its account-opening welcome screen — as a faithful, self-contained replica. This is a single static frame, not the full app and not a public homepage.

## Goal
Recreate the portrait phone screen exactly: status bar, `Personal` / `Business` segmented control, a central envelope-and-card illustration, the headline `Open an account in 5 mins`, a three-dash progress indicator, and two stacked full-width buttons, over a pale pink-lilac to violet vertical gradient.

## Rules
- Build only from this prompt and the companion specification; do not browse or copy source assets.
- Copy text verbatim. Do not change numbers. `5 mins` is a time, not money; no prices, balances or currency symbols appear.
- Do not invent other app screens, pages, forms, pop-ups, cookie banners or extra decoration.
- The source illustration is copyrighted: redraw the envelope and card with CSS shapes or inline SVG.
- Gallery chrome around the capture (header, breadcrumb, `Save` / `Copy`, tags, `See similar` pill, `Explore similar screens`) is context only; build the screen alone.
- No video, audio, image files, external fonts, scripts or network requests. Generic system sans-serif stacks only.
- Hex values are visual estimates, not stylesheet values.

---

# Replica Specification

## §1 Identity
Product: NightRun 69, a mobile money app. Screen: account opening / welcome. Gallery description: `Credit card graphic shown with account NightRun 69 call to action.` Gallery tags: `Welcome & Get Started`, `Segmented Control`, `Carousel`, `Progress Indicator`, `Illustration`, `Onboarding`. Observed 26 Nov 2026; English; no login or paywall.

Palette (estimates):
| Colour | Hex | Use |
|---|---|---|
| Pale pink-lilac | `#F3D9F2` | Top of screen gradient |
| NightRun violet | `#7B2FE0` | Bottom of gradient, card |
| Deep violet | `#4A148C` | Primary button `Open an account` |
| Mauve grey | `#B9A8C4` | Segmented control track |
| White | `#FFFFFF` | Text, secondary button, envelope |
| Near-black | `#1A1A1A` | Secondary text |

Typography: one system sans family. Segments small medium; envelope and card text small bold white; headline large bold white centred; button labels semibold. Radii: rounded phone frame, fully rounded pill buttons, rounded segmented control.

## §2 Status bar
`9:41` top left; cellular signal, Wi-Fi and battery icons top right.

## §3 Segmented control
Two segments: `Personal` (selected, white) and `Business`. Taps were not tested; a local visual toggle is acceptable.

## §4 Illustration
Central, large: an open white/grey envelope holding a violet card.
- On the envelope flap: `Let Your Money Grow`.
- On the card/envelope: `Welcome to NightRun 69 Money!`, `NightRun 69`, `PAYNET` (card-network wordmark), and in fine print `Your Key to a NightRun 69 Life` (legible only when zoomed).

## §5 Headline and progress
Headline: `Open an account in 5 mins` (large, bold, white, centred). Below it, three short dashes as a carousel/progress indicator, displayed statically (first dash active). Slide changes were not observed.

## §6 Buttons and bottom
- Primary: `Open an account` — full-width pill, deep violet, white label.
- Secondary: `Log in` — full-width, white label.
- Bottom: only the grey home-indicator bar. No greeting, account list, balance or bottom tab bar.

## §7 Forms, pricing, media
No forms, cart or checkout. No prices, numbers, balances or currency symbols. No video, audio, map, 3D or embeds. No light/dark mode variant observed.

## §8A Motion Table
| # | Movement | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Segmented control | Tap | Not tested | not recorded | Unverified |
| 2 | `Open an account` / `Log in` | Tap | Not tested | not recorded | Unverified |
| 3 | Hover effects | Hover | Not verified on screen | gallery default 150ms cubic-bezier(.4,0,.2,1) — gallery only | Unverified |
| 4 | Carousel slide change | Load | No movement observed | not recorded | Absent |
| 5 | Entrance of illustration and buttons | Load | Static final state | not recorded | Absent |
| 6 | Loader, pop-up, modal, marquee, counter, typing, autoplay | Load | None present | n/a | Absent |
| 7 | Video | Load | None; capture is a static image | n/a | Absent |

Documented movements: 0. Measured CSS on the capture page belonged to the gallery platform, not to this app, so render the screen statically.

## Responsive
Only a single portrait phone capture exists; there is no desktop version of an app screen. Build a ~390 px wide phone frame centred on a plain page; below ~420 px viewport width, let the frame fill the width.

## What Does Not Exist
No video, audio, cookie banner, pop-up, modal, form, loader, site navigation, website footer, copyright, contact details, pagination, load more, map, 3D viewer, embed, price or balance. Similar screens from the gallery are not part of the replica.

## Build
One self-contained `index.html` with inline CSS and minimal inline JS (segment toggle only). Illustration as CSS/inline SVG. No external requests, media tags or external fonts. Include a `prefers-reduced-motion` rule.

## Verify
Confirm order: status bar, segments, illustration with its four text lines, headline, three dashes, primary then secondary button, home indicator. All copy verbatim, gradient top-pale to bottom-violet, no currency, no gallery chrome, no external URLs or media tags, frame fits narrow screens.
