---
title: Kallform Studio
sourceUrl: https://www.stockholmdesignlab.se/
siteType: Agency & Studio
author: tole
tags: agency, branding, portfolio, minimal, editorial
---

# Kallform Studio

## Role

You are a senior front-end engineer and visual designer building a faithful, self-contained recreation of a restrained northern-European brand-design studio homepage. The fictional studio in this build is Kallform Studio. Every name, person, client, project, headline, and piece of copy in the finished page must be invented for Kallform Studio; nothing may be copied from any real studio, client, publication, or person. Treat the specification below as the complete source of truth for layout, palette, type character, sections, and motion. Where the specification says a timing or behaviour was not recorded, do not invent a precise-looking value and present it as measured; choose a quiet, conventional implementation instead and keep it visually unobtrusive.

The character of the page is confidence through reduction. It is mostly black text on white, with very large, calm typography, generous empty space, a strict underlying grid, and image-led project tiles doing almost all of the expressive work. There are no decorative gradients, no decorative drop shadows, no rounded pill buttons, no badges, no cards floating on tinted panels, and no marketing chrome. The page should feel like a printed annual report that happens to scroll: precise, dry, and assured. If a choice arises between adding an effect and leaving space empty, leave the space empty.

## Goal

Build one complete, responsive homepage for Kallform Studio that a visitor can read top to bottom as: a slim fixed header, a large welcome statement, a selected-work grid of eight fictional projects, a clients index, a news list, and a spare footer with business enquiries and a newsletter invitation. The page must work as a static front-end build with labelled placeholder boxes standing in for every photograph, film still, logo, and portrait. It must be fully usable with a keyboard, legible at a small phone width and at a wide desktop width, and free of any consent banner, pop-up, chat widget, or newsletter modal.

Success looks like this: at desktop width the first screen is dominated by the studio name and one short positioning sentence, with the first project imagery beginning below the fold or just at its edge; scrolling reveals alternating wide and paired project tiles whose titles sit quietly beneath them; the clients and news sections read as indexes rather than as marketing blocks; and the footer closes the page with contact details and small legal links without changing the visual temperature. At phone width everything collapses to a single column without horizontal scrolling, overlapping text, or shrunken tap targets.

## Rules

- Invent all copy. The studio is Kallform Studio. Invent eight project names, at least twelve client names, three news headlines, one contact person, and all supporting sentences. Do not use the name of any real company, product, prize, publication, place-based studio, or person anywhere in the visible page, in alt text, in metadata, or in code comments.
- Use only the seven measured colours listed in §1 for interface chrome, text, rules, and placeholder fills. Photographic placeholders are labelled boxes, not coloured illustrations, so they need no additional hues.
- Describe and implement type by character only: a neutral grotesque sans for almost everything and a mono companion for small labels. Do not name or load any proprietary typeface.
- Every email address and external link must use a `.example` domain, for example `hello@kallform.example` and `https://social.example/kallform`. Never use a real domain for a fictional destination.
- Media are labelled placeholder boxes with a visible caption naming what belongs there, such as `[Project film still — wide crop]`. Do not hotlink images, do not generate photographic imagery, and do not use stock-photo URLs.
- Do not replicate any cookie banner, consent dialog, age gate, or newsletter pop-up, even as a decorative element. The page loads directly into its content.
- Motion must follow §8A exactly. Measured timings are given in milliseconds; anything marked not recorded must stay subtle and must not be described in the build as a measured value.
- Keep the page to one homepage. Navigation items may point to in-page anchors or to `.example` destinations; do not build sub-pages.
- Respect `prefers-reduced-motion`: disable reveal, hover-scale, and smooth-scroll behaviour for visitors who request reduced motion.
- Maintain visible keyboard focus. Focus outlines must not be removed; use a clear offset outline in the near-black ink colour.

# Replica Specification

## §1 Palette and type

### Palette

The interface palette is deliberately almost monochrome. Use exactly these measured values and no others for chrome, text, hairlines, and placeholder surfaces:

- Ink black `#000000` — primary text, the studio wordmark, hairline rules at full strength, and the footer background if an inverted footer band is used.
- Paper white `#ffffff` — page background and text on black.
- Warm stone grey `#a8a89e` — secondary labels, captions, and quiet metadata where a slightly warm grey is wanted.
- Mid grey `#9e9e9e` — tertiary text and placeholder captions.
- Soft black `#181818` — large display text where pure black would feel too hard, and hover states for text links.
- Hairline grey `#d2d2d2` — divider rules between index rows, tile borders, and placeholder box outlines.
- Signal red `#d0021b` — a single sparing accent, reserved for one small marker such as the asterisk beside the newsletter label or a tiny index numeral. It must never become a button colour, a background field, or a recurring brand wash. If in doubt, use it once on the whole page.

Placeholder boxes should be white in feel, outlined with the hairline grey, with their label set in mid grey mono type centred in the box. Do not fill placeholders with saturated colour to simulate photography; the restraint is the point. Project tiles may vary in aspect ratio, but their placeholder treatment stays identical so the grid reads as one system.

### Type character

The primary voice is a neutral grotesque sans-serif: even stroke weight, closed apertures, unremarkable letterforms, no display quirks. It carries the wordmark, the welcome statement, project titles, index rows, and body copy. Weight contrast is minimal — regular weight does nearly everything, with size and spacing providing hierarchy instead of boldness. Letter-spacing is tight to neutral at display sizes and normal at text sizes. Line-height is compact for headlines, roughly equal to the font size, and comfortable for paragraphs.

A mono companion voice appears only for small apparatus: section eyebrow labels, dates, index numerals, placeholder captions, and footer microcopy. It should feel like a typewriter-adjacent grotesque mono, set small, often uppercase, with slight letter-spacing. Never set a headline or a paragraph in the mono voice.

Measured size anchors from the reference styles: base text sits at 16px with a 21px line-height; a larger text step sits at 20px; sub-headlines sit around 30–32px; a mid display step sits around 42–44px; and the largest display step reaches roughly 66px on desktop before fluid scaling. Implement these as a fluid scale: the welcome statement and section titles should grow smoothly with viewport width between phone and desktop rather than jumping at a single breakpoint, while body text stays at 16px. Small labels sit at 12–14px. Nothing on the page should be set below 12px.

### Grid and spacing

Use a full-bleed page with consistent side margins — roughly 20px on phones, growing to around 32px and beyond on wide screens — and a twelve-column mental grid inside those margins. Vertical rhythm comes from a spacing scale built on multiples of 8px, with large section gaps in the 96–160px range on desktop and roughly half that on phones. Hairline rules in the hairline grey separate major sections and index rows. Corner radius is essentially absent: tiles, boxes, and rules are square. The only measured radius in the reference styles is a modest 10px on a small number of elements; if any element is rounded at all, it should be a media tile corner at no more than that, applied consistently or not at all. Square is the safer reading.

## §2 Header

A slim header sits fixed at the top of the viewport, white or transparent over white, with no shadow and at most a hairline rule beneath it once the page has scrolled. On the left, the wordmark reads "Kallform Studio" in the grotesque sans at text size, regular weight, black. It is a link back to the top of the page. On the right, a horizontal navigation lists five items in this order: Work, Studio, Contact, Journal, Explore. Each item is plain black text at 16px, spaced evenly, with no underline at rest. A small asterisk-like glyph may precede or follow the navigation group as a quiet brand punctuation mark; keep it typographic, not an icon-font flourish.

On narrow screens the five items must not wrap into a cramped second line or shrink below legibility. Collapse them behind a single text button labelled "Menu" that opens a plain white full-width panel listing the same five items at a larger size, each row separated by a hairline. The panel closes with a "Close" text button and with the Escape key, returns focus to the Menu button, and never traps the visitor. No slide-in drawer with a darkened backdrop is needed; a simple expanding panel matches the temperament of the page.

Header links point to in-page anchors: Work to the selected-work section, Studio to the welcome statement, Contact to the footer, Journal to the news section, and Explore to the clients index. Hover and focus states follow §8A: a gentle colour or opacity shift, never a background pill.

## §3 Welcome statement

