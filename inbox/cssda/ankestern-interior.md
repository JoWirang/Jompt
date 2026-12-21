---
title: Ochre Atelier
sourceUrl: https://www.ankestern.com
siteType: Real Estate & Architecture
author: agot
tags: interior architecture, portfolio, menu overlay, marquee, glitch hover
---

# Ochre Atelier

## Role

You are a front-end developer building a single-page portfolio site for a fictional interior-architecture studio. Build it as one self-contained page with semantic HTML, one stylesheet driven by CSS custom properties, and one vanilla JavaScript file. No framework and no animation library: every motion below is CSS transitions and keyframes triggered by classes that a small script toggles, plus IntersectionObservers for scroll reveals. The reference implementation is hand-rolled in exactly this way, so match that architecture.

## Goal

Recreate the structure, layout system, and motion behaviour of a studio site with a clip-path hero load sequence, numbered service sections, a twenty-four-project index with hover previews, a client logo marquee, an about overlay with a glitch-hover name, a full-screen menu overlay with a project index, and a legal overlay. All brand names, people, projects, clients, places, and copy are fictional; use exactly the fictional names given here.

## Rules

- Fictional brand throughout: the studio is Ochre Atelier, founded by the fictional interior architect Petra Vollmer, based in the fictional city of Vessig.
- No currency symbols anywhere. Fees and budgets, if mentioned at all, are written in words.
- Contact details use a reserved example domain, written mid-sentence like this: write to studio@ochreatelier.example for new projects, and the sentence continues after the address. Never place an example address at the end of a sentence. No real phone numbers; where a phone belongs, write "telephone on request".
- No photographs of people. Project imagery is labelled placeholder panels with captions such as "Placeholder: hotel lobby, ochre and stone palette, no people". The founder portrait is a labelled placeholder panel too.
- Motion values are exact: use the custom-property tokens in section 1 and the millisecond values in the motion table. Do not replace the specified cubic-bezier curves with generic keywords.
- Reduced motion is part of the design, not an afterthought: under prefers-reduced-motion every transition duration collapses to zero point zero one milliseconds with important priority, all keyframe animation is removed, and the glitch effect is disabled. Content must end in its final visible state.
- With JavaScript disabled, nothing is hidden: the pre-reveal states are applied only under a script-added class on the root element, so a no-script render shows the complete page.

# Replica Specification

## §1 Palette and type

Design tokens, measured from the reference stylesheet; define them as CSS custom properties with these exact values:

- `--downpipe: #567480` — slate blue-green, used for diagram strokes and secondary accents.
- `--orange: #FF8500` — signal orange, used sparingly: active index numbers, hover markers, the asterisk icon fill on interaction.
- `--brown: #9F7056` — warm mid-brown for material swatch labels and secondary headings.
- `--mud: #4A4944` — dark warm grey for body text on light ground.
- `--black: #1D1D1B` — near-black for headings and the menu overlay background.
- `--white: #F8F8F8` — off-white panel surface.
- `--pp: #ECEBE7` — warm paper, the page background.
- `--pad: 40px` page side padding; `--hdr: 66px` header height; `--bar: 76px` bottom bar height.
- `--ease: cubic-bezier(0.7, 0, 0.2, 1)` the house curve for panels and menus.
- `--e-out: cubic-bezier(0.16, 1, 0.3, 1)` the reveal curve.
- `--e-inout: cubic-bezier(0.7, 0, 0.2, 1)` for the hero clip-path.
- `--t-fast: 0.35s`, `--t-mid: 0.7s`, `--t-slow: 1.1s`, `--stagger: 70ms`.

