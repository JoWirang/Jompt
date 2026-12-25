---
title: Daydream Works — Retouch and Post-Production for Beauty and Fashion
sourceUrl: https://iwonderu.se/
siteType: Agency & Studio
author: agot
tags: retouch studio, blackletter logo, editorial index, theme panels, beauty work
---

# Daydream Works — Retouch and Post-Production for Beauty and Fashion

## Role

You are a senior front-end developer building a stark, editorial one-page homepage for a retouch and post-production studio. You are fluent in semantic HTML, modern CSS custom properties, scroll-aware theme switching, small vanilla JavaScript state machines, and precisely timed micro-interactions. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a client, project, service, or claim that the specification does not describe.

## Goal

Build one long homepage for Daydream Works, a fictional retouch and post-production studio working for beauty and fashion clients. The page opens under an enormous blackletter monogram fixed at the top left, above a quiet header row naming the studio, its founding year, its discipline, and three navigation links. Below, eleven full-height project panels alternate sides: each pairs a very large image area with a small centred caption box of hairline rows naming the fictional client and photographer, and each panel carries its own background and foreground theme colours, so the fixed monogram and header panel change colour as panels pass underneath. Two project-count strips interrupt the sequence, and the page closes by repeating the header row as a footer.

All studio, client, photographer, and copy in this specification is fictional placeholder material invented for this build. Every photograph is a labelled placeholder panel in flat theme colours with a dashed inner border; do not hotlink, embed, or reproduce any real photograph, logo, or artwork, and never depict a person. No price appears anywhere on this page.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The studio is Daydream Works. The eleven fictional clients and photographers are named in section 4. Never write any real studio, brand, magazine, photographer, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image area is a labelled panel with a dashed inner border and a short caption such as "Placeholder: beauty campaign image", filled with a flat theme colour or a soft two-stop gradient in the panel's theme. Placeholder panels never show faces, bodies, products, or text that imitates a real campaign.
- The monogram is text, not an image: one oversized blackletter-style letter D drawn with a serif system stack, heavy weight, and tight cropping at the top-left corner, recoloured by the active panel theme.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings, aria-expanded on the mobile menu button, alt text on every placeholder figure, caption text that stays readable on every theme, and a prefers-reduced-motion block that stills the monogram scaling and every fade.
- Contact actions are inert demonstrations. The footer copy mentions a fictional address written mid-sentence, for example hello@daydreamworks.example, and never at the end of a sentence. Clicking Work, About, or Contact shows a small fictional toast confirmation and never sends data anywhere.
- Keep the page honest about scope: no services page, no team grid, no case-study article, no client login, and no enquiry form. Those destinations exist only as header and footer links pointing at inert fragment identifiers.

# Replica Specification

## §1 Palette and type

The palette is pale grey paper, soft black ink, and a rotating set of panel themes. Use these exact custom properties on the root element and reference them everywhere; do not introduce other hues.

- Page ground: #f1f1f1. Near-white panel ground: #fbfafa. Ink: #464646. Deep green-black ink for two panels: #212721. Hairlines are the active foreground colour at full strength, one pixel.
- Dark panel theme: ground #16140e, foreground #ebe9e5, used by the eighth project.
- Blue panel theme: ground #1f60b4, foreground #ffffff, monogram accent crimson #d90429, used behind the header panel while the third project is active, so the monogram turns red over blue.
- Placeholder panel fills, one per project, in order: warm gold #c9a227, blush #e8cbb5, bronze #8a6239, pearl #edecec, sand #eee6d3, clay #d9b8a3, sage #c7cfc0, charcoal #2a2e33, stone #b8a794, ivory #f4ede0, and rose #d9a7a0. Each fill is flat or a soft vertical gradient to a ten-percent darker shade of itself.
- Toast ground: #212721 with foreground #fbfafa.

Colour is structural, not decorative: every project panel declares a background and foreground pair, the caption box inherits the pair, and the fixed header panel and monogram adopt the active panel's pair as it scrolls underneath. Text is always the active foreground on the active background; there is no separate accent colour except the crimson monogram over the blue theme.

