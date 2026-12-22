---
title: Poppy Ledger
sourceUrl: https://www.human-nyc.com/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, editorial, greige, red
---
# Poppy Ledger

## Role
You are a front-end builder recreating a single-page digital creative agency homepage as a faithful structural replica with entirely fictional branding and copy. Build one long scrolling page: a sticky header whose oversized wordmark starts nearly viewport-wide and shrinks into place as the visitor scrolls, a full-height statement paragraph in very large type pinned to the bottom of the first screen, a mosaic grid of project imagery, an expandable index of case studies, a three-column capabilities section with project lists and a live preview pane, and a footer whose about text changes as service names are hovered. Everything sits on a warm greige ground with deep red text; there are no cards, no shadows, and almost no boxes — typography, hairline rules, and photography carry the whole page.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, client name, person, sentence, and address with invented equivalents given below. The visitor should understand, in order: what this fictional studio does, what its work looks like, which projects it has shipped and what each involved, what it can be hired for, and how to start a conversation. The page is a portfolio and a pitch, not a shop: there is no pricing, no cart, no checkout, and no account form anywhere on it.

## Rules
- Use only the fictional studio name, client names, project descriptions, service labels, and copy supplied in this specification. Do not copy any real brand, client, network, platform, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://poppy-ledger.example/work`. Contact-style addresses use the same invented domain, for example `hello@poppy-ledger.example`.
- All photography and video is a labelled placeholder box: a flat tinted rectangle with a small caption inside it naming what would live there, such as `[Placeholder: campaign photograph — harbour at dawn]`. Placeholder boxes keep the exact aspect ratios and corner radius specified per section.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, toast notification, or modal of any kind, even as decoration.
- Keep the palette to the measured values in §1. The only hues are the greige ground, the deep red ink, white at low opacity for chips and tooltips, and the colours inside placeholder labels. Do not introduce a second accent colour.
- Corners are a small 4px radius almost everywhere; the single exception is phone-shaped video placeholders at 15px. Chips and pills are soft rectangles, never fully round.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact in comments or captions.
- Respect `prefers-reduced-motion`: disable the wordmark shrink scrub, the case-study expansion transitions, and hover translations, and show all placeholder media statically.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Page background (warm greige): `#e4deda`
- Primary ink — body text, headings, wordmark, rules (deep red): `#cc0f1e`
- Chip, pill, and tooltip ground: white at 20% opacity over the greige (a translucent white tint, no separate hex needed)
- Tooltip card ground: `#fff`
- Muted grey, used sparingly for secondary marks: `#9ca3af`
- Soft drop shadow under the tooltip card: a near-transparent black, roughly 7% opacity, offset 0 / 1px with a 20px blur and 6px spread

That is the complete measured set. Everything else on the page is one of these values, a translucent white tint, or colour inside photography placeholders. Do not add black body text: even the smallest footer line is set in the deep red ink on greige.

Type: one neutral grotesque sans-serif family carries the entire page — a Helvetica/Arial-adjacent grotesque with even stroke weight, tight apertures, and no decorative terminals. Use a system grotesque stack; do not load a display face, a serif, or a monospace anywhere. Measured sizes and weights:
- Body and interface text: 15px, weight 400, line-height 1.5, letter-spacing 0.
- Hero statement: 4rem (64px) on tablet and desktop, 2.8rem (about 45px) on phones, weight 400, line-height about 1.2–1.3, letter-spacing 0. It is a paragraph, not a headline: sentence case, full stops, no uppercase.
- Section headings ("Case Studies", "Capabilities", footer title): 4rem, weight 400, line-height 1.2, each followed by a small down-arrow glyph.
- Case-study titles and column headers: 15px, weight 700. Emphasis everywhere is weight, never size or colour change: hovering a list item makes it bold, nothing else moves.
- Tooltip card text: 15px.
- Links inherit colour and size; in running text they are underlined, in navigation they are not.

Layout constants measured from the page: side padding is 16px on phones and 1.1vw on large screens; the recurring gutter is the same 1.1vw (16px on phones). The sticky header is 64px tall on tablet and up. Section headings sit 80px below the previous block with 25px under them. Rules between rows are 2px solid in the red ink — noticeably heavier than a hairline, and a defining part of the look.

## Sticky header and shrinking wordmark
The header is sticky at the top of the viewport, above all content, with the greige background so content slides underneath it. Its inner layout on tablet and up is a three-column grid: navigation pills in the left column, the wordmark centred in the middle column. On phones the header is taller — roughly 14vw plus 72px — with the wordmark full width and navigation centred above it.

