# Klara Holm Co — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, text-only portfolio pages where typography and whitespace do all the work.

## Goal
Build a 1:1 replica of the Klara Holm Co homepage (`https://klaraholmco.example`), the fictional one-page portfolio of a creative developer in the fictional city of Nordhaven. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The page is plain text: no images, icons, illustrations or photography.

## Rules
- Colours (visual estimates): pale cream background `#F6F1E7`, near-black text `#1A1A1A`, grey eyebrow labels `#8A8A8A`, lighter cream card `#FBF8F1` and beige-grey surround `#E8E2D5` (404 card only).
- Type: generic sans stack. Huge, very heavy, tight uppercase display heading; bold sans for section and project headings; regular body; small spaced grey caps for eyebrows; project, email and social links underlined.
- Layout: one narrow centred column, left-aligned text, very generous whitespace, especially below the content.
- No loader, no video, no carousel, no scroll animation, no footer, copyright line, contact form, newsletter or cookie dialog. No prices.
- Respect `prefers-reduced-motion` (only a simple underline hover exists).

---

# Replica Specification

## §1 Identity
Name "Klara Holm Co". /about is titled "About — Klara Holm Co"; /pricing, /blog, /contact and /careers show "Page not found — Klara Holm Co".

## §2 Header
Left "Klara Holm Co"; right "Work", "Lab", "About".

## §3 Hero
Eyebrow "CREATIVE DEVELOPER · NORDHAVEN"; heading "KLARA HOLM CO" (display); line "Interactive websites. Real-time 3D. Product configurators."; intro paragraph inviting visitors to explore a selection of interactive sites, product configurators and 3D web experiences by Klara Holm Co.

## §4 Selected work
Heading "Selected work"; six plain-text entries, each an underlined title link with a one-line description (no images, dates, tags or buttons):
- "Aurelite" — "Commodities site with a scroll-driven globe and laser-lit minerals."
- "Clovewood" — "A playable physics claw machine for Blockverse studio Clovewood."
- "Standhaven" — "Plan an exhibition stand in 3D: booth, lounge and furniture."
- "Fernly" — "Furnish a whole shop in real-time 3D, then rent or buy it."
- "Vantor" — "Launch site and 3D configurator for the Vantor V8 Corsair XXV."
- "Sorrel" — "A living Japanese maple, rendered in real time."

## §5 About and contact
Heading "About and contact"; link "About Klara Holm Co"; "Email" and "hello@klaraholmco.example"; link "download the CV (PDF)"; "Prolink" and "Pulse". Nothing follows (no footer).

## §6 Other pages (reference)
/about: eyebrow "ABOUT", heading "Klara Holm Co", short paragraph (creative developer in Nordhaven working with agency teams and on freelance projects, building playable sites, 3D worlds and product configurators; outside work 3D printing, tinkering with hardware and watching films for their visual effects), links with small arrows: "hello@klaraholmco.example", "CV (PDF) (opens in a new tab)", "Prolink", "Pulse", "All work". 404: centred card — "404", "THIS PAGE GOT LOST.", "The page you're looking for doesn't exist or has moved.", "Drop a card into the slot, or head back home.", pill "Back to home".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader | Load | Does not exist |
| 2 | Video autoplay | Load | Does not exist |
| 3 | Carousel | Load | Does not exist |
| 4 | Scroll animation | Scroll | Does not exist |
| 5 | Link underline hover | Hover | Not verified — keep subtle |

## Responsive
Only desktop 1919×998 observed. The single column simply narrows; scale the display heading with the viewport.

## What Does Not Exist
No images, icons, loader, video, carousel, scroll animation, footer, copyright, forms, cookie dialog or prices.

## Build
One `index.html`, inline CSS, generic fonts, no external URLs; links `#` or `.example`.

## Verify
Text-only page, copy exact, six work entries, generous whitespace below the content.
