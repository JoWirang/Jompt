---
title: Aldervane Reel — Director Archive
sourceUrl: https://www.johanrenck.com/
siteType: Music, Film & Entertainment
author: agot
tags: director portfolio, filterable grid, dark archive, lightbox, music video
---

# Aldervane Reel — Director Archive

## Role

You are a senior front-end engineer building a single-page director archive for a fictional filmmaker. The page is a dark, dense, thumbnail-first catalogue: a slim header, a row of category filters, and a large grid of ninety-four work cards, each opening a lightbox. There is no hero headline, no marketing copy, and no footer pitch. The work itself, arranged in a tight mosaic of stills with captions underneath, is the entire statement. Build it as one self-contained page with placeholder media boxes instead of real photography or film stills.

## Goal

Recreate the measured structure, palette, typography, spacing, filtering behaviour, lightbox behaviour, and motion of the reference homepage, using entirely fictional names, titles, and copy. A visitor should land on a near-black page, see a small wordmark and a Contact link at the top, choose among four work categories or show everything, scan a four-column grid of captioned thumbnails, and click any card to open it large in a lightbox with previous and next controls. Every timing in the motion table must be implemented at the stated millisecond value with the stated easing, and every colour must use the stated hex value.

## Rules

- Use only fictional people, clients, titles, and copy. No real director, studio, broadcaster, brand, performer, or production name may appear anywhere in the build.
- Media are labelled placeholder boxes, never real images or video files. Each placeholder states its role and aspect, for example a box labelled as a film still placeholder. Seventy-three cards represent moving-image work, twenty represent photo series, and one represents a single image; in the reference code there are zero video elements on the homepage itself, so the moving-image cards are still thumbnails that open a player placeholder inside the lightbox.
- Do not invent sections that the reference does not have. There is no hero, no biography block, no awards list, no newsletter form, no pricing, and no testimonial area on this homepage.
- Keep the page dark throughout. The background, header, cards, and lightbox all sit in the same charcoal-to-black range; light text is a mid grey, never pure white body copy.
- Filtering must reflow the grid with animated repositioning, not an instant swap. Cards that leave a filter fade and scale away; cards that remain glide to their new positions.
- Respect reduced-motion preferences: where the reference stylesheet disables a transition under that preference, do the same, and elsewhere shorten or remove travel while keeping state changes legible.
- The contact route is a plain link and a fictional address written as hello@aldervane.example in running text where needed, never as a real mailbox.
- Accuracy note for the builder: this specification was derived without a live browser session, from fetched DOM, CSS, and JavaScript plus rendered animation capture at desktop and mobile viewports. Mobile behaviour is partly read from media queries, so treat exact mobile pixel values as measured where stated and as faithful approximations where a range is given.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet and inline rules:

- Page and section background: #222222, a flat charcoal. The main section also declares the same value as rgb(34, 34, 34); use #222222 everywhere the page ground shows.
- Header background: #222222. Header bottom strip, where present, is #f1f1f1, but it is barely visible against the dark page and should not become a light band in the replica.
- Primary text, headings, links, and filter labels: #c4c4c4.
- Link hover: #9e9898.
- Card inner background: #000000, with a 1px solid border in a near-black tone equivalent to #121212 and 1px of padding, so each thumbnail sits inside a hairline black frame.
- Card shadow: 0 0 4px rgba(25, 25, 25, 0.3). The caption block under a card carries a three-sided shadow, 4px 0 4px -4px, -4px 0 4px -4px, and 0 4px 4px -4px, all rgba(25, 25, 25, 0.3), so card and caption read as one attached unit.
- Filter button background: #4f4f4f. Selected and hovered filter text stays #c4c4c4, with a text-shadow of 0 0.01em 0 #c4c4c4 giving the selected label a faint doubled edge.
- Primary accent variable: #446084, a muted slate blue. It is declared as the theme primary colour but is used sparingly; do not let it become a visible brand colour on the homepage. Reserve it for focus rings and small interactive accents if needed.
- Supporting greys that appear in the wider stylesheet and may be used for borders, dividers, and disabled states: #ececec, #dddddd, #cccccc, #333333, #111111, #666666, #555555, #777777, #999999, #eeeeee, and #f1f1f1. Pure #ffffff appears in the stylesheet for overlays and icon work; keep it out of body text.
- Loader dots: #777777 squares, 11px, described in the lightbox section.

