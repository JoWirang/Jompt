---
title: Ochre Ledger Studio
sourceUrl: https://cliff.studio/
siteType: Agency & Studio
author: tole
tags: studio index, work grid, fixed toolbar, amber palette, holding page
---

# Ochre Ledger Studio

## Role

You are a front-end developer recreating a single-page studio index: a quiet, text-first holding page for a small independent digital studio, where a short introduction sits above a dense, full-bleed grid of past project thumbnails and two small floating chrome bars carry all navigation and project labelling. Build it as one self-contained page with no framework requirement beyond plain HTML, CSS, and a little vanilla JavaScript for the copy-email interaction, the scroll states, and the hover label tracks.

## Goal

Reproduce the feeling of a studio that is too busy shipping client work to finish its own website: an off-white page, dark-brown text, one warm amber accent used only on the floating bars, a narrow column of plain-spoken introduction text, and then an unbroken wall of project media — five columns wide on desktop — with almost no captions, no cards, no shadows on the tiles, and no marketing sections at all. The page should read as an index or ledger of work, not a sales page. Every project name and client name in your build is fictional; invent plausible studio, brand, and project names and never reuse real ones.

## Rules

- One page only. No routing, no project detail pages, no modal case studies; tiles are not links.
- Fictional brand throughout: the studio is "Ochre Ledger Studio". All client names, project titles, people, and email addresses are invented. Emails and links use the `.example` suffix only, for example `hello@ochre-ledger.example`.
- Media is represented by labelled placeholder boxes: flat colour blocks (muted photographic tones of your choosing, kept desaturated) with a small centred label such as "Project media placeholder". Do not hotlink or invent image URLs.
- No cookie banner, consent bar, newsletter popup, chat widget, or announcement strip of any kind.
- No hero headline, no call-to-action buttons, no footer sitemap, no testimonials, no pricing, no services list. The restraint is the design.
- Type is a single neutral grotesque sans in regular and semibold weights only; no serif, no display face, no uppercase tracking tricks beyond tiny labels.
- Motion is limited to the measured transitions in the motion table. Do not add scroll-reveal animations, parallax, marquees, or hover zooms on tiles.

# Replica Specification

## §1 Palette and type

The palette is measured and extremely small. Page background and tile caption background: `#fefefd`, a near-white with a barely warm cast. Text and borders: `#322a26`, a very dark warm brown, used for body copy, links, the hairline divider in the bottom label bar, and the dark loading overlay behind each tile. The single accent: `#eaba6b`, a soft ochre-amber, used only as the background of the two floating bars (top toolbar and bottom project-info bar). Supporting measured values: `#ffffff` for text on the dark copy pill and the light loading overlay variant, and `#000000` only for the darkest loading overlay variant. Shadows on the floating bars are a soft black at roughly 30% opacity, 6px blur, no offset. That is the whole palette; do not introduce a second accent colour anywhere in the chrome. Placeholder media blocks may use muted, desaturated tones so the grid still reads as photography, but they must not compete with the amber bars.

Typography: one humanist-leaning grotesque sans, regular weight for everything, semibold only for the studio name in the toolbar. Body copy sits at a comfortable reading size (about 16px) with a line-height near 1.35 and tight, natural letter-spacing; headings, such as they are, use the same face and weight as body text — there is no display hierarchy. The smallest text is 12px, used for the floating "Copy"/"Copied" pill label. Toolbar and label-bar text is the same size as body copy, single line, never wrapping. Paragraphs in the introduction are separated by a modest gap; the last paragraph in any block has no bottom margin. Antialiased rendering throughout.

## §2 Fixed toolbar

A small floating bar is fixed to the top-right of the viewport, 24px from the top and right edges, 40px tall, amber `#eaba6b` background, 4px corner radius, soft shadow as described above, sitting above everything else. Inside it, a horizontal menu of three items, each padded 10px top, 13px sides, 8px bottom, baseline-aligned, single-line: "Email", "Instagram", and "Directory". The studio name, "Ochre Ledger Studio" in semibold, sits immediately to the left of the bar as its own matching amber pill of the same 40px height, separated by a 13px gap; it is initially hidden (transparent, non-interactive) and only fades in once the page has scrolled, as described in the motion table. Clicking the studio name smoothly scrolls back to the top.

