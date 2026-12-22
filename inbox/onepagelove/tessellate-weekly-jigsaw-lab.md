---
title: Tessellate Weekly — Generative Jigsaw Lab
sourceUrl: https://abstractpuzzl.es/
siteType: Portfolio
author: tole
tags: generative art, jigsaw, portfolio, minimal, one page
---

# Tessellate Weekly — Generative Jigsaw Lab

## Role
You are a front-end developer building a faithful one-page replica of a minimal generative-art portfolio homepage. Work from this specification only; do not visit or copy the reference site, its artwork, or its copy. Every name, person, and sentence below is fictional and must be used as written (or kept equivalent in spirit), never replaced with real-world brands.

## Goal
Build a single, quiet, text-first homepage for "Tessellate Weekly", a fictional year-long experiment by fictional maker Mara Ellison: one new browser-generated jigsaw design every week, laser-cut, solved, and critiqued. The page must feel like a printed studio note pinned above a workbench — warm off-white paper, one soft violet accent, oversized plain sans-serif type, generous empty space, and artwork presented in plain black-matted frames. The whole experience is: read the two-sentence premise, tap one outlined call-to-action about the latest piece, look at a large photograph of the solved puzzle beside its cut-line diagram, then browse three variation previews you can shuffle. Nothing else. No shop, no newsletter form, no hero video, no carousel.

## Rules
- One page only. Header, premise, latest-piece grid, variation previews, footer. No extra sections, no testimonials, no pricing, no FAQ.
- Fictional content only: the project is Tessellate Weekly, the maker is Mara Ellison, contact links use `.example` addresses only (for example `hello@tessellate-weekly.example` and `https://tessellate-weekly.example/archive`). Never use a real domain, real social handle, or real person's name.
- Media are labelled placeholder boxes, not stock photos and not generated artwork passed off as the original: each frame contains a centred label such as "Placeholder — solved puzzle photograph, 16:9" or "Placeholder — cut-line diagram, square" on the specified matte colour, with the aspect ratio held by padding so layout never shifts while loading.
- No cookie banner, consent bar, pop-up, modal, toast, or newsletter overlay of any kind.
- No gradients as decoration, no drop shadows except the specified button halo, no rounded cards, no pill buttons. Corners are square except the call-to-action's slight rounding.
- Motion is limited to the small transitions in the motion table. No scroll-jacking, no parallax, no entrance choreography, no auto-playing anything.
- Type is a plain grotesque sans-serif system stack; do not load a display or serif webfont. Hierarchy comes from size and space, not weight or colour.
- The accent colour is used sparingly: link underlines, the call-to-action border, the footer rule, focus outlines, and hover states. Body text stays near-black on warm paper.
- Keep the page fully usable with keyboard only, with a visible accent focus outline, and respect reduced-motion preferences by removing the transitions.
- Do not invent features the specification does not mention: no search, no filter, no sort, no account, no cart, no comments, no share buttons beyond the four footer social icons.

## Replica Specification
Overall canvas: warm off-white paper background `#fffcf9`, ink text `#242733`, one soft violet accent `#a890f0`, near-black `#111` reserved for artwork mattes, pale cream `#fffdd3` used only as the text-selection background, and mid greys `#777` / `#555` for the small shuffle icon at rest and on hover. Those seven measured colours are the complete palette; do not add an eighth.

Layout shell: a centred column, minimum height of the viewport, horizontal padding of 2em, maximum width of `calc(250px + 70%)` of the viewport, laid out as a vertical flex column so the footer is pushed to the bottom on short pages. Base font size scales fluidly with `clamp(16px, 32px, 1.5vw)` on the shell, so on a wide desktop the whole page — type, gaps, button padding — grows together because nearly every measurement is in `em`. Line height 1.5 for body copy, 1.4 for the large premise, 1.0 for the header row.

The page reads top to bottom in five beats: (1) header row with the project name left and a single "Archive" link right; (2) a two-paragraph premise in large type, capped at `calc(300px + 50%)` wide; (3) a three-column grid holding the outlined call-to-action, a square cut-line diagram, and a wide 16:9 photograph; (4) a heading inviting the visitor to generate variations, followed by three square variation cards in a row, each with a caption line and a shuffle button; (5) a footer with four social icons, right-aligned, sitting above a thick accent rule.

