---
title: Cairnlight — Quiet Architecture, Shown One Building at a Time
sourceUrl: https://fearonhay.com/
siteType: Real Estate & Architecture
author: agot
tags: architecture practice, full-screen cover, project index, minimal menu, film hero
---

# Cairnlight — Quiet Architecture, Shown One Building at a Time

## Role

You are a senior front-end designer and creative developer building a complete, restrained website for a fictional international architecture practice. You care about near-empty screens, one building shown at a time, hairline typography, slow cross-fades, and a menu that doubles as a project index. Every practice name, project, place, person, and sentence in this specification is fictional placeholder content. Build the experience described here as a self-contained page and do not copy any real practice identity, building photography, film, logo, or copy from elsewhere.

## Goal

Create a two-state homepage for the fictional practice Cairnlight. The first state is a full-viewport cover: a muted looping architecture film placeholder fills the screen, the practice name sits at the left of a vertically centred navigation row, and a four-line burger sits at the right. Clicking the cover, choosing the burger, or scrolling with the wheel moves through a white curtain transition into the second state, a quiet menu and project index on white, where large text links rise in a staggered sequence beside a two-column grid of fictional project tiles. Returning to the cover reverses the choreography. Motion is slow and spare: 1200ms cover fades, 800ms staggered rises, 400ms colour and opacity changes, and a 250ms burger morph.

## Rules

- Use only the fictional practice, projects, places, people, and contact details written in this prompt.
- Treat every photograph and film as a labelled media placeholder with a descriptive caption, a fixed aspect ratio, and a tasteful gradient or pattern fill; never hotlink real building imagery.
- Write all copy in English, in a quiet and plain-spoken studio voice, with no invented awards, statistics, or client claims presented as fact.
- Keep the measured timing families consistent: 1200ms for cover cross-fades, 800ms for menu and index rises, 600ms to 800ms for the curtain, 400ms for links and controls, and 250ms for the burger lines unless a motion row names otherwise.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order; the cover must offer a real button, not only a clickable film.
- Respect reduced-motion preferences for every animation, including the cover fade, curtain, staggered rises, burger morph, and film autoplay.
- Do not add a shop, a blog index, a pricing table, a map, live chat, a cookie banner, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address studio@cairnlight.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Pure white is #FFFFFF, soft paper is #F5F5F5, near white is #FAFAFA, hairline grey is #DBDBDB, pale grey is #DADADA, mid grey is #999999, body grey is #4C4C4C, deep grey is #363636, darker grey is #323232, near black is #121212, and pure black is #000000. The cover state is almost entirely the film placeholder, with navigation text in body grey #4C4C4C turning white #FFFFFF over dark frames. The menu and index state is white with body grey text, mid grey secondary labels, and hairline dividers. No accent colour is used for interface elements; colour comes only from the labelled building placeholders, which should use muted stone, timber, glass, and landscape gradients. Corners are square throughout, with radius zero on tiles, panels, and controls.

Typography pairs a refined serif for body and project titles with a clean grotesque sans for labels, years, and categories. A free pairing in the same spirit is a classical serif with a neutral sans; choose licensed or freely available fonts and do not embed proprietary files. Body copy is 16px with 24px line height in body grey. The navigation row is 22px with 24px line height. Menu links are 20px, project titles on tiles are 22px on small screens and 18px in the wide layout, and years and categories are 14px in the sans. Headings use weight 400 only; emphasis comes from size, spacing, and placement rather than bold weight. Generous white space is part of the type system: the menu column is narrow, the index grid is offset to the right, and nothing competes with the building placeholders.

## §2 Cover state — full-viewport film

The cover fills the viewport exactly, with no scrollable content beneath it. A muted, looping, inline film placeholder covers the whole frame as a labelled placeholder with a poster gradient in stone and sky tones and a caption naming it as an architecture film placeholder. The film is sixteen by nine at its source and crops to cover on every screen shape; portrait and landscape poster placeholders swap by orientation so the composition never letterboxes. Playback pauses when the menu state opens, when the tab is hidden, or when reduced motion is preferred, and a visible pause control is provided in the build even though the resting cover looks empty.

Cover frames cross-fade rather than slide. Each frame holds for about 6000ms, then fades to the next over 1200ms with plain ease, looping endlessly with no arrows, no pagination, and no visible progress. The whole cover is one large invitation: clicking or tapping anywhere on the film, pressing the burger, or scrolling down with the wheel begins the transition to the menu state. For keyboard and assistive technology, provide a clearly labelled button such as Open menu and project index, reachable in the tab order before the film controls. The cover carries no headline, no paragraph, and no call to action beyond the navigation row; its restraint is the design.