Typography uses an elegant serif system stack because the page must be self-contained: "Didot", "Bodoni MT", "Playfair Display", Georgia, serif for everything, with a grotesque stack of "Helvetica Neue", Arial, sans-serif reserved for placeholder captions. The base size is 18px with line-height 1 and letter-spacing minus 0.37px. Header row, project titles, and photographer names are all 18px regular; project titles are uppercase. The project-count strips use 36px for the count line on desktop. The monogram is a single letter at about 400px tall on desktop, cropped by the viewport edge, weight 900, line-height 0.8. Placeholder captions are 11px grotesque, uppercase, letter-spacing 0.08em. There are no large headlines anywhere; the restraint of the type against the enormous monogram and imagery is the design.

Layout rhythm: the header panel is 400px tall on desktop and 162px on small screens. The header row sits at the panel's bottom edge, full width, 24px side padding, with a one-pixel bottom hairline. Project panels are at least 100svh tall on desktop. Caption boxes are 200px wide minimum, centred in their column. Spacing is generous and empty: most of each panel is blank themed ground.

## §2 Fixed monogram and header panel

Two fixed layers sit above the scrolling panels. First, the header panel: position fixed, top 0, left 0, right 0, height 400px on desktop, ground set by the active theme, z-index 40, pointer-events none except on the header row itself. It slides away upward when a project panel fully takes over the viewport and returns when the visitor scrolls back toward a header zone, per row 2 of the motion table; in its resting state at the top of the page it is fully visible with the pale #f1f1f1 ground.

Second, the monogram: a single blackletter D, position fixed, top 0, left 0, z-index 60, transform-origin top left, colour set by the active theme, pointer-events none, aria-hidden true. At the top of the page it renders at full size, about 400px tall, cropped slightly by the top and left edges. As the visitor scrolls into the project sequence it scales down to about forty-five percent and stays pinned in the corner, per row 1 of the motion table, and its colour cross-fades with each theme change per row 3. The letter is decorative; the studio name is carried by the header row text.

The header row itself is part of the header panel's bottom edge: a flex row, baseline aligned, 24px side padding, 12px bottom padding, one-pixel bottom hairline in the active foreground. Left: the h1 "DAYDREAM WORKS," at 18px uppercase, then "Est. 2019" with a wide gap. Centre: "Retouch & Post-Production". Right: three uppercase links, "Work", "About", and "Contact", each hovering to fifty percent opacity per row 4 of the motion table. Below 1024px the header panel shrinks to 162px, the monogram scales to about 140px, the centre discipline text hides, and the links collapse behind a "Menu" button that opens a full-width themed sheet with the three links stacked at 58px row height, hairline separated, plus a "Close" control; the sheet fades per row 6 and Escape closes it.

A skip link precedes the header in the tab order, visually hidden until focused, then shown as a dark pill at the top left.

## §3 Project panels

The main column is eleven project panels in sequence, each at least 100svh tall on desktop, each declaring its theme pair from section 1, each laid out as a flex row that alternates direction: odd panels place the caption column left and the image right, even panels reverse. The image area takes roughly sixty-two percent of the width and the full panel height, filled with the project's placeholder colour, object-cover behaviour simulated by a centred dashed inner border inset 24px and a mono caption at its centre, for example "Placeholder: beauty campaign image". Image aspect ratios vary by project to keep the rhythm irregular: landscape panels use about 4000 by 2496, portrait panels about 3003 by 4000, and the widest about 6394 by 4000, but the panel height always wins on desktop, cropping the placeholder fill.

The caption column is the remaining width, blank themed ground, with the caption box vertically centred. The box is at least 200px wide, text centred, built from hairline rows: a top area with the client name as an h2 at 18px uppercase, a one-pixel hairline, the photographer name at 18px in title case, another hairline, then two further empty hairline rows spaced eight pixels apart, like ruled lines waiting for more credits. The whole panel is one link; hovering dims the caption box to seventy percent opacity and lifts the placeholder caption, per row 5 of the motion table. Panels reveal their caption box with a gentle fade as they enter, per row 7.

