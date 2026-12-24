---
title: Cobalt Identity Field Guide
sourceUrl: http://brand.base.org
siteType: Editorial
author: tole
tags: identity system, guidelines, editorial, blue, grid
---

# Cobalt Identity Field Guide

## Role

You are a senior front-end engineer rebuilding a single-page identity-guidelines hub for a fictional open network called Northloop. Work from this specification alone. Invent no real company, product, person, or campaign. Every name, sentence, link, and picture below is fictional and must stay fictional in the build.

## Goal

Build one calm, mostly white editorial page that works as the front door to a visual-identity manual. A narrow chapter rail sits on the left on wide screens, a large interactive square-field canvas fills the hero, one long introductory statement follows, then eight chapter cards in a two-column grid, one open-collaboration statement with a single dark pill action, and a tall footer whose lower half is a giant geometric wordmark. The page should feel precise, quiet, and systematic: small type, generous white space, hairline rules, one saturated blue, and motion that is short and mechanical rather than bouncy.

## Rules

- One page only. Chapter cards and rail items are links to fictional in-page or placeholder destinations; do not build the eight chapter pages.
- Use only the fictional copy supplied here. Do not import a real logo, real artwork, real photography, or a real downloadable archive.
- Every picture is a labelled placeholder box with its aspect ratio and a short description of what the artwork would show. One card uses a muted looping placeholder panel instead of a still image.
- Contact and outbound placeholders use `.example` addresses only, for example `identity@northloop.example` and `https://northloop.example/voice`. Never use a real domain.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no age gate, and no marketing modal of any kind.
- No proprietary typeface names. Describe type by character only and use a neutral system grotesque stack plus a plain monospace stack.
- Keep the palette to the seven measured values in §1. Do not add gradients as decoration; flat colour fields only, except inside labelled artwork placeholders where a soft blue wash is allowed.
- Respect reduced-motion preferences: entrance, accordion, hover, and canvas motion must all collapse to instant state changes.
- Keyboard focus must remain visible on every link and button, and accordion toggles must expose expanded state to assistive technology.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Signal blue `#00f` — the square mark, hero square field, footer wordmark, selection highlight, and small active accents. It is a fully saturated primary blue, never tinted on this page.
- Paper white `#fff` — page ground, card ground, and inverse text on dark pills.
- Near-black `#111` — strongest text, hairline rules that need weight, and the giant footer wordmark in dark mode.
- Mist `#f8f8f8` — quiet hover wash behind rail rows.
- Pale grey `#efefef` — secondary pill ground and soft panel fill.
- Mid grey `#5e5e5e` — footer link text and other secondary labels.
- Charcoal `#3a3a3a` — dark pill ground for the download action, the campaign action, and the floating return-to-top button.

Everything else is described in words: a slightly lighter charcoal for dark-pill hover, a pale blue wash for text selection, and a light neutral grey for the small chevron glyphs in the rail. Do not introduce extra hex values for those; derive them by mixing the seven values above or describe them in a comment.

Type character: a neutral humanist-grotesque sans, regular weight for almost everything, medium only for tiny captions. Letterforms are plain, apertures open, numerals tabular where they appear. Headings are not bold; hierarchy comes from size, position, and rules, not weight. A plain monospace is used only for footer link labels, set uppercase.

Measured type scale to reproduce:

- Hero title and the two long statements: 20px on 28px line height on small screens, rising to 24px on 32px on larger screens, letter-spacing about -2.5 percent, regular weight, balanced wrapping.
- Rail labels and footer column headings: 13px on 18px, letter-spacing about -1 percent for rail items and neutral for footer headings.
- Pill button labels: 15px on about 21px, regular weight, slight negative tracking, never wrapping; overflow truncates with an ellipsis.
- Footer links: 13px monospace, uppercase, on an 18px line, mid grey.
- Captions inside artwork placeholders: 11px to 12px, medium weight.

Layout constants measured from the page: overall shell caps at 1920px; the wide layout is a 215px rail column plus a fluid content column; content measure clamps between 1024px and 1248px; inside content, a nine-column grid with column gaps of `min(2.25vw, 32px)`; side padding 16px on small screens, 24px at medium, 32px at large.