## §3 Navigation row and burger

A fixed navigation row spans the top of the screen with 30px padding on small screens, 30px by 60px in the middle range, and 60px by 120px on wide screens. On the cover, the row is vertically centred, its top edge at half the viewport height minus 69px, so the practice name and burger float at the middle of the film. In the menu state the same row settles at the top. The practice name, Cairnlight, sits at the left as a text wordmark with a small negative top offset, and the burger sits at the right. The row itself ignores pointer events except on the wordmark and burger, so cover clicks pass through everywhere else. Navigation opacity eases over 700ms after a 700ms delay on first load, over 500ms in the home state, and over 300ms while the centred cover row is settling, so the name appears to arrive after the film.

The burger is a 32px by 24px stack of four hairlines, each 1px tall and full width, at top offsets of 0, 12px, 12px, and 24px, inside a padded hit area. Its wrap rotates over 500ms with ease-in-out, and each line transitions transform, width, left, and top over 250ms with ease-in-out. In the open state the first and fourth lines collapse to zero width at the centre, the middle two lines cross into an X, and the whole mark turns white over dark cover frames or body grey on white, colour easing over 400ms. The wordmark colour eases over the same 400ms. Hovering either control fades its opacity gently over 400ms without moving it.

## §4 Curtain transition between states

Moving between cover and menu passes through a white curtain that covers the full viewport above the film and below the navigation row. At rest on the cover the curtain is transparent and hidden. When the transition begins, the curtain fades in over 600ms; as the new state arrives, it fades out over 800ms after a 400ms delay, with visibility switching after a 1200ms delay so the fade completes before the layer disappears. Menu links, the search row, and the project index rise and fade beneath the lifting curtain, so the visitor perceives one continuous gesture rather than a page swap. The reverse journey mirrors the timing. Focus moves to the first menu link when the menu opens and returns to the burger when the cover returns, and the address and document title update to match the state without a full reload in this build.

## §5 Menu column

The menu state is a white room. A fixed menu column occupies the left portion of the screen, at least 480px wide in the middle range and 600px on wide screens, with padding of 40px by 30px on small screens, 40px by 60px in the middle range, and 60px by 120px on wide screens. Inside, a vertically centred list of large text links reads Work, Residential, Commercial, In progress, The Practice, and Contact, followed by a Search row. Each link is 20px in body grey with 10px vertical margins, resting at zero opacity before the entrance. On arrival, links rise from 15px below while fading in over 800ms, staggered by 150ms per row, so the second row waits 150ms, the third 300ms, and so on through the search row. Leaving the menu reverses the gesture more quickly, fading links out while they sink 8px over 500ms.

The Search row opens a single input with the placeholder words Name, materials or location, fading in over 300ms when opened, while its label fades over 500ms. Beneath the links, a menu footer holds the fictional contact invitation, for example by writing to studio@cairnlight.example for new commissions, and a plain text social destination written so it never resolves to a real account, for example a profile address at profiles.cairnlight.example for the practice page. A back arrow may appear at the left of the menu column in sub-states, fading in over 800ms and over 400ms on hover. No telephone number appears anywhere.

## §6 Project index

To the right of the menu column, offset by four columns on desktop and five on tablet, sits the project index. A filter row headed Project by type offers All, Work, Residential, Commercial, and In progress as quiet text choices; choosing one filters the grid without a page reload and announces the result politely. The grid itself is two columns of tall project tiles. Each tile is a labelled building placeholder with a portrait crop, its height set by a 140 percent bottom padding on small screens and 130 percent in the wide layout, with 45px space below each tile. On small screens the fictional project title sits over the top of the tile in white 22px type on a soft dark gradient; in the wide layout the title moves below the tile in 18px body grey, the year sits at the lower right, and the category appears in 14px sans. Titles, years, and categories are invented for this build, for example Kellwick Boathouse from 2026 as Residential, Marisol Flats Gallery from 2025 as Commercial, Fern Hollow House from 2024 as Residential, and Tidal Steps Pavilion from 2023 as Work, followed by at least eight more fictional projects in the same pattern.

