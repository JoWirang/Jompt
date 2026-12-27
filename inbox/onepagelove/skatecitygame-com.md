---
title: Boardline Drift — Two Editions of One Endless Ride
sourceUrl: https://skatecitygame.com/
siteType: Games & Sports
author: agot
tags: rider landing, edition picker, dark minimal, banner cards, hover scale
---
# Boardline Drift — Two Editions of One Endless Ride

## Role
You are a senior front-end engineer building a single, very small marketing page for a fictional side-scrolling riding title. You write semantic HTML and one embedded stylesheet. No JavaScript framework, no build step, no animation library: the whole page is a black column holding two large photographic banner links and a quiet footer. Your craft shows in restraint — exact spacing, exact type sizes, one measured hover movement, and placeholder artwork that is clearly labelled instead of borrowed imagery.

## Goal
Recreate the reference page's structure, rhythm, palette, typography, and single motion behaviour as closely as possible while every brand name, place name, studio name, and sentence is fictional. The fictional title is Boardline Drift, a calm endless rider about rolling through illustrated streets at golden hour. The page offers exactly two editions: a single-neighbourhood edition and a worldwide edition. A visitor should understand the choice in under five seconds: two stacked banners, one headline inside each banner, two small studio marks in the footer, and one line of small print. Nothing else competes for attention. The page must feel like a poster pinned to a black wall — generous darkness around two bright rectangles.

## Rules
- One page only. The two banner links point at example addresses, https://boardline.example/harbour-edition and https://boardline.example/world-edition, and never navigate to a real store or a real title.
- Every photograph and logo is a labelled placeholder box: a flat tinted rectangle with a centred caption such as "Placeholder — key art, rider crossing a harbour bridge at dusk". No external image URLs, no stock photography, no screenshots from any real title, no real studio logos.
- Copy is fictional and written for Boardline Drift. Do not reuse sentences, edition names, or place names from any real product. There are no prices anywhere on this page; if a price is ever added it must be written in words, never with currency symbols.
- The one motion value in the motion table is a measured value. Implement it exactly: do not round 300ms to 250ms, do not swap the default ease for a custom curve, and do not add entrance animations the reference does not have.
- Respect prefers-reduced-motion: the banner hover scale collapses to an instant state change or is removed entirely, and nothing on the page moves on load.
- No analytics, no trackers, no embedded video, no canvas, no third-party embeds of any kind.
- The page must work completely with JavaScript disabled, because it contains no JavaScript at all. Both banners are plain anchor elements wrapping a heading.

# Replica Specification

## §1 Palette and type
Palette. The reference stylesheet declares colours as keywords and translucent white/black rather than hex values; the hex equivalents below are the exact values those keywords resolve to, and they are the values to match:
- --black: #000000 (page background, declared as the keyword black)
- --white: #FFFFFF (body text and banner headlines, declared as the keyword white)
- --grey: #808080 (the small-print credit line, declared as the keyword grey)
- --banner-border: rgba(255, 255, 255, 0.2) (1px banner outline, a translucent white hairline over the artwork)
- --headline-shadow: rgba(0, 0, 0, 0.5) (banner headline text shadow, offset 2px right and 2px down, blur 5px)
There is no accent colour. The only saturated colour on the page comes from the banner artwork itself, which in this replica is a tinted placeholder: use a deep dusk gradient from #1B2A4A to #E8833A for the harbour edition placeholder and from #123332 to #D9A441 for the world edition placeholder, each with its centred caption in white at 13px. These two gradients are replica art direction for the placeholders, not measured brand colours, and they must stay muted enough that the white headline and its shadow remain readable at the bottom of each banner.

Typography: one family stack for everything — "Lato", "Helvetica Neue", Helvetica, Arial, sans-serif. Do not load a web font; if Lato is unavailable locally the stack falls through to Helvetica or Arial, which is what the reference does on most machines. Sizes:
- Banner headline (h2): no explicit desktop size is declared, so it renders at the browser default heading size of 24px (1.5em against a 16px root), weight 700, colour #FFFFFF, centred, with the 2px 2px 5px rgba(0, 0, 0, 0.5) text shadow. At viewport widths of 768px and below it steps down to 1.2em, which is 19.2px at a 16px root.
- Small print (credit line): 8pt, which is 10.67px, colour #808080, centred, margin-top 32px (2em).
- Body text: 16px default, colour #FFFFFF on #000000. There is no other body copy on the page.
Line-height is the browser default everywhere; do not add a custom line-height, because the headline sits in a fixed-height banner and extra leading would shift its baseline.

