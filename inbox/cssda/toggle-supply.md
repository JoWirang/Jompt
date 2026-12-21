---
title: Switchyard
sourceUrl: https://toggle.supply/
siteType: Tech & SaaS
author: agot
tags: component-library, dark-ui, filter-grid, video-cards, monospace
---

# Switchyard

## Role

You are a senior front-end engineer building Switchyard, a fictional dark-mode gallery of hand-coded interface components, animations, and interactions for modern web development. You work with semantic HTML, one inline stylesheet driven by CSS custom properties, and small vanilla JavaScript modules for the grid, navigation, and footers. You reproduce layout, filtering behaviour, and motion timing precisely, while every component name, person, link, and preview in the build is fictional placeholder content invented for this replica.

## Goal

Build a single homepage that feels like a well-kept parts catalogue. A fixed top navigation carries menu boxes on the left, a centred wordmark with a little switch graphic that flips when the page scrolls, and social icon boxes on the right. Below it, a centred intro headline, then a sticky filter track with sort controls, a draggable category rail, and a search field. The main event is a three-column grid of component cards, each previewed by a muted looping video, titled, and labelled with its category, loading more cards as the visitor scrolls. A floating pill footer appears after scrolling, collapses to icons, docks at the page bottom, and flips over to a share panel; on mobile it becomes a pie-menu button that fans out actions over a backdrop. Everything is near-black, hairline-bordered, monospace-labelled, and animated with one fast ease and one bouncy overshoot curve.

## Rules

- Fictionalise everything: the brand is Switchyard, component titles and categories are invented, the creator is an invented person, and no real site, person, handle, or repository name appears anywhere. Links point to switchyard.example paths in the middle of a sentence, never at the end of a line, and the contact address is hello@switchyard.example mid-sentence.
- No prices, no currency symbols, no currency codes, and no amounts written as numerals with units of money; counts of components may be written as plain numerals, and anything resembling a price is spelled out in words or omitted.
- Card previews are labelled placeholder videos or poster frames; never hotlink real preview media. Icons are simple inline SVG shapes.
- Timing comes only from the measured scale: extra-fast 150ms, fast 300ms, medium 500ms, slow 800ms, and turtle 1100ms, with the fast 300ms ease as the default interface beat. The bouncy curve cubic-bezier(0.68, -0.6, 0.32, 1.6) belongs to the footers; cubic-bezier(0.77, 0, 0.175, 1) belongs to navigation menu text.
- The catalogue is data-driven: one inline JSON array of sixteen fictional components feeds category derivation, counts, sorting, searching, and infinite loading. Do not hard-code card markup beyond the first server-rendered batch.
- Respect prefers-reduced-motion: page view transitions are removed, and the build must additionally calm the bouncy footer and staggered fades as described in the motion table.
- Keep the build self-contained in one HTML file with inline CSS and JavaScript and no framework.

# Replica Specification

## §1 Palette and type

The palette is a measured greyscale ramp on near-black. Background #0b0b0b; borders #1e1e1e; steps #111111, #141414, #1c1c1c, #222222, #333333, #444444, #555555, #666666, #777777, #888888, #999999, #aaaaaa, #bbbbbb, #cccccc, #dddddd, #eeeeee, and white #ffffff. One accent exists, a burnt orange #ec6533, used sparingly. Category buttons are transparent with a one-pixel #1e1e1e border, white text, and a #222222 fill when active or hovered. Sort option buttons fill #333333 when active. Card category text is #777777. Search placeholder text is #555555 and turns transparent on focus. The new-item label is black at ninety percent opacity with white text.

Type pairs a variable grotesque sans, weights 100 to 900, for headlines and card titles, with a variable monospace, weights 100 to 800, for navigation, filters, labels, and footer text. Use free substitutes with similar character. Monospace text is uppercase, letter-spacing minus 0.05ch, word-spacing minus 0.3ch, filter size 0.85rem. The intro headline is sans weight 400, line-height 1.3, centred, size clamp(1.728rem, 1.536rem + 0.8532vw, 2.1973rem), max-width 20.85em, pulled up by a minus 22px top margin. Card category text is clamp(0.8333rem, 0.8061rem + 0.1212vw, 0.9rem). The new label is 0.7rem monospace uppercase. Radius scale: 2px, 3.5px, 5px, 10px, 15px, and 30px; filter buttons use 4px, card media uses 10px. Page padding is clamp(10px, 1rem + 1vw, 40px) on each side, content max-width 2500px centred. Navigation height is 60px desktop, 50px in a smaller variant, and 45px mobile. Breakpoints: 1200px, 1000px, and 650px, with hover styles gated behind hover-capable queries.

