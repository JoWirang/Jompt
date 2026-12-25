---
title: Larkmere Press — Artist Editions and Work
sourceUrl: https://www.jonpilkington.co.uk/
siteType: Portfolio
author: agot
tags: artist portfolio, editions shop, marquee ticker, mixed grid, landing overlay
---

# Larkmere Press — Artist Editions and Work

## Role

You are a senior front-end engineer building a single-page artist portfolio with a small editions shop woven through it. The page opens behind a full-screen landing overlay with a huge wordmark and an Enter prompt, then reveals an off-white page: a pale green scrolling ticker, a sticky header with three menu groups, and a loose editorial grid where work pieces, update entries, and purchasable editions sit side by side at different sizes and heights. A fixed Refresh button reshuffles the grid. Everything is quiet, mono-spaced in its labels, and uppercase in its navigation. Build it as one self-contained page with placeholder media boxes instead of real artwork photography.

## Goal

Recreate the measured structure, palette, typography, grid rhythm, ticker, landing overlay, cart drawer, and motion of the reference homepage, using entirely fictional names, titles, and copy. A visitor should first meet the landing overlay, enter, then browse twelve mixed cards in a twenty-column editorial grid, read edition sizes and prices written in words, open a cart drawer that starts empty, and press Refresh to watch the cards fade out and return in a new arrangement with a short stagger. Every timing in the motion table must be implemented at the stated millisecond value with the stated easing, and every colour must use the stated hex value.

## Rules

- Use only fictional artist, collaborator, publisher, and work names. No real person, studio, publisher, brand, or artwork title may appear anywhere in the build.
- Media are labelled placeholder boxes, never real images or video files. The reference homepage code contains three video elements, all muted, looping, and autoplaying inside cards, plus ten images; in the replica those become three moving-image placeholder boxes with a play affordance and ten still placeholder boxes, each labelled with its role and aspect ratio.
- Prices are written in words, never with currency symbols or codes. For example, an edition priced at two hundred, another at one thousand two hundred forty-five, another at sixty, and another at three hundred twenty, each followed by the word for the amount in running text.
- Do not invent sections the reference does not have. There is no hero headline under the landing overlay, no biography block, no newsletter form on the homepage, and no testimonial area.
- Keep the palette to off-white, near-black, and pale green, with one small red sold-out dot as the only saturated accent.
- The ticker must loop seamlessly and pause on hover. The Refresh reshuffle must fade cards out, reorder them, and fade them back in with the measured stagger.
- Respect reduced-motion preferences: stop the ticker travel, remove the stagger, and make overlay and drawer changes instant or simple fades, while keeping every control usable.
- The contact route is a plain link and a fictional address written as studio@larkmere.example in running text where needed, never as a real mailbox.
- Accuracy note for the builder: this specification was derived without a live browser session, from fetched DOM, CSS, and JavaScript plus rendered animation capture at desktop and mobile viewports. The fetched page payload and one stylesheet were truncated in transit, so cart-drawer interior detail beyond the measured shell, and any motion inside two empty script chunks, are described only where measured and otherwise labelled as unmeasured. Mobile behaviour is partly read from media queries.

# Replica Specification

## §1 Palette and type

Palette, measured from the design tokens in the stylesheet:

- Off-white ground: #f0eae4. This is the page background, the landing overlay background behind its media, the cart drawer background, and the route overlay background.
- Near-black ink: #151414. Body text, header text, logo fill, and borders use this colour. Selection styling inverts to white text on a black background, using #ffffff on #000000.
- Pale green: #d2d2b3. This fills the ticker bar, the mobile navigation overlay, and, at eighty percent opacity over the page, the cart drawer underlay. The green is also declared with red-green-blue components 210, 210, 179 for that translucent use, and the off-white with components 240, 234, 228.
- Sold-out red: #c51d0c, used only as a 9px circular dot before the title of an unavailable edition, whose price is struck through.
- Placeholder and hairline greys from the reset layer: #e5e7eb for default borders and #9ca3af for placeholder text. Use them sparingly so the page stays warm off-white rather than cool grey.
- Landing overlay dim: black at forty percent opacity over the landing media, with the wordmark and Enter prompt in #ffffff.
- Refresh button: transparent with a 10px backdrop blur and a 30px border radius, so the grid shows through it softly.