As each panel becomes the active one under the fixed layers, the header panel ground, monogram colour, and header row colours adopt that panel's theme pair with the colour cross-fade in row 3. The third panel additionally turns the monogram crimson #d90429 over the blue #1f60b4 header ground. Theme changes are driven by an IntersectionObserver watching panel centres, never by scroll position arithmetic alone, so colours always match the panel actually under the header.

## §4 The eleven fictional projects

In order, with client, photographer, theme pair, and placeholder fill:

1. AURELLE JEWELLERY — photographer June Calloway. Ground #f1f1f1, foreground #212721, fill warm gold #c9a227, landscape.
2. VELMARA COSMETICS — photographer Theo Lindqvist. Ground #fbfafa, foreground #ffffff on the caption over a blush fill #e8cbb5, portrait; caption ink stays #464646 on the pale ground.
3. SOLENNE BEAUTY — photographer June Calloway. Ground #f1f1f1, foreground #212721, fill bronze #8a6239, portrait, and the blue-and-crimson header theme while active.
4. KRISTALL GLASS — photographer Mara Voss. Ground #fbfafa, foreground #464646, fill pearl #edecec, landscape.
5. MERIDIAN REVIEW — photographer Ines Duarte. Ground #f1f1f1, foreground #464646, fill sand #eee6d3, portrait. Note the client name is a fictional magazine title used only inside this build.
6. ATELIER NOCTURNE — photographer Theo Lindqvist. Ground #fbfafa, foreground #464646, fill clay #d9b8a3, landscape.
7. VELMARA SKIN — photographer Theo Lindqvist. Ground #f1f1f1, foreground #464646, fill sage #c7cfc0, portrait.
8. MODESTO MAGAZINE — photographer Theo Lindqvist. Ground #16140e, foreground #ebe9e5, fill charcoal #2a2e33, landscape; the one dark panel.
9. NORDLYS STUDIO — photographer Sam Whitaker. Ground #fbfafa, foreground #464646, fill stone #b8a794, portrait.
10. LUMIERE ATELIER — photographer June Calloway. Ground #f1f1f1, foreground #464646, fill ivory #f4ede0, landscape. The name is written without accents so it reads as an invented label.
11. VERANO MAGAZINE — photographer June Calloway. Ground #fbfafa, foreground #434343, fill rose #d9a7a0, portrait.

Every client and photographer name is invented for this build. Do not substitute real brands, magazines, or people, and do not add project descriptions, years, or service lists to the caption boxes; the ruled empty rows stay empty.

## §5 Project-count strips

Twice in the sequence, after the eighth project and after the tenth, a count strip interrupts the panels: a full-width themed band, at least 40svh tall, caption-box styling centred, with three hairline rows. The first strip reads "25 PROJECTS" with the count at 36px, then "2019-2026", then an underlined link "Show work for Solenne". The second reads "17 PROJECTS", then "2022-2026", then "Show work for Kristall". The counts and year ranges are fictional. The strips adopt the neighbouring panel theme, reveal per row 7, and their links are inert, showing the fictional toast on click. There are exactly two strips; do not add a third at the end.

## §6 Footer header repeat and toast

After the eleventh panel, the page closes by repeating the header row as a static footer: same flex layout, same 24px side padding, top hairline instead of bottom, reading "DAYDREAM WORKS," then "Est. 2019", centre "Retouch & Post-Production", right "Work", "About", and "Contact". Under it, a quiet final line at 14px: "Write to us at hello@daydreamworks.example and tell us about the shoot." The fictional address sits mid-sentence, never at the end. There is no sitemap, social row, newsletter field, or legal block beyond a single muted line, "© Daydream Works 2026." with the year as digits.

Clicking Work, About, Contact, or either count-strip link shows a toast: a small dark pill fixed at the bottom centre, ground #212721, foreground #fbfafa, 14px, reading "Thanks — a fictional reply is on its way." It enters and leaves per rows 8 and 9 of the motion table, stays about 2400ms, and only one toast exists at a time; a second click restarts it. The toast never sends data and contains no real address.

## §8A Motion Table

