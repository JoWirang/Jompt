---
title: Maren Vale Portfolio
sourceUrl: https://manuelmoreale.dev/
siteType: Portfolio
author: tole
tags: portfolio, monospace, dark, sticky-columns, project-grid
---

# Maren Vale Portfolio

## Role

You are a front-end developer building a one-page personal portfolio for Maren Vale, a fictional independent web developer who builds plain, calm websites in close collaboration with independent designers and small studios. The whole page is a single dark grid with five regions and nothing else: a sticky opening band across the top holding a placeholder panel for a quiet sky video; a header column carrying only the developer's name as the page's single heading and one email link beneath it; an about column of five short paragraphs with a handful of inline collaborator links; a portfolio column made of thirty-six project tiles, each tile a single link wrapped around a screenshot placeholder, most of them followed by a small design-credit caption; and a footer column holding a fictional registration number and two fictional coordinate figures, right-aligned at the bottom. There is no navigation menu, no logo, no hero headline, no call-to-action button, no services list, no pricing, no testimonials, no blog, no contact form, no search, no social icons and no second page. Every project tile points outward to a fictional client address ending in .example, and the only other links on the page are the two email links and the collaborator and designer-credit links, all of which also use .example addresses. Build exactly this page and add nothing beyond this specification: the restraint is the design. If a region is not described here, it does not exist; if a control is not described here, do not invent it.

## Goal

One self-contained page that feels like a sheet of graph paper left on a dark desk: near-black ground, light grey small monospace type with a tall line height, darker grey secondary text, hairline borders between columns, sharp corners everywhere, and a blue-green accent that appears only when a text link is hovered. The composition is deliberately unglamorous and grid-like. On wide screens the name and the about text stay pinned in sticky columns while the long column of project screenshots scrolls past them, so the page reads as a fixed identity card beside an endless, quiet archive of work. Motion is almost entirely absent, and that absence is intentional: the single measured timed behaviour is the project-tile overlay fading in and out over 500 ms when the pointer enters and leaves a tile. The opening band's sky video is represented by a static placeholder panel with no playback of any kind. Everything else — headings, paragraphs, captions, footer figures — simply rests in its final readable state from the moment the page loads. Photography and screenshots are represented by labelled placeholder panels, never by embedded media. Load nothing external, play no audio, and let the page remain complete and legible with scripting disabled, because the reference page uses no scripts at all.

## Rules

- Use only the fictional person, collaborators, designers, projects, registration number, coordinates and copy written in this prompt. No real person, client, studio or collaborator name may appear anywhere on the page.
- Keep the palette to the five measured hex values in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, overlays and placeholder fills. The blue-green link-hover accent is described in words and rendered with a named colour only, never with an extra hex value.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timed hover transition for text links: no timed link-hover change was recorded, so the colour change is plain and immediate.
- The tile overlay is the one timed effect: it fades between fully transparent and 75 percent opacity over 500 ms with an ease curve when the pointer enters or leaves a tile. It must never be the only way to reach a project: the whole tile is a link at all times, keyboard focus must show a visible outline, and the overlay label is decorative reinforcement, not required information.
- Respect reduced-motion preferences: when reduced motion is requested, the tile overlay appears and disappears plainly with no fade, and nothing else moves, because nothing else moves anyway.
- All links point to addresses ending in .example or to the fictional email address hello@maren-vale.example. No link may point at a real external site.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: screenshot of the Harborlight Gallery homepage".
- No banner, popup, newsletter prompt, award badge, chat widget or consent notice appears anywhere on the page. In particular, build no cookie or consent banner of any kind.
- Sharp corners everywhere: no border radius on any element, panel, tile or overlay.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Near-black #111: the page ground, the opening band, the tile overlay background, and the fill behind every screenshot placeholder panel.
- Light grey #ccc: the body text colour for the about paragraphs, captions and footer figures.
- Mid-dark grey #666: secondary text, used for the quieter supporting lines and de-emphasised details.
- Hairline grey #222: the 1 px borders between the grid columns and beneath each project tile.
- White #fff: the name heading and the resting colour of links inside the about column and the design-credit captions.