## §1 Palette and type
Palette (measured, complete):
- Paper: `#fffcf9` — page background, and the background of the square diagram frame.
- Ink: `#242733` — all body and heading text.
- Accent violet: `#a890f0` — link underline colour, call-to-action border, footer bottom rule, focus outline, footer link hover colour, and the translucent button halo on hover/focus/active.
- Matte black: `#111` — background behind every artwork placeholder (the photograph frame and the three variation cards, where it shows as a 10% matte border around the square art).
- Selection cream: `#fffdd3` — background of selected text only.
- Icon grey: `#777` — shuffle icon at rest.
- Icon grey dark: `#555` — shuffle icon on hover.

Type: a plain grotesque sans-serif in the Helvetica/Arial character family — neutral, slightly tight, no distinctive letterforms — set at a 16px base with 1.5 line height, scaled up by the shell's fluid `clamp(16px, 32px, 1.5vw)`. Weights are almost entirely regular (400); the single exception is the call-to-action label at semibold (600), uppercase. The header wordmark and the "Archive" link are 1.5em at line-height 1. The premise paragraphs are 1.5em at line-height 1.4. The variation heading is regular weight at shell size with 1em vertical margin — deliberately no bigger than body text, so it reads as a caption, not a headline. Card captions are `max(14px, 0.75em)`. Links inherit ink colour, are underlined with the accent colour, and use a 0.05em underline offset; header and footer links have no underline. Letter-spacing is normal everywhere except the tiny variant caption, which is tightened by -0.1ch and fades out at its right edge behind a short paper-coloured gradient mask so an over-long seed string clips gracefully instead of wrapping.

## §2 Header
A flex row, space-between, top-aligned, gap 1em, margin 1.333em above and below, font size 1.5em, line height 1. Left: the wordmark "Tessellate Weekly" as the page's single top-level heading, minimum height 2em so the row keeps its rhythm, the text itself a link to the homepage with no underline. Right: a nav containing exactly one link, "Archive", no underline, same size as the wordmark. There is no logo image, no menu button, no search icon, and no sticky behaviour — the header scrolls away with the page. On narrow screens the two items simply stay on one row; the wordmark may wrap to two lines inside its 2em minimum height while "Archive" stays pinned to the right.

## §3 Premise
Directly under the header, an aside block at 1.5em, line height 1.4, maximum width `calc(300px + 50%)`, bottom margin 1em, containing two paragraphs separated by 0.5em. Fictional copy to use: paragraph one — "Tessellate Weekly is a Mara Ellison project, exploring generative art through the medium of jigsaw design." with "Mara Ellison" as an accent-underlined link to `https://mara-ellison.example`. Paragraph two — "Each week for a year I wrote a new generative jigsaw program in the browser and laser cut one of the variations to solve and critique." Nothing else in this block: no byline date, no avatar, no pull-quote, no read-more link. The large type and short measure are the entire visual statement; keep the right half of the row empty on desktop.

## §4 Latest piece grid
On viewports at least 800px wide this is a grid: three columns in a 2fr / 1fr / 1fr ratio, column gap 3em, row gap 1em, top margin 3em. Placement: the call-to-action occupies row 1, column 1; the wide photograph occupies row 2, columns 1–2; the square cut-line diagram occupies rows 1–2, columns 3–4 (the right-hand pair of tracks), vertically spanning both rows, pulled up with a -2em vertical margin so it optically aligns with the button row. Below 800px the grid collapses to normal block flow and the square diagram is hidden entirely (display: none) — mobile visitors see the button, then the photograph, full width.

Call-to-action: a full-width outlined button-link reading "Read about the latest puzzle", centred text, uppercase, semibold, padding 0.75em, border 0.2em solid accent, border radius 0.2em, transparent background, no underline, minimum height filling its grid cell (flex, centred both axes). Its only feedback is a soft accent halo: on hover a 0.4em spread ring at 5% accent opacity, on focus the same ring at 10%, on active the ring collapses to zero spread at 30% opacity, giving a pressed feel. The transition is box-shadow only, 100ms, linear.

