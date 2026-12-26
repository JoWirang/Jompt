---
title: Odette Larkspur Ltd
sourceUrl: https://rafaeldecardenas.com/
siteType: Portfolio
author: agot
tags: interior portfolio, image collage, twenty four column grid, minimal header, lazy fade
---

# Odette Larkspur Ltd

## Role

You are a senior front-end engineer building a complete, self-contained homepage for Odette Larkspur Ltd, a fictional design and creative-direction practice working across interiors, retail spaces, exhibitions, and furniture. You write semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the mobile menu, the hide-on-scroll mobile header, and lazy image fading. You do not copy any real studio, client, person, place, photograph, logo, or sentence. Every name and line of copy in this specification is invented for the build, and every photograph is a labelled placeholder box with a fixed aspect ratio and a muted flat fill.

## Goal

Deliver one extremely spare portfolio homepage that is almost nothing but pictures. A thin fixed white header carries three small uppercase links. Below it, a dense floating collage of image cards fills the full width edge to edge, separated only by 3px gutters, with no captions, no headlines, no buttons, and no footer. The collage mixes wide interior photographs, tall portrait photographs, and plain white cards carrying a simple black graphic mark, so the page reads as a contact sheet or a studio wall rather than a marketing page. A visitor understands the practice from the density and quality of the images alone, and the only routes onward are the two header links, Selected Work and Profile. The mood is quiet, confident, and gallery-like: white ground, black micro-type, and colour supplied entirely by the placeholder artwork.

## Rules

1. Keep the interface monochrome. The page ground and header are white #ffffff and the text is black #000000. Colour appears only inside placeholder boxes.
2. There is no hero headline, no introduction paragraph, no call to action, no footer, and no caption under any card. If a section is not listed in this specification, it does not exist.
3. Every photograph is a labelled placeholder box: a flat muted fill, a 1px inner border in rgba(0, 0, 0, 0.12), and a small uppercase caption in the lower left corner naming the intended shot, such as Placeholder: boutique interior with green stone counter. Graphic-mark cards are white boxes with a centred black geometric mark drawn in inline SVG and the caption Placeholder mark.
4. The gutter is 3px everywhere: between cards, below cards, and as body padding. Never widen it for elegance.
5. Motion follows the motion table in section 8A exactly. The page is deliberately still; do not add scroll reveals, parallax, hover zoom, marquees, or entrance choreography.
6. Respect reduced motion: image fades and the mobile header slide become effectively instant, and smooth scrolling is switched off, while all content stays visible.
7. The collage must never cause horizontal scrolling. The feed is slightly wider than the viewport by design, and the page clips sideways overflow at every width, including 390px.
8. Keep the page usable with a keyboard alone, with a visible 2px black focus outline offset by 3px on the three header links and the mobile menu trigger.
9. All visible copy is uppercase micro-type in the fictional display face. The only words on the page are the practice name, Selected Work, Profile, Menu, Close, and Home.
10. Write any contact detail with an example domain and never as the last token of a sentence, for example write to studio@odettelarkspur.example for commissions. In practice the homepage shows no email address at all; the rule exists so none is added carelessly.

# Replica Specification

## §1 Palette and type

Palette, used exactly as written:

- White #ffffff: page background, header background, mobile menu background, graphic-mark card background.
- Black #000000: all text, the 1px underline under the active and hovered header link, graphic marks, and the text selection background at rgba(0, 0, 0, 0.99) with white selected text.
- Faded black rgba(0, 0, 0, 0.35): the active item inside the open mobile menu, and nothing else.
- Placeholder fills, rotated through the collage so neighbouring cards never share a tone: deep green #1d4b3e, warm taupe #a38b7f, pale sage #b2b8b4, olive #565539, stone grey #929091, blush clay #b6ada8, dusty rose #9b8d8a, sand #c8beb5, tan #c69f80, mushroom #948977, slate #858681, cocoa #815c49, silver #a29a98, bronze #927557, graphite #373542, mist #9b9ca1, rose quartz #cbadad, and warm grey #9c9b97.
- No accent colour exists in the interface. A magenta #ff4fff and a violet #9a32ff appear in the measured stylesheet only inside debug column overlays that never render for visitors; do not use them.

