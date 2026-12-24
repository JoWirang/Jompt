---
title: Paper Lantern Advocates — A People's History
sourceUrl: https://history.jailhouselawyers.org/
siteType: Art, Culture & Media
author: tole
tags: editorial timeline, horizontal scroll, advocacy history, word reveal, brutalist cards
---

# Paper Lantern Advocates — A People's History

## Role

You are a front-end developer and editorial designer building a single-page, scroll-driven history site for a fictional advocacy collective, Paper Lantern Advocates. You work from this specification alone: every name, person, organisation, quotation, statistic and event below is invented placeholder copy for the build, and every image is a labelled placeholder box. Do not fetch real photography, do not hot-link assets, and do not reproduce any real organisation's identity.

## Goal

Build one very long page that tells a two-century story of peer advocates — ordinary people inside closed institutions who taught themselves the rules, wrote petitions for their neighbours, and slowly forced those institutions to recognise a right to be heard. The page is organised as four chronological chapters. A fixed top bar and a fixed year rail stay visible while the reader scrolls; each chapter is a tall scroll section whose inner track travels sideways, so vertical scrolling reads as moving along a timeline. The tone is documentary and defiant: buttery paper, near-black ink, one green, one hot pink, enormous condensed uppercase headlines, small mono labels, hard 2px rules, and collage-like cards that overlap photographs, quotations and case notes.

Success means: the hero reads instantly, the four chapter bands are unmistakable, the year rail always shows where the reader is, headline words rise in one by one, chapter imagery cycles on hover, stacked cards can be clicked to bring a buried card forward, and the whole thing still works as a readable vertical document on a phone.

## Rules

- Fictional content only. Use the invented names and copy in this specification, or invent equivalents in the same register. Never use a real organisation, real person, real court case or real publication name.
- Media are placeholder boxes: flat colour or hatched rectangles with a small mono caption such as `[ placeholder image: stone gatehouse, duotone ]`. No external image URLs, no stock photos, no generated imagery.
- Links are inert placeholders pointing at `https://paper-lantern.example/` paths or in-page anchors. Never link to a real domain.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no autoplay audio or video. A "play intro" control may exist as a labelled placeholder button that does nothing.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and do not present it as measured.
- Keep the palette to the six measured colours in §1. Do not introduce gradients as decoration; flat colour, hard borders and shadows only.
- Accessibility: every interactive card and chapter band is a real button or link, focus states are visible, the word-reveal must not hide text from screen readers, and `prefers-reduced-motion` disables smooth scrolling, the word stagger and the hover image cycle while leaving all content visible.

# Replica Specification

## §1 Palette and type

Measured palette — six colours, used as CSS custom properties:

| Token | Hex | Role |
|---|---|---|
| ink | `#101010` | text, borders, dark sections, footer |
| paper | `#f1eada` | page background, cards on dark, cursor dot |
| green | `#10935b` | chapter accents, stat blocks, active states |
| pink | `#e8465e` | chapter bands, highlights, callouts |
| grey | `#858585` | year rail labels, secondary text, captions |
| sand | `#e1d4b8` | alternate panels, card backs, chart area |

That is the complete measured set; do not add a seventh brand colour. Pure white may appear inside placeholder boxes and small UI glyphs only. Sections alternate paper and ink; pink and green appear as full-bleed bands and solid blocks, never as tints. Borders are hard: 2px solid ink on chapter bands and cards, 1px rules inside cards. Shadows are soft and diffuse under paper cards only, like sheets lifted off a table.

Typography, by character only — do not load or name any specific commercial typeface:

- Display: an ultra-condensed, heavy, uppercase grotesque with tight leading (about 90%) and slightly negative tracking. Used for the hero headline at roughly 8–9em on desktop, chapter titles, giant year numerals and the closing statement at about 11vw. Words may be split across lines with one word or phrase knocked out in pink or green.
- Text grotesque: a neutral grotesque in regular and bold for body copy, card text and navigation. Body size is fluid, roughly 1.1–1.3rem on desktop, line-height about 1.35.
- Mono: a plain monospace for labels — chapter numbers (`CH.1`), years, card tags (`Case`, `Fame`, `Origin`, `Decision`), captions, button labels and the year rail. Mono labels are small, uppercase or title-case, letter-spaced slightly, and often sit in a corner of a card like a file stamp.
- Serif appears only inside long quotations, if at all; keep it to a generic serif stack.

