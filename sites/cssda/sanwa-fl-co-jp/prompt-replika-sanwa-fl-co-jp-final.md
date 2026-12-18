# Margin Journal Nine — Creative Facade Lab Corporate Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding the observed first view of a corporate site as a self-contained static replica.

## Goal
Recreate the Margin Journal Nine homepage first view: a thin header (MENU / red CONTACT block / EN) over a full-bleed photo of a blue steel-and-glass lattice structure, with a white tagline and a large company name.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests.
- Draw the lattice photo with CSS/SVG (blue gradients and a white grid of struts).
- Copy is verbatim. The observation is PARTIAL: it stopped at a cookie dialog, so nothing below the first view is invented.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Margin Journal Nine — https://marginjournalnine.example (English page /en/).
- Type: company site of a lab working with architects, designers and artists.
- Palette: blue #2143bf (also #1634a2, #1302bf), red #fa051c for the CONTACT block, white #fff, black #000, greys #ccc / #f4f4f4.
- Type: bold sans-serif for the company name; small, widely tracked uppercase for the tagline. Generic sans-serif stack (a serif stack exists for Japanese copy).

## §2 Header
- One row across the top: "MENU" on the left; "CONTACT" as a solid red block and "EN" on the right.
- Header links ease in with .65s cubic-bezier(0.165, 0.84, 0.44, 1).

## §3 Hero (first view)
- Full-bleed photo of a blue steel-and-glass lattice structure filling the screen (rendered late in the source: white first, photo after).
- Tagline in white small caps: "Soaring together on the wings of creativity with architects, designers and artists"
- Company name, large white bold sans: "Margin Journal Nine"
- Measured intro: a loading bar across the top of the first view (width 0 → 100% over 1.5s, then slides up); the background starts scaled 1.5 and eases to 1 over 3s; the company name fades in after a 2s delay.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | Delayed load | Cookie card | Appears between first and second view (5s timer, no transition) | Not verified | not recorded |
| Terminal-only | Load | Hero loading bar | Width 0 → 100%, then slide up | Measured | 1.5s |
| Terminal-only | Load | Background | Scale 1.5 → 1 | Measured | 3s |
| Terminal-only | Load | Company name | Fade in after delay | Measured | 2s delay |

## Responsive
- Only desktop was checked. Keep the header on one row and scale the company name with the viewport.

## What Does Not Exist
- The cookie dialog ("Personal Information Protection and Use of Cookies" with an "Agree" button) is documented only and NOT built.
- The small reCAPTCHA badge is not built.
- Hover states, second pages and the area below the first view were never observed and are not built.

## Build
- Single `index.html`: fixed header, 100vh hero with CSS/SVG lattice, tagline and name, intro animation.

## Verify
- Copy matches verbatim; CONTACT is a red block; no cookie banner; no network requests; reduced motion shows the final state at once.
