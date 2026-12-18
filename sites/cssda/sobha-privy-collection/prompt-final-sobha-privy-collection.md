# Solstice Works West — Luxury Villas & Penthouses Collection (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a luxury real-estate collection homepage as a faithful, self-contained static replica.

## Goal
Recreate the Solstice Works West homepage: black preloader with counter, fixed header (Menu / wordmark that turns into a monogram / 3D Map), sunset villa hero with "The art OF THE SUBLIME", slow editorial statements, the pinned horizontal "THE THREE WORLDS" carousel, six tenets, "A CUT Above", a names-only testimonial and the fixed rounded cookie bar.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests; the source's muted loop videos become drawn panels (no `<video>`).
- Copy verbatim. No property names and no prices. The testimonial quote was not verified: show the name and role only.
- Statements observed only as summaries are built as summaries, not invented copy.
- Respect `prefers-reduced-motion` (the source has none; the replica adds it).

---

# Replica Specification

## §1 Identity
- Name: Solstice Works West — https://solsticeworkswest.example. Title "Solstice Works West – Luxury Villas & Penthouses in Dune Bay".
- Type: handpicked collection of the rarest luxury villas and penthouses.
- Palette: black #1f1e1e, grey #5f5f5f, white #fff, warm sunset photo tones.
- Type: clean sans for UI, high-contrast display serif for headlines, a light wide sans for labels (generic stacks).

## §2 Preloader
- Black, centred monogram, counter bottom right climbing to "100"; logo gradient 2.6s; replays on reload.

## §3 Header (fixed)
- "Menu" left, "3D Map" right; centre shows "THE Solstice Works West" on load and a small interlaced S monogram after scrolling.

## §4 Hero
- Full-bleed sunset photo of a modern villa.
- H1 "The art OF THE SUBLIME" (letters fade/slide in); label "A HANDPICKED Solstice Works West"; "Scroll" arrow; thumbnail "3D OPEN THE MAP".

## §5 Statements
- H2 "OF THE RAREST LUXURY HOMES" — intro to a handpicked collection at the city's most iconic addresses (summary).
- "THE FEELING THAT CAN ONLY BE CAPTURED BY CALLING IT SUBLIME".
- H2 "SOME CREATIONS MERIT A PLACE ABOVE THE LOFTY ADAGE OF LUXURY" — villas and penthouses at iconic addresses (summary).
- H2 "EVOKING A SENSATION CHASED BY SO MANY, ATTAINED BY SO FEW" (summary).
- Headings fade in line by line; photos slowly zoom while scrolling.

## §6 The three worlds (pinned horizontal)
- Label "1 Solstice Works West"; H2 "THE THREE WORLDS"; worlds "VILLAS" · "PENTHOUSES" · "3D Map"; images move left as the page scrolls down (move-left 1.6s cubic-bezier(.7,0,.3,1)).

## §7 Tenets
- H2 "TENETS"; H3 "Expansive SPACES", "Iconic ADDRESSES", "Uncompromising FINESSE", "Exclusive AMENITIES", "Exceptional SERVICE", "Extraordinary PRIVACY", each with a short paragraph (summary).

## §8 A CUT Above
- H3 "A CUT Above"; quote carousel with pagination "1—3" and previous/next arrows; slide 1: "MR. ARJUN VARMA" — "CHAIRMAN Solstice Works West REALTY" (quote text not verified).

## §9 Footer (listing only)
- "THE Solstice Works West", "Solstice Works West", "© 2026 The Solstice Works West. All Rights Reserved", "Website by Vista Infra Studio", "Instagram", "LinkedIn", "Facebook", "Youtube"; scrolling footer text (30s linear infinite).

## §10 Cookie bar (fixed, rounded, dark, centred at the bottom)
- "This website uses cookies" / "We use cookies to improve your browsing experience, analyse site traffic and personalise content. By continuing to browse, you consent to our use of cookies." / "Accept" / "Privacy Policy".

## §11 Other pages (documented)
- /pricing, /about, /blog, /contact, /careers: bare server 404 — "404 Not Found" and "nginx".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header fixed | n/a | n/a | Verified |
| 2 | Cookie bar fixed | n/a | n/a | Verified |
| 3 | Preloader logo gradient | 2.6s forwards | ease | Verified |
| 4 | Footer text marquee | 30s infinite | linear | Verified |
| 5 | Move-left | 1.6s | cubic-bezier(.7,0,.3,1) | Verified |
| 6 | Gradient flow | 1.5s infinite | linear | Verified |
| 7 | Clip-path / transform reveal | 1.4s | cubic-bezier(.29,.52,.5,1) | Verified |
| 8 | Opacity fade | 1s | cubic-bezier(.7,0,.3,1) | Verified |

## Responsive
- Desktop observed. Horizontal section falls back to a vertical stack under 800px.

## What Does Not Exist
- No prices, no property names, no modal, no bot check, no contact details.

## Build
- Single `index.html` with JS for the preloader counter, header swap, scroll-linked horizontal track and quote carousel.

## Verify
- Copy verbatim; counter reaches 100; header swaps to monogram; horizontal track follows scroll; no network requests.