The first content section is a welcome block occupying most of the first viewport height on desktop. A small mono eyebrow label reads "Welcome" in warm stone grey. Below it, the studio name appears again at display size as the page's single top-level heading, followed by one positioning sentence at a large text size, for example: "Kallform Studio turns complicated organisations into clear, memorable brands." Keep the sentence to one or two lines on desktop and let it wrap naturally on phones. The copy must be invented and must not paraphrase any real studio's tagline word for word; write a fresh sentence in the same spirit of brevity.

The welcome block is left-aligned to the page margin, not centred. Empty space below the sentence is intentional and should be preserved; do not fill it with statistics, client logos, award badges, or a call-to-action button. At most, a single quiet text link such as "See selected work" with a small downward arrow glyph may sit beneath the sentence, linking to the work grid. If that link is included, it is plain text with an underline offset, not a filled button.

## §4 Selected work

A section heading row introduces the work: the heading "Selected work" at sub-headline or mid-display size on the left, and a quiet text link "View all projects" aligned to the right of the same row, pointing to a `.example` destination. A hairline rule separates this row from the grid below.

The grid presents eight fictional projects. Mix tile widths to create rhythm: begin with one full-width wide tile, then a pair of half-width tiles, then a wide tile, then a pair, then a final wide tile — or a comparable alternation that totals eight. Each tile consists of a labelled placeholder box and a caption block beneath it containing the project name in grotesque sans at text or slightly larger size, plus one short descriptor line in warm stone grey, such as the sector or the kind of work. Invent plausible fictional names across varied sectors — for example a ferry operator, a watchmaker, a seed library, a ceramics manufacturer, a night-train service, a research institute, a furniture maker, and a city festival — without echoing any real client list.

Placeholder aspect ratios should vary with tile width: wide tiles around 16:9 or 3:2, paired tiles around 4:3 or 3:2, and at most one portrait tile around 9:16 or 4:5 if the rhythm benefits. Each placeholder label names the intended medium, such as `[Identity film still]`, `[Packaging photograph]`, or `[Environmental graphics]`. Tiles are links to `.example` destinations. On hover, the placeholder may scale very slightly inside its frame or shift opacity, following §8A; the caption does not move, change colour dramatically, or reveal hidden buttons. No overlay titles on the imagery, no gradient scrims, and no "view case" pills.

Between the grid rows, keep gutters consistent with the side margins. Captions sit close under their tiles with a small gap, and row spacing is larger than caption spacing so each project reads as one unit.

## §5 Clients index

The clients section is an index, not a logo wall. A heading row mirrors the work section: "Clients" on the left and a "View all clients" text link on the right, separated from the list by a hairline. Below, list fictional client names in two or three columns on desktop and one column on phones. Each name is plain grotesque text at 16–20px, optionally followed by a mono sector label in mid grey. Rows or columns are separated by hairline rules or by generous leading; do not draw boxes around names and do not use logo placeholders — the typographic list is the design.

Include at least twelve invented client names so the index feels substantial, spanning sectors such as transport, culture, manufacturing, food, technology, and public service. Names must be clearly fictional compounds that do not collide with real companies. Each name may be a text link to a `.example` destination with the same quiet hover treatment as other links. A short introductory sentence above the list is permitted, one line only, in warm stone grey.

## §6 News

The news section follows the same heading-row pattern: "News" on the left, "View all news" on the right, hairline below. Present three fictional news items as index rows. Each row contains a mono date label, a headline in grotesque sans at 20–30px, and optionally a small square placeholder thumbnail at the row's edge. Headlines announce invented studio events: a new identity launch, an exhibition, a publication, a studio anniversary archive, or a talk. Keep each headline to one or two lines.

Rows are separated by hairlines and generous vertical padding. The whole row is a link to a `.example` destination. Hover treatment is the same restrained shift as elsewhere; no arrow slides in, no background floods, and no excerpt paragraph appears. Dates use a plain format such as "12 Nov 2026" and must be invented.

## §7 Footer

The footer closes the page without a change of costume: white background, black text, hairline rule at its top, and the same side margins. It contains, in a multi-column arrangement on desktop that stacks on phones:

- A "Business enquiries" block with one invented contact person, a role line, a `.example` email address, and a clearly fictional phone number using a reserved-style pattern that cannot belong to a real subscriber.
- Social links labelled Instagram and LinkedIn as plain text links to `.example` destinations, listed vertically or in a row, with no icon glyphs required.
- A privacy policy text link to a `.example` destination.
- A newsletter invitation: a short label such as "Subscribe to our newsletter", an email input with a visible label, and a plain text or outlined submit button. Submitting must not navigate away or open a modal; show a small inline confirmation sentence in place of or beneath the form. Validate the email format client-side and announce errors in text, not colour alone.
- A closing line with the studio name and an invented year range, set small in mid grey, plus a "Back to top" text link.

The single signal-red accent, if used anywhere, belongs here beside the newsletter label or in the welcome eyebrow — once only. The footer must not contain a map, an address block with a real street address, opening hours, or a large display wordmark spanning the full width; keep it as spare as the rest of the page. An invented city-level location line such as "Studio in the north" is acceptable; a precise address is not needed.

## §8A Motion Table

Motion on this page is minimal and mostly transitional. The table below separates measured values from behaviour that was not recorded. Implement measured rows exactly; implement not-recorded rows quietly and do not describe them anywhere as measured.

| # | Trigger | Element | Effect | Duration | Easing |
|---|---------|---------|--------|----------|--------|
| 1 | Hover / focus | Navigation and text links | Colour or opacity shift on the link text | 300 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 2 | Load / reveal | Project placeholder media | Opacity fade from transparent to fully visible | 1000 ms | not recorded |
| 3 | Scroll into view | Section headings and work tiles | Gentle opacity rise, no large translation | not recorded | not recorded |
| 4 | Hover | Work tile placeholder | Very slight scale inside its frame, caption static | not recorded | not recorded |
| 5 | Click | Mobile Menu button | Navigation panel expands or fades in | not recorded | not recorded |
| 6 | Submit | Newsletter form | Inline confirmation text appears | not recorded | not recorded |
| 7 | Scroll | Fixed header | Hairline rule appears under header after scrolling | not recorded | not recorded |

Notes on the evidence behind this table: the reference styles contain exactly two transition declarations — an all-properties transition at 300 ms using the easing curve in row 1, and an opacity transition at 1000 ms with no easing specified in that declaration. No keyframe animations were present in the homepage styles, so no looping, pulsing, marquee, or spinner motion should be added. A library of easing curves exists in the design tokens, but only the curve in row 1 is tied to a measured transition on the homepage; do not scatter the other curves across the build as if each were observed in use. Media elements begin transparent in the markup and fade in, which supports row 2. Everything else in the table is a conventional, quiet implementation choice, honestly labelled not recorded. Rendered capture confirmed row 1 directly: hovering navigation links on desktop started colour transitions of 300 ms with the stated easing curve, repeatedly and consistently. No other genuine animation events were rendered in either viewport during load, scroll, hover, and click passes, and no consent, loader, spinner, or skeleton artifacts were counted. That absence is why rows 3–7 remain not recorded rather than being assigned invented timings: the page is, measurably, a nearly still page whose only confirmed motion is the link colour shift and the style-declared media fade.

Under `prefers-reduced-motion`, rows 2–5 become instant state changes with no fade, scale, or expansion animation. Nothing on the page autoplays, loops, parallaxes, or follows the cursor. There is no preloader, no intro gate, no scroll-jacking, and no pinned sequence; the welcome statement is simply present on load.

## Responsive

Three layout regimes cover the page, derived from the measured breakpoint structure: a phone regime up to 480px, a middle regime between 480px and 1024px, and a desktop regime above 1024px, with further margin growth at very wide widths around 1440px and beyond. Portrait orientation rules also exist in the reference styles, so tall narrow windows should behave like the phone or middle regime rather than stretching desktop columns.

- Desktop above 1024px: five-item horizontal navigation, display type at its largest fluid step, work grid alternating wide and paired tiles, clients in three columns, news rows with dates in a fixed left column, footer in multiple columns.
- Middle regime 480–1024px: navigation may remain horizontal while it fits comfortably or collapse to the Menu button earlier if space tightens; work pairs may stay paired or stack depending on tile width; clients drop to two columns; footer columns wrap to two. This middle behaviour is breakpoint-inferred from the measured media queries rather than directly observed at every width, so implement it sensibly and do not claim pixel-level fidelity there.
- Phone up to 480px: Menu button navigation, single-column work grid with wide tiles becoming full-width 3:2 or 4:3 placeholders, clients in one column, news rows stacking date above headline, footer fully stacked, side margins around 20px, and display type at its smallest fluid step while remaining clearly larger than body text.