Navigation is three or four pill links (for example Work, Capabilities, About, Contact), each a soft rectangle with 4px radius, padding 0.5rem by 1rem, filled with white at 20% opacity. On hover the fill flips to black at 5% opacity; text stays red, weight stays 400, and nothing translates. The pills scroll to in-page anchors rather than loading new pages.

The wordmark is a single line of very heavy, tightly fitted capital letters spelling the studio name, drawn as vector shapes in the red ink. At rest in the header it is about 20.1rem wide, centred. On viewports at least 800px wide, scrolling through the first 100vh of the page scrubs it from an opening state — nearly the full viewport width (100vw minus 3.2rem) and pushed 5.8rem down into the hero area — up into its resting header size and position. The scrub is smoothed (a half-second catch-up), so the wordmark trails the scroll slightly and settles after it stops. Below 800px there is no scrub: the wordmark simply sits full-width in the taller phone header. Clicking the wordmark scrolls back to the top and clears any anchor.

## Hero statement
Directly under the header, the first screen is almost empty: a single paragraph of 4rem type anchored to the bottom of a near-full-height block (viewport height minus about 90px on desktop, minus about 145px on phones). On tablet and up the block is sticky, so the statement stays pinned while the mosaic grid below begins to scroll over the following space; on phones it scrolls away normally. Side padding matches the page constants (16px, then 1.1vw).

The fictional statement reads: "Poppy Ledger is a brand-led digital studio for design and development under one roof. We are a small, hands-on team that is very good at launching early-stage companies and sharpening later-stage brands." One short phrase near the end — the words "too long?" — is wrapped in an inline tooltip chip: white at 20% opacity, 4px radius, a hair of horizontal padding, no underline. Hovering it reveals a small white card above the phrase (200px wide, 4px radius, soft shadow, 15px text) reading "Good people making good work for good people." The card fades in over 150ms; it never intercepts clicks. There is no hero image, no call-to-action button, and no scroll indicator in this screen — the statement and the shrinking wordmark are the entire first impression.

## Project mosaic grid
Below the hero statement, a full-bleed mosaic of project imagery runs edge to edge with no side padding and no gaps: tiles butt directly against each other. On phones the grid is four columns; on tablet and up, six. Each tile is one of four measured shapes, sized in viewport-width units so the mosaic scales as one piece:
- Half-vertical: spans 2 columns; 133vw tall on phones, 66vw on larger screens. Portrait campaign photography.
- Quarter: 1 column wide in effect; 66vw tall on phones, 33vw on larger screens. Smaller portrait stills.
- Half-horizontal: spans 2 columns; 66vw tall on phones, 33vw on larger screens. Landscape stills and muted looping video.
- Full: spans the whole row (2 columns on phones, 4 on larger); 66vw tall.
- Empty quarter tiles exist as deliberate negative space in the rhythm; on phones an empty tile that is not quarter-sized is removed entirely.

A representative sequence of fifteen tiles mixes five half-verticals, seven half-horizontals, and three quarters, alternating portrait and landscape so no two adjacent rows align. Every tile is a labelled placeholder box filling its cell completely, image cropped to cover, 4px radius on the media itself. Some tiles are muted, looping, control-less video placeholders; one variant is an inset phone-shaped video (15px radius, about 80% of the tile height, centred on a plain ground). A few tiles carry a caption of small text indented 40px, invisible until the tile is hovered, fading in over 150ms. Tiles are not links and have no titles, borders, or overlays at rest.

## Case studies index
The next section opens with the heading "Case Studies" in 4rem type followed by the small down-arrow glyph, 80px of space above it. Under it, on tablet and up, a sticky column-header row on the greige ground labels three zones: Client, About, Services. The header row is hidden on phones.

Seventeen case-study rows follow, each separated by a 2px solid red rule, with 1.1vw of vertical padding on large screens (on phones: 56px top margin, 16px bottom padding). Each row is a six-column grid on desktop with 1.1vw gutters:
- Client title: bold 15px, line-height 1, in the first columns. On hover-capable devices, hovering anywhere on the row slides the title 1.1vw to the right over 200ms.
- An "Open" chip at the right edge: white at 20% opacity, 4px radius, 1rem padding, right-aligned. On phones this chip is replaced by an equivalent floating label pinned to the row's top-right corner.
- A thumbnail placeholder (landscape, roughly 1488×920 proportions) that is invisible at rest on desktop and fades in over 200ms while the row is hovered and not expanded; it never intercepts clicks. On phones thumbnails are not shown in the collapsed row.
- A description paragraph spanning two columns, 15px, two to four sentences of fictional project summary.
- A services list spanning two columns: each service is its own line of plain 15px text (for example "Art Direction", "Digital Design", "Storefront Development", "Launch Campaign"), five to nine per project, no bullets, no separators.
- A carousel strip spanning all six columns, collapsed to zero height and zero opacity at rest.

