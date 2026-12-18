# Cinder Works 62 — Product Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal full-screen portfolio landings with a persistent loading state and a phone mock-up.

## Goal
Build a 1:1 replica of the Cinder Works 62 portfolio homepage (cinderworks62.example), tab title "Cinder Works 62 / Product Designer". One `index.html`, a single fixed full-screen view (Variant A, the persistent loading screen).

## Rules
- Copy text verbatim. There is no heading anywhere on the homepage (H1 count 0) and no footer.
- No prices, testimonials, email, address or phone. No cookie banner or pop-up.
- The page does not scroll: a fixed, full-screen dark purple view.
- The loader keeps spinning and never finishes (1.2s linear infinite is a replica choice, not a measured value).
- Fonts: a heavy display face, a soft grotesk and a neutral grotesk, as generic stacks. The source has no reduced-motion rule; the replica adds one.
- No video, no external images; the phone mock-up is a CSS/SVG placeholder.

---

# Replica Specification

## §1 Identity
Cinder Works 62 — product designer portfolio. The observed state is a persistent loading screen; an interactive 3D "webspace" scene (Variant B) appeared once and is documented but not built.

## §2 Loading screen (Variant A)
Full-screen dark purple background. Centre: a small spinning loader above the text "CREDITS WILL DO FINE…".

## §3 Identity block (bottom left)
"Cinder Works 62" / "PRODUCT DESIGNER" / "@cinderworks62".

## §4 Phone mock-up (bottom right)
A 144 × 180 px phone mock-up showing a play button on a green background (labelled placeholder; the image was pending on first load).

## §5 Variant B (documented only)
A bright 3D scene seen once and gone after one scroll: three small icons (social, network, mail) in a black pill top left; large green "WELCOME TO MY WEBSPACE"; a seated figure among blue cubes with a green shopping bag; orange "MAKE ME JUMP THROUGH HOOPS" and "TAKE ME FOR A SPIN"; control hints "SPACE TO JUMP", "TO LOOK"; the same identity block and phone mock-up. Rendered by JS 3D; not in raw HTML. Not built.

## §6 Other paths
/pricing, /about, /blog, /contact, /careers show the site's own 404: H1 "Page not found", "This page doesn’t exist or has moved.", "Back to home" on white. Not built.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Site-builder JS appear effects (12×) | not recorded (JS-driven) | not recorded | verified |
| 2 | Persistent spinning loader (never completes) | persistent | linear (replica) | verified |
| 3 | Scroll does not move (fixed full-screen) | n/a | n/a | verified |
| 4 | Variant B appears once then disappears | not recorded | not recorded | not observed |
| 5 | Phone mock-up image pending on first load | not recorded | not recorded | not observed |
| 6 | Header position (no measurable header) | not recorded | not recorded | not observed |
No @keyframes or animation-name in source CSS; two position:fixed rules.

## Responsive
Only desktop observed. On narrow screens keep the loader centred, the identity block bottom left and the phone mock-up bottom right, scaled down.

## What Does Not Exist
No headings, nav, footer, prices, testimonials, contact details, cookie banner or Variant B scene in the build.

## Build
One self-contained `index.html`: inline CSS (and minimal JS if needed), generic font stacks, CSS/SVG placeholders, `prefers-reduced-motion` stops the spin, no external resources.

## Verify
- Zero headings; body does not scroll.
- Loader + "CREDITS WILL DO FINE…" centred; identity block bottom left; phone mock-up bottom right.
- No `<video>`, `<audio>`, `<iframe>`, external fonts or http(s) resources.