## §2 Overall shell and chapter rail

On wide screens (1024px and up) the page is two columns: a sticky left rail 215px wide, offset 16px from the top, height `calc(100dvh - 32px)` with a 600px minimum, and the scrolling content column beside it. The rail has 16px left padding. On load the whole rail slides in from 128px to the left while fading from transparent to opaque; see §8A for timing. Below 1024px the rail disappears entirely and is replaced by the mobile header in §3.

At the top of the rail is the mark: a 60px-tall row containing one solid signal-blue square with slightly rounded corners, roughly 60px across, aligned left. Hovering the mark widens its hit area and reveals a hidden lowercase wordmark treatment beside the square: four large lowercase letters in signal blue, initially transparent, scaled up from a small origin at the left. Keep this subtle; the square is the hero of the rail, the wordmark is a reward for hovering. The exact reveal timing was not recorded; use the standard 150ms colour transition described in §8A and do not invent a bespoke duration.

Below the mark, after a 24px gap, is the chapter list: nine rows in this order — Introduction, Voice, Core Marks, Colour, Type, Product Families, Motion, Partnerships, In Use. Introduction and In Use are plain links. The seven middle rows pair a link on the left with a small chevron toggle button on the right; the toggle opens an accordion region under the row (empty or holding two or three fictional sub-links such as "Overview" and "Examples" pointing at `.example` destinations). Row text is 13px, padding 10px vertical and 10px horizontal, corners rounded 8px. Hovering a row washes it mist grey over 150ms. The chevron is a 12px right-pointing triangle in light neutral grey that darkens on row hover and rotates 90 degrees clockwise when its section opens, over 150ms. The accordion region animates height and opacity together; timing in §8A. Only one section needs to be open at a time, and all start closed.

Pinned to the bottom of the rail, pushed there by automatic margin, is a full-width dark pill button labelled "Download identity assets". It is 36px tall, charcoal ground, white 15px label centred, fully rounded. Hover lightens the ground one step; pressing scales it to 0.97. It links to a fictional archive at `https://northloop.example/assets.zip` and must not trigger a real download in the replica; a placeholder href is enough.

## §3 Mobile header and menu

Below 1024px, show a sticky top header 72px tall, full width, 16px padding, paper-white ground, sitting above content. Left: the blue square mark alone, 40px. Right: a 40px square menu button with 8px corners and a mist-grey ground, containing two thin horizontal dark lines, one at 35 percent height and one at 65 percent, each 20px wide and 1px tall. Toggling the menu morphs those lines into an X: both lines move to the vertical centre and rotate to plus and minus 45 degrees, using a 300ms transition with a custom ease, detailed in §8A.

Opening the menu slides a full-height panel in from the left edge under the header (500ms, see §8A), listing the same nine chapters as large tappable rows, each row fading and rising in sequence, followed by the same dark download pill pinned near the bottom of the panel. Row entrance timing and stagger are in §8A. Closing reverses the sequence. While the menu is open, the page behind it should not scroll. The panel ground is paper white; rows use the same 13px label style scaled up slightly for touch, with mist hover wash replaced by a pressed wash.

A floating circular return-to-top button appears only on small screens: 36px diameter, charcoal ground, white upward chevron, fixed near the lower right at about 92 percent of viewport height and 90 percent of viewport width, above all other content. Pressing scales it to 0.97 like the other pills. It scrolls smoothly to the top unless reduced motion is preferred, in which case it jumps.

## §4 Hero square field

The hero occupies the full content width inside the nine-column grid. Its height is 412px on small screens and 607px on large screens, with 72px of space below it on small screens and 80px on large. The only text is the page title, top-left, inset 16px from the left edge and 32px from the top on small screens, 48px from the top on large: "Northloop Identity" on the first line, "Guidelines" on the second, set in the 20/28 to 24/32 statement size, regular weight, near-black, balanced wrapping. It is deliberately small against the huge field; do not enlarge it.

