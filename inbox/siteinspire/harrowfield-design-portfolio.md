---
title: Harrowfield Design Portfolio
sourceUrl: https://www.ricbell.com/
siteType: Portfolio
author: tole
tags: portfolio, gallery, minimal, typography, archive
---
# Harrowfield Design Portfolio

## Role
You are a front-end builder recreating a spare, early-2010s-style graphic-design portfolio homepage as a single self-contained page. Work from this specification alone. The result should feel like a printed index that happens to contain photographs: hairline rules, very small light-weight text, a large quiet name, and long horizontal strips of project thumbnails that can be paged sideways and opened into a taller viewing area.

## Goal
Build one page for a fictional designer, Ellis Harrowfield, presenting five fictional identity and print projects in a vertical archive. Each project has a small title in a left rail, a horizontal thumbnail strip to its right, previous/next controls, and — on wider screens — a hidden full-size gallery area underneath that expands when a thumbnail is chosen, revealing a short written description beside a large image strip. Below the fifth project, older work loads as the reader approaches the end of the page. Everything else stays deliberately plain: no hero image, no cards with shadows, no gradients, no rounded corners, no marketing copy, no footer spectacle.

## Rules
- Fictional content only: the designer, studio, clients, projects, places, publications and collaborators named below are invented. Do not substitute real brands, real people or real place names.
- Use labelled placeholder boxes for every image. Each placeholder states what the image would show, for example "Placeholder: poster pinned to a brick wall, portrait crop". Never hotlink photographs and never draw fake photographic detail.
- No cookie banner, consent dialog, chat widget, newsletter pop-up or age gate of any kind.
- No rounded corners anywhere; every edge is square. No drop shadows. No gradients.
- Keep the palette to the measured values in §1. Do not introduce accent colours for buttons or links.
- Motion timings come only from the §8A Motion Table. Anything listed as not recorded must be built without inventing a duration: either leave it instant or reuse a measured transition already specified for that element.
- Contact and outbound links use the reserved example domain form, such as hello@harrowfield.example and https://harrowfield.example/about. Never use a real domain.
- The page must remain fully readable with JavaScript disabled: titles, descriptions and at least the first thumbnails of each strip visible in normal flow, with the full-size areas simply absent rather than covering content.

# Replica Specification

## §1 Palette and type
Measured colours, and the only colours to use:
- Primary text and hairline rules: #636363, a flat mid grey. This carries almost everything: body copy, project titles, navigation, borders.
- Name and strongest headings: #252525, near-black.
- Link hover: #434343, a slightly darker grey than body text.
- Gallery arrow hover: #999999.
- Gallery arrows at rest: #b6b6b6, pale grey.
- Text selection background: #fef628, a sharp lemon yellow, with #636363 text on top. This is the single flash of colour on the page and it appears only when the reader selects text.
- Page background: #fff, plain white. Project imagery supplies all other colour.

Type character: a plain humanist sans-serif throughout, set very light. There is no display face, no serif and no monospace in the visible design. Weights are the point: headings and body sit at a hairline weight (around 100–300), and the only regular-weight text is the active navigation item. Sizes are small and fixed in pixels rather than fluid:
- Designer name and the words "Design Portfolio" beneath it: 28px on wider screens, 24px on narrow screens, line-height 1.0, weight 100. The name is #252525; the subtitle line is #636363.
- Body copy, project titles and navigation: 12px, line-height 16px, weight 100.
- Project descriptions: 12px on wider screens, 11px on narrow screens.
- Gallery arrow glyphs: 14px.
Letter-spacing is normal everywhere; nothing is uppercase except where a fictional project title itself uses capitals. Links have no underline at rest in the header and project areas; underline is reserved for links inside longer text pages, which are out of scope here.