Typography:

- Primary face: a grotesk sans in the Founders Grotesk style, weight 400 loaded and body weight 500, letter-spacing 0.03em on desktop and 0.01em at or below 767px, line-height 1.2. Base size 16px on wide screens, 15px between 1024px and 1200px, 14px between 768px and 1023px, and 16px again at or below 767px. Fall back to a generic sans-serif.
- Mono face: a grotesk mono in the same family style, used for the ticker, card titles and dates, edition classification labels, prices, quantity controls, the Refresh button, the Enter prompt, and footer links. Mono labels are uppercase.
- Script face: a hand-drawn script display face, loaded for large expressive lettering; on the homepage the wordmark itself is a graphic, so use the script face only if a large display word is needed, and never for body text.
- Size tokens: extra-large 24px, large 20px, base 16px, medium 14px, small 12px on wide screens, stepping down to extra-large 22px, large 18px, base 15px or 14px in the middle ranges, and extra-large 22px with large 18px on small screens while base returns to 16px.
- Spacing token: base padding 40px on wide screens, 30px between 768px and 1200px, 20px at or below 767px. Header height 70px, ticker height 40px, site maximum width 1728px.
- There is no h1 on the reference homepage. Card titles are h3 elements and dates are h4 elements. Do not add a visible headline; the landing wordmark and the header logo carry the identity. A visually hidden heading is acceptable for accessibility if it does not change layout.

## §2 Ticker

At the very top sits a ticker bar, 40px tall, background #d2d2b3, full width, padded horizontally by the base padding token, with overflow hidden and vertically centred content. Inside, a list of items scrolls horizontally in a seamless loop. Each item is mono, uppercase, laid out inline with a 1ch column gap, and items are separated by a bullet character, with a trailing bullet after each repeated list. The fictional ticker copy announces a studio publication and where to find it, in the pattern of a short title, a collaboration credit with two fictional partners, and an availability note. Repeat the list ten times so the loop is seamless at wide viewports; rendered capture counted ten scrolling lists, each running the same animation.

Motion: the list animates transform from translate(0) to translate(calc(-100% - 1ch)) over 20000ms, linear, infinite, direction normal, with the duration supplied per element as an inline custom property of twenty seconds. Hovering the ticker pauses the animation. This is the one continuously running animation on the page and the genuine rendered motion captured on load. Under reduced motion, stop the travel and show a static first item.

## §3 Header

Below the ticker, a sticky header at top 0, z-index 10, with a bottom margin of twice the base padding, reducing to one base padding between 768px and 1200px. Its inner navigation row is 70px tall, padded horizontally by the base padding, and laid out on a twelve-column grid with no row gap and a base-padding column gap. The logo occupies columns one to three, its graphic capped at 300px maximum width and a height of the row minus the base padding, filled with the current text colour. The primary menu sits in columns four to six, the secondary menu in columns eight to ten, and the shop menu in columns ten to twelve, right-aligned. Menus are horizontal flex rows with 25px column gaps; items are uppercase. The fictional menu labels follow the reference pattern: Work, About, Collaborations, Studio, Contact in the primary and secondary groups, then Editions as a bordered pill link with 8px top, 15px side, and 9px bottom padding, and a Cart button showing a count of zero in parentheses.

Link behaviour: hovering a menu link, or the active route link, strikes it through with a line-through decoration. The cart button does the same on hover. The header transitions colour over 300ms ease-in-out, because opening the mobile navigation forces the header text to near-black over the green overlay. At or below 1023px the twelve-column row collapses to two columns, logo and a Menu trigger; the horizontal menus hide, the logo cap reduces to 240px, and the Menu trigger appears, uppercase and unstyled as a button. The mobile navigation overlay is fixed, full width, height 100svh, background #d2d2b3, padded by header height plus ticker height at the top and base padding at the sides, with the primary menu centred in a column at large size, the Editions pill full width below it, and secondary links in a lower row. It fades in and out with an opacity transition of 300ms, entering from and leaving to opacity 0. The easing for that fade is not stated in the stylesheet; use the default ease and label it as such.

## §4 Landing overlay