Behind and around the title, filling the hero and bleeding slightly past its bottom edge into the margin below, is a canvas square field: a dense grid of small flat squares, mostly signal blue on white, forming an abstract pixel landscape that shifts and ripples. Squares are axis-aligned, gapless or near-gapless, and vary in presence rather than hue — the field reads as blue pixels dissolving into white, denser in some regions, sparse in others, like a halftone made of squares. The canvas is decorative and pointer-aware in spirit: moving a pointer across it should disturb nearby squares, but the exact disturbance physics were not recorded, so implement a gentle, slow ripple and label the behaviour as approximate in a code comment. Do not add text, buttons, or a call to action inside the hero. The title sits above the canvas in stacking order and must remain legible at all times; keep squares sparse or absent directly behind the title block.

If canvas is unavailable, fall back to a static labelled placeholder box of the same height reading "Placeholder: animated blue square field, 412px tall on mobile, 607px on desktop".

## §5 Introductory statement

Directly under the hero, a full-width block separated from what follows by generous space: a 1px near-black top rule, 16px of padding above the text on small screens and 20px at medium, then one long paragraph in the statement size (20/28 rising to 24/32), near-black, pretty wrapping, spanning the full nine columns. Fictional copy to use verbatim:

"Northloop began as a small internal experiment and has grown into an open canvas for anyone building in the open. These guidelines capture that shift. They are less a rulebook than a starter kit: here you will find the non-negotiables that keep the network recognisable and the flex zones that invite the community to remix. Use them to stay coherent, but never contained. If a choice makes Northloop clearer, more human, or more useful, do it, then share what you learned so the system keeps evolving."

No heading, no eyebrow label, no button in this block. The rule and the type size do all the work. Bottom margin matches the hero rhythm: about 72px small, 88px medium and large.

## §6 Chapter card grid

Eight chapter cards in a grid: one column on small screens, two columns from 768px up, column gap 32px, row gap 24px on small screens and 40px at medium. On large screens the grid is offset within the nine-column content grid so the cards sit in the right-hand portion of the measure rather than flush left, leaving white space at the left that echoes the rail. Bottom padding 40px small, 88px large.

Card order and fictional labels: Voice, Core Marks, Colour, Type, Product Families, Motion, Partnerships, In Use. Each card is exactly two elements stacked: a media panel, then a pill button under it with 16px top margin.

Media panels share one aspect ratio, about 1.29 to 1 (for example 676 by 524). Seven are still-image placeholders; the Motion card is a muted, looping, inline autoplaying placeholder panel with the same ratio, described as a short loop of blue squares assembling into the mark. Placeholder descriptions, one per card, shown as small captions inside the box:

- Voice: "Placeholder artwork: oversized lowercase letterforms in signal blue on white."
- Core Marks: "Placeholder artwork: the blue square mark at three sizes on a pale grey ground."
- Colour: "Placeholder artwork: flat swatch blocks, signal blue dominant, greys supporting."
- Type: "Placeholder artwork: a specimen grid of grotesque letterforms and numerals."
- Product Families: "Placeholder artwork: four small square marks in a row, each a variation."
- Motion: "Placeholder loop: blue squares ripple, gather, and settle into one square."
- Partnerships: "Placeholder artwork: two squares side by side with a shared edge."
- In Use: "Placeholder artwork: the square mark applied to a poster, a card, and a screen."

Panels have square corners, no border, no shadow, and no hover zoom that was recorded; keep them still. The whole card is not one big link: the media panel may be wrapped in a link to the fictional chapter destination, and the pill below is the obvious action.

The pill under each card: 36px tall, fully rounded, pale grey ground, near-black 15px label naming the chapter, horizontal padding 14px. On small screens it stretches the full card width; from 768px up it shrinks to fit its label. Hover deepens the ground one grey step; pressing scales to 0.97. Destinations are fictional, for example `https://northloop.example/voice`, `https://northloop.example/core-marks`, and so on.

## §7 Open-collaboration statement and campaign action

After the card grid, another full-width nine-column block: a 1px top rule in a dark neutral, 20px padding above the text, 8px below, then one statement paragraph in the same statement size. Fictional copy to use verbatim:

"Before unveiling the new identity, we launched Identity in the Open — an experiment in open collaboration and creativity. We invited ten artists to reimagine the Northloop mark in their own style, exploring new expressions of what the network could be."