The "Email" item is not a mailto link: clicking it copies the studio email address to the clipboard. While hovering it, the native cursor is hidden over the item and replaced by a small dark-brown pill, 20px tall with 10px horizontal padding and fully rounded 10px ends, containing the 12px white word "Copy"; the pill follows the mouse position within the item. After a click the pill text changes to "Copied", and when the mouse leaves the item it resets to "Copy" after a short delay. The "Instagram" and "Directory" items are plain external links (point them at `.example` addresses) whose opacity drops to 0.6 on hover.

Once the visitor scrolls more than about 20px, the whole toolbar assembly slides horizontally so it sits centred at the top of the viewport, and the studio-name pill fades in beside it; scrolling back to the top returns it to the right edge and hides the name again. The slide and fade timings are in the motion table.

## §3 Introduction block

Below the toolbar zone, the page opens with a sticky introduction block: full width, top-sticky, with 24px of padding above and a generous 150px below, so the text stays pinned while the first rows of the grid begin to slide over it. The text column is narrow — about 30% of the content width on desktop, inset by the standard page margin of 24px each side — and contains exactly two short paragraphs in dark brown on the off-white background. The first introduces the studio in two or three plain sentences: an independent digital studio specialising in considered design and bespoke development, an all-senior team of six, delivering high-end web projects for brands and design agencies around the world. The second paragraph invites email contact for credentials, shows a fictional email address as an underlined inline link (for example `mara@ochre-ledger.example`), and ends with a line stating that the full website is coming soon. No heading, no eyebrow label, no button. As the visitor scrolls the first hundred pixels or so, the introduction fades out proportionally with scroll position until it is fully transparent; this fade is scroll-linked, not timed.

## §4 Work grid

The main body is a single dense grid of project tiles with almost no gutter: five equal columns on wide desktop with a hairline gap of about 0.2vw, so the tiles form a near-continuous wall of media from edge to edge of the content width. The grid holds a large index of projects — build at least 60 tiles, ideally around 87, to reproduce the sense of a long ledger; each tile is a media placeholder box with a fixed aspect ratio of roughly 16:9 (height about 55.5% of width), filled edge to edge, no border, no radius, no caption on desktop, and no hover zoom or overlay. Vary the placeholder tones and labels so the wall feels like a mix of website screenshots, photography, and short looping clips; a majority of tiles should be labelled as looping video placeholders and the rest as still image placeholders, matching the observed mix. Each tile starts covered by a dark-brown `#322a26` loading overlay at near-full opacity with a small centred mark; when its media is considered loaded the overlay fades away and the media sharpens from a heavy 10px blur to none. In a static build you may simulate this on load with a short stagger, using the measured overlay fade in the motion table; the blur-to-sharp change itself has no measured duration, so keep it tied to the overlay fade rather than inventing a separate timing.

Tiles are not links and do not open anything. Their only interactive role is feeding the bottom label bar described next: hovering a tile updates which client and project names are shown there.

## §5 Bottom project-info bar

Fixed to the bottom-left of the viewport, 24px from the bottom and left edges, is a second amber bar matching the toolbar: 40px tall, 4px radius, same soft shadow, overflow hidden. Inside are two side-by-side sections separated by a hairline dark-brown divider, each 40px tall with 13px horizontal padding. The left section is a vertical track listing every client name; the right section is a vertical track listing every project title, in the same order as the grid, each entry 40px tall and vertically centred. At rest both tracks show their first entry. When the visitor hovers a grid tile, both tracks translate vertically so the hovered tile's client and project entries align in the bar, sliding with the measured 250ms transition in the motion table; when the mouse leaves the tile, both tracks slide back to the first entry. The bar is a label readout only — it is not clickable and contains no links. On narrow screens the bar is hidden entirely and each tile instead carries its own caption, as described under Responsive.

## §6 Page frame and spacing

The content column is inset 24px from each viewport edge on desktop. The page ends after the grid with a deep bottom padding of about 90px (much deeper, around 45vh, on small screens where tiles stack), so the last row can scroll clear of the fixed bottom bar. There is no footer. The overall page fade-in on load — the whole content wrapper starts transparent and fades to full opacity shortly after load — is specified in the motion table. Scrollbar and selection styling are left at browser defaults; do not add custom cursors anywhere except the hidden-cursor state over the Email item.

## §8A Motion Table