Sources are labelled per row. "CDP rendered" means the animation was recorded running in a real browser engine during capture, with its rendered duration and delay. "CSS measured" means the timing was read from stylesheet declarations. "JS literal" means the value was read from script constants. Where the rendered record and the stylesheet disagree, the rendered duration and delay win and both easings are stated. Every row uses plain CSS transitions, CSS keyframe animations, the Web Animations API, or an IntersectionObserver; no animation library is required. The free alternative column names what to use if a library is preferred anyway. Reduced-motion behaviour for every row is governed by the global rule at the end of this section unless a row says otherwise.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Scroll away from top | Fixed monogram, scale | scale 1 to scale 0.45, transform-origin top left, returning to scale 1 at the top | 400ms, delay 0ms | cubic-bezier(0, 0.15, 0, 0.99) | Driven by leaving the header zone; reversible | CSS transition on scale; alternative: Web Animations API | CDP rendered, 3 events |
| 2 | Scroll into project sequence | Header panel, transform | translateY 0 to translateY minus 100 percent, returning on scroll back to a header zone | 400ms, delay 0ms | cubic-bezier(0, 0.15, 0, 0.99) | Desktop only, from 1024px up | CSS transition; alternative: Web Animations API | CSS measured |
| 3 | Active panel changes | Monogram colour, header row colour, header ground | Previous theme pair to next theme pair, including crimson over blue on the third panel | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | IntersectionObserver on panel centres | CSS transition plus observer; alternative: none needed | CDP rendered, 5 events plus 8 in the standard pass |
| 4 | Hover on header and footer links | Link opacity | opacity 1 to opacity 0.5 | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition | CDP rendered, 6 events |
| 5 | Hover on project panel | Caption box opacity, placeholder caption transform | opacity 1 to opacity 0.7; caption translateY 0 to translateY minus 4px | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition | CSS measured |
| 6 | Menu button toggle, small screens | Menu sheet, opacity | opacity 0 to opacity 1, links stacked | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Fixed sheet under header row | CSS transition; alternative: Web Animations API | CSS measured |
| 7 | Panel or strip scrolls into view | Caption box and count strip, opacity | opacity 0 to opacity 1 | 600ms, delay 0ms; header-adjacent fade may delay 2000ms on first load only | ease-out | IntersectionObserver at 20 percent visibility, once | IntersectionObserver plus CSS keyframes; alternative: Motion One animate function | CSS measured fade-in keyframes; JS literal durations 400ms and 600ms with ease array 0, 0.25, 0, 0.99 |
| 8 | Navigation or strip link click | Toast entrance, opacity and transform | opacity 0, translateY 16px to opacity 1, translateY 0 | 400ms, delay 0ms | cubic-bezier(0, 0.25, 0, 0.99) | Fixed overlay, not scroll linked | CSS keyframes; alternative: Web Animations API | JS literal |
| 9 | Toast timeout, about 2400ms after entry | Toast exit, opacity and transform | opacity 1, translateY 0 to opacity 0, translateY 8px | 300ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Fixed overlay | CSS keyframes | CSS measured pattern |
| 10 | Page load | Header row and monogram, opacity | opacity 0 to opacity 1 | 600ms, delay 400ms for the row, 800ms for the monogram, 1400ms for the discipline text | cubic-bezier(0, 0.25, 0, 0.99) | Plays once on load, fill both | Web Animations API; alternative: CSS keyframes | JS literal delays 400ms, 800ms, 1400ms |

Global reduced-motion rule: inside a prefers-reduced-motion reduce block, the monogram never scales and sits at its small pinned size, the header panel never slides, theme colours still swap but instantly at 1ms, caption boxes and strips appear in their final state with no fade, the load sequence in row 10 shows everything immediately, and the toast appears and disappears instantly. Nothing on the page may move continuously for a reduced-motion visitor; there are no loops to still.