## §2 Top navigation

The navigation is fixed, 60px tall on desktop, with a hairline bottom border in #1e1e1e, and a spacer of equal height pushes content below it. Left side holds menu boxes: Home and Inspiration, each an icon plus a text label that is collapsed to max-width zero, opacity zero, and margin-left minus 5px at rest. On hover the label expands to max-width 200px, opacity one, margin-left 5px, transitioning all properties over 300ms with cubic-bezier(0.77, 0, 0.175, 1), and the box background becomes #1c1c1c. Leaving the box hides the label immediately unless the box is the active page, which keeps its label shown; active detection compares normalised paths ignoring trailing slashes. Menu boxes and social boxes transition opacity over 300ms ease, and hovering one menu box dims the wordmark to opacity 0.15. Icons are 15px squares; the inspiration icon scales to 1.25. A dropdown variant exists in the stylesheet: items 150px by 40px, opacity zero, transitioning opacity and background over 300ms ease with per-item delays of 100ms, 200ms, 300ms, and 400ms on hover, bordered on all sides with negative top margins collapsing double borders. It is not populated on the homepage; implement the pattern but leave it unused or attach it to one menu box as a demonstration.

Centre stage is the wordmark section, absolutely positioned full width, flex centred, cursor pointer. The wordmark pairs the name Switchyard in monospace with a small switch graphic: a bordered track five pixels padded, containing a container four switch-units wide and a thumb two units wide, bordered #777777, radius 2px, transitioning border, background, and transform over 500ms ease. When scroll position passes ten pixels, an active class flips the thumb: border white, background white at eighty percent, transform translateX one hundred percent. Clicking the wordmark smooth-scrolls to the top and clears the active state. Right side holds social icon boxes for a code host, a professional network, a photo network, and email, each with an accessible label, linking to switchyard.example paths mid-sentence in the surrounding copy. A skip-to-main-content link precedes the navigation.

## §3 Intro headline

Below the navigation, an intro band 250px tall flex-centres the headline: an invented sentence in the spirit of a growing collection of hand-coded components for modern web development. It is the only heading level one on the page. At the mobile breakpoint the band is 240px, the headline size becomes clamp(1.62rem, 1.4837rem + 0.6057vw, 1.9531rem), max-width 15.4em, and the negative top margin is removed. Capture at 390px wide rendered the headline at about 26px with no horizontal overflow. There is no subheading, no call-to-action button, and no hero image; the grid is the hero.

## §4 Sticky filter track

The filter track sticks at top 60px, below the navigation, full width, padding 5px zero, z-index one, flex space-between, gap 0.4rem, background #0b0b0b, transparent bottom border, monospace uppercase 0.85rem, white, no wrapping. It transitions width, margin, border-bottom, padding, and opacity over 300ms ease. When the grid container top reaches sixty pixels from the viewport top, an active class stretches the track beyond the page padding on both sides, adds 5px padding, and shows a #222222 bottom border, so it becomes a full-bleed toolbar. On mobile it sticks at top 45px with 10px side padding and the active state simply fills the width with 5px padding and no negative margins.

Left cluster: a sort button and an expanding sort menu, then the category rail. The sort button transitions background over 300ms ease and fills #222222 on hover. The sort menu is hidden at visibility hidden, opacity zero, max-width zero, margin-left minus 5px, transitioning opacity, margin-left, and max-width over 300ms ease and visibility over 300ms linear; shown, it is visible, opacity one, max-width 300px, margin-left zero. Its four options, New, Old, A to Z, and Z to A, are bordered buttons, padding 3.5px 9px, radius 4px, uppercase, opacity zero at rest. Each list item carries an index custom property from one to four; showing staggers option opacity with transition-delay of index times 100ms, and hiding reverses with five minus index times 100ms, so options cascade in left to right and out right to left. Choosing an option marks it active with a #333333 fill and re-renders the grid; closing the sort menu after a sort was chosen resets sorting to newest while keeping category and search. The hide sequence waits for every option opacity transition to end before removing the shown classes.