Type, with one fictional family as a local stack so the build needs no webfont service:

- Display face, stack "Larkspur Grotesk", "Helvetica Neue", Arial, sans-serif, weight 500 only. Everything on the page uses this one face.
- Root size 11.5px with letter-spacing -0.2px, line-height 1, and text-transform uppercase on the root element, so even placeholder captions inherit the uppercase treatment.
- At viewport widths of 1441px and above the root size rises to 13px with letter-spacing -0.4px.
- At 860px and below the root size is 15px with letter-spacing -0.25px; at 600px and below it is 14px with letter-spacing -0.4px; at 350px and below it is 12.5px with letter-spacing -0.2px. The mobile sizes are larger than the desktop size on purpose, because the header becomes the only text on screen.
- Header links inherit the root size with line-height 1.35 on desktop and 1.05 on mobile.
- The practice name carries a superscript suffix reading Ltd at 65 percent of the root size, raised by -0.75em, in lowercase despite the uppercase root, with no space before it, so it reads as one tight wordmark.
- The open mobile menu uses 3.15rem at line-height 0.8 with letter-spacing -0.18rem, dropping to 1.85rem with letter-spacing -0.1rem at 600px and below.
- Placeholder captions use the root size at line-height 1.1, black at 55 percent opacity, positioned 8px from the lower left corner of the box.

## §2 Page frame and body

The body has 3px padding on all sides, a minimum height of 100vh, line-height 1.1, vertical scrolling always available, horizontal overflow hidden, and smooth scroll behaviour for in-page jumps. Text rendering is antialiased with grayscale smoothing. There is no maximum content width; the collage runs to both edges of the window at every size. The container below the header has top padding of calc(42px - 3px) on desktop so the first row of cards starts immediately under the 42px header, calc(52px - 3px) at 860px and below, and calc(30px - 3px) at 600px and below. No scrollbar styling is applied for visitors; the native scrollbar remains.

## §3 Desktop header

The desktop header is fixed to the top left, full width, 42px tall, white, with 5px padding, a stacking level above the collage, and text selection disabled. Inside, a navigation block takes calc(50 percent - 1.5px) of the width and full height. Its list is a horizontal flex row aligned to the bottom edge of the header, so the link text sits low in the bar with white space above it. The list starts after a two-column offset: its left margin is calc((100 percent - 3px times 23) divided by 24 times 2 plus 3px times 2), aligning the first link with the third grid column of the collage below.

The three links, left to right, are the wordmark Odette Larkspur with the superscript Ltd suffix, then Selected Work written as one word with a capital S and capital W and no space, then Profile. Adjacent items are separated by 14px. The wordmark item is the active item on the homepage and has pointer events disabled, because it points at the page already shown. The active item and any hovered item gain a 1px black underline positioned at calc(100 percent - 2px) from the top of the item, spanning the full item width, except the wordmark underline which spans 91 percent so it stops before the superscript. The underline appears instantly with no transition. The right half of the header is empty white space; do not add a clock, a location, a language switch, or social links.

## §4 The collage feed

Below the header sits one feed element, width calc(100 percent + 3px), minimum height calc(100vh - 42px - 3px) on desktop, with text selection disabled. The extra 3px lets the rightmost cards bleed past the body padding so the right edge of the collage aligns with the right edge of the window. Cards float left in source order with 3px right and bottom margins; there is no masonry script, no absolute positioning, and no row alignment. Uneven card heights therefore produce a staggered, interlocking wall where a tall portrait card holds the next wide card below it on one side while shorter cards pack beside it. This float behaviour is the layout; do not replace it with a grid or columns.

