---
title: Hartline Studio
sourceUrl: https://analogueagency.com
siteType: Agency & Studio
author: tole
tags: studio, editorial, case-grid, oversized-type, video
---
# Hartline Studio

## Role
You are a front-end builder recreating a single long, editorial design-studio homepage as a faithful structural replica with entirely fictional branding and copy. Build one self-contained page: a slim top bar with two plain text links and a centred wordmark, an oversized two-line statement headline whose letters arrive in a stagger, a short manifesto paragraph with underlined inline links, a row of four shortcut cards, a large selected-work case grid mixing still and looping-video placeholders, and a closing invitation with one booking button. The page is pale, spacious, and typographic; imagery does the colour work, not decoration.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, client name, place, award, and sentence with invented equivalents given below. The visitor should understand, in order: this fictional studio believes feeling drives buying decisions, it builds identity systems and digital experiences for product brands, there are four quick routes into its story, its recent cases are the proof, and booking a call is the single conversion step. It is a portfolio gateway, not a shop: no prices, cart, checkout, or account form anywhere.

## Rules
- Use only the fictional brand, client names, and copy supplied in this specification. Do not copy any real studio, client, award, platform, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://hartline-studio.example/work`. Contact-style addresses use the same invented domain, for example `hello@hartline-studio.example`.
- All photography and film is a labelled placeholder box: a flat rectangle in a muted tone with a small caption inside it naming what would live there, such as `[Placeholder: looping case film — chair brand tablet mockup]`. Looping-video placeholders may use a slow CSS pan of their own label only if labelled as an approximation in a code comment.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, or toast notification, even as decoration.
- Corners are essentially square; imagery sits edge to edge inside its frame with no drop shadows and no rounded marketing panels.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact.
- Respect `prefers-reduced-motion`: show headline letters, cards, and case tiles statically in their final positions and do not autoplay any placeholder motion.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Page background, pale warm grey: `#ededed`
- Primary text and wordmark, near-black: `#1c1c1c`
- Secondary text, captions, and resting labels: `#7a7a7a`
- Deep black for video stages and the closing band: `#000`
- White for text on dark media and card faces: `#fff`
- Off-white card and panel face: `#f9f8f6`
- Underlined inline-link blue inside body copy: `#09f`

Colour otherwise comes from the case imagery placeholders; give each placeholder a different muted flat tone described in words (clay, slate, sand, moss, ink) using only the palette above at reduced opacity, rather than introducing new hues. Hover states darken secondary text toward primary text; no additional colour is introduced.

Type is one neutral grotesque sans family in two voices: a display cut for headlines and a text cut for everything else, both with tight, even letterforms and no decorative serifs. Measured sizes cluster at 60px and 40px for statements, 30px and 24px for card and case titles, and 18px, 16px, and 14px for body, labels, and captions. The hero headline is far larger than any of these on desktop, set as two stacked lines filling most of the viewport width with tight line height. Body copy is left-aligned, generously leaded, and capped at a comfortable measure. Labels such as card kickers are small, plain, and sentence case, not tracked-out uppercase. Use a generic system sans stack rather than loading any named commercial font.

Geometry is editorial and grid-led: generous side margins, very large vertical gaps between chapters, full-bleed media tiles alternating with inset text columns, and a long page — roughly 9,770px tall at a 1440×900 desktop viewport. Do not compress it into a single screen.

## Top bar
A slim bar at the very top, pale background matching the page, holding two plain text links on the left and centre-left reading "Work" and "About", and the fictional wordmark "Hartline" as a centred logo placeholder, `[Placeholder: Hartline wordmark]`. There is no search field, no hamburger in the desktop bar, no button, and no background blur or border treatment to invent: keep it flat and quiet so the headline below dominates. Resting links are near-black; on hover they may fade toward the secondary grey, with timing not recorded.

## Hero statement headline
Below the bar, after a short breathing gap, the headline occupies most of the first viewport as two stacked lines in the display sans at maximum practical size: "Feeling is the heart" on the first line and "of every decision" on the second, left-aligned to the page margin. Each letter is its own inline element so the lines can arrive letter by letter in the staggered timing given in the Motion Table; in the resting state the text is solid near-black with no outline, gradient, or shadow. Nothing else shares the first screen except the supporting paragraph below: no badge, star rating, client logo strip, or scroll indicator.