Layout constants: content column max-width 800px, centred with automatic left and right margins; column is a vertical flex stack with a 20px gap between the two banners; container margin-top 16px (1em); container side padding 16px (1em) left and right, so on a 390px phone each banner is 358px wide. The footer shares the same 800px max-width, the same 16px side padding, margin-top 32px (2em), and margin-bottom 32px (2em). A universal reset removes all default margins and padding and sets box-sizing: border-box on every element. There are no other layout primitives on the page: no grid, no sidebar, no header, no navigation.

## §2 Page shell
The document is a single HTML file: a head with charset, viewport meta (width=device-width, initial-scale=1.0), the title "Boardline Drift", and one embedded style block; a body containing one container div and one footer. The body and html elements share the black background #000000, white text #FFFFFF, and the Lato stack. There is no header, no logo at the top, no hero text above the banners, and no scroll cue. On a desktop viewport of 1920 by 1000 the two banners and the footer occupy roughly the top 980px, so the page barely scrolls; the black background simply continues below the footer. Do not vertically centre the column — the reference anchors it 16px from the top of the viewport, and that top-anchored poster feel is part of the design.

## §3 First banner — harbour edition
The first element is an anchor wrapping a banner div. The anchor has text-decoration: none and points to https://boardline.example/harbour-edition. The banner div is width 100% of the column (800px on desktop, capped by max-width 800px), height exactly 400px, border-radius 10px, border 1px solid rgba(255, 255, 255, 0.2), background-size cover, background-position centre, background-repeat no-repeat, text-align centre, and padding-top 350px, which pushes the headline down so it sits about 30px above the banner's bottom edge. Inside, one h2 headline in fictional copy: "Your quietest ride. One harbour, end to end." The placeholder artwork caption, centred in the upper half of the banner, reads "Placeholder — key art, rider crossing a harbour bridge at dusk". The caption is part of the placeholder treatment only; it must not push the headline out of position, so position it absolutely at 45% of the banner height or render it as a background-layer label behind the headline flow.

## §4 Second banner — world edition
The second anchor and banner repeat the first banner's geometry exactly: same 400px height, same 10px radius, same translucent border, same 350px top padding, same centred white 24px headline with the same shadow. Only the artwork and the sentence change. The anchor points to https://boardline.example/world-edition. The headline reads: "Your quietest ride. Every coastline on Earth." The placeholder caption reads "Placeholder — key art, rider rolling past lighthouse towns at dawn". The 20px flex gap between the two banners is the only separation; there is no divider, label, badge, or "new" ribbon on either banner. Both banners are the same size and the same visual weight — the page presents a choice between two editions, not a featured product and a lesser one, so do not enlarge, outline, or badge either banner.

## §5 Footer — studio marks and small print
The footer is centred text inside the same 800px column. It holds two studio mark links side by side, each an inline-block anchor with 10px left and right margins and text-decoration: none, pointing at https://lanternworks.example/studio and https://papercrane.example/studio. Each mark is a labelled placeholder box 40px tall and 40px wide (the reference constrains logo images to height 40px with width and height attributes of 40), captioned in 9px grey text "Studio mark A" and "Studio mark B" respectively, or drawn as simple geometric placeholder glyphs — a lantern diamond and a folded-crane triangle — in white outline on black. Under the marks, the credit line paragraph: margin-top 32px (2em), font-size 8pt (10.67px), colour #808080, centred, fictional wording such as "Boardline Drift is a fictional title by Lanternworks and Papercrane. All edition names, places, and artwork on this page are invented for demonstration." Keep it to one or two lines at desktop width; at 390px it wraps to three or four lines, which is acceptable and matches the reference behaviour.