Typography:

- Body and headings: a serif text face in the Source Serif family style, weight 400 for body and 600 for headings, falling back to a generic serif and then sans-serif. Body size is the browser default scale, effectively 16px, with a preset normal size of 16px and a huge preset of 42px that the homepage does not visibly use because there is no headline.
- Navigation and filter-adjacent links: a humanist sans in the Lato style, weight 700, uppercase treatment where the header presents it, small sizes.
- Filter labels: 12px, colour #c4c4c4.
- Card title line: serif, modest size, with 20px padding below the title inside the caption block. The description line under it is capped at a 150px maximum height.
- An alternate script face is loaded by the theme but is not visibly used on this homepage; do not introduce script lettering.
- There is no h1, h2, or h3 element on the reference homepage. Do not add a visible headline to compensate. The wordmark in the header and the card captions carry all typographic identity. For accessibility, a visually hidden heading is acceptable, but it must not change the layout.

## §2 Header

The header is a dark bar, background #222222, with a main row 90px tall on desktop. On the left sits a wordmark placeholder 200px wide, its image capped at 90px maximum height, vertically centred in the row. The wordmark is a fictional director name set as a simple graphic placeholder box labelled as a wordmark; do not reproduce any real signature or logo. On the right, the header carries a single Contact link and a social icon link. That is the whole navigation on the homepage: no menu of work categories in the header, because categorisation lives in the filter row above the grid. Keep the header visually quiet, grey on charcoal, with generous empty space between wordmark and links.

Header behaviour measured in CSS: the header wrapper transitions background-color and opacity over 300ms. The header background layer transitions background over 400ms. The logo image transitions max-height over 500ms, because a stuck or shrunken header state reduces the main row to 70px and the logo cap to 70px. A sticky variant exists in the stylesheet with a jump animation of 600ms translating from -100% on the Y axis to 0, and a fade variant of 600ms from opacity 0 to 1; the homepage header is configured with a sticky class, so implement a sticky header that, once stuck, sits at 70px tall. Under a reduced-motion preference the sticky jump is replaced by the fade. On viewports up to 549px wide, the header main row is 70px tall and the logo cap is 70px from the start.

Skip-to-content link: the reference includes one before the header. Include it, visually hidden until focused, pointing at the main grid region.

## §3 Filter row

Directly above the grid, inside the same charcoal section with 30px padding top and bottom, sits the filter row. It offers five choices in this order: Show all, then four category filters. For the fictional replica, label the categories as Film and Series, Music Videos, Commercials, and Photography. The four categories hold thirty-eight, twenty-one, fifteen, and twenty items respectively, totalling ninety-four cards. Do not assign those counts to the labels in visible copy; the counts are for the builder's data set so the grid density and filter results feel right.

Filter buttons use the #4f4f4f background with #c4c4c4 text at 12px. The selected filter keeps #c4c4c4 text and gains the faint text-shadow described in the palette section. Hovering a filter also keeps #c4c4c4 text; the change is in emphasis, not hue. Rendered capture shows the selected state animating outline-width over 200ms linear when a filter is chosen, so give the buttons a transparent outline that grows or settles on selection with that timing. A search form exists in the underlying gallery system but is not presented as a visible search box on this homepage; do not add one. On narrow screens the filters collapse into a mobile dropdown arrangement; implement a compact select-like control or a horizontally scrollable row below 550px, keeping all five choices reachable.

Filtering behaviour: choosing a category animates the grid. Cards outside the category fade and scale out; remaining cards glide to fill the space. Rendered capture of a filter click shows dozens of simultaneous 450ms ease-out web animations on card wrappers, plus transform and opacity transitions of 450ms ease-out on card inners and caption blocks. The whole reflow should feel like one coordinated shuffle lasting about half a second, not a sequence of separate fades. Choosing Show all restores all ninety-four cards with the same motion.

## §4 Work grid

The grid container has 4px padding. On desktop each card is one quarter of the row width and one fifth in height proportion, giving a four-column mosaic of wide, short thumbnails. Captions are attached under each thumbnail, inside the same card unit, so the visible rhythm is image, then two lines of text, repeated. There are ninety-four cards: seventy-three moving-image pieces, twenty photo series, and one single image. Every card is clickable and opens the lightbox.