## Manifesto and studio introduction
Directly under the headline, a statement paragraph at about 30px reads, in fictional copy: "Whether it is a product or a service, people choose with their hearts, not just their heads. We create the world your product lives in." Below it, a second paragraph at body size, also split for a staggered letter or word arrival, reads: "Hartline is a brand and digital design studio in Rotterdam, building identity systems and digital experiences for design-led product brands. Recent work includes Norra, Kelso, Maribel, and Ostwind." The four fictional client names and the words "digital design studio" are underlined inline links in the measured link blue, pointing at invented `.example` addresses; the rest of the paragraph is near-black. Keep the measure narrow enough that the paragraph reads as a column, not a full-width banner.

## Shortcut cards
Next comes a "Jump to" chapter: a small plain label reading "Jump to", then four large shortcut cards in a two-by-two arrangement on desktop. Each card is a full-bleed media placeholder with a kicker, a title, and a small action label overlaid or set directly beneath it. The fictional cards, in order, are: kicker "Studio of the Year", title "Our latest case for Norra has won a national design award", action "See announcement"; kicker "New case", title "A new digital home for FC Marlin", action "See case"; kicker "Our team", title "Small team, big results.", action "Meet team"; and kicker "Contact", title "By mail, phone or book a call.", action "Learn more". Placeholder labels name the imagery, for example `[Placeholder: award announcement still — chair brand case]`, `[Placeholder: football club site film]`, `[Placeholder: studio team photograph]`, and `[Placeholder: contact portrait still]`. The whole card is one link; there are no separate buttons inside it.

## Selected work grid
The work chapter opens with a large heading row: "Our work" at statement size on the left and a plain "See all" link repeated as a quiet text action on the right, pointing at `https://hartline-studio.example/work`. Beneath it, five case tiles in an asymmetric editorial grid — alternating wide and tall tiles, some stills and some looping muted video placeholders, each tile a single link with the case name as its caption. The fictional cases are "Norra" (furniture brand, tablet and phone mockup placeholders), "Basalt" (dark product still placeholder), "Tern" (equipment brand film placeholder), "Verdant" (print and packaging collateral placeholder), and "Milo & Co" (bold web graphics placeholder). Tiles have square corners, no borders, no shadows, and no hover overlay text beyond a possible gentle media scale whose timing is not recorded. There are no filter controls, category tabs, or search field above the grid.

## Closing invitation and booking
The page closes on a deep black band. A large line at statement size reads "Ready when you are", followed by one plain booking button labelled "Book a call" pointing at `https://hartline-studio.example/book`. Beneath it, small secondary text gives the fictional contact route, `hello@hartline-studio.example`. That is the entire footer: no multi-column link farm, no social icon row, no newsletter field, and no back-to-top control. The black band should feel like a full stop after the pale editorial chapters above it.

## §8A Motion Table
Evidence key: rendered timings were observed in a desktop browser capture at 1440×900 with stepwise scrolling and hovering over visible links; stylesheet values were measured from the homepage's own inline styles (the homepage links no external stylesheet of its own); script values are literals in the page's own markup. A mobile capture pass did not complete, so no mobile-only timing is claimed anywhere in this table. No consent or popup control was clicked or hovered during capture; the click audit recorded zero click targets and zero gate targets.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero media containers | Large intro containers settle into place in two overlapping waves | 2000 ms, and 2500 ms with 500 ms delay | cubic-bezier(0, 0, 1, 1) | Rendered capture |
| Page load | Headline and introduction blocks | Blocks arrive after the intro wave | 1000 ms, 2200 ms delay | cubic-bezier(0.44, 0, 0.56, 1) | Rendered capture |
| Page load | Top-bar and label elements | Small elements fade or slide in late in the load sequence | 500 ms, delays of 4000 ms and 4500 ms | cubic-bezier(0.44, 0, 0, 1) | Rendered capture |
| Scroll into view | Headline letters, first group | Letters arrive one by one in a 50 ms stagger | 1000 ms each, delays stepping 1000 ms to 1700 ms | cubic-bezier(0.44, 0, 0, 1) | Rendered capture |
| Scroll into view | Paragraph and caption letters, second group | Letters arrive one by one in a 50 ms stagger | 500 ms each, delays stepping 50 ms to 1150 ms | cubic-bezier(0.44, 0, 0, 1) | Rendered capture |
| Scroll into view | Case and card containers | Containers rise or fade as chapters enter the viewport | 2000 ms | cubic-bezier(0.44, 0, 0, 1) | Rendered capture |
| Scroll into view | One small badge-like element | Springy settle with a slight overshoot past its resting position, repeated on re-entry | 500 ms | sampled spring curve with overshoot (no simple cubic-bezier equivalent recorded) | Rendered capture |
| Page load, long-running | One wide container | Slow linear drift consistent with a moving text band; exact travel distance not isolated | 10000 ms | linear | Rendered capture; effect description is approximate |
| Continuous | Case film placeholders | Muted looping film inside its tile | not recorded (loop length not measured) | not recorded | Markup: loop, muted, inline playback |
| Hover | Top-bar links, cards, and case tiles | Links fade toward secondary grey; media may scale gently | not recorded | not recorded | Hover was performed in capture; no distinct hover timing isolated |
| Click | Cards, case tiles, booking button | Plain navigation to placeholder addresses; no modal, menu, or toast on the homepage | not recorded | not recorded | Click audit: zero non-anchor click targets |