The link-hover accent is a blue-green, teal-leaning tone that appears only while a text link is hovered; render it with a named colour in that family and never as an additional hex value. Placeholder panels are filled with the near-black ground colour or a slightly lifted tone mixed from the measured greys at partial opacity, outlined with the hairline grey, and labelled in the secondary grey; do not introduce coloured placeholder fills, because the screenshots they stand in for are the only colour the reference page carries, and the placeholders must stay quieter than real screenshots would be. There are no gradients, no drop shadows and no glows anywhere; separation between regions is achieved with the hairline borders and with space alone.

Typography is described by character only, never by name. One plain, typewriter-like monospace family carries the entire page: heading, paragraphs, captions, links and footer figures all share it, so the page reads like a terminal printout or a typewritten index card. Body text is small — about 12 px — with a tall line height of about 20 px, at a medium weight around 450. The name heading is the same monospace at a heavier weight around 650, in white, only modestly larger than the body text; it is a name plate, not a display headline, and it must never swell into hero type. Links inside the about column and the caption links sit at a slightly heavier weight around 550 in white, so they stand out from the surrounding grey prose by weight and brightness rather than by underline or colour. Captions and footer figures keep the small body size. Letter spacing is normal throughout; there is no uppercase eyebrow label, no widely tracked micro-type and no italic anywhere. Numbers, including the registration figure and the coordinates, are set in the same monospace so they align like entries in a ledger.

Spacing is measured in line-height units. Column and tile padding is about one and a half line heights — roughly 30 px at the measured sizes — on all sides. About paragraphs are separated by about one line height, roughly 20 px, of space below each. Each design-credit caption sits about one and a half line heights below its tile image. The grid itself has no gaps: columns touch, separated only by the 1 px hairline borders, and tiles stack directly with a hairline beneath each one.

## Opening band

The first region is a sticky band across the full width of the page, pinned to the top of the viewport. On narrow screens it is square, with a one-to-one aspect ratio; above 750 px wide it becomes half the viewport height tall, still spanning the full width above the columns. Inside it sits a single placeholder panel labelled "Placeholder: muted looping video of a quiet sky, almost entirely hidden behind a near-opaque blurred dark overlay". The panel is filled with the near-black ground colour, and over it lies an overlay of the same near-black at about 90 percent opacity with a very heavy backdrop blur, so that in the reference the moving sky behind it is effectively invisible — the band reads as a calm, empty, dark slab. Reproduce that reading exactly: a static, dark, empty band. Do not play any video, do not animate clouds, do not add a headline, a logo, a scroll hint, a play button or any text inside the band; the placeholder label is the panel's accessible name and may be shown as small secondary-grey text in a corner, but the band itself stays visually empty. The band is sticky, so on wide screens it remains pinned at the top while the columns below it scroll; it carries a hairline border along its bottom edge where it meets the columns. No entrance animation, fade or reveal timing was recorded for this band: it is simply present, fully opaque, from load.

## Header column

The header column contains exactly two things: the heading "Maren Vale" and, beneath it, the email address hello@maren-vale.example as a mailto link. The heading is the page's only heading element; there are no second- or third-level headings anywhere. It is set in the white, heavier monospace described above, left-aligned, with the column's standard padding of about 30 px. The email link sits below the name in the ordinary small monospace, in light grey at rest, shifting plainly to the blue-green accent on hover with no timed transition. On narrow screens the header column is square; above 1000 px wide it becomes half the viewport height tall and sticky at the top of the viewport, so the name and address stay pinned beside the scrolling portfolio. There is no portrait photograph, no job-title line, no location line, no availability badge, no menu and no social row in this column — name, address, and a great deal of deliberate empty dark space. A hairline border separates the header column from its neighbours. No reveal or hover timing was recorded for the heading; it rests in its final state from load.

## About column

The about column holds five paragraphs of small light-grey monospace prose, left-aligned, with the standard column padding, separated from each other by about one line height of space. Inline links inside the paragraphs are white and slightly heavier than the surrounding text, shifting plainly to the blue-green accent on hover with no timed transition. Above 1000 px wide the column is sticky at the top, a full viewport height tall, and scrolls internally if its text exceeds that height, so the biography stays beside the portfolio for the entire scroll. Write the five paragraphs in the fictional developer's own plain voice, covering exactly these beats, in this order:

1. An introduction: Maren Vale is an independent web developer in her thirties who has worked freelance full-time since 2015, occasionally co-designing, and who mostly builds websites together with independent designers and small studios. Name and link eight fictional collaborators inline in this paragraph: Northlight Studio, Fieldwork Design, Studio Bramble, Atlas & Pine, Werkplaats Noord, Tomas Lindqvist, June Okafor and Petra Voss, each linking to an address ending in .example, such as northlight-studio.example.
2. A background note: she began in graphic design and drifted gradually from a designer who codes into a developer who understands design, with the candid admission that she is outstanding at neither and simply does her best at both.
3. A taste note: she likes type, plainness and calm websites, and has no interest in chasing trends, showy motion, or the constant churn of new tools and workflows.
4. A stack note: nearly everything she builds uses a flat-file content management system together with plain HTML, CSS and vanilla scripting — a simple setup that performs well for this kind of work — alongside some server administration and a handful of small virtual servers; she makes no claim to full-stack work and has no interest in powering a startup as a ten-times developer.
5. A closing invitation: she is happy to make new connections, and invites the reader to write in about a new project, about the web and technology, or about life in general; the closing line links to hello@maren-vale.example.

Keep the paragraphs short and unadorned, in the same small monospace as everything else. Do not add a section heading, an eyebrow label, a pull quote, a list of skills, a client logo row or a signature image. No reveal timing was recorded for any paragraph; the whole column rests in its final readable state from load, and its only behaviour is the sticky positioning and internal scrolling on wide screens.

## Portfolio column

The portfolio column is a long stack of thirty-six project tiles. Each tile is one link, pointing to a fictional client address ending in .example, wrapping a screenshot placeholder panel with an aspect ratio of 1680 by 1050 — a wide, shallow rectangle — displayed at the full width of the column. The tile carries the standard padding of about 30 px, and a hairline border beneath it separates it from the next tile. Thirty-one of the thirty-six tiles are followed, about one and a half line heights below the image, by a small caption in the form "DESIGN: Name", where the name is a fictional designer or studio, usually linked to an .example address and set in white at the slightly heavier link weight, shifting plainly to the blue-green accent on hover. Five tiles have no caption at all; leave that space empty rather than inventing a credit. One caption's name is plain text with no link, exactly as listed below.

The tile's single timed behaviour is its hover overlay. When the pointer enters a tile, a dark overlay panel — near-black at a final opacity of 75 percent, extending slightly beyond the tile's padded box on every side — fades in over 500 ms with an ease curve, carrying the centred label "VISIT [ → ]" in light monospace text. When the pointer leaves, the same overlay fades back out to fully transparent over 500 ms with the same ease curve; if the pointer leaves mid-fade, the fade reverses from wherever it had reached, so a quick pass across a tile produces only a brief, shallow darkening. The screenshot placeholder beneath does not scale, shift, blur or change filter at any point; only the overlay's opacity moves. On touch devices, where there is no hover, the tiles simply remain plain links with no overlay, and nothing about reaching a project may depend on the overlay appearing.

Build the thirty-six tiles in this order, each placeholder labelled "Placeholder: screenshot of the [project] homepage", each tile linking to the project's .example address, with these fictional design credits:

1. Harborlight Gallery — DESIGN: Studio Bramble
2. Meridian Architecture — DESIGN: June Okafor (plain text, no link)
3. Fernwood Ceramics — DESIGN: Tomas Lindqvist
4. The Quiet Index — no caption
5. Almanac Institute — DESIGN: Atlas & Pine
6. Plainspoken Journal — DESIGN: Northlight Studio
7. Willow & Rye Bakery — DESIGN: Studio Bramble
8. Formfield Studio — DESIGN: Petra Voss
9. Readers & Writers — no caption
10. Lacuna Projects — DESIGN: Fieldwork Design
11. The Blogroll — no caption
12. Casa Verde Retreat — DESIGN: Werkplaats Noord
13. Visual Ledger — DESIGN: Tomas Lindqvist
14. Gart Gallery — DESIGN: Werkplaats Noord
15. North Peak Architecture — DESIGN: Studio Bramble
16. Borgo Verde — DESIGN: Werkplaats Noord
17. Studio BNM — DESIGN: Atlas & Pine
18. Spaghetti Wall — DESIGN: Werkplaats Noord
19. Ashford Foundation — DESIGN: Fieldwork Design
20. Form Feeling Function — DESIGN: Northlight Studio
21. Free the Weekend — DESIGN: Petra Voss
22. Physio Lab North — DESIGN: Tomas Lindqvist
23. Weekend Kit — DESIGN: Petra Voss
24. Piera Ceramics — DESIGN: Studio Bramble
25. Villa Battista — DESIGN: Tomas Lindqvist
26. G. Mauro Photography — DESIGN: Studio Bramble
27. Eye Studio — no caption
28. Minimal Journal — DESIGN: Northlight Studio
29. Des Climbing — DESIGN: June Okafor
30. Studio Diana — DESIGN: Studio Maar
31. Lash Up Beauty — DESIGN: Studio Bramble
32. Lapo Ceramics — DESIGN: Studio Bramble
33. Maar Studio — DESIGN: Studio Maar
34. Lula Flowers — DESIGN: Studio Bramble
35. M. Warren Arts — no caption
36. Playa Rooms — DESIGN: Northlight Studio