Card widths come from a twenty-four column system with 3px gutters. A card spanning n columns is calc((100 percent - 3px times 24) divided by 24 times n plus 3px times (n - 1)) wide. In practice the collage uses spans from 3 to 24, weighted toward the middle: spans 10, 11, and 15 are the most common, spans 5 to 9 and 12 to 14 are frequent, spans 16 to 24 appear as occasional full-width or near-full-width anchors, and spans 3 and 4 are rare slivers. A representative opening sequence is 8, 11, 10, 17, 6, 24, 15, 7, 13, 9, 11, 15, 10, 7, 18, 6, 12, 15, 8, 11, 14, 9, 20, 7, 13, 10, 15, 11, 6, 16, then continue in the same irregular rhythm with no two identical spans adjacent more than twice.

The feed holds 226 cards in total. Roughly two thirds are photographic placeholder boxes and one third are white graphic-mark cards. Photographic cards reserve their shape with top padding as a percentage of card width: 66.6667 percent for the standard landscape frame, which is the single most common ratio, 55.9583 percent and 56.375 percent for wider cinematic frames, 75 percent and 77.2917 percent for squarer landscape, 100 percent for square, 116.4144 percent, 125 percent, 129.8701 percent, and 133.3333 percent for gentle portrait, and 149.9063 percent, 150 percent, and 150.0375 percent for tall portrait. About 149 cards are landscape and 77 are portrait. The placeholder box fills the reserved frame absolutely, with the flat fill colour, the inner border, and the caption. Suggested caption subjects, rotated and never repeated adjacently: boutique interior with green stone counter, residence living room with low sofa, gallery hall with pale walls, pool pavilion at dusk, flagship facade in evening light, dining room with marble table, exhibition hall with white plinths, bedroom with linen and oak, staircase in honed stone, shop window with brass frames, bathroom in pale marble, library wall with ladder, courtyard with olive tree, hotel lobby with curved desk, studio table with material samples, and terrace over a city skyline.

Graphic-mark cards have no reserved ratio and no fill; the white box takes the height of a centred inline SVG mark. Marks are simple black geometry at roughly 40 to 60 percent of card width: a bold X, a circle bisected by a horizontal bar, three stacked chevrons, a ring with a dot, a stepped square spiral, two overlapping semicircles, and a plain wordmark set in the display face at large size. These cards punctuate the photographs like title cards in a film. They carry the caption Placeholder mark in the same lower left position, or no caption when the mark is the wordmark itself.

Cards are not links. Clicking the feed does nothing on the homepage as delivered; the cursor stays default over the whole collage. Do not add hover states, titles, years, locations, or category labels to any card.

## §5 Mobile header and menu

At 860px and below the desktop header is removed and a mobile header appears: fixed, full width, 52px tall, white, padding 28px top and 5px sides and bottom, line-height 1.05, with the wordmark on the left and a menu trigger on the right, both aligned to the top of the bar. At 600px and below the bar is 30px tall with 14px top padding. The trigger shows the word Menu; when the menu is open it shows Close instead, swapped instantly with no crossfade.

The open menu is a fixed white panel directly under the header, top 52px on tablet widths and top 30px at 600px and below, full width, 5px padding, stacking above the collage. Its list is a vertical flex column aligned left, set at 3.15rem with line-height 0.8, containing Home, Selected Work as one word, and Profile. The active item, Home, is faded to rgba(0, 0, 0, 0.35). The panel appears and disappears instantly; there is no slide, fade, or stagger. While the menu is open the header stays visible and does not hide on scroll.

Separately, the mobile header hides while scrolling down and returns while scrolling up. A script watches the vertical scroll position on every animation frame: when the visitor scrolls down past one header height, the header gains a state that translates it up by 100 percent of its own height; when the direction reverses, the state is removed and it slides back. The slide is the one substantial motion on the page and is specified in section 8A. On desktop widths this behaviour never runs.

## §6 What the homepage deliberately omits

