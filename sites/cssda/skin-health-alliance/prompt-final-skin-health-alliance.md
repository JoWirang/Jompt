# Brightwell — Skin Health Accreditation Charity (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a skin-health accreditation organisation homepage as a faithful, self-contained static replica.

## Goal
Recreate the Brightwell homepage: white header with nav and "#BrightwellForSkin" button, lavender hero block with three big statistics, research, latest articles, partner brands, psychodermatology, campaign video panel, "Follow us" grid and footer — with the centred cookie consent modal the source shows on every page.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts, iframes or requests; no video element ("Play the video" opens nothing).
- Copy verbatim. The homepage has no H1. Statistic labels were not recorded: show only "71%", "62%", "81%".
- No products, prices or testimonials. Unreadable logos and social posts become empty labelled tiles.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Brightwell — https://brightwell.example. Title "Brightwell | Home".
- Type: independent skin-health accreditation body and dermatology reviewer; trusted, dermatologist-reviewed information for the millions living with skin conditions.
- Palette: white, dark green #0a4533, ink #101828, greys #e5e7eb / #6a7282, blue #155dfc, slate #adc4cf, lavender hero block.
- Type: a condensed display serif for headings, a geometric sans for body (generic stacks).

## §2 Header (white)
- "Latest on Brightwell", "Know your Brightwell", "What we do", "Our partners", "Get accredited"; button "#BrightwellForSkin".

## §3 Hero
- Large empty lavender block on the left; on the right H3 "71%", "62%", "81%".

## §4 Mission and research
- Summary: millions of people live with skin conditions and many do not know where to turn; Brightwell gives trusted, dermatologist-reviewed information and helps people find products and brands they can trust. Research findings and latest skin articles follow.

## §5 Partners
- H3 "Our latest partners and accredited brands" — "Pellucid" plus unnamed logo tiles.

## §6 Psychodermatology
- H3 "Psychodermatology: Brightwell and Mind".

## §7 Campaign
- H3 "We Stand For Brightwell"; H3 "#BrightwellForSkin"; button "Play the video" (panel, no video).

## §8 Follow us
- H3 "Follow us"; grid of empty social tiles.

## §9 Footer
- "hello@brightwell.example", "+44 (0)20 0000 0146", "40 Meadow Green Lane, Ashbury AB1 2CD, United Kingdom", "© 2026 Brightwell".

## §10 Cookie modal
- Centred over the page after the first scroll: "This website uses cookies"; tabs "Consent" / "Details" / "About"; toggles "Necessary" (on, disabled), "Preferences", "Statistics", "Marketing" (off); buttons "Deny", "Allow selection", "Allow all". Never dismissed during observation; the replica lets any button close it.

## §11 Other pages (documented)
- /pricing, /about, /blog, /contact, /careers: dark green 404 — "404", "The page you are looking for does not exist.", "Return home".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie modal fixed in centre | not recorded | not recorded | Not verified |
| 2 | Progressive image load | not recorded | not recorded | Not verified |
| 3 | Autoplay / video / measured animation | none | — | Verified |

## Responsive
- Desktop observed. Stack hero and grids under 800px.

## What Does Not Exist
- No H1, no products, no prices, no testimonials, no video element.

## Build
- Single `index.html`; modal appears after the first scroll.

## Verify
- Copy verbatim; statistics without invented labels; modal shows after scrolling; no network requests.