Defined script literals for durations of 0.5, 1, 2, 2.5, and 4 seconds and delays up to 4.5 seconds in the page markup agree with the rendered timings above; where they differ, the rendered capture wins.

## Responsive
Desktop was captured at 1440×900, where the page measured about 9,770px tall. The mobile capture pass did not complete, so small-screen behaviour below is specified from measured breakpoints in the homepage's own inline styles, not from a rendered mobile observation, and no mobile timing is claimed. Measured breakpoints cluster at 810px, 1200px, and 1500px, with additional layout switches near 838px and 1440px. Below 810px: the headline scales down to fit the viewport width while keeping its two-line stack, the shortcut cards and case grid collapse to a single column of full-width tiles, manifesto paragraphs take the full margin width, and the closing band stacks its line above the booking button. Between 810px and 1200px, cards sit two across and case tiles keep a two-column rhythm. At 1200px and above, the full editorial grid, oversized headline, and asymmetric tile sizes apply. The page background treatment in the measured styles darkens outside the desktop range, so keep overscroll areas black on smaller screens while chapter faces stay pale.

## What does not exist
There is no pricing table, service package list, or rate card. There are no testimonials, client logo strips, statistics band, FAQ accordion, blog cards, or newsletter form. There is no search, filter, sort, or category tab above the work grid. There is no light/dark theme toggle, no language switcher, and no cookie banner. Nothing asks for an email address, password, or payment details, and the booking button opens no modal in this replica.

## Build
Build a single static page with semantic landmarks: a header containing the two links and centred wordmark, a main column containing the hero headline, manifesto paragraphs, shortcut cards, and work grid in the order specified, and a footer black band with the closing line and booking button. Use CSS custom properties for the seven permitted hex values and reference them everywhere; do not introduce any other hex value. Split headline and paragraph text into per-letter inline spans in markup or with a small script, and drive their arrivals with the exact durations, delays, and easings in the Motion Table, triggered when each chapter enters the viewport. Case films are labelled placeholder boxes with muted looping behaviour simulated only by a labelled approximation. All links point to invented `.example` addresses. The page must remain fully readable with JavaScript disabled, with all letters and tiles in their final positions.

## Verify
Check the finished page against this list before calling it done. One: slim top bar with "Work", "About", and the centred fictional wordmark, nothing else. Two: two-line oversized headline "Feeling is the heart / of every decision" arriving letter by letter in a 50 ms stagger. Three: manifesto statement, then the introduction paragraph with underlined blue fictional client links. Four: "Jump to" label and four shortcut cards with the fictional kickers, titles, and actions in order. Five: "Our work" heading with "See all", then five fictional case tiles mixing still and looping-video placeholders in an asymmetric grid. Six: black closing band with "Ready when you are", one "Book a call" button, and the fictional contact address. Seven: only the seven permitted hex values appear anywhere in the code, every link uses an invented `.example` address, no real studio or client name appears, and there is no cookie banner, modal, form, or price anywhere. Eight: at 390px wide the cards and cases stack in one column and the headline still reads as two lines; at 1440px wide the page is a long pale editorial column of roughly ten thousand pixels.