Timing census behind the table, for the builder's intuition: the stylesheet is deliberately quiet — 300ms colour and opacity transitions with cubic-bezier(0.4, 0, 0.2, 1) dominate, 400ms with cubic-bezier(0, 0.15, 0, 0.99) moves the two fixed layers, and a single 600ms ease-out fade-in keyframe handles entrances. The script layer adds 400ms and 600ms durations with the ease array 0, 0.25, 0, 0.99 and entrance delays of 400ms, 800ms, and 1400ms. If a new micro-interaction is needed, reach for 300ms first and justify anything longer.

## Responsive

Breakpoints that matter, in order: 768px allows two-column caption arrangements in the count strips; 1024px is the main structural break — the header panel grows from 162px to 400px, the monogram reaches full size and gains its scale behaviour, project panels become full-height alternating rows, and the menu button gives way to inline links; 1280px and 1920px only widen image areas, with placeholder caption scale steps reserved for very wide screens. Below 1024px each project panel stacks: caption box first, centred, with 80px top margin, then the image area full width at its natural aspect ratio, and the monogram stays small and pinned with colour changes still active. The header row keeps the studio name and menu button; the discipline text hides below 1024px.

The page must never scroll horizontally at 390px width: caption boxes keep their 200px minimum inside 24px padding, the monogram is cropped by the fixed layer's overflow, and touch targets stay at least 44px tall. At 390px the h1 renders at 18px, the first caption box is reachable within one scroll, and the menu sheet rows are 58px tall. Mobile behaviour is specified from the stylesheet's media queries and a mobile capture pass; treat the 390px layout as a first-class design, not a squeezed desktop.

## What does not exist

There is no services list, no team grid, no case-study article, no client login, no enquiry form, no newsletter field, no social row, no cookie banner, no chat widget, and no real photograph or logo. Header, footer, panel, and strip links are inert fragment links. The monogram is a text letter, never an image. Placeholder panels never depict people or products. The toast is a fictional confirmation, not a form submission. If a builder feels a section is missing, the correct move is to leave it out; this page is a studio homepage only.

## Build

Build in this order. First, the document skeleton with the skip link, fixed header panel and monogram, main column of eleven panels and two count strips in the order given, and the footer header repeat, using semantic landmarks and heading order h1 once, then h2 per project. Second, the design tokens from section 1 as root custom properties, then layout: header panel, header row, alternating panel rows, caption boxes with ruled hairline rows, count strips. Third, placeholder panels with theme fills, dashed inner borders, and captions, plus the text monogram. Fourth, JavaScript behaviours: IntersectionObserver theme switching for the fixed layers, monogram scaling by header-zone visibility, mobile menu sheet with Escape and focus return, caption reveal, and the toast with its restart behaviour. Fifth, the motion layer exactly per section 8A, then the reduced-motion block. Sixth, responsive passes at each breakpoint. Keep all CSS in one style element and all JavaScript in one script element; use no external assets, fonts, or libraries, so the file works offline by double-clicking it.

Class naming is BEM-like and fictional: header-panel, monogram, header-row, project-panel, caption-box, count-strip, site-footer, and so on. No class, id, comment, or data attribute may contain a real studio, brand, magazine, or person name.

## Verify

Check the finished page against this list before calling it done. One: at the top, the monogram renders near 400px tall over the pale header panel, and scrolling scales it to forty-five percent over 400ms with cubic-bezier(0, 0.15, 0, 0.99). Two: each panel change cross-fades monogram and header colours over 300ms, including crimson over blue on the third panel and pale ink on the dark eighth panel. Three: eleven panels alternate sides with ruled caption boxes, exactly two count strips interrupt the sequence, and the footer repeats the header row. Four: hovering a panel dims its caption box and hovering a link halves its opacity, both over 300ms. Five: the toast enters over 400ms, leaves over 300ms, and never sends data. Six: with reduced motion emulated, nothing scales, slides, or fades, and all content is visible immediately. Seven: at 390px width there is no horizontal scrollbar, panels stack caption-first, and the menu sheet opens and closes with Escape. Eight: keyboard-only navigation reaches every link and button with a visible focus ring. Nine: search the file for currency symbols and for any real studio, brand, magazine, or person name; both searches must return nothing. Ten: every image area is a labelled placeholder with no person depicted, the monogram is text, and the page makes zero network requests.