Below it, 32px of space, then one dark pill action, larger than the card pills: 48px tall, charcoal ground, white 15px label "Explore the campaign", horizontal padding 20px, fully rounded. On small screens it spans the full width; at medium it spans three of the nine columns. Hover lightens the ground one step; pressing scales to 0.97. It points at `https://northloop.example/open` and opens in a new tab in spirit, though in the replica a plain placeholder href is fine. Nothing else lives in this section: no artist grid, no logos, no dates.

## §8 Footer

The footer begins after 80px of top padding on small screens and 128px at medium. On large screens it respects the same two-column shell, with its content in the right column, inside the same clamped measure and nine-column grid. Its inner height on large screens is `max(42dvw, 665px)`, capped at 800px, so the footer feels like a final full screen. Vertical padding inside is 16px small, 32px medium.

At the top of the footer, five link columns. On small screens they form a two-column grid; at medium they become a single flex row spread across the width. Each column: a 13px sans heading, near-black, 12px bottom margin, then a vertical list of monospace uppercase 13px links in mid grey, each with 4px vertical padding. Fictional columns and labels:

- Explore: Apps
- Builders: Tools, Explorer, Engineering notes, Support
- Resources: Identity kit, Events
- Socials: X, Discord, Forum
- Northloop: Vision, Journal, Jobs, Terms of service, Privacy policy

All hrefs are `.example` placeholders, for example `https://northloop.example/apps`. Hover behaviour is distinctive and must be reproduced: hovering any one column fades the other columns to half opacity, and within the hovered column, hovering one link fades its sibling links to half opacity. The fade takes 200ms. Moving the pointer away restores everything.

Anchoring the bottom of the footer is the giant wordmark: a full-content-width geometric construction, aspect ratio about 1022 by 335, made of four chunky letterform blocks with slightly rounded outer corners, rendered in signal blue as flat shapes with generous counters. In the replica, draw it as inline SVG shapes or as a labelled placeholder box of the same aspect ratio reading "Placeholder: giant geometric wordmark, four blue letterform blocks". Each letterform block is its own hover group: hovering a block fades an overlay copy of that block to transparent over 200ms with an ease-in-out curve, giving a subtle lightening. On large screens the wordmark sits absolutely at the bottom, 32px above the footer foot; on smaller screens it flows after the link columns with 24px bottom offset. No copyright line, no legal small print beyond the two policy links already listed, and no back-to-top text link.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked not recorded; no duration below is invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Chapter rail on page load | Slides from 128px left offset and transparent to resting position and opaque | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture + script literal |
| Rail row hover | Background wash to mist grey | 150ms | ease (default) | Measured stylesheet |
| Rail chevron toggle | Rotates 0 to 90 degrees; fill darkens on row hover | 150ms | ease (default) | Measured stylesheet |
| Rail accordion region open/close | Height from 0 to content height with opacity 0 to 1, and reverse | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Pill buttons, all variants, hover | Ground colour shifts one grey step | 150ms | ease | Rendered capture + measured stylesheet |
| Pill buttons, pressed | Scale to 0.97 | 200ms | cubic-bezier(0, 0, 0.2, 1) | Measured stylesheet |
| Mobile menu button lines | Both lines move to centre and rotate to plus/minus 45 degrees, forming an X | 300ms | cubic-bezier(0.4, 0.2, 0, 1) | Rendered capture |
| Mobile menu panel on open | Slides in from the left edge, full width, under the 72px header | 500ms | ease-in-out | Rendered capture |
| Mobile menu rows on open | Each row fades in while sliding from a 20px left offset, delay 140ms plus 50ms per row index | 300ms each | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Mobile menu download pill on open | Fades in while rising from a 30px lower offset, after the rows | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Footer column and link hover dimming | Non-hovered columns and sibling links fade to 50 percent opacity | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Footer wordmark block hover | Overlay copy of the hovered letterform fades out | 200ms | ease-in-out | Rendered capture + measured stylesheet |
| Hero canvas square field | Squares ripple and shift continuously; pointer disturbance | not recorded | not recorded | Live impression only |
| Motion card loop | Muted looping panel, squares assembling | not recorded | not recorded | Markup only |
| Rail mark wordmark reveal on hover | Hidden letters fade in beside the square | not recorded | not recorded | Markup only |
| Scroll-triggered reveals in main column | None observed | not recorded | not recorded | Not observed |