No horizontal scrolling at any width. Tap targets are at least 44px tall. Placeholder labels remain legible and centred at phone width. The fixed header must never cover the welcome heading when the page loads or when anchor links jump; add scroll margin to anchored sections equal to the header height plus a small gap.

## What does not exist

- No cookie or consent banner, dialog, or settings panel of any kind.
- No preloader, intro animation gate, age gate, or enter button.
- No hero video background, autoplay film, or looping motion of any kind; media are still labelled placeholders.
- No call-to-action button in the welcome block, no statistics band, no award badges, and no client logo wall.
- No cards with shadows, no tinted panels, no gradients, no pill buttons, and no icon set beyond simple typographic glyphs such as an asterisk or arrow.
- No carousel, slider, marquee, accordion, tab set, or filter control on the homepage.
- No chat widget, pop-up, modal newsletter form, or exit-intent anything.
- No real names: no real studio, client, person, prize, product, or publication appears anywhere, and no real domain is linked.
- No sub-pages; every destination is an in-page anchor or a `.example` address.
- No dark-mode toggle and no theme switcher; the page is black on white throughout, with at most an inverted footer band if the builder chooses that reading of the palette.

## Build

Build a single self-contained homepage using semantic HTML with header, nav, main, section, and footer landmarks; one top-level heading in the welcome block; section headings in logical order; and a skip-to-content link as the first focusable element. Style it with one stylesheet using custom properties for the seven palette colours, the spacing scale, and the fluid type steps. Use CSS grid for the work tiles, clients columns, and footer columns, and flexbox for header and heading rows. Keep JavaScript to the minimum: the mobile menu toggle with Escape handling and focus return, the header hairline on scroll, the newsletter inline confirmation with basic validation, and an intersection-observer reveal for section content that respects reduced motion. The page must remain fully readable with JavaScript disabled, with the mobile navigation reachable through a no-script fallback such as a details element or a permanently visible stacked list.

Placeholder boxes are divs with a hairline outline, an aspect-ratio, and a centred mono label; give each an accessible name through its caption or an aria-label describing the intended image. All links have descriptive text; no "click here". Form inputs have visible labels. Colour contrast must pass WCAG AA for all text, including the grey labels — darken a grey label toward soft black if a small-size use would fail, rather than introducing a new hue.

Do not load external fonts, images, scripts, or stylesheets. System font stacks that match the described character are correct: a neutral grotesque stack for the sans voice and a standard mono stack for labels. The finished page should open from a single file with no network requests.

## Verify

Before considering the build complete, check each of the following and fix any failure:

1. Search the finished file for any real studio, client, person, or publication name; there must be none. Search for real domains in links and emails; every external destination must end in `.example`.
2. Count distinct hex colours in the stylesheet; there must be no more than the seven listed in §1, and the signal red must appear at most once as a visible accent.
3. Confirm the two measured motion values are implemented as specified — 300 ms link transitions with the stated easing curve, and the 1000 ms media opacity fade — and that no other duration in the build is presented as measured. Confirm there are no keyframe loops, autoplay media, or parallax effects.
4. Resize through phone, middle, and desktop widths: no horizontal scrolling, no overlapping text, navigation collapses and expands correctly, the work grid alternates as specified on desktop and stacks on phones, and anchored sections are not hidden under the fixed header.
5. Navigate the whole page by keyboard: skip link works, focus is always visible, the mobile menu opens, closes with Escape, and returns focus, and the newsletter form can be completed and submitted by keyboard with its confirmation announced.
6. Enable reduced motion and confirm fades, scale, and panel animation become instant.
7. Disable JavaScript and confirm all content, navigation, and the newsletter form remain present and readable.
8. Confirm there is no consent banner, pop-up, modal, chat widget, or preloader anywhere in the build, and that every media element is a labelled placeholder box rather than a loaded image.