Type: three families. Headings in a grotesque with normal and wide cuts (use "Archivo" with width axis, or "Space Grotesk", as the free stand-in; the reference uses a licensed grotesque with normal, wide, and compact cuts). Body copy in the compact cut. Labels, numbers, and index rows in a mono such as "Geist Mono" or "IBM Plex Mono". Sizes: hero claim clamp from forty-four pixels to one hundred and four pixels at seven point two viewport-width units; section headings clamp thirty-two to sixty pixels; sub-headings clamp twenty-eight to forty pixels; body seventeen to twenty pixels; mono labels ten to eleven pixels, uppercase, letter-spacing one pixel. Project index rows are twenty pixels mono with tabular numbers.

Layout: a fixed header sixty-six pixels tall, a fixed bottom bar seventy-six pixels tall carrying section progress, content padded forty pixels each side. Hairline rules one pixel in mud at twenty percent opacity separate sections. Section heads pair a mono number and label on the left with an asterisk icon on the right; the asterisk rotates into place during reveal (see motion table).

One responsive breakpoint matters most: nine hundred pixels. Below it, `--pad` becomes sixteen pixels, `--hdr` fifty-six, `--bar` forty-eight. A pointer-fine media query gates hover-only effects such as the project preview follower and the glitch name.

## §2 Header, hero load sequence, and claim

Header: fixed, paper background, hairline bottom rule. Left: wordmark "ochre atelier" in the wide grotesque, lowercase, twenty-eight pixels tall logo area. Centre: mono label "Interior architecture, Vessig". Right: a language switcher "EN / DE" whose colour and border transition over two hundred milliseconds, and a "Menu" button. Header background and colour transition over three hundred milliseconds when the menu overlay opens and the header inverts to near-black with paper text.

Hero: full viewport height minus header and bottom bar. A stack of project image placeholders (the slide stack) fills the hero. On load, the stack is revealed by a clip-path inset animating from fully clipped at the bottom to fully open, over one thousand one hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1), while the stack itself transforms from scale one point zero eight to scale one over one thousand eight hundred milliseconds with cubic-bezier(0.16, 1, 0.3, 1). A paper-coloured veil over the hero fades opacity one to zero over one thousand one hundred milliseconds, delayed five hundred milliseconds. These three run together as the load sequence; rendered capture confirmed all three values exactly: clip-path one thousand one hundred, transform one thousand eight hundred, veil opacity one thousand one hundred at five hundred delay.

The claim headline sits over the lower-left of the hero: "we let you shine" in the wide grotesque at the hero clamp size, lowercase. It enters at six hundred and fifty milliseconds delay: opacity zero to one over seven hundred milliseconds, and transform translateY forty pixels to zero over one thousand one hundred milliseconds with cubic-bezier(0.16, 1, 0.3, 1). Under it, a lead paragraph: "We think spaces further. With curiosity, experience, and passion we design interiors that move people, from the first idea to the finished room, with fresh perspectives and a feel for the special. Interior design from the heart of Vessig." The intro block children reveal with opacity over seven hundred milliseconds and transform over one thousand one hundred milliseconds, staggered by the per-element delay token described in section 3.

## §3 Reveal system

Every section head, service row, project row group, client block, and contact block is a reveal element. Before reveal, under the script-added root class only, it sits at opacity zero and translateY thirty-six pixels. When an IntersectionObserver with threshold zero point one two and root margin zero top, zero sides, minus six percent bottom reports it intersecting, the revealed class is added once and the element is unobserved. The transition is opacity seven hundred milliseconds ease and transform one thousand one hundred milliseconds cubic-bezier(0.16, 1, 0.3, 1), both delayed by a per-element custom property that the script sets in seventy-millisecond stagger steps within each group. Rendered capture recorded eighty animation events on load and scroll: thirty-six transform transitions at one thousand one hundred milliseconds with the reveal curve, thirty-three opacity transitions at seven hundred milliseconds, six transform transitions at one thousand four hundred milliseconds (the section-head rules below), and delays of zero, eighty, ninety, one hundred, one hundred and fifty, one hundred and sixty, one hundred and eighty, and two hundred and forty milliseconds across staggered groups. Match that pattern: group children stagger at roughly seventy to ninety millisecond steps, never all at once.