Layout rhythm: viewport-relative sizing throughout (vw/vh units), full-bleed sections, generous empty paper around dense collage clusters, and a fixed top bar about 4.2vw tall on desktop. The page is extremely long — the reference scroll height is on the order of one hundred thousand pixels on desktop — because each chapter's sideways track is mapped onto a tall vertical scroll section. Reproduce that feeling of duration; do not compress the four chapters into a short page.

## §2 Opening overlay and care note

Before the hero, the page carries a full-screen opening layer: a centred wordmark for Paper Lantern Advocates in the display face, a small mark above it, and a fade layer that clears on load. Treat this as a brief brand moment, not a loader with a progress bar; its exact timing is not recorded (see §8A), so keep it short and never let it block content if scripts fail.

A separate "ethics of care" panel can be opened from the navigation. It is a paper-coloured sheet over a dimmed page, with a heading, two short paragraphs of invented copy explaining that the stories touch on confinement, neglect and retaliation and asking readers to approach them with respect, a row of three small marks, and a black pill button labelled "back to website" with a left arrow. The panel must be closable with the keyboard and must return focus to the control that opened it. This is an editorial care note, not a consent gate: the page is fully readable without opening it.

## §3 Fixed navigation and menu

A fixed top bar spans the viewport, transparent over the hero and remaining legible over both paper and ink sections. Left: the wordmark "Paper Lantern • Advocates" as a home link. Right: a burger control (two horizontal lines that cross into an × when open) and a chapter selector showing the current chapter range. The bar height is about 4.2vw on desktop; on mobile it grows proportionally and the chapter selector becomes a separate toggle beside the burger.

Opening the burger reveals a full-screen menu in two columns on desktop. The left column is a featured panel: a numbered item "(01) Home page" with a short invented description and two pill buttons, "JOIN US" and "ETHICS OF CARE". The right column is a stack of numbered rows — "(02) We are" (a short invented paragraph about the founder and partner institute), "(03) Our history" (the current page, marked active), "(04) Our voices", "(05) Us too" — each row a large display-face heading with a one- or two-line description, separated by hard rules. On mobile the menu becomes a single column and the chapter list appears as its own dropdown panel under the bar, with four rows, each showing a year range and a chapter number, the first and last rows visually capped.

Navigation clicks that jump to a chapter use the measured delay pattern in §8A (a short pause, then an instant jump, then a small corrective nudge). Do not smooth-scroll these jumps; the sideways chapter tracks make animated anchor scrolling disorienting.

## §4 Fixed year rail

Beneath the top bar, a fixed horizontal rail lists every milestone year in the story — twenty-four years from the 1790s to the 2020s, for example: 1790, 1826, 1873, 1880, 1891, 1920, 1961, 1962, 1963, 1964, 1967, 1969, 1971, 1973, 1977, 1983, 1990, 1996, 2009, 2012, 2016, 2017, 2018, 2020. Each year is a grey mono/grotesque label with a small indicator dot or tick; the year nearest the reader's current position is emphasised in ink, and hovering a year shows its indicator state. Clicking a year jumps to that milestone using the same delayed-jump pattern as chapter links. The rail repeats inside each chapter header area as a static strip as well, so the full chronology is visible even where the fixed rail is covered. On narrow screens the rail scrolls horizontally and never wraps.

## §5 Hero

The hero fills at least one viewport height on paper. Top centre: the headline in the display face, uppercase, max-width about 70vw, three or four lines, invented copy such as "THE HISTORY OF PEER ADVOCATES", with the middle phrase ("OF PEER") knocked out in pink or outlined. Under it, one centred sentence in the text grotesque: "A brief historical overview of the emergence and impact of peer advocates in the legal system." Headline words reveal one by one on load with the measured stagger in §8A; the heading container starts hidden and is made visible just before the reveal so there is no flash of unstyled text, but with scripts disabled the headline must simply be present.