There is no footer, no contact block, no biography, no client list, no awards row, no press logos, no newsletter field, no search, and no cookie banner in the visible layout. The practice description exists only as a meta description for search engines, reading in the fictional build: Odette Larkspur Ltd, design and creative direction. Do not surface that sentence on the page. The Selected Work and Profile destinations are separate pages outside this specification; on the homepage they are plain links with the underline behaviour described in section 3, and building those pages is not part of this task.

## §7 Image loading behaviour

Photographic placeholder boxes begin at opacity 0 over their muted fill colour, so the collage first paints as a wall of flat colour blocks in the exact final layout, with no shifting as images arrive. Each image, once loaded, fades to opacity 1 over its fill. In the fictional build the placeholder box itself is the image, so simulate the same sequence: render the fill first, then fade the caption and inner border in with the timing in section 8A, staggered only by natural load order and never by a scripted cascade. Images below the fold load lazily as they approach the viewport, with a preload margin so the fade completes before the card is centred on screen. Graphic-mark cards are inline SVG and appear immediately with no fade. No spinner, skeleton shimmer, or progress indicator is shown at any point; the flat colour block is the loading state.

## §8A Motion Table

Every row lists trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library with a free alternative, the reduced-motion fallback, and the source label showing how the value was measured. Rendered values measured in a real browser outrank stylesheet values, which outrank script literals.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll down past one header height, then scroll up, at 860px and below | Mobile header transform | translateY(0) to translateY(-100 percent) on the way down, back to translateY(0) on the way up | 600ms, delay 0ms, no stagger | cubic-bezier(0.215, 0.61, 0.355, 1) | Driven by scroll direction checked each animation frame; disabled while the menu is open; never runs on desktop | Vanilla scroll listener; free alternative is the same listener with a passive flag | Duration collapses to 0.01ms, header snaps | CDP rendered, 2 events, hide and return |
| 2 | Each photographic image finishes loading | Card image opacity | opacity 0 to opacity 1 over the flat fill colour | 200ms, delay 0ms, stagger by load order only | cubic-bezier(0.215, 0.61, 0.355, 1) | Lazy load near the viewport; no scroll-linked progress | Native lazy loading; free alternative is an intersection observer adding a loaded class | Duration collapses to 0.01ms, image appears at once | CSS measured; not rendered in capture because images stayed unloaded in the test browser |
| 3 | Hover or active state on a header link | Link underline, pseudo-element | Absent to 1px black bar at calc(100 percent - 2px), 91 percent width on the wordmark | 0ms, delay 0ms | None, instant | None | Plain CSS; no library needed | Unchanged, already instant | CSS measured |
| 4 | Tap Menu or Close at 860px and below | Mobile menu panel display, trigger label swap | Panel hidden to shown, Menu label to Close label | 0ms, delay 0ms | None, instant | Menu open state blocks the header hide behaviour in row 1 | Vanilla class toggle; free alternative is a checkbox toggle | Unchanged, already instant | CDP rendered as a state change with no animation event, matching the stylesheet |
| 5 | Page load | Whole collage | Flat colour blocks in final positions, then row 2 fades | No entrance duration | None | Native scrolling from the first paint | None | Unchanged | CDP rendered, zero animation events on load and desktop scroll |

Rows deliberately excluded: a rotating preloader ring and a 1600ms slide intro exist in the measured stylesheet but belong to a project slider on a different page type, not the homepage, so they are not built here. A feed click handler that would cycle the last card to the front exists in script but is disabled by a no-click state on the homepage feed; clicking the collage was tested and changed nothing, so no click motion is specified. The reduced-motion block in the measured stylesheet forces every animation and transition duration to 0.01ms with one iteration and restores automatic scroll behaviour; rows 1 and 2 inherit that fallback.

## Responsive

