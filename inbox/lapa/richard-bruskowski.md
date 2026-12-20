---
title: Torus Atelier
sourceUrl: https://bruskowski.design
siteType: Portfolio
author: agot
tags: freelance designer, interface design, dark portfolio, design systems, prototyping
---

# Torus Atelier

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a dark, typography-led freelance designer portfolio homepage. Work from this specification alone. Every person, client, project, employer, school, award, place, and sentence below is fictional and must be used exactly as written; do not substitute real-world names or copied copy from anywhere else. The page is short and quiet, so precision in type scale, spacing, and the spring-based entrance motion matters more than volume of content.

## Goal

Build one responsive homepage for Torus Atelier, the fictional practice of a freelance interface designer. Top to bottom the page reads as: a minimal header with a slowly rotating striped-torus logo mark and four text links; a very large intro statement listing the designer's disciplines, followed by a small identity block with a portrait placeholder, name, city, and availability line; a "Some Recent Projects" section with three large square project covers; three compact list sections for experience, education, and awards, each with a "More" expander; and a contact section with an oversized portrait placeholder and legal links. The visual character is near-black and gallery-like: white light-weight type at huge sizes, one mint accent used almost nowhere, hairline structure implied by spacing rather than boxes, and slow, soft motion built from fades and gentle springs. There is no hero video, no autoplaying media, and no carousel; stillness is part of the design.

## Rules

1. Use only the fictional names, projects, institutions, and copy in this specification. Never invent a real client, employer, school, award body, or person.
2. The portrait is a labelled placeholder panel, never a photograph of a person and never a generated face. Project covers are abstract geometric compositions drawn with CSS or inline SVG, not screenshots of real products.
3. Write any amount or count in visible copy in words; the page carries no prices and no currency figures of any kind.
4. Contact details use a fictional host written mid-sentence, for example write to studio@torus-atelier.example for new projects, and never place that host at the end of a sentence. No telephone number appears anywhere.
5. Motion must match section 8A: trigger, element, from-to values, duration, delay, stagger, spring parameters, and easing. Springs are specified by stiffness, damping, and mass; reproduce them with a spring-capable animation helper or the Web Animations API with equivalent easing.
6. Content must be complete and readable with scripting disabled; entrances only enhance. Images fade in over their placeholders, but text never waits on an image.
7. The reference stylesheet contains no reduced-motion rules, which is a gap this replica must not repeat: under prefers-reduced-motion, stop the rotating logo, replace springs and fades with instant final states, and keep opacity changes at most one hundred milliseconds.
8. Keep the page free of horizontal scrolling at three hundred ninety pixels wide, keep every link and expander keyboard reachable, and keep the mint accent for focus indication so keyboard users can always see where they are.

## Replica Specification

## §1 Palette and type

The palette is almost monochrome. The page background is #141414, a soft near-black, and the ink is pure #ffffff. Links rest at full white and hover at white at seventy percent opacity. The single accent is a mint green, #00ffaa, reserved for tiny status and success details such as the availability dot; it never fills a button or a headline. Text selection is a translucent violet, rgba(120, 0, 220, 0.6), over white text. Image placeholders step through #080808, #181818, #585858, and #888888 while covers load. There are no card backgrounds, no borders around sections, and no shadows on text; separation comes from whitespace and type size alone. Project covers may introduce their own muted colour fields, but each cover stays abstract and desaturated so the page remains black and white at a glance.

Typography carries the whole design. Display headlines use a poster grotesque at weight three hundred with a line-height of zero point eight and letter-spacing of minus zero point zero one em; body and interface text use a humanist sans at weight two hundred, with titles at weight four hundred, actions at weight two hundred sixty, and eyebrow labels at weight one hundred forty, uppercase, letter-spaced by zero point zero two five em, at seventy percent opacity. The type scale is fluid and stepped by breakpoint: base size grows from sixteen pixels on small phones to eighteen, nineteen, and twenty pixels as width increases; small text runs from ten or eleven pixels up through twelve, thirteen, and fourteen; the intro statement uses a fluid size beginning near calc(1.3rem + 8vw) on phones and rising through calc(1.8rem + 7.4vw), calc(2rem + 7.2vw), and calc(3rem + 4.6vw) to about calc(5.4rem + 2.8vw) on wide screens; section headlines step from four rem to five, six, and seven rem. At three hundred ninety pixels wide the main heading measures fifty-two pixels. Radii are nearly absent: covers and panels are square, with an occasional quarter-rem rounding on small chips and full circles only for the logo mark and status dot.