Before the page content, a landing overlay covers the viewport: fixed, inset 0, width 100 percent, height 100dvh, z-index 10, cursor pointer, background #f0eae4. A media layer fills it with cover behaviour and centre positioning, dimmed by a black overlay at forty percent opacity. Centred over that is the fictional wordmark as a large white graphic, width calc(100% - 280px) on desktop using seven base paddings, maximum width 1200px, full height, positioned at 50 percent top and left with a translate(-50%, -50%) transform. At or below 767px the wordmark width becomes calc(100% - 40px), two base paddings. Near the bottom, an Enter button sits centred at left 50 percent with translate(-50%), bottom offset five base paddings, which is 200px on desktop, mono, uppercase, white, underlined with 1px thickness and 5px underline offset. Clicking anywhere on the overlay, or the Enter button, dismisses it and reveals the page. The dismissal timing was not measured in the fetched code; implement a fade of the overlay to opacity 0 and then remove it, label that duration in code as a builder choice rather than a measured value, and keep it short enough that the ticker and grid feel immediately present. In the replica the landing media is a labelled full-screen placeholder box, still or moving-image, under the same forty percent dim. Do not trap the visitor: the overlay must dismiss on click, on Enter key, and must not reappear on scroll.

## §5 Mixed grid

The main content has a top margin of one base padding, removed at or below 767px. The grid is padded horizontally by the base padding and divided into twenty columns. Twelve cards sit in it in a repeating pattern of work piece, update entry, and edition product, arranged so neighbours start at different columns and heights. The measured sequence of card kinds and positions is: work at left, update at centre, product at right, product at left, work at centre, update at right, update at left, work at centre, product at right, work at left, update at centre, product at right. Each card carries row parity and column position classes that drive its offset: even-row centre cards and odd-row left and right cards get a top margin of 20vh on desktop, 10vh between 768px and 1023px, and none on small screens; even-row right cards get 10vh, then 5vh, then none. Every card has a bottom margin of 20vh on desktop, 10vh in the middle range, and none on small screens, where instead the grid uses an 80px row gap. After the last card, a spacer of twice the base padding closes the grid. The captured desktop body height was about 5645px and the mobile body height about 7549px at 390 by 844, with no horizontal overflow; that long, airy scroll is correct and must not be compressed.

Card kinds:

- Work card: a media area with an aspect ratio, then a details block in mono uppercase, title and year, the year right-aligned. On hover-capable devices the details start at opacity 0 with pointer events off and fade to opacity 1 on hover over 300ms ease-in-out; a no-hover variant keeps them always visible. Media ratios measured on the page include 1.333333, 1.896296, and 1.777778. Three of the cards carry moving-image placeholders in place of stills.
- Update entry: a media area, then a mono uppercase title with a date at the right, the title padded left by the base padding on wide screens and unpadded at or below 1200px, date padded right by the base padding on wide screens. Dates follow a month and year pattern written as two numbers separated by a dot, for example a fictional entry dated in the fifth month of a recent year.
- Edition product: a media area at a 5 by 6 aspect ratio, then mono uppercase details: title, classification label padded left by the base padding, and price right-aligned and padded right by the base padding. Classification labels state the edition size in words, such as edition of fifty, edition of fifteen, or edition of one hundred thirty. Prices are written in words as required by the rules. An unavailable edition shows the 9px red dot before its title and a struck-through price. Fictional edition titles should sound like print titles, two or three words with an occasional parenthetical subtitle, and years where shown are plain four-digit numbers.

Initial reveal: cards carry a stagger fade-in attribute, with items starting at opacity 0 in the stylesheet. The script that animates that first reveal was not present in the fetched chunks, two of which arrived empty, so its duration is unmeasured. Implement the reveal with the same values as the measured Refresh return, 600ms with a 35ms stagger and a power2.out ease, and label those numbers in code as borrowed from the Refresh behaviour rather than measured for first load. Cards must end at opacity 1 even if scripting fails; use a no-script fallback that overrides the initial opacity.

## §6 Refresh button