The tile list contains no years, no categories, no project descriptions and no "view project" buttons. The caption, where present, is the only text a tile carries besides the overlay label. The column has no heading, no filter bar, no sort control and no load-more button; all thirty-six tiles are present at once, in order, from load.

## Footer column

The footer column holds two quiet lines of small monospace text, right-aligned at the bottom of the column: a fictional registration line reading "VAT XX00000000000" and two fictional coordinate figures, "45.00000000000000" and "9.00000000000000", stacked as plain ledger entries in light grey. On narrow screens the footer column is square with the figures at its bottom-right corner; above 1000 px wide it becomes half the viewport height tall and sticky at the halfway point of the viewport, sitting beneath the header column while the about and portfolio columns continue beside it. There is no copyright line, no privacy or imprint link, no back-to-top control, no social row and no colophon. A hairline border separates the footer column from its neighbours. Nothing in the footer is a link, and no timing was recorded for it; it rests in its final state.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Rendered capture was performed at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844. The desktop capture recorded 0 started animations: its hover pass moved across the pinned header and about links and never produced a tile-overlay transition, so the desktop pass measured no motion at all, on a page about 19047 px tall. The mobile capture, on a page about 13123 px tall, recorded 170 started animations, every one of them the same effect: an opacity transition on a project tile's overlay pseudo-element, 140 of them running the full measured 500 ms with an ease curve and no delay, and the remaining 30 cut short mid-fade when the pointer left the tile early, reversing from partial opacity with proportionally shorter remaining durations. No other animation, transition, keyframe sequence or scripted motion was recorded in either capture; the page carries no scripts and no keyframe definitions, and the opening sky video is a media loop behind a near-opaque overlay, not a timed interface animation, so it is built as a static placeholder panel with no playback claim. The headline finding is therefore a single, quiet behaviour: tiles darken under the pointer over half a second, and absolutely everything else is still. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Pointer enters a project tile | Tile overlay panel with the "VISIT [ → ]" label | Fades from fully transparent to 75 percent opacity, darkening the screenshot placeholder beneath | 500 ms | ease |
| Pointer leaves a project tile | Tile overlay panel with the "VISIT [ → ]" label | Fades back from its current opacity to fully transparent; leaving mid-fade reverses from the reached opacity with a proportionally shorter duration | 500 ms | ease |
| Hover | Text links in the header, about column and captions | Colour shifts plainly to the blue-green accent; no timed transition recorded | not recorded | not recorded |
| Load | Opening band, header, about column, portfolio, footer | No entrance, reveal or stagger recorded; everything rests in its final readable state | not recorded | not recorded |
| Scroll | Headings, paragraphs, tiles, captions | No scroll-triggered reveal recorded; sticky columns simply stay pinned while the portfolio scrolls | not recorded | not recorded |
| Auto | Opening sky video | Media loop behind a near-opaque blurred overlay; built as a static placeholder panel with no playback | not recorded | not recorded |
| Auto | Any looping or ambient interface animation | None recorded in either capture; the tile fade is the only motion on the page | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the layout follows five measured breakpoints. Below 750 px wide the page is a single column in the order opening band, header, about, portfolio, footer; the opening band, header column and footer column are each square, the tiles stack full-width, and the footer figures sit at the bottom-right of their square. Above 750 px the grid becomes two equal columns: the opening band spans both columns at half the viewport height, the header sits beside the about column, the footer sits beside the about column, and the portfolio spans both columns below. Above 1000 px the grid becomes three columns — a narrow header column, then about and portfolio columns of equal share — with the header sticky at the top and half the viewport tall, the about column sticky at the top, a full viewport tall and scrolling internally, the footer sticky at the viewport's halfway point and half the viewport tall beneath the header, and the portfolio scrolling past both. Above 1300 px the three columns widen in the proportion 1fr, 2fr, 3fr, giving the portfolio the largest share; above 1600 px the proportion becomes 2fr, 3fr, 5fr. Above 1800 px the portfolio itself becomes a two-column grid, and odd-numbered tiles gain a hairline border on their right edge so the two tile columns stay separated. The type size does not change across these breakpoints: the small monospace, the tall line height and the roughly 30 px padding hold at every width, and the name heading stays a modest name plate rather than growing with the viewport. The tile overlay fade was recorded in the mobile capture and is a hover behaviour, so on touch devices it simply never triggers and the tiles remain plain, fully usable links; never gate any content or navigation behind hover, keep every link reachable by keyboard with a visible focus outline, and let the single-column layout scroll without any horizontal overflow at 390 px wide.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, screenshots, video, audio, logos or external media; labelled placeholder panels and text only, and no video playback of any kind.
- No form, input, button, search box or newsletter field anywhere on the page.
- No navigation menu, logo, hero headline, job-title line, portrait, availability badge or social icons.
- No second page; every project tile and collaborator link points to a fictional .example address, and the only other links are the two email links.
- No accordion, tabs, carousel, dropdown, filter bar, sort control or load-more button; all thirty-six tiles are present at once.
- No project years, categories, descriptions or case-study text; a tile carries only its placeholder, its overlay label and, on thirty-one tiles, its design-credit caption.
- No caption on the five tiles listed without one, and no link on the one plain-text credit.
- No entrance, scroll-reveal, stagger, parallax or looping interface animation; the 500 ms tile-overlay fade is the only motion.
- No timed hover transition invented for any text link, and no scale, shift or filter change on any screenshot placeholder.
- No border radius, gradient, drop shadow or glow anywhere; sharp corners and hairline borders only.
- No copyright line, privacy link, back-to-top control or colophon in the footer.