General motion character: short, flat, and mechanical. Colour and opacity do most of the work; the only large movement is the rail entrance and the hero canvas. There is no parallax, no scroll-jacking, no marquee, and no bouncing easing anywhere on the page. A global reduced-motion rule removes transitions and the pressed scale.

## Responsive

Breakpoints measured in the stylesheet cluster at 640px, 768px, 1024px, 1280px, and 1536px, with the layout-critical change at 1024px where the rail appears and the mobile header disappears, and at 768px where the card grid gains its second column and card pills shrink to fit. The hero height steps from 412px to 607px at the large breakpoint. Content padding steps 16px, 24px, 32px across small, medium, and large. The footer link columns move from a two-column grid to a spread flex row at 768px, and the footer gains its tall fixed height only at large sizes. The floating return-to-top button exists only below 768px. Type steps up once, from the 20/28 statement size to 24/32, and rail labels from 13/18 to 14/20, at larger widths.

Honest limits: this specification is written from the homepage alone at desktop and mobile widths. Intermediate widths between 768px and 1024px, very wide screens past 1920px, dark-mode rendering, and the eight chapter pages themselves were not verified and should be treated as extrapolation. The hero canvas behaviour is approximated, as noted in §4 and §8A. If a detail conflicts with the measured values above, the measured values win.

## What does not exist

- No chapter page content: no voice rules, no colour swatch tables, no type specimens beyond placeholder captions, no clear-space diagrams, no do-and-do-not grids.
- No search box, no language switcher, no theme toggle visible in the layout, and no account or sign-in action.
- No hero call to action, no statistics row, no testimonial, no pricing, and no newsletter form.
- No cookie banner, consent dialog, popup, modal, toast, or chat widget.
- No breadcrumbs, no pagination, no related-article cards, and no author byline.
- No copyright line or legal footer bar beyond the policy links listed in §8.
- No real downloadable archive, no real artwork, and no real outbound destinations; every link is a fictional placeholder.

## Build

Build a single static page with semantic landmarks: a navigation rail, a header for small screens, a main column, and a footer. Use CSS custom properties for the seven palette values and the two type stacks. Implement the nine-column content grid with the measured gap and clamped measure, the 215px rail column at large widths, and the card grid offset. Draw the square mark and footer wordmark as inline SVG. Implement the hero square field on a canvas with a static placeholder fallback, keeping squares sparse behind the title. Wire the rail accordions and mobile menu with real buttons, expanded-state attributes, and the timings in §8A. Add the footer hover-dimming with pure CSS relational selectors where possible. Honour reduced-motion preferences globally. All copy, names, and links must match the fictional text in this specification, with `.example` destinations throughout and a contact placeholder of `identity@northloop.example` if a contact line is needed anywhere.

## Verify

Check the finished page against this list before calling it done:

- Rail visible only at 1024px and wider, 215px wide, sticky, with nine chapter rows, seven chevron toggles, and the dark download pill pinned at its foot.
- Mobile header 72px tall below 1024px, menu rows stagger in at 300ms with 50ms steps, and the floating return-to-top button appears only on small screens.
- Hero is 412px tall on mobile and 607px on desktop, title small at top-left, square field behind it, no call to action.
- Introductory statement and campaign statement match the fictional copy verbatim, each under a hairline top rule.
- Eight cards in the stated order, media ratio about 1.29 to 1, Motion card looping, pills full width on mobile and fit-width from 768px.
- Footer has five columns with monospace uppercase links, hover dims non-hovered columns and sibling links to half opacity over 200ms, and the giant wordmark anchors the bottom.
- Palette uses no more than the seven hex values in §1, and no proprietary typeface is named anywhere.
- No cookie banner, popup, modal, or chat widget exists in the build.
- Every link and email uses a `.example` destination, and no real company, product, or person is named.
- Reduced-motion mode removes entrance, accordion, hover, and canvas motion without breaking layout or hiding content.