Fixed at the bottom right, offset by the base padding on both sides, z-index 1, sits the Refresh button. It is mono, uppercase, laid out inline with a half base-padding column gap, padding 4px top and bottom, 20px right, 4px left, border radius 30px, with a 10px backdrop blur. Inside it, a 30px square graphic holds three dots. Hovering strikes the label through. Pressing it runs the measured reshuffle: the current cards fade to opacity 0 over 180ms with a power2.out ease, the page scrolls to the top instantly, the cards are reordered into a new arrangement, set to opacity 0, then faded to opacity 1 over 600ms with a 35ms stagger and the same power2.out ease. While that runs, the button carries an animating class and its three dots each run a 400ms ease-in-out keyframe cycle, the first translating to 4.5px, 9.5px, the second to -9.5px on the X axis, and the third to 5px, -9.5px, with transform origin at fifty percent. The dots are a small delight, not a loader; the reshuffle itself is the genuine motion. Keyboard focus must reach the button, and pressing it must not move focus.

## §7 Cart drawer and footer

The cart drawer shell is fixed, inset 0, z-index 25, starting at opacity 0 and visibility hidden. Its underlay is the pale green at eighty percent opacity. The drawer panel is absolute at the right, width 100 percent up to a maximum of 602px, full height, background #f0eae4, ink #151414, starting translated one hundred percent to the right. Its header row is 70px tall, padded by the base padding, with an uppercase title on the left and an uppercase Close button on the right. The empty state reads as a short cart-is-empty message. Line items, when present, use a 150px media column beside details, quantity controls in mono with 10px gaps, a minimum 40px centred quantity number, disabled buttons at opacity 0.25, and a remove button that strikes through on hover; media in a line item uses a 154 by 177 aspect ratio. The drawer opening transition was in the truncated part of the fetched stylesheet and is unmeasured; implement the panel sliding from translateX(100%) to translateX(0) with the wrapper fading in, label the duration in code as a builder choice, and keep the measured starting states exact. The Cart button in the header opens it; Close, the underlay, and Escape close it.

The footer repeats the primary menu labels, a social link, and legal links for terms and delivery, plus a site credit line naming a fictional studio. Footer text is mono and uppercase where the header pattern applies. There is no address, phone number, or newsletter form in the footer. A route overlay, fixed inset 0 with background #f0eae4 at opacity 0 and pointer events none, exists for page transitions; in this single-page replica it may be omitted or kept as an unused layer, but it must never block clicks.


## §8A Motion Table