The category rail is a flex row of buttons derived from the data: an All button first, then categories ordered by descending count, ties alphabetical, labels uppercased. Buttons are transparent, one-pixel #1e1e1e border, radius 4px, padding 3.5px 9px, cursor grab, transitioning background over 300ms ease; active and hover fill #222222. The rail scrolls horizontally with hidden scrollbars, supports drag-to-scroll with a five-pixel drag threshold and a one-and-a-half-times walk multiplier, sets a grabbing cursor globally while dragging, and ignores the click that ends a drag. Arrow buttons at each end smooth-scroll the rail by 275px; fade gradients and arrows appear only when there is overflow in that direction, recomputed on load, scroll, resize, and rail resize observation, with a fifty-millisecond transition suppression on load so the right arrow does not ease in. Right cluster: a search form, bordered, transitioning border over 300ms ease, containing a search input 250px wide, max-height 14px, all styles unset, placeholder transitioning colour over 300ms ease to transparent on focus, and a custom clear button twenty pixels square. Submitting the form does nothing; typing filters live.

## §5 Component grid and cards

The grid is three columns, gap 1.2rem, margin-top 1rem, transitioning opacity over 300ms ease. At 1000px and below it is two columns; at 650px and below one column with margin-top 0.2rem and gap 1.2rem zero. Sixteen fictional components live in the inline data, across invented categories in the spirit of scroll, gallery, hover animation, graphs, navigation, marquees, structure, page transitions, carousel, forms, and dropdown. The first six cards are server-rendered in markup; the rest load three at a time as the visitor scrolls, triggered when the last card bottom comes within one hundred pixels above the viewport bottom, rechecking after each batch so tall viewports keep filling. Filtering, searching, or sorting re-renders from the full data set: the grid fades to opacity zero, waits 300ms, swaps in the first six matches, and fades back, with an empty state reading No results when nothing matches. Search matches title or category, case-insensitively; category matching is exact against the uppercased button label; default order is newest first.

Each card is an article, position relative, margin-bottom 13px, overflow hidden, opacity zero transitioning opacity over 300ms ease, visible when not hidden. New batches start hidden and reveal with a stagger: transition-delay of index times 100ms, double animation frame before removing the hidden class, and the delay cleared when the card own opacity transition ends. Media is a link wrapping a video or image at one hundred one percent width and height, object-fit cover, radius 10px, transitioning transform over 300ms ease; media dimensions are 750 by 422. Videos autoplay muted, loop, playsinline, preload none, and an intersection observer with threshold zero and a 200px root margin plays them near the viewport and pauses them away from it; observation of the first batch is deferred until window load. Below the media, a data block with 2px left margin holds the title as a heading level three inside a link, and a category line in #777777 reading Category colon name. Components younger than one month carry a New label, absolute top 12px left 10px, black ninety percent, 0.7rem monospace uppercase, padding 3px 7px 3px 8px, radius 4px, z-index two, refreshed at runtime against today date. A button-kind card variant embeds an iframe instead of media; the homepage data contains none, but the renderer supports it.

## §6 Floating desktop footer

Two fixed footer bars share the bottom centre: a main bar and a socials bar, each full width at rest, height set by a footer-height variable, padding zero page-padding, flex centred, background #0b0b0b, transitioning bottom, transform, min-width, height, padding, and radius over 500ms with the bouncy curve cubic-bezier(0.68, -0.6, 0.32, 1.6). Items are monospace text with icons, separated by hairline separators, transitioning opacity over 300ms ease; hovering the docked bar dims sibling items to opacity 0.2 while the hovered item stays at one. The main bar holds a creator credit, a source-code item, a share item, and a top item; the socials bar holds four share destinations and a close item with a bordered circular button whose border transitions over 500ms ease. Text labels transition opacity, margin-left, and max-width over 500ms bouncy; the logo transitions transform over 500ms ease with a 200ms delay when docking.

Scroll state drives three poses. Above sixty pixels of scroll the bar is visible; at the very top it is translated down two hundred percent. While more than eighty pixels from the page bottom it floats: bottom 25px, min-width zero, height 45px, padding zero 1px, radius 10px, labels collapsed to opacity zero and max-width zero with minus 6px margin, logo scaled to zero, so only icons show in a pill. Within eighty pixels of the bottom it docks full width with labels expanded. A line cover element transitions width over 500ms bouncy and hides while floating. Share flips the bars: the socials bar rotates in from rotateY ninety degrees while the main bar rotates out, both centred with translateX minus fifty percent; close reverses it. The top item smooth-scrolls to zero. At 650px and below both desktop bars are display none.