Card construction, from outside in: an outer card element positioned by the grid layout engine; an inner frame with background #000000, 1px solid near-black border, 1px padding, and the 4px soft shadow; a media area holding the thumbnail placeholder; an overlay layer area; and a caption block attached below with the three-sided shadow. The thumbnail placeholder fills the media area as a cover-cropped box. In the reference, thumbnails are background images with centre positioning and a higher-resolution variant for mobile; in the replica, a labelled placeholder box with the same cover behaviour and centre focal point is correct. Give each placeholder a slightly varied charcoal tone so the mosaic reads as imagery at a glance, and label it unobtrusively as a still placeholder.

Caption content: first line is a fictional client or production name, second line is a quoted fictional work title. Examples of the pattern, all invented: a streaming service name over a quoted feature title, a fashion house over a quoted campaign title, a performer name over a quoted song title. Keep the pattern of name over quoted title for every card, vary the names across film, music, advertising, and photography, and never reuse a real title. The title line has 20px padding below it inside the caption; the description line is capped at 150px height. Caption text is #c4c4c4 on the dark ground.

Card hover: the thumbnail transitions all properties over 400ms ease. Overlay layers on cards transition all properties over 450ms with overshoot cubic-bezier curves, specifically cubic-bezier(0.175, 0.885, 0.320, 1.275) and cubic-bezier(0.680, -0.850, 0.265, 1.850), both at 0ms delay, on different overlay elements. In practice the homepage captions sit under the cards rather than over them, so keep hover effects restrained: a slight thumbnail emphasis and caption brightening are enough, timed at 400ms to 450ms. Do not add zooming image scales that the reference does not show.

Initial load: rendered capture shows the grid assembling with every card inner and caption transitioning transform and opacity over 450ms ease-out, and every card wrapper running a 450ms ease-out web animation as the layout engine positions it. Implement an entrance where cards settle into place over 450ms ease-out, all together rather than in a long stagger. The page body height at a 1920 by 1000 viewport measured about 6669px, which is the natural consequence of ninety-four captioned cards in four columns; do not paginate or truncate the grid. A back-to-top control exists at the page end; include a small circular button that returns to the top.

## §5 Lightbox

Clicking a card opens a full-screen lightbox. The backdrop is fixed, full width, starting at height 0 and opacity 0, transitioning opacity over 300ms ease and height over 0ms linear with a 200ms delay when closing. When shown, it takes full height and transitions opacity over 400ms ease with a 50ms delay and height over 0ms linear with no delay. Rendered capture of opening a card shows the shown backdrop transitioning opacity over 250ms ease-in, so the opening fade is in the 250ms to 400ms range; implement 400ms ease with the 50ms delay as the stylesheet states, and accept the captured 250ms ease-in as the same gesture measured mid-flight.

Inside the lightbox, moving-image cards present a player placeholder box at a wide aspect, photo series present a large image placeholder, and the single image card presents one large placeholder. The reference loads a media player library for the lightbox, but the homepage code contains zero video elements; the replica must use a labelled player placeholder with a play affordance drawn in CSS, never a real video file or an external embed. Side navigation controls are fixed at mid-height, 68px tall and 50px wide, vertically centred with a -34px top margin, transitioning all properties over 300ms ease-out with a 350ms delay, so they arrive slightly after the backdrop. A basic side-nav variant is 44px wide with all properties transitioning over 300ms ease-out and no delay. The close control is 28px square with a 42px line height, transitioning all properties over 200ms ease. A caption or title area accompanies the media; keep it in the same grey serif treatment. Escape closes the lightbox, and the backdrop returns through the closing transition described above.

Loader: while lightbox media loads, a 74px square loader sits centred, fixed at 50% top and left with -37px margins, border radius 6px, starting at opacity 0 and transform scale(0.75) translate3d(0, 7px, 0), transitioning opacity over 250ms ease-in and transform over 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55). When shown it reaches opacity 1 and no transform. Inside it, four 11px squares in #777777 run a 2000ms linear infinite keyframe cycle, offset by negative delays of 0ms, -500ms, -1000ms, and -1500ms, translating and rotating through a small square path while scaling to 0.3 at the quarter points. This loader is a loading artefact: implement it for fidelity during lightbox opening, but it is not counted as a genuine content animation in the motion table. An audio tracklist panel variant slides from bottom -100% over 550ms ease; the homepage does not present audio cards, so this is optional and should not be built as a visible feature.