## Build

One self-contained page with semantic landmarks: a header element for the name-and-email column, an about region of five paragraphs, a portfolio region of thirty-six figure-like tiles each built as one link wrapping a labelled placeholder panel with its caption where listed, and a footer element for the registration and coordinate figures, all arranged in the measured grid with named areas so the five breakpoints can reflow the same regions without duplicating content. Custom properties for the five measured colours, the named blue-green accent used only for text-link hover, and opacity as the sole animated property, with the tile overlay's 500 ms ease fade applied exactly as measured and reversed proportionally when the pointer leaves mid-fade. Sticky positioning for the opening band, header, about column and footer at the measured widths, with the about column scrolling internally above 1000 px. Every placeholder panel carries a text alternative naming the screenshot or sky video it stands in for, every link is keyboard reachable with a visible focus outline, the overlay label is hidden from assistive technology as decoration, and the page remains complete and readable with scripting disabled and with reduced motion requested — which, on this page, changes almost nothing, because stillness is the design.

## Verify

Check the finished page against this prompt: a sticky dark opening band, square on narrow screens and half the viewport tall above 750 px, holding only a labelled sky-video placeholder behind a near-opaque blurred overlay with no playback and no text; a header column with the single heading "Maren Vale" and the hello@maren-vale.example link and nothing else; an about column of exactly five paragraphs covering the introduction with eight fictional collaborator links, the design background, the taste for plainness, the simple stack, and the closing invitation linking to the email address; a portfolio column of exactly thirty-six tiles in the listed order, each a single .example link around a 1680-by-1050 screenshot placeholder, thirty-one carrying a "DESIGN:" caption, five carrying none, and one caption left unlinked; the tile overlay fading in to 75 percent opacity and back out over 500 ms with an ease curve, reversing proportionally when the pointer leaves mid-fade, with no scale or filter change on the placeholder beneath; a footer column with the fictional registration line and two fictional coordinate figures right-aligned at its bottom; the five measured hex values and no others anywhere, the blue-green accent appearing only as a named colour on text-link hover with no timed transition; small monospace type throughout with the heavier white name heading and heavier white inline links; sharp corners, hairline borders and roughly 30 px padding everywhere; the five measured breakpoints reflowing single-column, two-column and three-column grids with sticky header, about and footer columns and a two-column portfolio above 1800 px; no form, menu, banner, second page, real name, real address or external media anywhere; and reduced-motion mode leaving the page settled, opaque and still.
