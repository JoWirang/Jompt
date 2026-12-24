---
title: Tobin Reeve — Creative Direction
sourceUrl: https://georgehatton.com/
siteType: Portfolio
author: agot
tags: portfolio, creative-direction, minimal-grid, typography, index-page
---

# Tobin Reeve — Creative Direction

## Role

You are a senior front-end engineer and typographic designer building a single-page portfolio index for a fictional creative director. Your job is restraint: one quiet page, one typeface, one colour, and a grid so precise that the emptiness itself becomes the design. You will resist every urge to add decoration, imagery, cards, shadows, or marketing furniture. The page should feel like a printed index card enlarged to fill a browser window: confident, plain, and complete in a single reading.

## Goal

Build a one-page personal portfolio site for Tobin Reeve, a fictional creative director and graphic designer. The page introduces him in one large paragraph, offers three contact routes, lists roughly thirty fictional clients and collaborators in a plain column, lists eight press and award entries with years, and closes with a small credits footer. There is no project gallery, no imagery, no navigation menu, and no call-to-action button; the text index is the entire product. A visitor should understand who he is, who he has worked with, and how to reach him within thirty seconds of reading, and the whole page should load as a single calm fade rather than a choreographed entrance.

## Rules

- One page only. No routing, no modal, no menu, no carousel, no gallery, no form.
- Exactly one typeface family, used at bold weight everywhere, including body text. No italic, no light weights, no second display face.
- Exactly one ink colour, pure black `#000000`, on a plain white `#ffffff` background. No accent colour anywhere in the finished page.
- No images, no icons, no logos, no illustrations, no video, and no background texture. The only non-text marks allowed are a small black circle as the site mark and the north-east arrow glyph appended to contact links.
- Every name, client, publication, and credit on the page is fictional placeholder copy supplied in this specification. Do not substitute real brands, real people, or real places.
- Links are plain text. No underlines at rest, no buttons, no pills, no borders around links.
- Motion is limited to a single whole-page opacity fade on entry and exit, plus an instant opacity change on link hover. Do not add scroll reveals, parallax, marquees, hover lifts, or staggered entrances.
- The layout must be built on an explicit eighteen-column grid with a 10px gutter, even though most columns stay empty. The emptiness is structural, not accidental.
- Keep the document semantic: one header, one main region, labelled column headings, one footer.
- The page must remain fully readable with JavaScript disabled, with fonts blocked, and at a 320px viewport width.

# Replica Specification

## §1 Palette and type

Palette, complete and closed:

- Ink: `#000000`, used for every glyph, the circular site mark, and link text in every state.
- Paper: `#ffffff`, the page background. No off-white, no tint, no gradient.
- Hover state is not a colour: hovered contact links drop to 50 percent opacity of the same black, which renders as a mid grey over white but must be implemented as opacity, never as a grey hex value.
- A development-only grid overlay may use `rgba(255, 0, 0, 0.08)` columns, but it must never ship enabled; see the build section.

Typography:

- Family: a neutral neo-grotesque sans in the Helvetica tradition, self-hosted as a single bold file, with Arial and generic sans-serif as fallbacks. Declare it with `font-display: swap` so text is never invisible while the font loads.
- Weight: 700 for everything. Headings, body, lists, and footer all share the same weight; hierarchy comes from size and position only.
- Base size: 12px on the body, line-height 120 percent, so a standard line occupies 14.4px.
- The large introduction paragraph is 30px on small screens and 45px from the medium breakpoint upward, line-height 120 percent, tight but not compressed.
- Column headings are 10px, uppercase, weight 700, with no letter-spacing added.
- Numerals use lining figures with tabular spacing so years in the press column align in a clean vertical rhythm.
- Text rendering: antialiased on both major engine families, horizontal overflow hidden on the root element.
- Paragraphs that are not the last in their container carry a bottom margin of 0.875rem; lists carry a 1rem left margin where a list element is used, though the client column is better built as stacked paragraphs to avoid bullet markers entirely.

## §2 Header strip

The header is a single horizontal strip at the very top of the page. The body itself has 10px of top padding, and the header adds 16px of vertical padding and 16px of horizontal padding on small screens, rising to 20px horizontal padding from the medium breakpoint upward. Inside, a flex row wraps, justifies content to both ends, centres items vertically, and keeps a 20px horizontal gap between the two ends.

