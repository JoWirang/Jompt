# Kestrel Works Nine — 360° VR Experience Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds immersive single-screen landing pages with a full-bleed 3D scene, a dark-blue loader and small uppercase labels.

## Goal
Build a 1:1 replica of the Kestrel Works Nine 360° VR experience site (kestrelworksnine.example), page title "Home - Kestrel Works Nine 360 Video and VR". One `index.html`, a single non-scrolling full viewport, plus an About view (`#/about`).

## Rules
- Copy text verbatim and in uppercase where shown. There is no H1 on the home view; "Kestrel Works Nine | 360" is logo text, not a heading.
- No cookie banner, modal, pop-up or sign-in wall. The only overlay is the site's own loader.
- The page never scrolls: top strip, scene and bottom strip stay fixed. No footer.
- Fonts: a rounded display sans for labels, a humanist sans for body (generic stacks). Colours: loader dark blue #263441 (rgba(38,52,65,0.9)), black #222, white #fff.
- No video, no iframe. The 3D scene is drawn with CSS gradients / inline SVG.

---

# Replica Specification

## §1 Identity
Kestrel Works Nine | 360 — an interactive journey through a terraced mountain, temples and sacred spaces, made with 360° cameras, 3D modelling and sound design for VR.

## §2 Loader
Dark blue screen, multicoloured triangular mountain logo, "Kestrel Works Nine | 360", "LOADING" with a percentage counting 0 → 92%, holding at 92% before completing. Exit: two #222 halves slide apart (0.7s, delay 0.3s, cubic-bezier(0.645,0.045,0.355,1)).

## §3 Top strip
Left: "Laurel Gallery HONORS" badge. Right: "ABOUT THE EXPERIENCE" link plus small "f" and bird share icons.

## §4 Scene
Full-screen scene: green terraced mountain, stone ruins, valley and blue cloudy sky. Centre: large multicoloured triangular mountain logo, "Kestrel Works Nine | 360", two diamond buttons "LOW BANDWIDTH EXPERIENCE" and "HIGH BANDWIDTH EXPERIENCE".

## §5 Bottom strip
Left: headset icon + "THIS EXPERIENCE IS BEST VIEWED WITH A VR HEADSET AND A GOOD PAIR OF HEADPHONES". Right: "CRAFTED BY Vantor | 360 FLY".

## §6 About view
H1 "ABOUT THE Kestrel Works Nine EXPERIENCE", a narrow mountain image strip, a large empty white area on the left half, and text on the right summarising the experience (mountain, temples, sacred spaces; 360° cameras, 3D modelling, sound design; accessible to anyone with an internet connection).

## §7 Other paths
/pricing, /blog, /contact, /careers return a plain browser 404 ("This kestrelworksnine.example page can’t be found", "HTTP ERROR 404"). Not built.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Loader halves exit | 0.7s, delay 0.3s | cubic-bezier(0.645,0.045,0.355,1) | verified |
| 2 | Loader holds at 92% | long pause | none | verified |
| 3 | Logo spin (.animate-img) | 2s infinite | linear | verified |
| 4 | Image / VR wrapper | 0.3s | ease-out | verified |
| 5 | Diamond buttons hover | 0.3s | ease-out | verified |
| 6 | Navigate button hover | 0.2s | ease-out | verified |

## Responsive
Single viewport at every width; on narrow screens the bottom strip texts stack and the diamonds shrink.

## What Does Not Exist
H1 on home, scrolling, footer, products, prices, testimonials, contact details, video, iframe, cookie banner, reduced-motion rules in the source.

## Build
One `index.html`, inline CSS/JS, hash route `#/about`, loader that counts to 92%, pauses, then finishes. Respect prefers-reduced-motion.

## Verify
- Home is one non-scrolling screen with no H1 and the two diamond buttons.
- Loader shows LOADING + % and splits apart on exit.
- No external requests, no media tags.
