# Beacon Labs 92 — Design-Tool Plugin Showcase (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds playful, dark product showcases 1:1: game-cartridge style cards stacked in one centred column on a black page.

## Goal
Rebuild the Beacon Labs 92 plugin page (https://beaconlabs92.example), a maker's list of 15 free plugins for the Canvasly design tool, as one self-contained `index.html`. The plugin detail page that opens on click is external (Canvasly Community) and is not built.

## Rules
1. Copy text verbatim, including "Create illustrator like", "Get high quality" and "Variables and styles quickly…" (cut off as recorded).
2. Fifteen cards, in the recorded order, each tagged "FREE". No prices, no other tags.
3. No top navigation, no cookie banner, no pop-up, no chat widget, no loader, no video, no audio.
4. Measured colours: page #000, cards #0c0c0c / #141415, text #fff, grey descriptions, accent orange #ff4206, blue #066aff, pale blue #cbefff, pale peach #ffe4cb, "FREE" green #68ff32 on black, yellow #fffa6d. Radii 3 / 6 / 12 / 15px. Card size 344×382px.
5. Font names are not used: a clean grotesque sans for titles and copy, a monospace for labels and the side strip. Card title 16px bold capitals, description 14px, labels 11–12px, page heading 24px bold.
6. Preview images are drawn with CSS gradients / inline SVG in the card's colour family; no image files.
7. Motion from measured CSS: card hover `rotate(2deg)` 0.3s ease; card triangle swaps to a glowing orange version (opacity 300ms); top star spins 360° on hover (1.2s); the "@beaconlabs92" pill shifts its gradient (300ms); fixed bottom-right logos `rotate(-4deg) scale(1.05)` on hover (400ms). The blinking "_" cursor in each card has no keyframes defined on the source, so it is not built. All motion off under `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Beacon Labs 92 — independent maker of design-tool plugins. English. Single page, dark only. No login, no forms.

## §2 Top
Small multi-coloured star centred at the top. Heading, large white bold, two lines: "Canvasly plugins I made" / "over the years". Below it a dark pill "@beaconlabs92" with a small tool mark.

## §3 Cartridge cards (one centred column)
Each card: a vertical label strip on the left edge reading "beaconlabs92.example", a preview image, the title, a short description, a green-on-black "FREE" tag and a small triangle notch at the bottom centre. In order:
1. "KOGEN" — "Generate design system" / "Variables and styles quickly…"
2. "DISTORT" — "Create illustrator like" / "Pucker & Bloat"
3. "NOISY GRADIENTS" — "Create grainy gradients with ease"
4. "3DGLYPHS" — "Get high quality"
5. "ILLUSTRATIONS" — "Free open source illustrations"
6. "UIMARKS" — "Best logo collection for you"
7. "STIPPLING" — "Add dotted gradients"
8. "GRADIENT MAP" — "Gradient Map" / "Free gradient palettes"
9. "ANIMATE IT" — "Add motion to elements"
10. "HUES & GRADIENTS" — "Generate hues & gradient"
11. "RANDOM HUES" — "Generate random palettes"
12. "SHAPE SHIFTER" — "Resize in any shape"
13. "SVG TO CODE" — "Convert SVG to code"
14. "MY INVOICE" — "Create invoices from Canvasly"
15. "PROJECT WAVE" — "Create waves in Canvasly"

## §4 Footer
"made by Beacon Labs 92 at @beaconlabs92" (link at 0.5 opacity, 1 on hover).

## §5 Fixed bottom-right logos
Three small logo badges fixed to the bottom-right corner through most of the scroll: "Bold Shapes", "illustrations", "3DGLYPHS". At ≤500px they become static and sit under the footer.

## §6 External detail page (documented only)
Opened by clicking "KOGEN": "Kogen - Design System Studio to Generate, Manage, Copy, Export, Dev…", "Plugin • 1.8k • 38.5k users", green "Open in Dev Mode", tabs "About" and "Comments 27", "Kogen V2 More powerfull and have dev support", "Create your design system foundations — variables, styles, and tokens — in just a few clicks." Not built.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Measured |
|---|---|---|---|---|---|
| 1 | load | page | no loader; seven images still pending on first capture | observed | none |
| 2 | hover | card triangle | swaps to a glowing orange triangle (inconsistent in screenshots) | observed | opacity swap 300ms; card `rotate(2deg)` 0.3s ease |
| 3 | hover | "@beaconlabs92" pill, "DISTORT", "Bold Shapes" | no visible change on screenshots | observed | pill gradient 300ms; logos rotate(-4deg) scale(1.05) 400ms |
| 4 | scroll | cards | move with the page only | observed | none |
| 5 | scroll | bottom-right logos | stay fixed | observed | `position: fixed; bottom: 0; right: 0` |
| 6 | — | video, slideshow, clock, mouse-follow | none | not present | blink cursor 0.7s infinite without keyframes: not built |

## Responsive
Only desktop was checked. Cards keep 344px width and shrink to the viewport minus 32px below 400px; fixed logos become static at ≤500px (source breakpoint).

## What Does Not Exist
Top navigation, search, filters, prices, sign-in, newsletter, cookie banner, testimonials, video.

## Build
One `index.html`, inline CSS and JS. Cards rendered from a small array (title, lines, colour family, preview type). Preview art: gradients, dot patterns, waves and simple shapes in SVG.

## Verify
Fifteen cards in order with "FREE" tags; side strip on every card; heading on two lines; fixed logo trio bottom-right; hover tilt and orange triangle; no external requests.