## §6 Footer and contact

The footer is minimal. The absolute footer strip is hidden by custom CSS, so do not build a large footer. What remains is a small copyright line in the footer area and the same social icon link as the header. For the fictional replica, the line reads as a copyright notice for the fictional director with the current year written as a number, and nothing else. There is no footer navigation, no address, no phone number, and no newsletter signup. The Contact link in the header leads to a contact page in the reference; in this single-page replica it may open a simple contact overlay or anchor to a small contact block containing the fictional address hello@aldervane.example written in a sentence, plus the social link. Keep that block as quiet as the rest of the page.

## §7 Interaction summary

- Load: header present immediately, grid cards settle over 450ms ease-out as the layout positions them, captions attached under thumbnails.
- Filter: click a category, grid reflows over 450ms ease-out, selected filter outline animates over 200ms linear, Show all restores everything.
- Hover: thumbnail emphasis over 400ms ease, overlay layers over 450ms overshoot curves, links shift from #c4c4c4 to #9e9898.
- Card click: backdrop fades in over 400ms ease after 50ms, loader appears if needed, side controls arrive over 300ms ease-out after 350ms, close control responds over 200ms ease.
- Scroll: header sticks and shrinks from 90px to 70px, logo cap from 90px to 70px over 500ms, back-to-top appears near the end.
- Keyboard: filters and cards are focusable, Enter opens the lightbox, Escape closes it, arrow keys move between lightbox items.


## §8A Motion Table