Section heads have two extra motions. A hairline rule under the head scales from scaleX zero to one, transform-origin left, over one thousand four hundred milliseconds with cubic-bezier(0.16, 1, 0.3, 1), delayed one hundred milliseconds. The asterisk icon at the head's right rotates from minus ninety degrees and scale zero point six to rest over one thousand one hundred milliseconds with the same curve, delayed one hundred and fifty milliseconds.

A pull-quote uses word-by-word reveal: each word is wrapped in a span starting at opacity zero and translateY fourteen pixels; when the quote crosses fifty percent visibility, words transition opacity six hundred milliseconds and transform seven hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1), staggered forty milliseconds per word, and the citation fades in over six hundred milliseconds delayed six hundred milliseconds.

## §4 Services

Section head: mono "01" and label "Services", heading "What we do". Four numbered service blocks in a two-by-two grid on desktop, stacked on mobile. Each block: mono number, title at twenty-eight pixels, paragraph, and a list of sub-points.

- 01 Colour and material concept: two-dimensional and three-dimensional design tools make rooms tangible early; original samples guide colour and material choices from the start, so concepts stay buildable and move fast.
- 02 Specialisms: hospitality (hotels, long-stay, restaurants), private living from micro-apartment to luxury flat, and office worlds from tenant fit-out planning to open office and executive floors that bring people back to the office.
- 03 Advice and construction support: concept development, location and competitor analysis, floor-plan optimisation, professional site support.
- 04 Consulting: more than twenty years of planning and practice; support at viewings and developer meetings; review of floor plans, cost estimates, schedules, and building descriptions. Any figures are described in words only.

Service blocks are reveal elements with seventy-millisecond stagger. Hovering a block shifts its number to signal orange over two hundred and fifty milliseconds.

## §5 Projects index and preview

Section head: mono "02", label "Projects", heading "Selected work", with a count reading "twenty-four projects" in mono. The index is a list of twenty-four rows. Each row: mono number, project name in the grotesque at twenty pixels, city, and year range, separated by hairlines. Fictional rows, in order: "Hotel am Ring, Vessig, 2025", "Flat by the Meadow, Vessig, 2025 to 2026", "Northgate Offices, Vessig, 2025", "Juno Flat, Vessig, 2024", "Hans House, Vessig, 2022 to 2024", "World Trip at Home, Vessig, 2024", "Station Square, Brunnfeld, 2024", "Grand Hotel Corso, Feldstadt, 2022 to 2024", "Community Hall, Laubach am Feld, 2021", "Flat 1160, Vessig, 2022", "Office Redesign, Hafenstadt, 2023", "Bath S, Vessig, 2022", "Old Town Flat, Vessig, 2020 to 2021", "The Patisserie, Vessig, 2019", "Pauly House, Seefeld am See, 2018", "Innovation Centre, Steinach, 2017", "Studio TTS, Vessig, 2023", "Second Life Loft, Vessig, 2015", plus six further rows in the same pattern to reach twenty-four.

Each row carries a star marker that fades and rotates in on hover: opacity zero to one over two hundred milliseconds, transform rotate minus forty-five degrees and scale zero point six to rest over five hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1). On pointer-fine devices, hovering a row shows a floating preview panel with the project placeholder image; the preview fades opacity over two hundred milliseconds and follows the pointer with requestAnimationFrame lerp. Teaser images inside project tiles scale from one to one point zero six on hover over nine hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1). An info tile variant transitions filter over five hundred milliseconds, from grayscale sixty percent to full colour on hover. Clicking a row opens the project view: a panel with a counter reading "01 / 24", a figure counter "Fig. 01 / 12", project information, and previous and next controls; a bottom status bar shows progress width transitioning over six hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1), and its field labels fade over three hundred and fifty milliseconds. A toast confirms actions such as copying the contact address, transitioning opacity and translateY over three hundred milliseconds.