The bottom of the hero is a row of four chapter bands, one per chapter, side by side on desktop and stacked on mobile. Each band is a solid block (pink for the first, then alternating green, ink and sand or similar flat colours) with a 2px ink top and right border, containing a mono chapter label (`CH.1`), the year range in the display face ("1700s–1900s", "1920s–1960s", "1970s–1990s", "2000s–present"), and a stack of four or five placeholder images. At rest only the first image of each stack is raised; hovering a band cycles the stack, raising each image in turn at the measured interval in §8A, and leaving the band resets to the first image. The whole band is a link that jumps to its chapter. A custom cursor dot (see §9) enlarges over these bands.

## §6 Chapter structure (×4)

Each chapter follows the same skeleton, with its own accent colour and invented content:

1. Chapter opener: a mono label "Period 1" (etc.), the year range in huge display type, and a one-line thesis in lowercase grotesque, e.g. "establishment of the institution system", "initial actions to safeguard rights", "large-scale struggle for rights", "ongoing battle that advocates face". The opener headline words reveal with the same stagger when scrolled into view.
2. The year rail strip, repeated.
3. A tall scroll section (height set from the inner track's width on desktop, so scroll distance matches sideways travel) containing a sticky viewport-height stage. Inside the stage, a horizontal track of milestone panels moves left as the reader scrolls down. On screens below the desktop breakpoint the sideways mapping is switched off and panels stack vertically in reading order — this fallback is required, not optional.
4. Milestone panels: each opens with a giant year numeral, a display-face title (sometimes split so a phrase is highlighted), and a collage of cards and placeholder images. Cards are paper sheets with soft shadows, a mono tag in a corner (`Case`, `Fame`, `Origin`, `Dispute`, `Decision`, `People`, `Life term`, `Aftermath`, `New era`, `Outline`, `Objection`, `Precursor`, `Back-story`, `Aspect`, `Precaution`, `Digital supply`), a bold lead sentence, and one or two short paragraphs of invented copy. Some panels are a single wide card; others are a fan of three or four overlapping cards that can be clicked to restack (see §7); some pair a card with a tall placeholder image and a caption; some are a full-bleed colour block with a giant statistic.

Invented milestone content, in the same register and roughly the same density — write equivalent fictional entries, one per year on the rail:

- Chapter 1 (1700s–1900s): the first model institution opens in a river city; the first "profitable" workshop institution built by the people held inside it, with a two-card etymology/labour explainer; the first separate women's institution and a scholarly dispute card; a southern institution named after the plantation it replaced; an act creating a federal system of three institutions, with three small place cards.
- Chapter 2 (1920s–1960s): a famous dissenter campaigns for office from inside; a religious-freedom case; a right-to-counsel case with a quotation and a fake audio-player card (play glyph, "ORAL ARGUMENT" label, duration text — inert); an advocate who wins the right to own law books; a civil-rights applicability case; a celebrated advocate who earns a law degree inside; a landmark case told as a fan of four quotation cards that restack on click.
- Chapter 3 (1970s–1990s): a conditions case that abolishes an armed trustee programme, with a "see more images" placeholder strip; a drug-war era panel with two quotation cards and a giant "+525%" statistic block about women's imprisonment; a law-library case with another inert audio card and a manual card; a self-help sourcebook panel; an independent newsletter panel with a "see the latest publications" pill; a litigation-reform act panel with a simple line chart drawn in SVG (three labelled points: peak, reform year, minimal) and an objection quotation.
- Chapter 4 (2000s–present): a book panel with a podcast card; a sentencing-relief line of cases; a retroactivity case with an audio card; a mail-photocopying policy panel; the founding of the fictional initiative; a "free tablets" panel about costly digital access. Close the chapter with the collective's name in enormous display type, a one-paragraph mission statement, a "Play Project Intro" placeholder button and a "back to home" link.

Keep each milestone self-contained: a reader landing mid-track from the year rail should understand the panel without having read the previous one.

## §7 Interactive card stacks

Two stack patterns recur. First, a pair of mono cards where clicking the front card sends it back and raises its partner after the measured delay, with clicks locked out during the swap (timings in §8A). Second, a fan of four quotation cards (the landmark-case panel) where clicking any card rotates the stacking order so that card comes to the front, again after the measured delay and with the same lockout. Cards must be focusable, operable with Enter/Space, and labelled so assistive technology announces which card is in front. The visual difference between front and back cards is stacking order and slight offset/rotation; do not fade card text below readable contrast.

## §8 Scroll behaviour

Desktop scrolling is smoothed with a lerp-based smooth-scroll layer (measured lerp 0.1, wheel multiplier 1, vertical gesture orientation, touch smoothing off — see §8A). The sideways chapter tracks, parallax placeholder images and reveal-on-scroll elements are driven from scroll position. Many elements carry initial offset/scale/opacity states that resolve as they enter the viewport; the exact durations of those scroll-driven transforms were not recorded in capture (see §8A), so implement them as scroll-linked interpolation rather than timed tweens, which matches the observed behaviour without inventing timings. Hovering over a chapter's timeline strip converts vertical wheel movement into horizontal scrolling of that strip. Two later chapters' strips start pre-scrolled to a fixed offset on load. Nothing on the page may trap scroll permanently: every sticky stage releases at the end of its section.

## §8A Motion Table

Only measured values are listed with numbers. "CDP" means rendered transitions recorded in headless capture at desktop and mobile viewports; "CSS" means values measured in the homepage's own linked stylesheet and inline styles; "JS" means literals in the page's inline scripts. Anything else is "not recorded".

| Trigger | Element | Effect | Duration / delay | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline words | Each word fades in and rises 20px to place, staggered per word | 300ms per word; 150ms stagger; reveal starts 200ms after load | ease | CDP + CSS + JS |
| Scroll into view (20% threshold, −20% bottom margin) | Chapter opener headlines | Words fade/rise 20px, staggered; leaving view resets them | 300ms per word; 150ms stagger | ease | CDP + CSS + JS |
| Hover over any link | Custom cursor dot | Dot grows from about 4.4vh to about 8.3vh diameter | 300ms | ease | CDP + CSS |
| Load | Cursor wrappers | Opacity transition as cursor layer fades in | 200ms | ease | CDP + CSS |
| Hover | Text links / footer links | Colour / opacity shift | 200ms | ease | CSS |
| Hover on hero chapter band | Stacked placeholder images | Next image raised in sequence, looping; resets to first on leave | 350ms interval between images | n/a (class swap) | JS |
| Click on paired mono card | Card pair | Front/back swap after a pause; clicks locked during swap | 500ms delay; 1000ms lockout | not recorded | JS |
| Click on quotation fan card | Four-card fan | Stacking order rotates to bring clicked card forward | 500ms delay; 1000ms lockout | not recorded | JS |
| Click chapter / year / join link | Page scroll | Pause, instant jump to target, then small 1vh corrective nudge | 200ms before jump; 300ms before nudge | n/a (instant) | JS |
| Click nav brand / menu link | Page navigation | Navigation deferred briefly (allows menu close animation) | 200ms delay | n/a | JS |
| Scroll (desktop) | Whole page | Lerp-smoothed scrolling | lerp 0.1; wheel multiplier 1; touch smoothing off | n/a | JS |
| Scroll | Chapter tracks, parallax images, reveal elements | Sideways travel, offset/scale/opacity resolve | not recorded | not recorded | — |
| Load | Opening overlay / fade layer | Brand mark clears to reveal hero | not recorded | not recorded | — |
| Menu open/close, care panel open/close, chapter dropdown | Overlays | Slide/fade in and out | not recorded | not recorded | — |
| Hover | Year rail labels, chapter bands (colour), buttons | Indicator / colour change | not recorded | not recorded | — |

Rendered capture summary for scale: hundreds of genuine word-reveal and cursor transitions were recorded in both viewports (desktop and mobile), all at 300ms ease for words and cursor size, 200ms ease for cursor-layer and link opacity. No loader, spinner or consent animation is part of the design and none should be built.

## §9 Custom cursor

On fine-pointer devices the native cursor is accompanied by a paper-coloured dot in difference blend mode, fixed and pointer-events-none, centred on the pointer. Over links it enlarges (measured above). Over certain cards it swaps to a frosted pill label such as "Read full article" or "See the latest publications", with a blurred translucent background and small grotesque text; on mobile those labels become static pills positioned over the relevant cards instead, since there is no hover. The cursor layer never intercepts clicks and is hidden entirely on touch devices and when reduced motion is preferred.

## §10 Footer

The footer is an ink section. Top: the collective name in enormous display type across the full width, a short invented mission paragraph, and two actions — a "Play Project Intro" placeholder button and a "back to home" link. Below, a row of link columns in mono/grotesque: news about the initiative, legal education and empowerment resources, "Reach out to us", and "Join the listserv", all pointing at `https://paper-lantern.example/` placeholder paths. Bottom row: a copyright line with an invented year and collective name, a "designed by" credit line with invented studio names, and a small-print paragraph stating the material is for educational and non-profit purposes and that photographs and articles belong to their owners — all placeholder text. Footer links shift opacity on hover at the measured 200ms.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px and 479px (with matching min-width queries at 992px, 768px and 480px). Behaviour to implement:

- At and below 991px: the sideways chapter tracks and tall scroll sections are disabled (section heights reset to auto), milestone panels stack vertically, the chapter selector becomes a separate toggle with a dropdown list, and hero chapter bands stack.
- At and below 767px: menu becomes single-column, card fans become a vertical stack with the front card fully readable, giant type scales down via vw units, and the year rail scrolls horizontally.
- At and below 479px: cursor labels become static pills, paddings tighten, and statistic blocks go full width.

Honest limits: capture was verified at one desktop viewport (1440×900) and one mobile viewport (390×844). Intermediate widths, landscape phones, very large monitors and browser zoom behaviour were not verified; the breakpoint rules above are measured from CSS, but exact layout at untested widths is not recorded. The sideways-track mapping is desktop-only by design in the reference; do not attempt to preserve it on touch devices.

## What does not exist

- No cookie or consent banner, and no consent-gated content.
- No real photography, video or audio; every media slot is a placeholder box and every player card is inert.
- No search, no filtering, no accounts, no comments, no forms that submit anywhere.
- No e-commerce, pricing, donation checkout or payment flow; "join" actions are placeholder links.
- No blog index or article pages; this is a single page, and outbound links are placeholders.
- No dark-mode toggle; paper and ink sections are fixed by design.
- No progress bar, percentage loader or scroll-jacking beyond the chapter tracks described.
- No social feed embeds, maps, or third-party widgets.

## Build

Build as a single static page (HTML, CSS, vanilla JS; a small smooth-scroll library is acceptable if it reproduces the measured lerp behaviour, otherwise implement the lerp manually). Structure: opening overlay, care panel, fixed nav, menu overlay, fixed year rail, hero with four chapter bands, four chapter sections each containing an opener, rail strip and milestone panels, footer, cursor layer. Use CSS custom properties for the six palette tokens, fluid vw/vh sizing with sensible min/max clamps, and the three measured breakpoints. Split headline text into word spans in JS for the reveal, preserving the original text for screen readers via aria-label on the heading and aria-hidden on the spans. Drive chapter tracks from scroll position with requestAnimationFrame; set each tall section's height from its track width on desktop and clear it below 992px, recalculating on resize. Implement card stacks, hover image cycling, delayed anchor jumps and the cursor exactly as specified, with the §8A timings. All copy is the fictional copy from this specification; all links go to `https://paper-lantern.example/` paths or in-page anchors.

## Verify

- Hero headline words rise one by one on load, roughly 150ms apart, each settling in about 300ms; with JS disabled the headline is simply visible.
- Hovering each hero chapter band cycles its image stack about every 350ms and resets on leave; clicking a band jumps to that chapter after a short pause.
- The year rail is always visible, highlights the current milestone, and its links jump correctly; chapter openers reveal their words on scroll and reset when scrolled away.
- On desktop each chapter track travels sideways as you scroll and releases cleanly; at 991px and below everything stacks vertically with no horizontal page scroll.
- Paired cards and the four-card fan restack on click with the half-second delay and one-second lockout, and work from the keyboard.
- The cursor dot enlarges over links in about 300ms, shows pill labels over article/publication cards, and is absent on touch.
- Menu and care panel open, close with Escape, and return focus; no consent banner appears anywhere.
- Palette check: only the six measured hex values plus white inside placeholders; type check: condensed uppercase display, neutral grotesque text, mono labels.
- Reduced-motion: smooth scroll, stagger and image cycling off, all content visible.
- No real names, organisations, domains or image URLs anywhere in the build; every link is an in-page anchor or a `.example` placeholder.