Sources are labelled per row. CDP rendered means the animation was captured running in a real browser engine at a 1920 by 1000 viewport, with a 390 by 844 mobile pass. CSS measured means the timing was read from inside transition or animation declarations in the fetched stylesheet. JS literal means a value read from fetched script chunks. The genuine rendered total on load was ten events, all of them the ticker lists; no consent, loader, spinner, skeleton, or challenge artefacts were present. An interaction pass hovering and clicking through the page captured the same ten ticker events and nothing else, because the Refresh and reveal tweens run through a script animation library that does not surface as browser animation events; those rows are therefore labelled JS literal, with exact values from the fetched chunk.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, continuous | Each ticker list, transform | translate(0) to translate(calc(-100% - 1ch)) | 20000ms, 0ms delay, infinite, ten lists | linear | Not scroll-linked, runs regardless of scroll position | CSS keyframes; no library needed | Static list, no travel | CDP rendered and CSS measured |
| 2 | Ticker hover | Ticker lists, animation play state | Running to paused | Instant state change while hovered | Not applicable | Not scroll-linked | CSS animation-play-state | Already static | CSS measured |
| 3 | Refresh press, first phase | All grid cards, opacity | Opacity 1 to opacity 0 | 180ms, 0ms delay, no stagger | power2.out | Page then scrolls to top instantly | GSAP-style tween library; free alternative is the Web Animations API with a cubic-bezier approximation of power2.out | Instant fade or no fade | JS literal |
| 4 | Refresh press, second phase | Reordered grid cards, opacity | Opacity 0 to opacity 1 | 600ms, 35ms stagger between cards | power2.out | Starts after the instant scroll to top | GSAP-style tween library; free alternative element.animate with per-card delay of index times 35ms | All cards appear together | JS literal |
| 5 | Refresh press | Three dots in the Refresh button graphic, transform | Resting dots to translated dots, first to 4.5px and 9.5px, second to -9.5px, third to 5px and -9.5px | 400ms, 0ms delay, one cycle | ease-in-out | Fixed button, not scroll-linked | CSS keyframes toggled by a class | Dots stay still | CSS measured |
| 6 | Work card hover | Work card details, opacity and pointer events | Opacity 0 to opacity 1 | 300ms, 0ms delay | ease-in-out | Not scroll-linked; hover-capable devices only | CSS transition | Details always visible, as in the no-hover variant | CSS measured |
| 7 | Mobile navigation open and close | Small navigation overlay, opacity | Opacity 0 to opacity 1 on entry, reverse on leave | 300ms, 0ms delay | Not stated in stylesheet, use default ease | Fixed overlay | CSS transition with enter and leave classes; free alternative a class toggle | Instant show and hide | CSS measured |
| 8 | Mobile navigation state change | Header, colour | Inherited header colour to #151414 while navigation is open | 300ms, 0ms delay | ease-in-out | Header is sticky at top 0 | CSS transition | Instant colour change | CSS measured |
| 9 | First load reveal | Grid cards carrying the stagger attribute, opacity | Opacity 0 to opacity 1 | Unmeasured; builder choice of 600ms with 35ms stagger borrowed from row 4 | power2.out as a builder choice | On load, not scroll-triggered in the measured code | Tween library or Web Animations API | Cards visible immediately | CSS measured initial state, duration unmeasured |
| 10 | Landing overlay dismissal | Landing overlay, opacity then removal | Opacity 1 to opacity 0 | Unmeasured; short builder-chosen fade | Builder choice, keep gentle | Fixed overlay above the page | CSS transition with a click handler | Instant removal | Structure measured, duration unmeasured |
| 11 | Cart open and close | Cart wrapper opacity and visibility, drawer panel transform | Wrapper hidden and panel at translateX(100%) to wrapper visible and panel at translateX(0) | Unmeasured, in the truncated stylesheet portion; builder-chosen slide and fade | Builder choice, ease-out recommended | Fixed drawer, page behind underlay | CSS transition with a class toggle | Instant show and hide | Starting states CSS measured, duration unmeasured |
| 12 | Link hover | Menu links, cart button, Refresh label, remove buttons, text decoration | Plain to line-through | Instant, no transition declared | Not applicable | Not scroll-linked | CSS only | Same, it is not motion | CSS measured |

Notes: there are no scroll-triggered reveal animations measured on this homepage, no parallax, and no cursor follower. The script chunks include a scroll-trigger plugin as part of the animation library bundle, but no homepage tween using it was found in the fetched code, so do not add scroll-linked motion. The three card videos autoplay muted and loop in the reference; in the replica they are placeholders, so no playback motion is required. Route overlay and error-page drawing canvas styles exist in the bundle; neither is part of the homepage experience and neither should be built as visible motion.

## Responsive

Breakpoints measured in the stylesheet are 767px, 768px to 1023px, 1024px to 1200px, 768px to 1200px, and a wide rule at 1728px, with hover capability queries for card details. The important behaviours:

- Above 1200px: base padding 40px, base font 16px, twelve-column header, twenty-column grid with 20vh card offsets and bottom margins, logo cap 300px.
- Between 1024px and 1200px: base padding 30px, base font 15px, extra-large 22px, large 18px, header bottom margin one base padding, card title and price padding removed, grid cards take the measured mid-range column spans, such as first card one to eight, second thirteen to twenty, third four to fifteen, fourth one to nine with a 15vh top margin, fifth thirteen to twenty, sixth six to fifteen, repeating every six.
- Between 768px and 1023px: base padding 30px, base font 14px, header collapses to logo plus Menu trigger at or below 1023px, card offsets halve to 10vh and 5vh, bottom margins 10vh.
- At or below 767px: base padding 20px, base font 16px, letter-spacing 0.01em, content top margin removed, grid row gap 80px, card offsets and bottom margins removed, and cards take measured small-screen spans: product cards fourteen columns wide starting at column seven on odd rows and column one on even rows, work cards seventeen columns wide starting at column one on odd rows and column four on even rows, update entries the full twenty columns. Landing wordmark width becomes calc(100% - 40px). The captured mobile pass at 390 by 844 showed no horizontal overflow and a body height of about 7549px.
- At or above 1728px the site maximum width token caps the layout measure; keep the ticker and header full width and centre the grid content within that cap.
- Hover-only details must never hide information on touch: below the hover breakpoint or on coarse pointers, work card titles and years are always visible.