Filters above the index (All, Hospitality, Living, Office) switch rows with a copy-block transition: opacity four hundred and fifty milliseconds and transform five hundred and fifty milliseconds with cubic-bezier(0.7, 0, 0.2, 1) on the descriptive copy that accompanies each filter.

## §6 Clients marquee and contact

Clients section: a marquee track of fictional client wordmarks in the wide grotesque, duplicated once for a seamless loop, translating from zero to minus fifty percent over sixty thousand milliseconds, linear, infinite. The marquee pauses on hover. Rendered capture confirmed the sixty-second linear loop. Below it, the contact block: heading "Contact", the studio name and fictional street address in Vessig without any real postal code, the example-domain email written mid-sentence, and "telephone on request". The contact block is a reveal element; its heading name is a mail link with the glitch hover from section 7.

## §7 About overlay and glitch name

The about view opens from the menu or a footer link. Top: the founder name as a large heading, "Petra Vollmer", set as a mail link. On hover or keyboard focus, the name glitches: the base layer jitters by fractions of an em over six hundred milliseconds in two steps, infinite, while four clipped copies slice horizontally with clip-path insets and offset by one to three hundredths of an em, running eight hundred and fifty, seven hundred and twenty, nine hundred, and one thousand one hundred milliseconds respectively, each in two steps, infinite. The copies are pseudo-elements with the name repeated, coloured downpipe and orange. The name colour itself transitions over two hundred and fifty milliseconds. Under reduced motion all glitch animation is removed. This hover state was measured from the stylesheet; it was not operated in a live browser during research.

Below: a portrait placeholder panel, a biography paragraph (more than twenty years as an interior architect, stations in three fictional cities, international projects and the shop next door, design and culture with enthusiasm that is contagious), a stations list, and a pull-quote with word-by-word reveal as specified in section 3: "I do not want to be interesting, I want to be good." attributed to a fictional mentor. Team member cards enter with opacity three hundred and fifty milliseconds and transform five hundred milliseconds, cubic-bezier(0.16, 1, 0.3, 1); a press list toggle rotates its asterisk over five hundred milliseconds with the same curve and its chevron over three hundred milliseconds, expanding the list of fictional press mentions. Partner links close the view, each with an external-arrow marker.

## §8 Menu overlay and legal overlay

The menu is a full-screen near-black overlay that translates from translateY minus one hundred percent to zero over seven hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1). Inside, five numbered navigation links (News, Services, About us, How we work, Contact), each twenty-eight to forty-four pixels, colour transitioning over two hundred and fifty milliseconds on hover, with an arrow icon that fades in over two hundred and fifty milliseconds while translating over six hundred milliseconds with the house curve. Menu items, the about blurb, and the project index inside the menu stagger in with opacity three hundred and fifty milliseconds and transform seven hundred milliseconds, cubic-bezier(0.16, 1, 0.3, 1), at seventy-millisecond steps after the panel lands. The menu also carries the full twenty-four-project index with a count, filter chips, and footer links to the legal overlay. Closing reverses the panel translation; items fade first over three hundred and fifty milliseconds.

The legal overlay (imprint and privacy) is a right-side panel: a dim layer fades opacity over four hundred milliseconds, the panel translates in over six hundred milliseconds with cubic-bezier(0.7, 0, 0.2, 1), and the wrapper's visibility flips with a six-hundred-millisecond delay on close so the exit animation completes before it hides. A close button labelled "Close" sits top-right. A separate dim layer for the project view fades over three hundred milliseconds.

## §8A Motion Table