The whole row is the toggle. The cursor over a collapsed row is a custom "Open" label cursor (a small pill graphic following the pointer, with a zoom-in fallback); over an expanded row it becomes "Close" with a zoom-out fallback. Clicking expands the row: the chip text flips to "Close", the carousel animates open over 400ms to 620px tall on desktop (220px on phones, bleeding to the screen edges with negative side margins), and the row snaps to the top of the viewport under the sticky header. The carousel is a horizontal scroll strip with mandatory x snap, 16px scroll padding, holding a sequence of large placeholder stills and muted video tiles at full strip height, each 4px radius. Clicking again collapses it back over the same 400ms. Only the carousel region uses the default cursor inside an expanded row.

Fictional rows to include, in order, each with a two-to-four-sentence invented description and five to nine services: a Scottish knitwear label relaunch; a three-product skincare line; a grocery-rescue app; a therapy platform; an interior designer's portfolio; a period-care campaign; an early-internet skincare shop; a boating apparel brand; a denim flagship; a clear-aligner startup; a coffee roaster; a co-buying housing platform; a zero-waste shop; a handcrafted furniture store; a dental-care brand; a collapsible-cup company; an energy-switching service. Names must be invented (for example "Brae Knitwear", "Fieldstone Skin", "Harbour Pantry") and must not resemble real companies.

## Capabilities
The capabilities section opens with the heading "Capabilities" plus the down-arrow glyph, same 4rem treatment. Below it, on large screens, a six-column grid holds four zones; on smaller screens the zones stack.

The first zone (two columns, large screens only) is a preview pane: a sticky bold header reading "Project" over a 2px rule, a 16:10 placeholder still (aspect ratio 1.6, 4px radius), and a short paragraph describing whichever project is currently selected. It defaults to the first project of the first list.

The remaining zones are three project lists, each two columns wide, headed by a sticky bold label over a 2px rule — "Design + Development", "Design", and "Development" — with a small counter chip row under each header showing position such as "1 / 18", "1 / 5", "1 / 6" and prev/next buttons (white-at-20% chips, 4px radius, small padding). Each list holds that many fictional client names as plain 15px lines. The active name is bold; hovering a name on large screens makes it bold and swaps the preview pane's still and paragraph to that project. On phones each list becomes a horizontal snap-scrolling strip of full-width entries, and the preview pane is hidden. Between stacked lists on smaller screens there is 5.6rem of space; on large screens they sit side by side with none.

## Footer
The footer opens with a 4rem title line — an invitation such as "Start a project" — followed by the down-arrow glyph, 80px above and 25px below. Under it, a two-column area on tablet and up (stacked on phones, 5.6rem gaps):
- Left: an about paragraph, maximum width about 36rem, 15px. At rest it is a general studio statement of three to five sentences.
- Right: two columns of service names (strategy, naming, visual identity, art direction, copywriting, digital design, product design, development, storefront builds, content production, photography, launch campaigns, packaging, print collateral). On viewports at least 1000px wide, hovering a service name makes it bold and swaps the about paragraph for a one-to-two-sentence description of that service; leaving restores the general statement. Below 1000px the swap is disabled and the paragraph is static.
- A row of bold placeholder links: "Let's chat" (a `hello@poppy-ledger.example` mail link), "Instagram", and "Twitter", each pointing at `.example` addresses.
- A small wordmark or monogram placeholder, about 4rem wide, with generous space above and below.
- A bottom row: a fictional postal address in an address block (for example "14 Canal Yard, Unit 3, Leeds LS1 4AA" — invented, never a real address) on the left, and a small legal line aligned to the bottom right.

There is no newsletter form, no map, and no social icon row; social links are plain bold text.