At 1441px and above, only the root type size changes, to 13px; the collage simply gains wider cards. Between 861px and 1440px the desktop header and twenty-four column spans apply as specified. At 1152px and below, and again at 1024px and 1280px, minor spacing rules for other page types exist in the measured stylesheet but do not change the homepage collage.

At 860px and below three things change together. The desktop header is replaced by the mobile header and menu from section 5. The root type size becomes 15px. Card spans double: a span of n columns becomes a span of 2n columns, so span 3 renders as 6, span 6 as 12, span 11 as 22, and every span of 12 or more becomes the full 24 columns. The collage therefore shows at most two cards per row on a phone, with wide cards taking the whole row, and the page becomes very long, over fifty thousand pixels tall at 390px wide in the measured build. That length is expected; do not paginate, truncate, or add a load-more control.

At 600px and below the root size is 14px, the mobile header is 30px tall with 14px top padding, the open menu sits at top 30px, and the menu type drops to 1.85rem. At 350px and below the root size is 12.5px. In portrait orientation the same rules apply; there is no separate portrait layout for the homepage. At 390px wide there must be no horizontal scrolling, the wordmark and Menu trigger must not overlap, and the first card must start immediately below the header with the same 3px rhythm.

## What does not exist

No hero section, headline, subheading, or introductory text. No footer or contact details. No card captions, titles, years, or links. No hover zoom, tilt, or reveal on any card. No filtering, sorting, or search. No carousel or slider on the homepage. No video anywhere on the page. No social icons, share buttons, or external badges. No dark mode. No cookie banner in the visible layout. No back-to-top button. No loading spinner or skeleton shimmer. Anything a builder feels tempted to add from a typical portfolio template is absent here on purpose, and adding it fails the specification.

## Build

Build one self-contained HTML file with embedded CSS and JavaScript. Generate the 226 cards from a small data array in script or write them as static markup; either is acceptable provided the span sequence, ratio mix, fill rotation, and mark-card frequency match section 4 and the first screenful matches the opening sequence given there. Use CSS floats for the feed, not grid, flex, or columns, so the interlocking pack behaviour is preserved. Implement the twenty-four column width formula once as a set of span classes, with the doubling rule inside the 860px media query. Implement the mobile header hide and return with a passive scroll listener and an animation-frame check, gated to widths of 860px and below and paused while the menu is open. Implement the menu as a class toggle swapping the Menu and Close labels. Simulate lazy image fading by observing photographic cards and adding the loaded class as each approaches the viewport, fading opacity over 200ms with the specified easing. Include the reduced-motion block forcing durations to 0.01ms. Set the document title to Odette Larkspur Ltd, Home, and the meta description to the sentence given in section 6. Use no external fonts, images, libraries, or network requests of any kind; every mark is inline SVG and every photograph is a placeholder box.

## Verify

Check the finished page against this list. The header is 42px tall on desktop, white, with three uppercase links aligned to its bottom edge and a 1px underline on the active wordmark stopping at 91 percent width. The collage starts immediately below the header, gutters measure 3px, and cards pack with float behaviour and no row alignment. Card spans follow the twenty-four column formula, the opening sequence matches section 4, and the feed holds 226 cards with about one third graphic-mark cards. Placeholder fills rotate through the listed hex values with no two neighbours alike, captions sit in the lower left, and no card shows a title, year, or hover effect. Clicking the collage does nothing. At 390px wide the mobile header shows the wordmark and Menu, scrolling down slides it away over 600ms with cubic-bezier(0.215, 0.61, 0.355, 1), scrolling up returns it, the menu opens instantly at 1.85rem with Home faded, spans double so wide cards fill the row, and there is no horizontal scrolling. Photographic cards fade from flat fill to full opacity over 200ms as they load. With reduced motion enabled, fades and the header slide are instant and smooth scrolling is off. Keyboard focus is visible on every link and the menu trigger. Finally, confirm the page contains no footer, no headline, no video, no external request, and no word beyond the wordmark, Selected Work, Profile, Menu, Close, Home, and placeholder captions.