On the left sits the name, "Tobin Reeve", set at the 12px base size. On the right sits a single short word, "Index", marking the page as an index rather than a showcase. Nothing else belongs in the header: no navigation links, no social icons, no availability badge, no clock, no location. The strip has no border, no background change, and no sticky or fixed positioning; it scrolls away with the page like ordinary text. The circular black site mark appears only as the browser favicon, a solid black disc on transparency, and never as an on-page logo.

## §3 Main grid and column placement

Below the header, the main region begins after a 64px top margin, with the same 16px or 20px horizontal padding as the header. Inside it, the layout container is a grid of eighteen equal columns with a 10px column gap and 10px of horizontal padding of its own, so text columns sit inside a double inset: page padding, then grid padding. Four content columns are placed on this grid and the remaining columns are deliberately left empty:

- Column one, the overview, spans grid columns 1 to 8 inclusive, occupying the left forty-four percent of the measure.
- Column two, contact, sits alone at grid column 11, a single narrow track, centre-aligned text, with 16px gaps between its stacked items.
- Column three, clients and collaborators, spans grid columns 13 to 14.
- Column four, press, spans grid columns 16 to 18, flush with the right edge of the grid.

Columns 9, 10, 12, and 15 are empty spacer tracks. Do not collapse them, do not redistribute the space, and do not centre the composition; the asymmetric drift to the right, with contact floating in the middle distance, is the signature of the layout. Each column is a vertical flex stack whose height shrinks to its content. The overview column begins with a small heading treatment: the name repeated as a plain line, then the large introduction paragraph below it with a 16px top margin.

## §4 Overview column copy

The overview column contains exactly two text blocks. First, a short line at base size reading "Tobin Reeve". Second, the large introduction paragraph at 30px rising to 45px, reading in full:

"Tobin Reeve is a Creative Director, Graphic Designer and Founder of Studio Reeve, with an international clientele and network. Previous experience includes a large identity practice in one capital, a small editorial studio in a second, and a national gallery in a third. Please contact to discuss potential collaborations or commissions. A detailed portfolio is available upon request."

Keep the paragraph as one unbroken block with no line-break elements; let the column width wrap it naturally into roughly eight to ten lines at desktop width. Do not bold individual phrases, do not add links inside the paragraph, and do not append a signature, portrait, or availability note. The deliberate withholding of work samples, stated plainly in the final sentence, is a content feature: the page is a calling card, not a case-study archive.

## §5 Contact column

The contact column is centre-aligned and contains a 10px uppercase heading, "CONTACT", followed by three stacked text links with 16px of vertical gap between items:

- "Email", linking to a mail address on a placeholder domain, written as studio at the placeholder domain in the link target only, never spelled out as visible text.
- "LinkedIn", linking to a placeholder profile address.
- "Instagram", linking to a placeholder profile address.

Each contact link carries a trailing north-east arrow glyph, rendered as generated content positioned after the word with 0.2em of left padding, so the arrow reads as part of the link without being part of its accessible name. Links are black, without underline, positioned relative so the arrow can anchor to them. On hover, the whole link including its arrow drops to 50 percent opacity instantly, with no transition duration; the change is a hard cut, matching the print-like character of the page. Focus-visible state must be at least as clear: keep the browser outline or add a 2px solid black outline offset by 2px, since opacity alone is not a sufficient focus indicator.

## §6 Clients and collaborators column

The third column opens with the 10px uppercase heading "CLIENTS AND COLLABORATORS", followed by a single stacked list of thirty fictional names, one per line, at the 12px base size with 120 percent line-height and no gaps, bullets, commas, or separators between entries. Use invented names in the spirit of cultural and commercial clients, for example: Alder and Pine, Bracken Gallery, Cinder Press, Dune Athletics, Elm Recordings, Fable Hotels, Garnet Studio, Holloway Foods, Indigo Biennale, Juniper Bank, Kestrel Airways, Larkspur Museum, Meridian Optics, Northfield University, Ochre Magazine, Pinnacle Watches, Quarry Theatre, Rowan Publishing, Sable Cosmetics, Tern Furniture, Umbra Films, Vale Orchards, Wexford Ceramics, Yardley Spirits, Zephyr Cycles, and five further names of the same invented character to reach thirty lines.