## §2 Header
A quiet header block with 20px padding on all sides. On narrow screens it stacks in reading order: the name "Ellis Harrowfield" as a 24px link to the home page, directly under it the line "Design Portfolio" at the same size in mid grey, then a vertical navigation list — Projects, About, Contact — in 12px light text, with Projects shown as the active item in regular weight and the other two in hairline weight. There is no logo mark, no button and no search field.
On screens 720px and wider the header rearranges: the navigation stays at the left in the same small size, while the name-and-subtitle group is lifted out of flow and placed 220px from the left edge, roughly level with the navigation, so the name sits above the same vertical column that later holds project titles. The effect is a wide empty band across the top of the page with two small text clusters in it. Content below begins with generous top padding (about 80px) so the first project rule sits well clear of the header. The header does not stick, shrink or change on scroll; it simply scrolls away.

## §3 Overall page rhythm
The page is a single left-aligned column with 20px side padding. Each of the five projects is separated by a 1px solid #636363 top border, with 10px of padding above its content and 40px below, so the archive reads as ruled entries in a ledger. There is no maximum content width in the modern sense; instead the project block steps wider at fixed breakpoints (see Responsive), growing from 700px to as much as 1800px on very wide screens, always anchored to the left padding rather than centred. White space to the right on wide screens is intentional and must not be filled with sidebars or decoration.
Inside each project on wider screens there are two columns: a 200px left rail holding the project title and, lower down, the description when the gallery is open; and a viewing column to its right holding the thumbnail strip and, beneath it, the full-size image area. On narrow screens the columns collapse into one: title first, then the thumbnail strip, then the description text in normal flow.

## §4 Project entry anatomy
Every project entry follows the same anatomy, in this order:
1. A header row: the project title in 12px hairline text in the left rail, occupying at most 80% of the rail width so long titles wrap to two lines, with the previous/next arrow controls positioned at the right end of the rail area (about 165px from the left on wider screens, slightly above the title baseline). The arrows are tiny pale-grey glyphs, roughly 6px wide boxes containing 14px characters, spaced 10px apart. The previous arrow starts deactivated at half opacity; arrows darken on hover; a deactivated arrow stays at half opacity and does nothing when clicked.
2. A thumbnail strip: a horizontal row of images inside an overflow-hidden holder. On wider screens the holder is 80px tall and each thumbnail is exactly 80px tall with its natural aspect ratio preserved, so portrait and landscape crops mix in one row. Thumbnails sit 5px apart. The strip itself is far wider than its holder and slides left or right as a single rigid row when the arrows are used, paging by roughly three thumbnails at a time and stopping flush at either end. On narrow screens the holder grows to 200px tall and thumbnails fill that height instead.
3. A full-size area, initially collapsed to zero height and invisible on wider screens, containing the description column and a large image strip. When opened it expands to 585px tall: the description (200px wide, 12px text, 20px right padding) fades from transparent to fully opaque once the expansion finishes, and the large images sit in a 525px-tall overflow-hidden holder to its right, each image capped at the holder width, spaced 10px apart, sliding sideways as a row to bring the chosen image into view. A small "x close" link appears at the bottom right of the description column while the gallery is open.
4. On narrow screens there is no collapsed area: the description simply follows the thumbnail strip as ordinary paragraphs, and tapping a thumbnail does not open anything.

## §5 The five projects
Use exactly these five fictional projects, in this order, with these thumbnail counts. Thumbnail placeholders must vary in aspect ratio the way real crops would: mix portrait, landscape and near-square boxes in each strip, all sharing the strip height.

### Project one — "Sing Up, Sing Up" (12 thumbnails)
An exhibition and book of large-format typographic posters based on terrace chants, made in aid of a fictional charity for blind athletes. The description, two short paragraphs, explains that the posters were hand-painted in the manner of traditional sign writing to evoke lower-league match days, where communications are produced by supporters themselves from cheap materials, and notes that the work was featured in a fictional design annual. Placeholder subjects: painted chant posters on walls, close crops of brush lettering, a meat-pie stall sign, exhibition visitors reading the posters, the book spread open.