## §6 Interaction states
There is exactly one interactive behaviour: hovering a banner scales it from scale(1) to scale(1.02). The transition is declared on the banner as transition: transform 0.3s, with no timing function written, so the browser default ease applies. The scale is centred on the banner's own centre (the default transform-origin), so a hovered 800px banner grows to 816px wide and 408px tall, overlapping the 20px gap by 4px on each side without pushing its neighbour, because transforms do not affect layout. Moving the pointer off the banner reverses the same transition back to scale(1) over 300ms. There is no hover change to the headline, border, shadow, or artwork; no cursor change is declared, so the anchor's default pointer cursor applies; there is no active or pressed state; and there is no focus style declared in the reference — for accessibility, add a focus-visible outline of 2px solid #FFFFFF with a 4px offset on both banner anchors and both footer links, and note in a code comment that this outline is an accessibility addition, not a measured reference behaviour. Keyboard focus must not trigger the scale, so the page does not shift while tabbing.

## §7 Loading and empty states
The page has no loading state, no spinner, no skeleton, and no entrance animation: the banners and headlines are fully visible on first paint. Because the artwork is a placeholder gradient rather than a fetched image, there is no image-loading flash to manage. If the placeholder gradient is ever replaced with a real background image in a future variant, the banner must keep its black #000000 fallback background so the white headline never sits on an unstyled white page. There is no error state, no offline message, and no consent banner.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. This page contains no JavaScript, so there are no JS-measured rows. Capture disclosure: a standard load-and-scroll browser capture of the reference page recorded 0 animation events, which is correct — nothing moves on load or on scroll. A second capture variant that moved a real pointer onto and off each banner (hover-interact variant) recorded 19 genuine Animation-domain events, all of them the banner transform transition: 13 full transitions at 300ms with the default ease, plus 6 interrupted reversal transitions whose shortened durations (about 11.5ms and about 66.3ms) are the browser's standard reversal shortening when the pointer leaves mid-transition. No loader, spinner, skeleton, consent, or challenge artefacts were present or counted. The declared CSS value (transform 0.3s, timing function not stated) and the rendered value (300ms, ease) agree exactly; the browser resolves the unstated timing function to ease, and that rendered easing is the one to implement. Library: none. Free alternative: none needed — a single CSS transition is the whole motion system. Reduced-motion fallback for every row: the scale change applies instantly with no transition, or the scale is removed entirely so banners never move.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Either banner, pointer enters | transform scale(1) → scale(1.02), origin at banner centre | 300ms, delay 0ms, no stagger | ease (rendered; declared as unstated default) | CDP-rendered, 13 full events |
| 2 | Either banner, pointer leaves after the grow completes | transform scale(1.02) → scale(1) | 300ms, delay 0ms | ease | CDP-rendered |
| 3 | Either banner, pointer leaves mid-grow | transform reverses from its current interpolated scale toward scale(1) | shortened by the browser, observed about 11.5ms and about 66.3ms depending on how far the grow had progressed | ease | CDP-rendered, 6 interrupted events |
| 4 | Page load | no property changes; banners, headlines, and footer paint in final state | 0ms | not applicable | CDP-rendered, 0 events on load and scroll |
| 5 | Scroll | no parallax, no reveal, no header change at any scroll depth | 0ms | not applicable | CDP-rendered, 0 events while scrolling |
| 6 | Banner headline, border, shadow on hover | no change; only the banner transform moves | 0ms | not applicable | CSS-measured, single transition declaration |
| 7 | Footer studio marks, hover and focus | no scale, no colour change; focus-visible outline appears instantly (accessibility addition) | 0ms | not applicable | CSS-measured, no transition declared |
| 8 | Touch tap on a banner (no hover) | anchor activates immediately; no scale is applied before navigation | 0ms | not applicable | CSS-measured, hover-only rule |

Scroll behaviour summary: the page is a normal document with a native scrollbar; nothing is pinned, nothing scrubs, nothing reveals. The only scroll-related fact is geometric — at 1920 by 1000 the content ends near the bottom of the first viewport, and on a 390 by 844 phone the document is about 941px tall, so a short scroll reveals the footer.