Photograph frame: a link wrapping a figure with a 56.25% bottom padding (16:9), matte black background, overflow hidden. Inside, the labelled placeholder "Placeholder — solved puzzle photograph, 16:9" in translucent white on the black matte. The whole frame is clickable to the latest piece page (`https://tessellate-weekly.example/latest`). No caption under the photograph, no border, no shadow, no hover zoom.

Cut-line diagram frame: a square figure (100% bottom padding) with paper background and ink text, holding the placeholder "Placeholder — cut-line diagram, square". It is not a link. It exists to show the puzzle's cut paths as line art beside the photograph; keep it visually quiet — thin ink lines on paper, no fill colours. Hidden below 800px as specified above.

## §5 Variation previews
Heading: "Generate variations of this design in the explorer" at regular weight, shell font size, 1em vertical margin, with "the explorer" as an accent-underlined link to `https://tessellate-weekly.example/explorer`. The word "explorer" is the name of the fictional in-browser generator; do not build the generator itself — the link is a placeholder destination.

Card row: a three-column grid, gap 1em, maximum width `calc(400px + 30%)`. Exactly three cards, always three across (the row does not collapse to one column on mobile; cards simply shrink). Each card: a link with 10% padding on matte black, containing a square placeholder frame labelled "Placeholder — generated variation, square"; below it a caption row (flex, gap 0.5em, caption flexes to fill, actions fixed) holding a one-line variant seed caption — a tiny asterisk-like seed icon (0.6em, stroked, transparent fill) followed by a short fictional seed string such as "seed-0417 / spiral-drift" — and a shuffle button at the right.

Shuffle button: a bare icon button, padding 0.5em with -0.5em margin so the tap target grows without shifting layout, icon 1rem square, grey `#777` at rest. On hover the icon darkens to `#555` and rotates 45 degrees; on active it nudges down by half a pixel. Clicking it swaps that card's placeholder label/seed to a new fictional variation (for example cycling seed strings) — a local state change only, no network request, no page reload. Give it an accessible label "Shuffle variation". The caption seed string never wraps: single line, hidden overflow, right-edge fade mask as described in §1.

## §6 Footer
A flex row, right-aligned, wrapping allowed, gap 1em vertical / 3em horizontal, top margin 3em, bottom padding 1em, and a 0.2em solid accent bottom border — the rule sits under the footer content, like a baseline the page ends on. Inside: a social nav, flex row, gap 2em, with four icon links each 2em wide, icons filled with current colour: Instagram, YouTube, Twitter/X, and GitHub glyphs (draw simple inline SVG paths; label each with an aria-label such as "Instagram"). Links point to `https://instagram.example/tessellate-weekly`, `https://youtube.example/tessellate-weekly`, `https://twitter.example/tessellate-weekly`, and `https://github.example/tessellate-weekly`. On hover or focus-visible, footer links turn accent violet. There is no copyright line, no footer nav columns, no back-to-top link, and no email address displayed; if a contact is needed it lives only in the premise link. The footer is the last element; the accent rule is the final visual mark on the page.

## §8A Motion Table
All durations below are measured values reconciled from rendered capture first, then the page's own styles; anything not observed is marked not recorded. There is no entrance choreography, no scroll-triggered reveal, and no looping decorative animation on this page — motion exists only as small state feedback.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus / active | Call-to-action button | Accent halo ring (box-shadow spread 0.4em at 5% opacity on hover, 10% on focus, collapsing to 0 spread at 30% on active) | 100ms | linear | Rendered capture, both viewports; matches measured style |
| Hover | Shuffle icon button | Icon rotates 45 degrees and darkens from grey to darker grey | 200ms | ease | Rendered capture on desktop; measured style on mobile (hover not applicable to touch) |
| Image load complete | Artwork photograph and variation images | Image fades in (opacity) inside its matte frame | 100ms | linear | Rendered capture, both viewports |
| Hover | Footer social links | Icon colour changes to accent violet | not recorded (no transition measured — instant change) | not recorded | Measured style only |
| Hover / focus | Text links | Accent underline already present; no movement | not recorded | not recorded | Measured style only |
| Click | Shuffle icon button | Card seed caption and placeholder swap to a new variation; icon nudges down 0.5px while pressed | not recorded for the swap (instant state change); press nudge has no measured transition | not recorded | Measured style; swap timing not recorded |
| Scroll | Whole page | No parallax, reveal, pinning, or progress indicator | not recorded — none exists | not recorded | Rendered capture: no scroll-triggered animation started |