The column is a credibility ledger, not a logo wall. Do not add logos, categories, dates, project titles, or links to individual entries. The names must not be real companies or real institutions, and they must not be alphabetised into a visibly sorted order if that makes the list look generated; a slightly irregular order reads as accumulated history. The column ends without a trailing note, count, or "and more" line.

## §7 Press column

The fourth column opens with the 10px uppercase heading "PRESS", followed by eight entries, each consisting of a fictional publication or award name, a comma, and a four-digit year, one entry per line at base size. The years descend from the most recent to the oldest, spanning roughly a decade, for example entries dated 2025, 2024, 2023, 2021, 2021, 2020, 2019, and 2017. Invented entry names should mix magazine features and design awards, such as a quarterly journal feature, a hunters-and-makers annual, a typography magazine profile, two award citations at different medal levels in the same year, and three earlier editorial mentions.

Unlike the contact links, press entries carry no arrow glyph; the generated arrow content is explicitly suppressed in this column. Entries may be plain text rather than links, which is preferable: the column records recognition without sending the visitor away. Tabular lining numerals keep the years aligned. No excerpts, pull quotes, cover thumbnails, or star ratings belong here.

## §8 Footer credits

The footer sits after the main grid with a 48px top margin, 16px or 20px horizontal padding matching the header, 8px of vertical padding on small screens rising to 20px from the medium breakpoint, and a 12px gap between its parts. On medium screens and wider it becomes a three-column grid with 20px horizontal gaps; on small screens it stacks in one column. Its contents, in order:

- A credits block headed by the 10px uppercase word "CREDITS", followed by two lines: "Design Studio Reeve" and "Development Mara Ellison", the second name being a fictional developer credit, optionally linked with the same arrow treatment as contact links.
- A copyright line reading "© 2026 Tobin Reeve. All Rights Reserved", with the year written as a numeral and no trailing full stop required.
- The third footer cell may hold a short repeat of the name or remain empty; if used, keep it to one plain line at base size.

The footer has no border, no background, no back-to-top control, and no social row. The page simply ends, the way a printed sheet ends.

## §8A Motion Table

Motion on this page is intentionally near-absent. Two behaviours exist, one rendered and confirmed, one a pure state change. Every other row documents a deliberate absence so the builder does not invent animation the design does not have. Sources are labelled by trust order: CDP rendered first, then CSS-measured, then JS-literal.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page entry, once, on first render | Whole page wrapper, opacity | 0 to 1 | 400ms duration, 300ms delay, no stagger; children wait for the parent fade | linear | None; runs once at load regardless of scroll position | Motion library variant, or free alternative: a CSS keyframe fade with animation-delay 300ms and fill-mode both, or the Web Animations API | Show the page at opacity 1 immediately with no delay | CDP rendered, confirmed at 400ms linear with 300ms delay, matching the JS-literal variant |
| 2 | Page exit or route change away | Whole page wrapper, opacity | 1 to 0 | 400ms duration, 0ms delay, no stagger | linear | None | Motion library exit variant, or free alternative: fade the wrapper with the Web Animations API before navigation | Navigate instantly with no fade | JS-literal; untriggered in capture because the single page has no internal route to leave through, labelled honestly as unobserved |
| 3 | Pointer hover over a contact or credit link | Link text and arrow, opacity | 1 to 0.5 | 0ms; instant state change, no transition declared | Not applicable | None | Pure CSS hover rule; no library needed | Unchanged; an instant opacity cut is already reduced-motion safe | CSS-measured: hover rule sets opacity 50 percent and no transition declaration exists anywhere in the stylesheet |
| 4 | Scrolling the page | All columns | No change | No duration | Not applicable | Native scroll only; no reveal, parallax, sticky element, or progress indicator | None; do not add a scroll library | Unchanged | CSS-measured absence: zero transition declarations and zero animation declarations in the full stylesheet |
| 5 | Pointer movement anywhere else | Header, columns, footer | No change | No duration | Not applicable | None; no magnetic links, cursor follower, or tilt | None | Unchanged | CSS-measured absence, as row 4 |