## §2 Header

The header is a single row on the #141414 background with generous side padding. On the left sits the logo: a fifty-six by fifty-six pixel striped torus ring, drawn as concentric striped arcs forming a donut, in white on transparent. The ring rotates continuously, one full turn every fourteen seconds, linear and infinite, and fades in over one second on load. Beside or below it, navigation links read About, Projects, Process, and Blog in small light text, white at rest, easing to seventy percent white on hover over three hundred milliseconds. There is no call-to-action button, no search, and no menu icon on desktop; on narrow screens the links remain visible in a compact row rather than collapsing behind a hamburger, because there are only four of them. The header does not stick, shrink, or gain a background on scroll; it simply scrolls away.

## §3 Intro statement and identity block

The opening section is dominated by the intro statement: a list of disciplines set at the fluid display size, reading "Visual design, digital products, hi-fi prototypes, design systems, brand design." Each phrase is separated by a comma, the text wraps across several lines, and individual phrases may be links that fill from outline to solid white on hover. The statement enters on load with each line rising thirty pixels under a soft spring, staggered by thirty milliseconds per item, opacity fading linearly alongside. Beneath the statement sits a compact identity block: a sixty-four-pixel square portrait placeholder with a neutral silhouette glyph and a caption making clear it is a placeholder, then three short lines in small text: the fictional designer's name and role, for example "Maren Vale, Designer"; a place line, for example "Northhaven + Remote"; and an availability line, "Available for freelance work." preceded by a mint #00ffaa dot. The identity block fades in with a gentle spring delayed by two hundred milliseconds. No biography paragraph, no statistics row, and no button appear in this section; the statement and the identity block are the whole introduction.

## §4 Recent projects

A section heading in eyebrow style reads "Some Recent Projects", followed by three large square project covers in a row on desktop and stacked on mobile, each cover about five hundred thirty pixels square at full size with responsive smaller renditions. Each project is a link containing the cover and a title beneath or overlaid at its foot. The three fictional projects are: "Meridian UI Design System", a logistics design-system cover drawn as a grid of pale component tiles on charcoal; "Aurora Brand Appearance", a mobility brand cover drawn as concentric light arcs on near-black; and "Brand New Fieldstone", a vehicle-launch cover drawn as a bold diagonal stripe composition. Titles are set in the display face at a modest size, white, with the discipline implied by the title alone. Covers load over grey placeholders: the placeholder fades over five hundred milliseconds and the cover itself fades in over two hundred fifty milliseconds linear once loaded. On hover or keyboard focus, the cover's inner composition scales very slightly and settles, the whole card's shadow deepens, and the title brightens; the inner transform runs eight hundred milliseconds at rest timing and tightens to four hundred milliseconds ease-out while hovered, which gives the hover a soft catch-up feel. Below the three covers, an "All Projects" link with a small arrow leads onward; its arrow nudges on hover over two hundred milliseconds.

## §5 Experience, education, and awards lists

Three list sections follow, each with an eyebrow heading and three visible rows, then a "More" expander button. Experience lists three fictional employers and roles, for example a software company, freelance practice, and a design studio, each row showing the name in title weight and a quieter detail such as years written in words. Education lists three fictional institutions, for example a media university, a technology university abroad, and a design school. Awards lists three fictional honours, for example a red-dot-style product award, a European art-directors award, and an international design award, each named generically so no real award body is implied. Rows are separated by spacing and hairline rules at low opacity, never boxed. The "More" button is a text button with a plus or arrow glyph; activating it expands additional rows with a spring height animation while the new rows stagger in at sixty-millisecond intervals, and activating it again collapses them with the rows staggering out in reverse. The expander exposes its state to assistive technology, and the hidden rows are present in the document but clipped until expanded, so the page remains complete without scripting by showing them.

## §6 Contact and footer

The closing section is headed "Contact" and pairs a very large portrait placeholder, up to twelve hundred eighty pixels wide and eight hundred fifty-three tall at full size, cropped by the viewport height, with the contact invitation. The placeholder is a flat #080808 panel with a centred silhouette glyph and a caption; it fades in over five hundred milliseconds like the other placeholders. Beside or beneath it, one short line invites project enquiries and gives the fictional address mid-sentence, for example write to studio@torus-atelier.example for new projects and collaborations, followed by social links named generically. The footer is a single quiet row: a copyright line with the fictional practice name and the year in words, and links reading Impressum and Privacy in small muted text. No newsletter form, no map, no office photograph, and no back-to-top button appear.