Measured rows only. Durations and easings below come from the site's own stylesheets and scripts; anything not measured is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load (short delay after ready) | Whole content wrapper | Opacity 0 to 1 fade-in | 500ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Media loaded | Tile loading overlay | Opacity fade out to hidden | 600ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover on/off | Toolbar link items (Instagram, Directory) | Opacity to 0.6 and back | 250ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover on/off | Copy pill over Email item | Opacity to 0.95 and back | 200ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Scroll past ~20px / back to top | Fixed toolbar | Slides from top-right to top-centre and back (transform and right) | 300ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Scroll past ~20px / back to top | Studio-name pill beside toolbar | Opacity fade in (delayed) and out | 350ms with 150ms delay | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover on/off a grid tile | Bottom bar client and project tracks | Vertical translate to the hovered entry and back | 250ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Click studio name | Page scroll | Animated scroll to top | 550ms | easeInOutCubic |
| Scroll (first ~100px) | Introduction block | Opacity decreases proportionally with scroll position | not recorded (scroll-linked, no timed duration) | not recorded |
| Mouse move over Email item | Copy pill | Follows cursor position within the item | not recorded (direct tracking) | not recorded |
| Media loaded | Tile media | Blur 10px to none | not recorded | not recorded |
| Click Email item, then mouse leave | Copy pill label | "Copy" to "Copied", resets after a 300ms delay on leave | not recorded (label swap; 300ms reset delay) | not recorded |

No keyframe animations exist on the page; all motion is transitions, the one scripted scroll, and scroll-linked opacity. Do not add any looping or entrance animations beyond the table.

## Responsive

Measured breakpoints step the grid down as the viewport narrows: five columns on wide desktop, then four, three, and two columns at successively narrower widths (breakpoints in the 1760px, 1240px, and 768px region), with the hairline gap growing slightly at each step (about 0.2vw, 0.3vw, 0.4vw, 0.5vw). At phone widths the layout changes character: the grid becomes a single column with no gap, each tile becomes sticky at the top of the viewport with large top padding (about 100px plus 5vh) so tiles stack and cover one another as you scroll, and each tile gains a visible caption under its media — client name left, project title and its index number (for example "14/87") right — on the off-white background. The bottom project-info bar and the introduction block are hidden on small screens, the toolbar menu is hidden leaving only the studio name at the top-left, and spacing switches to viewport-relative units (page inset about 4.8vw, toolbar height about 10.7vw). Exact behaviour between the measured breakpoints, and on tablet sizes specifically, was not separately verified; interpolate the column steps sensibly and keep the phone stacking treatment for narrow portrait widths. The copy-pill interaction is pointer-only and simply does not appear on touch devices; tapping Email should still copy the address.

## What does not exist

No hero section or headline. No services, about, team, or contact sections. No project detail pages, case-study modals, or tile links. No footer. No search, filtering, sorting, or category navigation over the grid. No testimonials, logos strip, statistics, awards, or pricing. No newsletter form, contact form, or booking widget. No cookie or consent banner. No dark mode toggle. No preloader screen beyond the per-tile loading overlays. No social feed embeds. If a component is not described in this specification, do not invent it.

## Build

Build a single page: fixed toolbar with studio-name pill and three menu items; sticky introduction block with two paragraphs; a grid of at least 60 (ideally about 87) fictional project tiles with placeholder media, loading overlays, and hover wiring to the bottom label bar; the fixed bottom client/project track bar; and the small script behaviours — copy-email with cursor-following pill, toolbar centre-slide and name fade past 20px of scroll, scroll-linked introduction fade, tile hover track translation, and click-name scroll-to-top. Use only the measured palette and the single grotesque typeface character described above. All names, projects, and addresses are fictional, with `.example` used for every email and link.

## Verify

Check that: the page background is the measured off-white and text the measured dark brown, with amber appearing only on the two floating bars and the name pill; the toolbar starts top-right with the name hidden, centres itself and reveals the name after scrolling, and returns at the top; hovering Email hides the cursor and shows the dark "Copy" pill tracking the mouse, clicking copies the address and flips the label to "Copied"; the introduction fades out over the first stretch of scrolling while remaining sticky; the grid shows five columns with hairline gaps on desktop and steps down through four, three, and two before becoming a single sticky stacking column with captions on phones; hovering any tile slides the bottom bar's client and project tracks to that tile's entries in 250ms and leaving returns them; tile overlays fade in 600ms as media "loads"; the load fade-in runs 500ms; and no banner, footer, form, or extra section appears anywhere. Confirm every animation on the page appears in the motion table with its measured duration and easing, and that nothing else moves.