## What does not exist

- No headline, hero copy, or call to action beneath the landing overlay; the grid is the first content.
- No biography, artist statement, exhibition list, or press section on the homepage.
- No newsletter form, password gate, or account login presented on the homepage.
- No search box, filter row, or sort control for the grid; Refresh is the only grid control.
- No pagination or load-more; twelve cards are the whole homepage grid.
- No prices with currency symbols or codes; amounts are written in words.
- No real artwork, photography, or video files; every media area is a labelled placeholder, including the three moving-image cards and the landing media.
- No scroll-triggered animations, parallax, cursor effects, or page-transition choreography beyond the unused route overlay layer.
- No footer address, phone number, or opening hours; only menu repetition, a social link, legal links, and a credit line.
- No real names, titles, collaborators, or copy from the reference; everything visible is fictional.

## Build

Build one self-contained page. Structure: ticker bar with ten repeated lists, sticky header with logo placeholder, three menu groups, Editions pill, Cart button, and a Menu trigger for narrow screens; mobile navigation overlay; landing overlay with media placeholder, dim layer, wordmark placeholder, and Enter button; main content with the twenty-column mixed grid of twelve cards and the fixed Refresh button; footer; cart drawer with underlay, panel, header, empty state, and line-item template. Data: twelve fictional cards in the measured kind sequence, each with a media placeholder at a stated aspect ratio, a fictional title, and the details its kind requires, being year for work, month and year date for updates, and classification plus price in words for editions, with at least one unavailable edition showing the red dot and struck-through price. Three cards use moving-image placeholders; the rest use stills.

Implement the ticker with CSS keyframes translating each list by calc(-100% - 1ch) over 20000ms linear infinite, pausing on hover. Implement Refresh with a tween library in the GSAP style or the Web Animations API: fade cards to opacity 0 over 180ms power2.out, scroll to top instantly, shuffle the card order in the grid, set opacity 0, then fade to opacity 1 over 600ms with 35ms stagger, toggling the animating class on the button for the 400ms dot cycle. Implement the landing overlay dismissal, mobile navigation fade of 300ms, header colour transition of 300ms ease-in-out, work details fade of 300ms ease-in-out on hover-capable devices, and the cart drawer from its measured hidden states. Fonts: load a grotesk sans, a grotesk mono, and optionally a script display face from a free font source, or use system stacks with the same sizes, weights, spacing, and uppercase mono labels. No external images, no external video, and no analytics or tracking scripts. Ensure the page works with scripting disabled as far as possible: cards visible, ticker readable, landing overlay not trapping the visitor, and cart content reachable by a plain link fallback if needed.

## Verify

- Load the page: the landing overlay covers the viewport with a centred wordmark and an Enter prompt 200px from the bottom on desktop; clicking dismisses it.
- Watch the ticker: pale green #d2d2b3 bar, 40px tall, mono uppercase items with bullet separators, one full loop in twenty seconds, pausing on hover.
- Check the header: 70px row, logo left within three columns, menu groups at columns four, eight, and ten, Editions pill bordered, Cart count zero, link hover strikes through.
- Count and classify the grid cards: twelve total in the work, update, product pattern, twenty-column grid, 20vh offsets and bottom margins on desktop, prices and edition sizes in words, one red sold-out dot with a struck-through price.
- Hover a work card: details fade from opacity 0 to 1 over 300ms ease-in-out; on a touch viewport they are always visible.
- Press Refresh: cards fade out over 180ms, the page jumps to the top, cards return over 600ms with a 35ms stagger in a new order, and the three button dots run their 400ms cycle.
- Open the cart: green underlay at eighty percent opacity, off-white panel up to 602px wide from the right, empty message, Close and Escape both dismiss it.
- Resize through 1200px, 1023px, and 767px: padding and font tokens step as specified, the Menu trigger replaces the menus, the green mobile overlay fades over 300ms, and at 390 by 844 there is no horizontal overflow.
- Enable reduced motion: ticker static, no stagger, overlays and drawer change without travel, and every control still works.
- Search the build for real names, real titles, currency symbols or codes, and external media URLs; there must be none. Confirm every media area is a labelled placeholder.