## §7 Page transitions and outline text

Moving between pages of the wider site, and the entrance of this homepage's main region, uses a shared transition: the outgoing view fades to transparent while rising twenty pixels over three hundred milliseconds, and the incoming view starts twenty pixels low and transparent, then settles to rest with opacity over three hundred milliseconds and the vertical movement on a spring of stiffness sixty, damping twenty, and mass one. Large outline words, used for discipline phrases and list headings, rest as white outline text with a transparent fill; on hover the fill and the stroke colour cross-fade over two hundred milliseconds linear until the word is solid white. A shine link style exists for occasional emphasis links: a background highlight sweeps across the text by animating background size over five hundred milliseconds linear on hover. Two slow ambient behaviours exist in the stylesheet: the rotating logo described in section 2, and an extremely slow background-position drift of eighteen hundred seconds linear for a striped backdrop element, which is effectively imperceptible and must be disabled under reduced motion along with the rotation.

## §8A Motion Table

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing / spring | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Logo mark opacity | 0 → 0 held to 25% → 1 | 1000ms, delay 0ms | linear | CDP rendered; CSS keyframes |
| 2 | Page load | Header and intro wrapper opacity | 0 → 0 held to 25% → 1 | 1000ms, delay 0ms | linear | CDP rendered |
| 3 | Continuous | Logo ring rotation | 0deg → 360deg | 14000ms, infinite | linear | CDP rendered; CSS measured |
| 4 | Image load | Project and portrait covers opacity | 0 → 1 | 250ms, ten instances in capture | linear | CDP rendered; CSS measured |
| 5 | Image load | Grey placeholders opacity | 1 → 0 as cover arrives | 500ms, ten instances in capture | linear | CDP rendered; CSS measured inline |
| 6 | Page enter | Main region opacity and translateY | 0 and 20px → 1 and 0px | opacity 300ms; movement spring | spring stiffness 60, damping 20, mass 1 | JS literal |
| 7 | Page exit | Main region opacity and translateY | 1 and 0px → 0 and -20px | 300ms | ease-out | JS literal |
| 8 | Page load | Intro statement items opacity and translateY | 0 and 30px → 1 and 0px | stagger 30ms per item; damping grows by 1 per item from 20 | spring stiffness 60, mass 1; opacity linear | JS literal |
| 9 | Page load | Identity block opacity | 0 → 1 | delay 200ms | spring stiffness 40, damping 10, mass 1 | JS literal |
| 10 | Hover | Navigation and text links colour | white → white at 70% | 300ms | ease-in-out | CSS measured |
| 11 | Hover | Outline discipline words fill and stroke colour | transparent fill → solid white | 200ms | linear | CSS measured |
| 12 | Hover / focus | Project card opacity, transform, shadow | rest → lifted with deeper shadow | opacity 200ms, transform 300ms, shadow 200ms | opacity and shadow linear, transform ease-out | CSS measured |
| 13 | Hover / focus | Project cover inner composition transform | scale 1 → about 1.03 | 800ms at rest timing, 400ms while hovered | ease at rest, ease-out on hover | CSS measured |
| 14 | Hover | Project card arrow and icon | rest → nudged | 200ms | linear | CSS measured |
| 15 | Press | Small pill or chip background and transform | rest → pressed | background 200ms, transform 150ms | background linear, transform ease-in-out | CSS measured |
| 16 | Expand list | Expander panel height | 0 → auto | spring, delay 50ms | spring stiffness 240, damping 40, mass 1.8 | JS literal |
| 17 | Expand list | Expander panel opacity | 0 → 1 | 400ms | ease-out | JS literal |
| 18 | Collapse list | Expander panel height and opacity | auto → 0, 1 → 0 | opacity 200ms with 50ms delay; height spring | spring stiffness 260, damping 40, mass 1.8; opacity ease-in | JS literal |
| 19 | Expand / collapse | Extra list rows stagger | hidden → shown, reverse on collapse | stagger 60ms per row; collapse delay 250ms, direction reversed | spring stiffness 260 shown, 120 hidden; damping 45, mass 2 | JS literal |
| 20 | Hover | Expander summary row opacity, shadow, transform | rest → highlighted | 300ms each | opacity and shadow linear, transform ease-out | CSS measured |
| 21 | Hover | List row colour, underline, transform | muted → white | 300ms each | colour and underline linear, transform ease-out | CSS measured |
| 22 | Scroll into view | Large reveal blocks, all properties | offset and transparent → rest | 600ms | cubic-bezier(0.32, 1, 0.23, 1) | CSS measured |
| 23 | Scroll into view | Slower reveal blocks, all properties | offset and transparent → rest | 900ms | cubic-bezier(0.32, 1, 0.23, 1) | CSS measured |
| 24 | Hover | Shine link background size | 0% → 100% sweep | 500ms | linear | CSS measured |
| 25 | Hover | Framed element transform and frame shadow | rest → shifted | transform 500ms, shadow 500ms | ease-out | CSS measured |
| 26 | Continuous | Striped backdrop background position | -200px → -45000px | 1800000ms, infinite | linear | CSS measured; not observed in capture |
| 27 | State change | Generic panel, all properties | state A → state B | 500ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured |
| 28 | State change | Small toggles and tabs, all properties | state A → state B | 300ms | ease-out | CSS measured |