Sources are labelled per row. CDP rendered means the animation was captured running in a real browser engine at a 1920 by 1000 viewport, with a 390 by 844 mobile pass. CSS measured means the timing was read from inside transition or animation declarations in the fetched stylesheet. JS literal means a value read from fetched script. Rows whose trigger was not exercised are labelled CSS-measured and must not be presented as observed. The four loader-dot animations are excluded from the genuine count as loading artefacts; the genuine rendered total on load was 472 events, being 376 card transitions and about 96 layout web animations, with a further filter-and-lightbox interaction pass capturing 290 events including the filter, reflow, and backdrop rows below.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, grid layout | Each card inner, transform and opacity | Offset and transparent to placed and opaque | 450ms, 0ms delay, no stagger, 94 cards | ease-out | Runs once on load, independent of scroll | Grid layout engine with web animations; free alternative is a hand-rolled FLIP layout with the Web Animations API | Settle instantly at final position | CDP rendered |
| 2 | Page load, grid layout | Each caption block under a card, transform and opacity | Offset and transparent to placed and opaque | 450ms, 0ms delay, no stagger, 94 cards | ease-out | Runs once on load | Same as row 1 | Appear at final position | CDP rendered |
| 3 | Page load and filter reflow | Each card wrapper, transform via web animation | Previous grid position to new grid position | 450ms, 0ms delay, simultaneous | ease-out | Not scroll-linked | Muuri-style grid engine; free alternative is FLIP with element.animate | Jump to new position without travel | CDP rendered |
| 4 | Filter click | Selected filter button, outline-width | Resting outline to selected outline | 200ms, 0ms delay | linear | Not scroll-linked | CSS transition; no library needed | Instant state change | CDP rendered |
| 5 | Filter click | Leaving and entering card wrappers, transform and opacity via web animation | Visible in grid to faded out, or faded in to visible | 450ms, 0ms delay, simultaneous across dozens of cards | ease-out | Not scroll-linked | Grid layout engine; free alternative FLIP plus opacity | Instant show and hide | CDP rendered |
| 6 | Card click, lightbox open | Lightbox backdrop, opacity and height | Opacity 0 and height 0 to opacity 1 and full height | 400ms opacity with 50ms delay, 0ms height; captured opening fade 250ms | ease in stylesheet, ease-in captured | Fixed overlay, page scroll locked while open | CSS transition; no library needed | Fade only, no height animation | CDP rendered and CSS measured |
| 7 | Lightbox close | Lightbox backdrop, opacity and height | Opacity 1 and full height to opacity 0 and height 0 | 300ms opacity, height 0ms with 200ms delay | ease, height linear | Fixed overlay | CSS transition | Instant removal after fade | CSS measured |
| 8 | Card hover | Thumbnail, all properties | Resting thumbnail to emphasised thumbnail | 400ms, 0ms delay | ease | Not scroll-linked | CSS transition | No hover travel, keep caption brightening only | CSS measured |
| 9 | Card hover | Overlay layers, all properties | Resting overlay to shown overlay | 450ms, 0ms delay | cubic-bezier(0.175, 0.885, 0.320, 1.275) on some layers, cubic-bezier(0.680, -0.850, 0.265, 1.850) on others | Not scroll-linked | CSS transition | Opacity only, no overshoot | CSS measured |
| 10 | Lightbox open | Side previous and next controls, all properties | Hidden offset to visible at mid-height | 300ms, 350ms delay | ease-out | Fixed at mid-height | CSS transition | Appear without delay | CSS measured |
| 11 | Lightbox close control hover | Close control, all properties | Resting to hovered | 200ms, 0ms delay | ease | Fixed in lightbox | CSS transition | Instant | CSS measured |
| 12 | Lightbox loading | Loader box, opacity and transform | Opacity 0, scale 0.75, translateY 7px to opacity 1, no transform | 250ms opacity, 500ms transform, 0ms delay | ease-in for opacity, cubic-bezier(0.68, -0.55, 0.265, 1.55) for transform | Fixed centre | CSS transition | Static loader text instead of motion | CSS measured, artefact excluded from genuine count |
| 13 | Scroll, header sticks | Header wrapper, background-color and opacity; header background layer, background | Transparent or resting to stuck dark bar | 300ms wrapper, 400ms background layer, 0ms delay | ease, the default where none is stated | Triggered by scroll position | CSS transition with a scroll listener; free alternative IntersectionObserver | Instant change | CSS measured |
| 14 | Scroll, header shrinks | Logo image, max-height; header row height | 90px to 70px | 500ms, 0ms delay | ease, default | Triggered with the stuck state | CSS transition | Instant resize | CSS measured |
| 15 | Scroll, sticky header entry | Stuck header, transform | translateY(-100%) to translateY(0) | 600ms, 0ms delay | ease, default | On becoming stuck | CSS keyframes; free alternative a transition on transform | Replaced by a 600ms opacity fade, as the stylesheet specifies | CSS measured |
| 16 | Link hover | Navigation and text links, colour and related properties | #c4c4c4 to #9e9898 | 200ms to 300ms depending on the link class, 0ms delay | ease, default | Not scroll-linked | CSS transition | Instant colour change is acceptable | CSS measured |
| 17 | Image load | Images and background layers, opacity | Opacity 0 to opacity 1 when loaded | 1000ms, 0ms delay | ease, default | As each thumbnail loads, including during scroll | CSS transition with a loaded class | Appear immediately | CSS measured |
| 18 | Button and form control hover | Buttons, transform, border, background, shadow, opacity, colour | Resting to hovered | 300ms, 0ms delay | ease, default | Not scroll-linked | CSS transition | Colour change only | CSS measured |

Notes on unbuilt motion: the theme stylesheet contains scroll-reveal rules for elements carrying a data-animate attribute, with filter over 1300ms, transform over 1600ms, and opacity over 700ms ease-in, plus delay steps of 100ms up to 1000ms, all inside a no-preference media query. No element on the fetched homepage carries that attribute, so those rules are dormant. Do not add scroll-reveal entrances to the grid; the captured load motion is the 450ms settle in rows 1 to 3. Slider, dropdown, accordion, and tooltip transitions also exist in the theme stylesheet but have no matching elements on this homepage; they are not part of the replica. Under a reduced-motion preference the stylesheet sets the grid column transition and the toggle transition to none, and keeps a 300ms opacity transition for popup backgrounds; mirror that by disabling grid travel and keeping only short fades.

## Responsive

Breakpoints measured in the stylesheet cluster at 549px, 767px, 849px to 850px, and 860px to 861px, with smaller rules at 420px and 500px. The important behaviours for the replica:

- Above 850px: four-column grid, each card one quarter width, header row 90px, filter row as buttons.
- Between 550px and 849px: the grid narrows; keep at least two columns and let card height proportion grow so captions stay attached and readable. Header remains dark with the wordmark left and Contact right.
- At or below 549px: header row 70px, logo cap 70px, body font size 100 percent of default, and each card becomes full width, one per row, with a taller height proportion of three quarters. The captured mobile pass at 390 by 844 showed no horizontal overflow, scroll width equal to the 390px viewport, and a very long page of about 30875px, which is the honest consequence of ninety-four full-width captioned cards. Do not hide cards on mobile to shorten the page.
- Filters on mobile collapse to a dropdown-style control; all five choices remain available and the reflow animation still runs at 450ms ease-out.
- Lightbox on mobile fills the viewport, side controls remain at mid-height but may shrink toward the edges, and the player or image placeholder keeps its aspect with cover behaviour.
- Touch targets: filter choices and lightbox controls should be at least 44px in their smaller dimension on touch devices, even where the desktop control is 28px.

## What does not exist

- No hero section, headline, subheading, or call-to-action banner.
- No biography, about text, awards, press quotes, or client logo wall.
- No video element, autoplay background, or embedded player on the homepage; moving-image work is represented by thumbnails and a lightbox player placeholder.
- No search box presented to the visitor, despite search machinery existing in the underlying gallery system.
- No pagination, load-more button, or infinite scroll; all ninety-four cards are on the page.
- No newsletter form, pricing, shop, cart, or booking flow.
- No visible footer navigation, address, phone number, or social feed; only a copyright line and a social icon.
- No scroll-reveal entrance animations on grid cards, despite dormant theme rules for them.
- No light theme or theme toggle; the page is dark at every viewport.
- No real names, titles, stills, logos, or copy from the reference; everything visible is fictional.

## Build

Build one self-contained page. Structure: skip link, header with wordmark placeholder, Contact link and social icon, main section with 30px vertical padding on #222222 containing the filter row and the grid, a minimal footer with the copyright line and social icon, a back-to-top button, and a lightbox overlay with backdrop, loader, media placeholder area, caption, side controls, and close control. Data: ninety-four fictional cards, each with a category among the four, a type among moving-image, photo series, and single image in the proportions seventy-three, twenty, and one, a fictional client or production name, and a quoted fictional title. Category sizes are thirty-eight, twenty-one, fifteen, and twenty. Interleave categories in the Show all order so the mosaic mixes film, music, commercial, and photography work rather than grouping it.

Implement the grid with a layout engine that can animate repositioning: a Muuri-style grid library is what the reference uses, and a free alternative is a FLIP implementation with the Web Animations API, measuring each card before and after filtering and animating transform and opacity over 450ms ease-out. Cards are absolutely positioned by the engine inside a relatively positioned container whose height the engine sets. Filtering toggles card visibility and triggers the reflow; the selected filter button gets the selected class and the 200ms linear outline transition. The lightbox is a fixed overlay toggled by card click, with the backdrop transitions, loader, side controls, and close behaviour timed as specified. Header stickiness uses a scroll listener or IntersectionObserver adding the stuck class, shrinking the row and logo cap with the 500ms transition. Placeholder media are boxes with cover behaviour, varied charcoal tones, and small labels; the lightbox player placeholder adds a drawn play triangle and a progress bar line, with no real playback. Fonts: load a serif text face and a humanist sans from a free font source, or use system serif and sans stacks with the same weights and sizes. No external images, no external video, and no analytics or tracking scripts.

## Verify

- Count the cards: ninety-four total, seventy-three moving-image, twenty photo series, one single image, category sizes thirty-eight, twenty-one, fifteen, and twenty.
- Check the palette: page ground #222222, text #c4c4c4, hover #9e9898, card frame #000000, filter background #4f4f4f, accent variable #446084 kept out of sight.
- Check the header: 90px row and 200px wordmark area on desktop, 70px row at or below 549px, stuck state at 70px with the logo cap animating over 500ms.
- Click each filter: the grid reflows over about 450ms ease-out, the selected outline animates over 200ms linear, and Show all restores ninety-four cards.
- Open a card of each type: backdrop fades over 400ms ease after 50ms, side controls arrive over 300ms ease-out after 350ms, Escape closes with the 300ms fade and delayed height collapse.
- Hover a card and a link: thumbnail emphasis over 400ms ease, link colour from #c4c4c4 to #9e9898.
- Resize to 390 by 844: one card per row, no horizontal overflow, filters still usable, lightbox still fills the screen.
- Enable reduced motion: grid travel and sticky jump are disabled or replaced by fades, and every state change remains legible.
- Search the build for real names, real titles, currency symbols, and external media URLs; there must be none. Confirm every media area is a labelled placeholder.