## §7 Mobile pie-menu footer

On mobile a fixed footer replaces the pill. A circular pie-menu button with three lines sits at the bottom; its lines transition transform over 800ms bouncy, and the button item transitions transform over 500ms bouncy. Tapping it activates a wrapper that fans out four action items, each transitioning with staggered durations of 400ms, 300ms, 200ms, and 100ms, over a backdrop fading opacity over 800ms ease; body overflow is hidden while open. The logo transitions transform over 300ms with cubic-bezier(0.4, -1.19, 0.33, 1), and when the menu opens it transforms again over 300ms with cubic-bezier(0.67, 0, 0.6, 2.19) delayed 300ms. Fixed items transition background over 300ms ease. The pie button hides while scroll position is sixty pixels or less, and the wrapper gains a bottom pose within three hundred pixels of the page end. Share copies the page address to the clipboard with a fallback textarea method, swaps its label to Link Copied or Copy Failed, and restores the Share label after 2200ms. Tapping the backdrop or the pie-menu text closes the fan.

## §8 Page transitions and dialog pattern

Route changes use view transitions: the old page animates out over 800ms ease from opacity one, blur zero, scale one to opacity zero, blur 20px, scale 1.1; the new page animates in over 800ms ease from opacity zero, blur 20px, scale 0.9 to rest. Under prefers-reduced-motion both animations are removed. The stylesheet also carries a dialog pattern not populated on the homepage: a container transitioning opacity over 300ms ease, top and bottom body gradients fading over 300ms and 100ms ease, and a close icon transitioning colour over 300ms ease, plus an info button transitioning colour over 300ms ease. Implement the pattern as a hidden template so the timing scale is complete, but do not show a dialog on load.

## §8A Motion Table

Source labels: CDP means rendered capture, CSS means measured stylesheet, JS means script literal. The capture recorded one hundred five transition events, confirming the 300ms ease interface beat and the 500ms bouncy footer family exactly as measured; the first navigation attempt to the bare domain returned an empty response and the retry on the www host succeeded.

| Motion | Trigger | Timing | Source |
|---|---|---|---|
| Navigation label expand and collapse | Menu box hover, leave, active page | All 300ms cubic-bezier(0.77, 0, 0.175, 1), max-width 0 to 200px | CSS + JS |
| Menu and social box opacity | Hover | 300ms ease | CDP + CSS |
| Wordmark switch thumb flip | Scroll past 10px | Border, background, transform 500ms ease, translateX 0 to 100 percent | CDP + CSS + JS |
| Wordmark click scroll to top | Click | Smooth scroll, browser timed | JS |
| Filter track stick and stretch | Grid top reaches 60px | Width, margin, padding, border, opacity 300ms ease | CDP + CSS |
| Category button fill | Hover or active | Background 300ms ease | CSS |
| Category rail drag | Pointer drag past 5px threshold | Direct scroll, walk multiplier 1.5, grabbing cursor | JS |
| Category arrows and fades | Overflow change, arrow click | Opacity and colour 300ms ease; scroll by 275px smooth | CSS + JS |
| Sort menu expand | Sort button click | Opacity, margin, max-width 300ms ease; visibility 300ms linear | CSS |
| Sort options cascade | Menu show or hide | Opacity 300ms ease, delay index times 100ms in, five minus index times 100ms out | CSS + JS |
| Search placeholder fade | Focus | Colour 300ms ease to transparent | CSS |
| Grid fade on filter, search, sort | Data change | Opacity 300ms ease, swap after 300ms timeout | CSS + JS |
| Card reveal stagger | Batch render or infinite load | Opacity 300ms ease, delay index times 100ms, cleared on transition end | CSS + JS |
| Card media transform | Hover | Transform 300ms ease | CSS |
| Card video play and pause | Intersection, threshold 0, root margin 200px | Immediate play or pause | JS |
| Infinite load trigger | Last card within 100px above viewport bottom | Batches of three, recheck each frame | JS |
| Desktop footer float and dock | Scroll past 60px, within 80px of bottom | 500ms cubic-bezier(0.68, -0.6, 0.32, 1.6) | CDP + CSS + JS |
| Footer labels collapse | Floating pose | Opacity, margin, max-width 500ms bouncy | CDP + CSS |
| Footer logo scale | Floating pose | Transform 500ms ease, delay 200ms docking | CDP + CSS |
| Footer share flip | Share or close click | RotateY 90 degrees, 500ms bouncy family | CSS + JS |
| Footer item dimming | Hover docked bar | Opacity 300ms ease, siblings to 0.2 | CSS |
| Mobile pie fan | Pie button tap | Items 400ms, 300ms, 200ms, 100ms; backdrop opacity 800ms ease | CSS + JS |
| Mobile pie lines | Menu open | Transform 800ms bouncy | CSS |
| Mobile logo overshoot | Menu open | Transform 300ms cubic-bezier(0.67, 0, 0.6, 2.19), delay 300ms | CSS |
| Share label swap | Share tap, clipboard result | Label restores after 2200ms | JS |
| Page view transition | Route change | Out and in 800ms ease, blur 20px, scale 1.1 and 0.9 | CSS |
| Dialog pattern fades | Dialog open, not on homepage | Opacity 300ms ease, gradient 100ms ease | CSS |