Source labels: CDP-rendered means the value was recorded from the rendered page during research capture (eighty events); CSS-measured means read from the reference stylesheet; JS-literal means read from the reference script. Hover-only states that capture did not trigger are labelled CSS-measured and noted as not operated live.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Hero slide stack clip-path | inset(0 0 100% 0) to inset(0 0 0 0) | 1100ms, delay 0 | cubic-bezier(0.7, 0, 0.2, 1) | CDP-rendered |
| 2 | Page load | Hero slide stack transform | scale 1.08 to 1 | 1800ms, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered |
| 3 | Page load | Hero veil opacity | 1 to 0 | 1100ms, delay 500ms | ease | CDP-rendered |
| 4 | Page load | Claim headline opacity and transform | opacity 0, translateY 40px to rest | opacity 700ms, transform 1100ms, delay 650ms | opacity ease, transform cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered |
| 5 | Scroll into view | Reveal elements opacity and transform | opacity 0, translateY 36px to rest | opacity 700ms, transform 1100ms, stagger 70 to 90ms per element | opacity ease, transform cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered, 36 transform and 33 opacity events |
| 6 | Scroll into view | Section-head rule scaleX | 0 to 1, origin left | 1400ms, delay 100ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered, 6 events |
| 7 | Scroll into view | Section-head asterisk rotate and scale | rotate -90deg, scale 0.6 to rest | 1100ms, delay 150ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 8 | Scroll into view | Pull-quote words opacity and transform | opacity 0, translateY 14px to rest | opacity 600ms, transform 700ms, stagger 40ms per word | cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured + JS-literal threshold 0.5 |
| 9 | Scroll into view | Quote citation opacity | 0 to 1 | 600ms, delay 600ms | ease | CSS-measured |
| 10 | Continuous | Client marquee track translateX | 0 to -50%, duplicated content | 60000ms infinite | linear | CDP-rendered |
| 11 | Click menu button | Menu overlay transform | translateY -100% to 0 | 700ms | cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured, not operated live |
| 12 | Menu opens | Menu items, blurb, index rows opacity and transform | opacity 0, translateY 24px to rest | opacity 350ms, transform 700ms, stagger 70ms | transform cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 13 | Hover menu link | Link colour; arrow opacity and transform | rest to orange; arrow opacity 0, translateX -8px to rest | colour 250ms, arrow opacity 250ms, arrow transform 600ms | arrow cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured, not operated live |
| 14 | Hover project row | Star marker opacity and transform | opacity 0, rotate -45deg, scale 0.6 to rest | opacity 200ms, transform 500ms | cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured, not operated live |
| 15 | Hover project row | Floating preview opacity | 0 to 1 | 200ms | ease | CSS-measured, not operated live |
| 16 | Hover project tile | Teaser image transform scale | 1 to 1.06 | 900ms | cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured |
| 17 | Hover info tile | Filter grayscale | 60% to 0% | 500ms | ease | CSS-measured |
| 18 | Filter switch | Descriptive copy opacity and transform | opacity 0, translateY 12px to rest | opacity 450ms, transform 550ms | cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured |
| 19 | Project view paging | Status bar progress width; field labels opacity | width step to step; labels 0 to 1 | width 600ms, labels 350ms | width cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured |
| 20 | Copy action | Toast opacity and transform | opacity 0, translateY 8px to rest | 300ms | ease | CSS-measured |
| 21 | Hover or focus founder name | Glitch layers transform and clip-path | sliced offsets of 0.01em to 0.03em | base 600ms, copies 850 / 720 / 900 / 1100ms, infinite | steps(2) | CSS-measured, not operated live |
| 22 | About view reveal | Team cards opacity and transform | opacity 0, translateY 20px to rest | opacity 350ms, transform 500ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 23 | Click press toggle | Asterisk rotate; chevron rotate | 0 to 90deg; 0 to 180deg | asterisk 500ms, chevron 300ms | asterisk cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 24 | Open legal overlay | Dim opacity; panel transform; wrapper visibility | dim 0 to 1; panel translateX 100% to 0; visibility delayed on close | dim 400ms, panel 600ms, visibility 0ms at 600ms delay | panel cubic-bezier(0.7, 0, 0.2, 1) | CSS-measured |
| 25 | Menu opens | Header background and colour | paper and black to black and paper | 300ms | ease | CSS-measured |
| 26 | Hover language switch | Colour and border colour | rest to orange | 200ms | ease | CSS-measured |