Implementation notes for row 1: the fade applies to a single wrapper around all page content, initial opacity 0, animating to opacity 1 over 400ms after a 300ms delay, linear easing, with children sequenced after the parent rather than staggered individually. Because the delay holds a blank white page for the first 300ms, the builder must ensure the no-JavaScript and reduced-motion paths never leave the page invisible: set the initial opacity only from script, or guard it behind a media query and a script-added class. A zero-duration linear animation event sometimes appears alongside the real fade in browser tooling; it is an artefact with no visual effect and must not be reproduced as a separate behaviour.

## Responsive

One breakpoint governs the layout change, at 768px, with padding steps at the medium and large widths:

- Above 768px: the eighteen-column grid holds, with the four columns at their specified tracks, 10px gutters, and 10px grid padding. Header and main horizontal padding is 20px. The introduction paragraph is 45px. The footer is three columns.
- At 768px and below: the grid dissolves. The layout container and each column become vertical flex stacks with a 2em gap between columns, each column taking the full width, and the reading order becomes overview, contact, clients, press. The introduction paragraph drops to 30px. Header and main padding returns to 16px. The footer stacks into one column. Contact text remains centre-aligned in its stack, which reads as a deliberate pause between the introduction and the client ledger.
- The contact column heading, client heading, and press heading stay at 10px at every width; only the introduction paragraph scales.
- No horizontal scrolling at any width from 320px upward; long client names wrap rather than overflow, and the root element hides horizontal overflow as a safety net.
- Touch targets: contact links are small text by design, but their stacked 16px gaps give each link a usable tap area; do not shrink the gap on small screens.
- A development grid overlay, if implemented for checking alignment, switches from eighteen columns to six columns at the same 768px breakpoint, matching the stacked layout.

## What does not exist

The following are absent by design and must not be added: project images or thumbnails of any kind; a portfolio gallery or case-study links; a navigation menu, hamburger control, or sticky header; a hero image, video, or canvas background; testimonials, statistics, or client logos; a contact form, newsletter field, or booking widget; social media icons; a dark mode toggle; a language switcher; search; a cookie banner built into the page design; scroll-triggered reveals, marquees, tickers, or parallax; hover underlines, link backgrounds, or button styles; a second typeface, italic text, or light font weights; any colour other than black on white in the shipped page; footnotes, tooltips, or expandable sections. If a feature is not described in this specification, it does not belong on the page.

## Build

Build as a single static page with semantic HTML, one stylesheet, and a small script only for the entry fade, or a component framework page with a template-level fade wrapper if the surrounding project already uses one. Self-host the single bold font file and declare it with font-display swap; provide Arial as the metric fallback. Implement the eighteen-column grid with explicit column placement for the four content columns, the 768px stacking breakpoint, and the exact paddings, margins, and sizes given above. Include a development-only grid overlay, toggled by a query parameter or a keyboard shortcut, rendering eighteen fixed columns in translucent red at 8 percent opacity with pointer events disabled and a very high stacking order, switching to six columns below 768px; ship it disabled by default. Set the favicon to a solid black circle. Set the document title to the fictional name alone, and write a meta description summarising the introduction paragraph. All link targets use placeholder domains. No analytics, no third-party embeds, and no external requests beyond the font file are needed.

## Verify

Check each of the following before delivery. The page shows black text on white with no other colour visible. The introduction paragraph is one block at 45px on desktop and 30px on a narrow viewport. The four columns sit at grid tracks 1 to 8, 11, 13 to 14, and 16 to 18 with empty tracks between them, confirmed with the grid overlay enabled. At 768px and below the columns stack in the order overview, contact, clients, press with 2em gaps. Contact links show the arrow glyph and drop to half opacity instantly on hover, while press entries show no arrow. On load, the whole page fades from opacity 0 to 1 over 400ms after a 300ms delay with linear easing, once, with no stagger and no scroll animation afterwards. With reduced motion enabled, the page is fully visible immediately. With JavaScript disabled, the page is fully visible. No image, icon, form, menu, or button exists anywhere in the document. Every name, client, and publication on the page is fictional, and no real brand, person, or place is mentioned. Keyboard focus is visible on every link. The page has no horizontal scrollbar at 320px, 768px, 1280px, and 1920px widths.