### Project two — "NORDLYS" (17 thumbnails)
Strategy, positioning, identity, collateral and environmental design for a fictional budget hotel due to open in the invented city of Brinemouth. The description opens with an invented line about elegance being attitude rather than money, then explains compact elegant rooms, intuitive technology, a wordmark set inside a rectangular frame, a monochromatic palette and an emphasis on materials and finishes. It closes by crediting the fictional studio where the work was made. Placeholder subjects: the framed wordmark on signage, room renders, stationery, a duffle bag, soap packaging, a booklet of room cards.

### Project three — "Hartwell & Sons" (18 thumbnails)
A rebrand for a fictional ceramics maker founded in 1940 in the invented town of Claybrook. The description covers modern production alongside hand throwing, modelling and decorating, the need for a visible assurance of quality to customers and stakeholders, a redrawn logomark with distinguishing typographic details, a palette drawn from ceramic glazes, pattern work for packaging and a photography suite reflecting heritage and a future-facing attitude. It is labelled as pitch work for the fictional studio. Placeholder subjects: brand-book spreads, glaze pattern tiles, packaging stacks, workshop photography of hands at a wheel.

### Project four — "Hen & Yolk" (7 thumbnails)
A fictional restaurant celebrating meals built from chicken and eggs, in an invented market court. The description is playful, noting the kitchen does not mind which came first, and describes a dynamic identity with playful typography, a bright palette and portrait-style photography of unusual hens. Also labelled pitch work. Placeholder subjects: the logo on a postcard, beer mats, hen portraits against bright backgrounds, menu boards. This is the shortest strip; on wide screens it may not need its arrows at all, and both arrows should then sit deactivated.

### Project five — "Ten Years of Paper" (16 thumbnails)
A large-format broadsheet marking ten years of the fictional studio, selecting ten defining projects. The description explains it was the first in a series of annual broadsheets, given to guests at an anniversary celebration with each copy hand-signed by the studio's twenty-five staff, and later used as a direct mail piece. It thanks two fictional paper and print suppliers with example-domain links. Placeholder subjects: broadsheet spreads, artwork details, stacked copies, a signed front page.

## §6 Thumbnail strip behaviour
The arrows page the strip; they never scroll the page. Each click moves the strip by the combined width of the next three thumbnails (one thumbnail at a time on narrow touch screens), clamped so the strip never overshoots either end and never reveals blank space beyond the last thumbnail. While a slide is in progress, further arrow clicks are ignored until the strip settles, then arrow states are recalculated: previous deactivates at the start, next deactivates when the end is flush with the holder. Hovering a thumbnail fades it to half opacity; the same half-opacity treatment marks a thumbnail whose full-size image is still loading. There is no caption, title or tooltip on any thumbnail, and no visible scrollbar.

## §7 Opening, changing and closing the full-size gallery
On screens at least 768px wide, clicking a thumbnail opens that project's full-size area. Only one project's gallery may be open at a time: opening a second project first closes whichever was open. While full-size images preload, a small "Loading..." note with a running count (for example "Loading... 4/12") appears at the bottom left of the project header area and disappears when loading completes; the gallery begins expanding as soon as the clicked image itself has loaded, without waiting for the rest. The area expands from zero to 585px, the description fades in after the expansion, and the large strip slides so the clicked image aligns with the left of its holder. Clicking another thumbnail in the same project while open simply slides the large strip to that image. Clicking a large image also slides the strip to bring that image to the left edge. The "x close" link collapses the area back to zero height and hides the description again; reopening later restores the gallery at whichever thumbnail is clicked. Below 768px, thumbnail clicks do nothing at all — the description is already visible in flow and there is no expansion.

