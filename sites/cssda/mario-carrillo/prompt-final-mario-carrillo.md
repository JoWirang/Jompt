# Meridian Studio Press — Creative Coder Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal artist portfolios: a white single viewport, a thin header, and one striking band of vertical gradient lines.

## Goal
Build a 1:1 replica of Meridian Studio Press (meridianstudiopress.example), the fictional portfolio of a creative coder and installation artist. One `index.html` with Home, About (`#/about`) and Contact (`#/contact`) views. Tab titles: "Meridian Studio Press", "About — Meridian Studio Press", "Contact — Meridian Studio Press".

## Rules
- Home has no heading, no paragraph copy and no buttons: header, gradient band, footer only. It does not scroll. The header is not fixed. No loader.
- Colours: white #fff, black #000; line gradients from #4C78A8, #70B2FF, #7bdcb5, #8e6cff, #DE3333, #F9BF03 (pink, purple, blue, cyan, green, orange, red).
- Type: a geometric display sans for the logo, a neutral grotesk for body (generic stacks).
- Motion tokens: --duration .5s / 1s, --ease cubic-bezier(0.075,0.82,0.165,1) (ease-out-circ), ease-out-cubic cubic-bezier(0.215,0.61,0.355,1), transform 350ms.
- No video, no iframe, no images: the portrait and artwork are CSS gradients.

---

# Replica Specification

## §1 Identity
Meridian Studio Press — a creative coder working with code and animation, exploring geometry, light and motion; large-scale installations across the Americas, Europe and Asia; based in Valmarin, Sorenza.

## §2 Header (white, static)
Logo "Meridian Studio Press" left; nav "Home", "About", "Work", "Archive", "Contact" right.

## §3 Home band
A full-width band of 10 vertical gradient lines (pink, purple, blue, cyan, green, orange, red) filling the middle of the viewport.

## §4 Footer
Left "(EM)" and "(IG)"; right "© 2026 Meridian Studio Press". No email, phone or address.

## §5 About view
No heading. Two paragraphs summarising the artist (code + animation; geometry, light and motion; installations in the Americas, Europe and Asia; based in Valmarin, Sorenza) and a portrait panel on the right.

## §6 Contact view
H2 "Contact", "For inquiries, collaborations, talks, or questions, please contact" hello@meridianstudiopress.example, links "Instagram", "Twitter", "Bluesky", "CV", and an artwork of concentric gradient rings.

## §7 404 (not built)
H6 "(404)", "Error", "Not Found", "Whoops! The page you're looking for doesn't exist...", "Back to home →", six gradient panels; tab "Null! — Meridian Studio Press".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | transform var(--duration) var(--ease) | .5s / 1s | cubic-bezier(0.075,0.82,0.165,1) | verified |
| 2 | all .5s ease-out-circ | .5s | cubic-bezier(0.075,0.82,0.165,1) | verified |
| 3 | transform 350ms ease-out-cubic | .35s | cubic-bezier(0.215,0.61,0.355,1) | verified |
| 4 | opacity var(--duration) ease-out-cubic | .5s / 1s | cubic-bezier(0.215,0.61,0.355,1) | verified |
| 5 | Keyframes, loader, video, iframe, img | none | — | verified absent |

## Responsive
Breakpoint 768px: below it the nav wraps under the logo and the About columns stack.

## What Does Not Exist
Headings and copy on home, scrolling on home, fixed header, loader, products, prices, testimonials, media tags, reduced-motion rules in the source (the build adds them).

## Build
One `index.html`, inline CSS/JS, hash routes that also set the tab title, gentle line entrance using the motion tokens, prefers-reduced-motion support.

## Verify
- Home shows only header, 10-line gradient band and footer.
- Contact copy and links are verbatim.
- No external requests or media tags.