Capture honesty note: a rendered capture of the reference page recorded twenty-five animation events, covering the load fades, the rotating logo, and the image and placeholder fades in rows one to five; hover, expander, and page-transition motion could not be triggered by the capture's scroll, so those rows rest on measured CSS and on spring parameters read from the site's scripts, reconciled in that order. No live browser session was available to this specification's author, so structure and copy come from the fetched document; implement the expander and hover states exactly as described even though they were not operated directly.

## Responsive

Breakpoints are minimum-width steps at four hundred, six hundred, nine hundred, eleven hundred ninety-four, thirteen hundred sixty-six, and sixteen hundred pixels, with the nine-hundred-pixel step carrying most layout change. Below nine hundred pixels the project covers stack in one column, the intro statement wraps to more lines at its fluid size, and the identity block sits under the statement; at and above nine hundred pixels covers sit three across and lists may use two columns. The main heading measures fifty-two pixels at three hundred ninety pixels wide, the page scrolls roughly three thousand one hundred seventy pixels on mobile, and there is no horizontal overflow. Base font size steps sixteen, eighteen, nineteen, then twenty pixels across the ladder, and the display sizes step with it as listed in section 1. The large contact placeholder is capped by viewport height so it never pushes the footer absurdly far. Hover effects have press and focus equivalents for touch and keyboard.

## What does not exist

There is no video anywhere on the page, no autoplaying media, no photograph of the designer or of any person, and no client logo wall. There is no pricing, no rate card, no currency figure, and no booking form. There is no testimonial, no statistics row, no skills percentage bar, no blog feed on the homepage, no newsletter signup, no dark-mode toggle because the page is already dark, no language switcher, and no cookie banner in the specification. The designer, clients, projects, employers, schools, awards, and city are all fictional; nothing names a real person or organisation. The expander lists are the only disclosure widgets; there is no accordion of services and no modal dialog.

## Build

Build a single self-contained page with semantic landmarks: header, main with intro, projects, lists, and contact sections, and a footer. Use CSS custom properties for the palette and the stepped type scale so the fluid sizes stay consistent. Draw the torus logo and the three project covers as inline SVG or layered CSS gradients; placeholders are flat panels with a silhouette glyph and caption. Implement entrances and the expander with a small spring-capable animation helper, or with the Web Animations API using easing curves fitted to the specified springs; a free alternative to any commercial motion library is a hand-rolled spring integrator of a few dozen lines. Reveal-on-scroll blocks use an intersection observer with the six-hundred and nine-hundred-millisecond curves from the motion table. Keep scripting minimal: entrance choreography, expanders, reveal observation, and image fade-in are the only behaviours, and every one of them degrades to the final state without scripts.

## Verify

Check the finished page against this list. The header, intro statement, identity block, three projects, three lists with expanders, contact section, and footer appear in order with the exact fictional copy, and no real person, client, school, or award is named. No photograph is used; both portraits are labelled placeholders. The background is #141414, the ink is white, and the mint #00ffaa appears only in tiny status details and focus indication. At three hundred ninety pixels wide there is no horizontal scrolling and the main heading measures fifty-two pixels. The logo completes one rotation in fourteen seconds and stops under reduced motion. Each motion row in section 8A can be triggered and matches its duration, delay, stagger, easing, or spring parameters. Expanders open and close with the specified springs and row stagger, expose their state, and show their rows when scripting is disabled. Keyboard focus is visible on every link, cover, and expander.