## §8 Loading older projects
After the fifth project there is an "Older posts" link in the markup, but it is hidden and replaced by infinite loading: as the reader scrolls to within about 150px of the end of the loaded projects, the next batch of project entries is fetched and appended in the same ruled-entry format, each with working thumbnail strips and galleries, preceded briefly by a small "Loading more projects..." message and ending, when nothing remains, with "All projects loaded". If the whole page is shorter than the viewport on load, the next batch is fetched immediately without waiting for a scroll. For this build, simulate the behaviour locally: append two further fictional project entries (invented titles, eight and ten thumbnails respectively, same anatomy) the first time the reader nears the bottom, show the loading message while doing so, then show the finished message and stop. The hidden "Older posts" link must remain available to non-JavaScript readers as the fallback route to older work.

## §8A Motion Table
Evidence note: timings below come from rendered capture of the reference page (hover transitions fired in both desktop and mobile viewports) cross-checked against its measured stylesheet and scripts. No live manual browsing session was available, so anything not captured or measured is marked not recorded rather than estimated. Consent, loader and spinner artefacts are excluded; there were none to exclude beyond the gallery loading note described in §7, which is genuine page behaviour.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Hover on thumbnail | Thumbnail image | Opacity fades to 0.5 (colour transitions alongside, though the image itself shows the opacity change) | 200ms | ease-in-out | Rendered capture, both viewports; matches measured stylesheet |
| 2 | Hover ends | Thumbnail image | Opacity returns to 1 | 200ms | ease-in-out | Rendered capture (paired start/cancel events); measured stylesheet |
| 3 | Click previous/next arrow | Thumbnail strip | Strip slides horizontally by about three thumbnails, clamped at both ends | 400ms | ease-in-out | Measured stylesheet transition on the strip |
| 4 | Click thumbnail (≥768px) | Full-size area | Height expands from 0 to 585px | 700ms | ease-in-out | Measured stylesheet transition on the full-size section |
| 5 | Expansion finishes | Description column | Opacity goes from 0 to 1 (class added on transition end; no separate transition measured on the description itself) | not recorded | not recorded | Measured stylesheet opacity states; script adds the visible class after expansion |
| 6 | Click thumbnail while open, or click a large image | Large image strip | Strip slides horizontally to align the chosen image | 400ms | ease-in-out | Measured stylesheet transition on the image strip |
| 7 | Click "x close", or open another project | Full-size area | Height collapses from 585px to 0; description hides immediately | 700ms | ease-in-out | Measured stylesheet transition, same property as row 4 |
| 8 | Hover on text link | Header/nav link | Colour darkens from #636363 to #434343 | not recorded | not recorded | Measured stylesheet hover colour; no transition declared for links |
| 9 | Hover on gallery arrow | Arrow glyph | Colour darkens from #b6b6b6 to #999999 and sprite position shifts | not recorded | not recorded | Measured stylesheet hover rules; no transition declared |
| 10 | Scroll near page end | Project list | Next batch appends; loading message appears then clears | not recorded | not recorded | Script behaviour observed in code; append timing not measured |
| 11 | Page load | Whole page | No entrance animation; content is simply present | not recorded | not recorded | Rendered capture recorded no load animations |
| 12 | Window resize | Strips and holders | Widths recalculate; arrow states refresh after a debounce | not recorded | not recorded | Script behaviour; debounce interval not recorded |

There are no keyframe animations, no looping motion, no parallax, no scroll-triggered reveals and no hover scaling anywhere on the page. The three measured transitions — 200ms, 400ms and 700ms, all ease-in-out — are the entire motion vocabulary.