## Responsive
One breakpoint is declared in the reference stylesheet: max-width 768px. Mobile figures below come from a captured 390 by 844 viewport pass, labelled as captured, plus the declared media query.
- At 768px and below: the banner headline steps from 24px to 1.2em (19.2px at a 16px root). Nothing else changes — banner height stays 400px, top padding stays 350px, gap stays 20px, side padding stays 16px.
- Captured at 390 by 844: inner width 390px, document scroll width 390px, so there is no horizontal overflow; document height about 941px; each banner is 358px wide (390px minus 16px padding on each side) and 400px tall; the two banners plus the 20px gap plus the 16px top margin occupy 836px, and the footer follows below the fold.
- The hover scale is a pointer-only behaviour. On touch devices a tap follows the link immediately; do not add a tap-to-scale preview, a long-press state, or a sticky hover that leaves a banner enlarged after navigation returns.
- Headline wrapping: at 358px banner width, each fictional headline fits on two lines at 19.2px. Keep headlines under about 45 characters so they never wrap to three lines and collide with the placeholder caption; if a headline wraps to two lines, the second line may sit closer than 30px to the bottom edge, which matches the reference's fixed 350px top padding behaviour and is acceptable.
- The credit line at 10.67px wraps freely; keep its line length natural and do not justify it.
- Tap targets: each banner is a full-width 400px tall target, far above the 44px minimum; the footer marks are 40px tall with 10px side margins, close enough to the minimum that they must not shrink further on small screens.

## What does not exist
- No header, navigation, menu, search, account, store, price, platform badge, rating, review quote, trailer, screenshot gallery, newsletter form, or social link.
- No JavaScript at all: no framework, no analytics, no tag manager, no consent banner, no chat widget.
- No video element and no canvas element anywhere in the reference markup; the banners are background-image rectangles, replaced here by labelled placeholder gradients.
- No entrance animation, scroll animation, parallax, marquee, carousel, accordion, modal, tooltip, or toast.
- No dark/light theme toggle; the page is always black #000000 with white #FFFFFF text.
- No real title artwork, real studio logos, real edition names, or real place names: placeholders and fictional copy only.
- No third page or subpage is part of this replica; the two banner links are inert example addresses.

## Build
One HTML file with an embedded style block is the entire build. Structure: a container div holding two anchor elements, each wrapping a banner div with an h2 inside; then a footer holding two mark anchors and one credit paragraph. Use the exact class names container, banner, harbour-banner, world-banner, company-logo, and creditline (an id) so the stylesheet reads like the reference. Declare the universal reset first, then body/html colours and font stack, then container, banner, banner headline, the 768px media query, the two banner artwork classes, the hover rule, the anchor reset, and the footer rules, in that order. The single transition declaration lives on the banner class: transition: transform 0.3s. The hover rule is one declaration: transform: scale(1.02). Placeholder artwork: each banner class sets a two-stop linear gradient (harbour #1B2A4A to #E8833A at 160 degrees; world #123332 to #D9A441 at 160 degrees) plus background-size cover and background-position centre so the geometry matches a photographic banner, and a centred caption element positioned absolutely so it cannot disturb the 350px headline padding. Add the prefers-reduced-motion media query setting transition: none on the banner, and the focus-visible outlines described in §6. Set the html lang attribute to en, include the viewport meta, and give each banner anchor an aria-label naming its edition, for example "Boardline Drift, harbour edition". The placeholder captions get role img with an aria-label repeating the caption text. No script tag is permitted in the file.

## Verify
- Load at 1920 by 1000: black page, two 800px by 400px banners centred with a 20px gap, first banner top edge 16px from the viewport top, headlines white and centred about 30px above each banner's bottom edge, footer marks and grey credit line below, no animation on load.
- Hover the first banner: it grows smoothly to scale 1.02 over 300ms with the default ease, overlapping the gap slightly, neighbour unmoved; move the pointer away and it shrinks back over 300ms; flick the pointer across a banner edge and confirm the reversal shortens instead of restarting a full 300ms.
- Hover the footer marks and the headlines: nothing scales, nothing changes colour.
- Resize to 768px wide and below: headlines step down to 19.2px; banner height and spacing unchanged.
- Resize to 390 by 844: banners 358px wide, no horizontal scrollbar, document about 941px tall, footer reachable with a short scroll, credit line wrapped and centred.
- Enable reduced motion in the operating system or devtools: hovering a banner produces no animated growth.
- Tab through the page with a keyboard: focus order is first banner, second banner, two footer marks; each shows a 2px white outline offset by 4px; no banner scales on focus.
- Disable JavaScript and reload: the page is identical, because it ships no JavaScript.
- Check the palette with a colour picker: background exactly #000000, headline text exactly #FFFFFF, credit line exactly #808080, banner border a translucent white hairline.
- Confirm no currency symbols anywhere, no external image or script URLs, and every link ends at an example address.