Excluded from this table: the small circular loading spinner inside each artwork frame while its image loads (a 1000ms linear infinite rotation with a 200ms linear opacity fade) — that is a loading indicator, not page motion, and must not be rebuilt as decoration; placeholder frames may show a plain label instead. With reduced-motion preference, remove the button, shuffle, and image-fade transitions entirely.

## Responsive
One measured breakpoint: 800px. At or above 800px, the latest-piece area is the 2fr/1fr/1fr grid with the square diagram visible spanning both rows on the right. Below 800px, that area becomes stacked block flow (button, then 16:9 photograph) and the square diagram is removed from display entirely. Everything else adapts fluidly rather than by breakpoint: the shell font size follows `clamp(16px, 32px, 1.5vw)`, the shell width is `calc(250px + 70%)` with 2em side padding, the premise measure is `calc(300px + 50%)`, the card row caps at `calc(400px + 30%)` and stays three-across at every width, and the footer wraps if needed. Honest limits: only the 800px breakpoint and these fluid formulas were measured; behaviour at very small widths (under ~360px), landscape phones, and print styles was not verified and should be kept simple — allow the header wordmark to wrap, keep tap targets at least the shuffle button's padded size, and never let the three-card row overflow horizontally (body overflow-x is hidden as a guard). No separate mobile menu exists at any width.

## What does not exist
No cookie or consent banner. No modal, pop-up, toast, or overlay. No newsletter signup, form, input, search, filter, sort, or pagination. No shop, price, cart, or checkout. No hero video, background animation, parallax, scroll-triggered reveal, or pinned section. No carousel or slider. No testimonials, logos row, stats band, FAQ, or team section. No comments, likes, or share counters. No dark mode toggle. No sticky header. No breadcrumbs. No loading screen beyond the small in-frame image placeholder state. The explorer/generator tool itself is not part of this page — only its heading link and three static variation previews with local shuffle buttons.

## Build
Build one static page (semantic HTML with a single stylesheet, or a small component framework if preferred — the result must match this specification either way). Structure: shell column > header (wordmark heading + Archive nav) > main (premise aside, latest-piece grid with call-to-action + diagram figure + photograph link, explorer heading, three-card variation grid) > footer (social nav). Use the exact palette, fluid shell sizing, 800px breakpoint, grid ratios, aspect-ratio paddings (100% square, 56.25% wide), and placeholder labels specified. Implement the shuffle buttons as local state swaps of each card's seed caption and placeholder label. Implement hover/focus/active states exactly as specified for the button halo, shuffle rotation, footer link colour, and accent focus outline (2px solid accent on focus-visible; no outline on plain focus). Selection colour cream. Reduced-motion media query removes transitions. All links use `.example` destinations; all copy is the fictional copy given here.

## Verify
Check, in order: (1) header shows wordmark left, single Archive link right, no other chrome; (2) premise is two large paragraphs, capped measure, maker name accent-underlined; (3) at 1440px wide the latest-piece grid is 2fr/1fr/1fr with button top-left, photograph bottom-left spanning two columns, square diagram spanning both rows on the right; (4) at 390px wide the diagram is absent, button and photograph stack full-width, and the three variation cards remain three-across without horizontal scrolling; (5) button halo appears on hover, strengthens on focus, collapses on active, each over 100ms linear; (6) shuffle icons rotate 45 degrees and darken on hover over 200ms ease, and clicking swaps only that card's seed; (7) footer icons right-aligned above the accent rule, turning violet on hover; (8) keyboard tab order is wordmark, Archive, maker link, call-to-action, photograph, explorer link, three cards with their shuffle buttons, four socials — with a visible accent outline throughout; (9) no banner, modal, form, or extra section exists; (10) every colour on the page is one of the seven palette values and every link uses a `.example` address.