## Responsive
Breakpoints are min-width steps, and the layout is desktop-leaning rather than fluid:
- From 320px: single column. Content padding 20px; name and subtitle 24px; thumbnail holder 200px tall with thumbnails filling the height; descriptions 11px in normal flow below each strip; project entries separated by the hairline rule. Gallery arrows sit under the title area with a small top margin.
- From 720px: the two-column project anatomy switches on. Project block 700px wide; title rail 200px; thumbnail holder 500px wide and 80px tall; full-size holder 500px wide and 525px tall; description column 200px; header name group moves to 220px from the left; content top padding grows to 80px; the collapsed full-size area and its 700ms expansion exist only from here up. Project titles gain a 16px line-height.
- From 820px, 920px, 1020px, 1120px, 1220px, 1320px, 1420px, 1520px, 1620px, 1720px and 1820px: the project block steps to 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700 and 1800px respectively, and the thumbnail and full-size holders widen by the same 100px each step (600px, 700px, and so on). The 200px rail never changes. Nothing centres; extra width goes entirely to the image columns, so wider screens simply show more thumbnails per strip view.
- The 768px threshold in script (thumbnail clicks only open galleries at or above it; touch paging moves one thumbnail below it) sits inside the 720px layout step, so between 720px and 767px the two-column layout shows but galleries do not open. Preserve that quirk.
- Print: hide navigation and gallery controls, avoid page breaks inside project titles and descriptions, and let descriptions print in full.

## What does not exist
- No hero section, banner image, video or showreel.
- No footer with columns, social icons or copyright line on this page.
- No search, filtering, sorting, tagging or category navigation.
- No project detail pages in scope; About and Contact are plain links to example-domain addresses.
- No captions, dates, client lists or credits under thumbnails.
- No lightbox overlay: the full-size gallery expands inline within the page flow.
- No carousel autoplay, dots, progress bar or swipe gestures on desktop strips.
- No dark mode, theme toggle or colour accents beyond the selection yellow.
- No cookie banner, consent controls, chat widget, newsletter form or pop-up of any kind.
- No rounded corners, shadows, gradients, borders around thumbnails or background panels behind entries.

## Build
Build a single HTML page with embedded styles and script, no external assets, fonts or libraries. Structure: header (name, subtitle, nav), main column containing five project articles in the anatomy of §4, a hidden older-posts link, and the loading-message region. Generate thumbnail and full-size placeholders as labelled boxes with inline aspect ratios matching the mixed crops described, keeping the counts exact: 12, 17, 18, 7 and 16. Implement the strip paging with a transform or left offset on the strip inside its overflow-hidden holder, clamping at both ends, ignoring arrow clicks mid-slide, and updating deactivated states after each slide. Implement the gallery as a height transition between 0 and 585px with the description opacity class applied on transition end, one open gallery at a time, the loading counter while placeholder images "preload" (simulate with a brief staggered count), and the close link. Gate gallery opening on viewport width at least 768px. Implement the simulated infinite loading of §8 with an intersection observer or scroll check 150px from the end. Keep every colour within §1, every duration within §8A, and all links on example domains. The page must work from a local file with no network access.

## Verify
- Five projects in order with thumbnail counts 12, 17, 18, 7, 16 and the fictional titles given; no real brand, person or place names anywhere.
- Header shows the name, "Design Portfolio" and Projects/About/Contact with Projects active; at 720px and wider the name group sits 220px from the left.
- Hairline #636363 rule above each project; 20px side padding; project block widths step at the listed breakpoints and stay left-anchored.
- Thumbnail hover fades to half opacity in 200ms ease-in-out and back; arrows page the strip in 400ms ease-in-out, clamp at both ends, deactivate correctly, and ignore clicks mid-slide.
- At 768px and wider, clicking a thumbnail expands the full-size area to 585px in 700ms ease-in-out, fades the description in afterwards, slides the large strip in 400ms, shows the loading counter while loading, and opening another project closes the first; "x close" collapses it. Below 768px thumbnail clicks do nothing and descriptions read in flow.
- Scrolling near the bottom appends the two simulated older projects once, with loading and finished messages; with JavaScript off, the older-posts link is reachable and all five descriptions are readable.
- Selecting text shows the #fef628 highlight; no other colour outside §1 appears; no rounded corners, shadows, gradients, banners or pop-ups exist.
- Keyboard: arrows, thumbnails and the close link are focusable and operable, with a visible focus outline that does not introduce a new colour.