## §8A Motion Table
Measured rows only. Durations are milliseconds; easing is given where it was measured.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Scroll through first 100vh (≥800px wide) | Header wordmark | Shrinks from near-viewport width and 5.8rem downward offset into resting header size/position, scrubbed to scroll with smoothing | scrubbed; 500ms catch-up smoothing | linear scrub (no easing recorded) |
| Hover | Hero tooltip chip | White card above phrase fades from opacity 0 to 1 | 150ms | cubic-bezier(.4, 0, .2, 1) |
| Hover | Mosaic tile caption | Caption text fades from opacity 0 to 1 | 150ms | cubic-bezier(.4, 0, .2, 1) |
| Hover (hover-capable only) | Case-study title | Slides 1.1vw to the right | 200ms | cubic-bezier(.4, 0, .2, 1) |
| Hover (hover-capable only, row collapsed) | Case-study thumbnail | Fades from opacity 0 to 1 | 200ms | not recorded (default) |
| Click row | Case-study carousel | Expands from 0 height / opacity 0 to full strip height / opacity 1; collapses in reverse | 400ms | cubic-bezier(.4, 0, .2, 1) |
| Background/ink theme change | Page body and header | Background colour and text colour cross-fade | 400ms | not recorded (default) |
| Hover | Navigation pill | Fill flips from white 20% to black 5% | not recorded | not recorded |
| Hover (≥1024px) | Capabilities list item | Weight 400 to 700; preview still and paragraph swap | instant (no transition recorded) | — |
| Hover (≥1000px) | Footer service name | Weight 400 to 700; about paragraph text swaps | instant (no transition recorded) | — |
| Page load | Fading content blocks | Opacity 0 to 1 keyframe fade | 1000ms | cubic-bezier(.175, .885, .32, 1.275) |

Anything not listed — carousel snap settling, sticky pinning, anchor scrolling, video playback — has no measured duration and is not recorded; do not invent timings for it. Anchor jumps land with an offset of about 110px on desktop and 58px on phones so section headings clear the sticky header; whether that scroll is smooth or instant is not recorded.

## Responsive
Measured breakpoints: 768px and 1024px (min-width), with phone rules under 768px, plus hover-capability queries that gate every hover effect, an 800px minimum width for the wordmark scrub, and a 1000px minimum width for the footer service swap.
- Phones (under 768px): header taller with full-width wordmark and centred pills; hero statement 2.8rem and not sticky; mosaic four columns with taller tiles; case-study column headers and thumbnails hidden, floating Open/Close label instead; carousel 220px and full-bleed; capabilities preview pane hidden, lists become horizontal snap strips.
- Tablet (768–1023px): 64px header, centred wordmark, sticky hero, six-column mosaic, case-study grid active; capabilities still stacked.
- Desktop (1024px and up): 1.1vw side padding and gutters, capabilities in four zones with preview pane, list hover bolding active.
Honest limits: behaviour between 800px and 1023px for the wordmark scrub follows the 800px rule above; exact tile order at every width and the precise phone header height formula beyond the values given are not recorded. Touch devices get no hover states; every hover-only reveal must still leave the content understandable without it.

## What does not exist
No cookie or consent banner. No modal, drawer, or hamburger menu — navigation is always the visible pills. No search, no filtering or sorting of case studies, no pagination. No pricing, plans, or rate card. No contact form — contact is a plain mail link. No newsletter signup, no chat widget, no toast. No dark mode toggle (the body colour cross-fade exists in the stylesheet but no visible switch is specified). No cards with shadows, no gradients, no second accent colour, no serif or monospace type, no uppercase eyebrow labels, no icons beyond the small down-arrow glyph and the custom Open/Close cursor labels. No footer sitemap columns beyond the service lists and three bold links described.

## Build
Build one self-contained page with semantic landmarks: a sticky header, a main containing the hero statement, mosaic, case-studies, and capabilities sections in that order, and the footer. Use CSS custom properties for the greige ground and red ink so the 400ms body cross-fade is possible. Implement the wordmark shrink with a scroll-driven animation or a small scroll listener with lerped smoothing approximating the 500ms catch-up, gated to viewports at least 800px wide and disabled under reduced motion. Case-study rows are buttons or button-like toggles with `aria-expanded`, one carousel region each, horizontal snap scrolling inside. Capabilities lists and the footer service swap are hover-driven on wide screens and must remain fully readable as static lists on touch and narrow screens. All media is labelled placeholder boxes at the specified aspect ratios; all links point to `.example` addresses; all names, descriptions, and the postal address are the fictional ones from this specification.

## Verify
Check at 1440×900 and 390×844: the wordmark starts oversized and settles into the header within the first viewport-height of scroll on desktop, and sits static full-width on the phone; the hero statement is bottom-anchored, 4rem / 2.8rem, with the tooltip card appearing above the chip on hover; the mosaic is gapless with the four tile shapes; each of the seventeen case-study rows shows title, description, services, and Open chip, slides its title and reveals its thumbnail on hover, and expands a 620px (220px phone) snap carousel on click with the chip flipping to Close; capabilities shows three lists with counters and a preview pane that swaps on hover at desktop width; the footer about paragraph swaps per service at 1000px and up and is static below it. Confirm the only hex values in the build are the measured set in §1, body text is red on greige at 15px, rules are 2px, radii are 4px (15px phone video only), and no banner, modal, form, or real brand name appears anywhere.