Reduced motion: the measured stylesheet removes view-transition animations under prefers-reduced-motion. The build must go further for safety: under reduced motion, replace the bouncy footer curve with plain ease at 300ms, remove card stagger delays, disable smooth scrolling, and pause card videos with poster frames shown. That extension is a build requirement, not a measured behaviour, and is labelled as such.

## Responsive

At 1200px and below, minor spacing tightens. At 1000px and below the grid drops to two columns. At 650px and below the grid is one column, the intro band is 240px with a smaller headline, navigation height is 45px, the filter track sticks at 45px with simpler active padding, desktop footers disappear, and the mobile pie footer appears. Page padding clamps between 10px and 40px, so the catalogue breathes on wide screens up to the 2500px content cap. Hover effects are gated behind hover-capable queries; touch relies on drag, tap, and the pie menu. Capture at 390 by 844 showed no horizontal overflow, a body height of about twenty-four hundred pixels with the first batches loaded, and the headline near 26px.

## What does not exist

There is no hero image, no call-to-action button, no pricing, no sign-up form, no newsletter field, no testimonial, no logo wall, no blog list, and no long-form footer with columns of links. There is no light mode and no theme switcher; the little switch in the wordmark is a scroll indicator, not a theme control. There is no pagination control; loading is infinite. There is no modal on load, no cookie banner, no chat widget, and no back-to-top button outside the footer items. Card detail pages exist as routes but are not part of this replica. If an element is not listed in this specification, do not invent it.

## Build

Build one self-contained HTML file. Structure: skip link, fixed navigation with menu boxes, wordmark, and social boxes; intro band; filter track with sort cluster, category rail with arrows and fades, and search form; grid container; desktop main and socials footers; mobile footer with backdrop, wrapper, and fixed items; inline JSON data block with sixteen fictional components carrying title, category, date, kind, link, and preview fields. JavaScript modules mirror the measured split: navigation hover and scroll state, grid data, filtering, sorting, searching, drag rail, infinite load, and video observation, desktop footer poses and share flip, mobile pie menu and clipboard share. Use CSS custom properties for the full greyscale ramp, accent #ec6533, radii, page padding, navigation heights, and the five-step timing scale with both named curves. Fonts: free variable grotesque and monospace substitutes. All links use switchyard.example mid-sentence, the contact address is hello@switchyard.example mid-sentence, and no real brand, person, handle, or repository appears.

## Verify

Check the catalogue end to end: navigation labels expand in 300ms on hover and stay open on the active page, the wordmark thumb flips after ten pixels of scroll and returns on click, the filter track stretches full-bleed when it sticks, category buttons derive from data in count order, the rail drags with the grabbing cursor and arrows scroll it 275px, sort options cascade in and out with the hundred-millisecond stagger, search filters live and shows No results when empty, the grid fades, swaps after 300ms, and staggers cards in, scrolling loads three more cards at a time, videos play only near the viewport, the desktop footer floats as an icon pill, docks at the bottom, and flips to the share panel, and the mobile pie menu fans out over its backdrop with the share label restoring after 2200ms. Test at 390 by 844, at 800px, and at a wide desktop size, confirm three, two, and one column layouts with no horizontal overflow, confirm reduced-motion removes view transitions and calms the footer, and grep the file to confirm zero real brand or person names, zero currency symbols or codes, and every example address sitting mid-sentence.