Library note: no animation library is used or needed. The reference is vanilla script plus CSS: IntersectionObservers at thresholds zero point three (diagram visibility), zero point five (quote words), and zero point one two with minus six percent bottom root margin (reveals), requestAnimationFrame for the preview follower, and class toggles for overlays. A free alternative such as GSAP with ScrollTrigger could reproduce the same values, but it would be heavier than the original; prefer the vanilla approach and keep every duration and curve from the table.

Reduced-motion fallback, measured from the reference: a media query sets every transition duration to zero point zero one milliseconds with important priority and removes all keyframe animation, with a second rule removing the glitch animation specifically. Implement exactly that, and additionally ensure reveal elements are forced to opacity one and no transform so content is never stranded hidden, the marquee rests at translateX zero showing the first copy, and the hero clip-path rests fully open.

## Responsive

Below nine hundred pixels: side padding sixteen pixels, header fifty-six, bottom bar forty-eight, logo height thirty-eight pixels in the compact header state. Services stack to one column. Project rows keep number, name, and year; the city column hides under six hundred pixels. The floating preview and glitch hover are pointer-fine only and never appear on touch. The menu overlay remains full-screen with the index scrollable inside it. The hero claim uses the clamp minimum of forty-four pixels, and rendered capture at three hundred and ninety pixels width showed a thirty-four-pixel top heading, no horizontal overflow (scroll width equal to viewport width), and a page height of about four thousand six hundred and sixty-seven pixels. Nothing may cause horizontal scrolling at three hundred and ninety pixels.

## What does not exist

No video anywhere on the page, no WebGL or canvas scene, no preloader percentage counter, no custom cursor, no smooth-scroll hijacking, no parallax layers, no dark-mode toggle, no search, no booking or shop, no newsletter form, no social feed embed. The only infinite motions are the client marquee and the hover glitch. There is no page-transition animation between views; overlays slide over the single page.

## Build

Build one page: fixed header, hero with slide stack and claim, intro, services, projects index, clients marquee, contact, footer, fixed bottom status bar, plus menu overlay, about view, project view, legal overlay, preview follower, and toast. Footer: studio name, fictional address line, example-domain email mid-sentence, links to About, How we work, Imprint, Privacy, and a language switch. Define all tokens from section 1 first and reference them everywhere; hard-coded durations outside the token set must still match the table. The script adds the root class that enables pre-reveal states, sets per-element stagger delays in seventy-millisecond steps, wires the three IntersectionObservers with their exact thresholds, drives the preview follower with requestAnimationFrame, and toggles overlay classes. Escape closes the topmost overlay; focus returns to the triggering button; the menu and legal overlays trap focus while open.

## Verify

Check at one thousand nine hundred and twenty by one thousand and at three hundred and ninety by eight hundred and forty-four. On load, confirm the hero clip-path opens over one thousand one hundred milliseconds while the stack settles over one thousand eight hundred, the veil clears at five hundred milliseconds delay, and the claim lands at six hundred and fifty milliseconds delay. Scroll slowly and confirm reveal groups stagger at seventy to ninety millisecond steps with one-thousand-one-hundred-millisecond transforms, section rules draw over one thousand four hundred milliseconds, and nothing replays on scroll back. Hover a project row on a pointer-fine device and confirm the star, preview, and image scale timings. Open and close the menu and legal overlays with mouse, touch, and keyboard, checking the seven-hundred and six-hundred-millisecond panel motions. Hover the founder name and confirm the stepped glitch; enable reduced-motion emulation and confirm it disappears, transitions collapse, the marquee rests, and all content is visible. Disable JavaScript and confirm the complete page renders. Search the finished files for currency symbols and for any real studio, person, project, client, or city name; both searches must return nothing.