The index arrives as one rising sheet: the whole grid starts transparent and 200px low, then rises to rest while fading in over 800ms with ease, or 700ms in the category and mobile transition variants. On departure it sinks back over 700ms. Individual tiles do not stagger; the sheet movement is the effect. Hovering a tile lifts its title opacity over 400ms and nudges a small arrow 15px right over 400ms where an arrow is present. A dim overlay variant exists for modal moments: a black layer fades to fifty percent opacity over 600ms after a 100ms delay while its right edge snaps across in 100ms, and reverses with a 300ms delay on close. Keep the grid free of prices, availability claims, and real place names.

## §7 Practice note and closing details

The Practice and Contact links lead to quiet text states in the same white room rather than separate page designs in this build. The practice note is two or three short paragraphs describing Cairnlight as a fictional international architecture practice with studios in the fictional harbour town of Kellwick and the fictional desert city of Marisol Flats, working on houses, cultural buildings, and workplaces with a small team. The contact state repeats the fictional email invitation mid-sentence and lists the two fictional studio towns in words, with no street address and no telephone number. Both states reuse the menu column, the navigation row at the top, the curtain transition, and the staggered link entrance, so the whole site feels like one room with changing contents. A featured project may appear inside the practice state as a wide cover placeholder with a caption link; its image fades in over 400ms and its arrow nudges 15px on hover over 400ms.

## §8A Motion Table

Evidence labels are honest about origin. Rendered CDP means the timing was observed as a started transition or animation in a rendered capture during load and a cover-to-menu transition. CSS-measured means the value was read from stylesheet declarations. JS-measured means the value was read from script literals for slider, scroll, and transition behaviour. No live-browser claim is made beyond that rendered capture, and timings for states the capture did not trigger are labelled CSS-measured or JS-measured rather than presented as observed. Lazy-media preloader spinners are excluded from the core count because they are loading artefacts. The stylesheet contains no reduced-motion block, so the reduced-motion column is a requirement for this build, not a claim about the original. One declared-versus-rendered difference was recorded: the menu rise and index rise are declared with ease or no named easing, but the rendered capture reported them as linear, so the table lists the rendered linear value and notes the declaration.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cover autoplay | Cover frame opacity | Frame to frame cross-fade, looping | 1200ms fade, 6000ms hold | ease | Wheel down leaves the cover | Swiper fade, or CSS opacity stack | Single still frame | Rendered CDP for fade, JS-measured for hold |
| State change | Curtain opacity and visibility | Transparent to white and reverse | In 600ms; out 800ms delay 400ms, visibility 100ms delay 1200ms | ease | None, state transition | CSS transitions, or WAAPI | Instant state swap | Rendered CDP |
| First load | Navigation row opacity | 0 to 1 | 700ms, delay 700ms | ease | None | CSS transitions, or WAAPI | Row visible at once | CSS-measured |
| Cover settling | Centred navigation row opacity | 0 to 1 | 300ms | ease | None | CSS transitions, or WAAPI | Row visible at once | Rendered CDP |
| Home state | Navigation row opacity | 0 to 1 | 500ms | ease | None | CSS transitions, or WAAPI | Row visible at once | CSS-measured |
| Menu arrival | Menu links and search row opacity and transform | Opacity 0 translateY 15px to opacity 1 translateY 0 | 800ms, stagger 150ms per row to 1050ms | linear rendered, ease or unnamed declared | None | CSS keyframes, or WAAPI | Links visible at once | Rendered CDP |
| Menu departure | Menu links and search row opacity and transform | Opacity 1 translateY 0 to opacity 0 translateY 8px | 500ms | linear rendered, unnamed declared | None | CSS keyframes, or WAAPI | Instant swap | CSS-measured |
| Index arrival | Project grid opacity and transform | Opacity 0 translateY 200px to opacity 1 translateY 0 | 800ms, 700ms in category and mobile variants | linear rendered, ease declared | None | CSS keyframes, or WAAPI | Grid visible at once | Rendered CDP |
| Index departure | Project grid opacity and transform | Opacity 1 translateY 0 to opacity 0 translateY minus 200px | 700ms | ease declared | None | CSS keyframes, or WAAPI | Instant swap | CSS-measured |
| Burger toggle | Burger lines transform, width, left, top | Four hairlines to X and reverse | 250ms each | ease-in-out | None | CSS transitions, or WAAPI | Instant X swap | Rendered CDP |
| Burger toggle | Burger wrap transform | Resting to rotated state | 500ms | ease-in-out | None | CSS transitions, or WAAPI | No rotation | CSS-measured |
| State or hover | Wordmark and burger colour and opacity | Body grey to white or reverse | 400ms each | ease | None | CSS transitions, or WAAPI | Instant colour | Rendered CDP |
| Search open | Search input opacity | 0 to 1 | 300ms | ease | None | CSS transitions, or WAAPI | Instant input | CSS-measured |
| Search label | Search label opacity | Resting to faded | 500ms | ease | None | CSS transitions, or WAAPI | Instant label | CSS-measured |
| Modal moment | Dim overlay opacity and right edge | Transparent to fifty percent black | Opacity 600ms delay 100ms, edge 100ms; reverse delay 300ms | ease | Locks interaction beneath | CSS transitions, or WAAPI | Instant overlay | CSS-measured |
| Tile or featured hover | Title opacity and arrow transform | Resting to full, arrow shifts 15px right | 400ms each | ease | None | CSS transitions, or WAAPI | Arrow shown without shift | CSS-measured |
| Gallery change | Inner gallery frame opacity | Frame to frame cross-fade, looping | 1200ms fade, 5000ms hold | ease | None | Swiper fade, or CSS opacity stack | Single still frame | JS-measured |
| Strip change | Three-up project strip position | Group to group slide, 34px gaps | 800ms | ease, library default | None | Swiper, or scroll-snap with buttons | Instant group swap | JS-measured |
| Anchor choice | Window scroll position | Current to target section | 1000ms, or 1000ms to 3000ms by distance for long jumps | Power2 ease-in-out | Smooth scroll, cancellable | GSAP ScrollTo, or native smooth scrolling | Instant jump | JS-measured |
| Text state change | Headings, paragraphs, and labels opacity and colour | Resting to new state | 400ms each | ease | None | CSS transitions, or WAAPI | Instant text | CSS-measured |

## Responsive

Breakpoints cluster at 768px, 769px, 1023px, 1024px, 1216px, 1408px, and 1600px. Above 1408px the navigation padding is 60px by 120px, the menu column is at least 600px wide, and project titles sit below tiles with years and categories visible. Between 1024px and 1407px the menu column is at least 480px wide and the index offset narrows. Between 769px and 1023px navigation padding is 30px by 60px and the index keeps two columns with tighter gutters. At 768px and below the menu column becomes full width with 40px by 30px padding, the index stacks beneath the links in one or two narrow columns, tile titles return to white over the image, and the burger hit area stays at least 44px. The measured phone cover at 390px width shows no horizontal overflow and no headline, because the cover state has none. Test at 390px by 844px, 768px, 1024px, and 1920px widths, in portrait and landscape, and confirm the film placeholder always covers without letterboxing or sideways scrolling.

## What does not exist

There is no online shop, no checkout, no pricing table, no blog, no project detail page in this build, no team directory with real people, no awards list, no map, no live chat, no cookie consent banner, no autoplay sound, and no form that transmits data beyond the search filter demonstration. Cover frames, project tiles, and the featured image are placeholders and demonstrations only. Social links are plain text destinations to fictional profiles, written so they never resolve to a real account, for example a profile address at profiles.cairnlight.example for the practice page. Do not invent rankings, revenue figures, or headcount claims to fill space.

## Build

Build one semantic page with a header navigation row, a main element containing the cover state and the menu and index state, and no separate footer. Use landmarks, one top-level heading that names the practice for assistive technology even though the cover looks empty, and a heading order that never skips a level. Implement the motion system with CSS custom properties for the palette, class toggles for cover, menu, and transition states, and keyframes for the staggered rises and index sheet. A fade slider library or a plain CSS opacity stack both satisfy the cover if the 1200ms fade and 6000ms hold match. The burger, wordmark, cover button, menu links, filter choices, search input, and project tiles all need visible focus states. State changes need focus management, title updates, and polite announcements. Keep every media block as a labelled placeholder with a fixed aspect ratio so layout never shifts while media loads.

## Verify

Check that the header metadata matches this specification, that the palette hex values appear exactly as written, and that no real practice, project, person, place, price, or copied sentence appears anywhere in the build. Confirm the cover state, six menu links, search row, filter row, and at least twelve fictional project tiles are present. Exercise the cover button, burger, wheel transition, menu links, search, filters, and return to cover by keyboard alone. Measure the key timings against the motion table: 250ms burger lines, 300ms search and centred navigation, 400ms colour and hover, 600ms to 800ms curtain, 800ms staggered rises with 150ms steps, and 1200ms cover fades with 6000ms holds. Test reduced motion, 390px width with no horizontal overflow, portrait and landscape cover crops, and visible focus on every control. The page is done when it feels like a quiet white room behind a single moving building portrait, and every placeholder is honestly labelled.
