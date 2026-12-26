---
title: Ostravane Philharmonic — Concert Hall and Orchestra
sourceUrl: https://nospr.org.pl/
siteType: Music, Film & Entertainment
author: agot
tags: orchestra, concert-hall, tickets, editorial, rotator
---

# Ostravane Philharmonic — Concert Hall and Orchestra

## Role

You are a senior front-end engineer building a single-page homepage for a fictional symphony orchestra and its concert hall. You work from this specification alone. Every institution, person, ensemble, concert, place, date, and line of copy in the finished page is fictional and comes from this document. You do not fetch, copy, or imitate any external site, logo, photograph, or asset.

## Goal

Build an editorial, poster-like homepage that sells evenings in a hall. The page opens with a full-viewport hero rotator of three featured programmes, each announced by an oversized serif headline and a date, then moves through a scrolling ticker of upcoming concerts, a dense grid of concert tiles with ticket actions, season and subscription categories, orchestra and venue stories, a news strip, a newsletter signup, and a social strip, closing with a heavy black footer. One signal red carries every call to action. Motion is house-styled and consistent: almost every transition runs on the same cubic-bezier curve at 300 or 500 milliseconds, navigation items stagger in on load, the hero rotator cross-fades its text in staggered lines, and tiles respond to hover with small, precise shifts of image, title, and ticket icon. A visitor should be able to scan a month of fictional concerts and reach a Buy ticket action from any tile without opening a menu.

## Rules

- Fictional content only. Use the invented institution Ostravane Philharmonic, the invented city of Velmira, invented conductors, soloists, ensembles, and concert titles exactly as specified here.
- No real orchestra names, hall names, city names, composer-plus-performer billing copied from any real programme, logos, or trademarks anywhere. Fictional programme titles must not name real living performers.
- No currency symbols and no currency codes. If a price or donation amount is shown at all, write it in words, for example "one hundred units".
- Media are labelled placeholders only: dark or red panels with a caption such as "Placeholder — orchestra on stage, wide shot". Never hot-link media and never invent a media URL.
- The only email address allowed is boxoffice@ostravane.example, and it must never end a sentence; always follow it with a comma or another word.
- No telephone numbers and no real street addresses. The footer address is an invented square in the invented city.
- Self-contained build: one HTML document with inline or bundled CSS and JavaScript, system font fallbacks, no external requests at runtime.
- Honour reduced-motion preferences for every animation listed in the motion table; the hero rotator must pause and show its first slide statically.
- Ticket actions are dead links styled as actions. There is no cart, seat map, payment timer, or checkout in this build.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet and to be used verbatim:

- Signal red: #ec1d24, the single action colour — ticket buttons, the sticky ticket tab, hover fills, category markers, and the rotator progress accent.
- Near-black: #0c0c0c, the footer background, hero overlay base, and headline colour on light sections.
- Ink: #171717, body text and navigation link colour.
- Panel black: #101010, used for dark tiles and the search overlay.
- Paper: #fefefe, the page background and text colour on dark sections.
- Warm sand: #ccb395, a secondary accent for subscription and gift-card tiles.
- Light grey: #f4f4f4, tile backgrounds and hairline fills.
- Mid grey: #b0b0b0, captions, dates, and disabled states.
- Slate grey: #727679, secondary metadata.
- Dark grey: #414141, borders on dark panels.
- Link blue: #5b88f1, reserved for focus rings and form links only, never decoration.
- Category tints, one per subscription family, used as small colour chips rather than backgrounds: #f8db93, #cbe2ea, #edd3d3, #ecce2c, #eca43c, #db633a, #b7398b, #204e8a.

Typography uses three voices. A workhorse grotesque sans carries navigation, tile titles, buttons, and body copy. An experimental serif carries hero headlines, section titles, and pull quotes, giving the poster feel. A second experimental sans carries eyebrows, dates, and ticker items. Do not load webfonts; declare generic stacks — a humanist sans with system fallbacks, a high-contrast serif with Georgia-style fallbacks, and a grotesque with system fallbacks — and keep the size relationships exact. Base size is 16 pixels with body line-height 150 percent. The scale steps through 12, 13, 14, 16, 18, 20, and 28 pixels for interface text, with tile titles near 20 to 28 pixels, section titles well above that, and hero headlines fluid and very large, set in the serif with tight leading. Navigation links are 18 pixels with line-height about 1.17. Buttons are uppercase, letter-spaced, and small. Dates are tabular and set large beside tile titles, day and month separated by a dot, for example "24.01" as a fictional date.

Layout is a twenty-four-column grid expressed in viewport-relative units on desktop, collapsing through breakpoints at 1800, 1100, 1024, 1023, 900, 660, 659, 640, 600, 350, and 321 pixels, of which 1023 and 660 do most of the work. Tiles span half, third, or full rows; half tiles pair a wide image placeholder with a title block. Corner radii are almost absent — square corners everywhere except circular icon buttons at 50 percent radius, pill chips at 999 pixels, and small 3 to 5 pixel radii inside form fields. Hairlines are one pixel in ink or light grey. The sticky ticket tab is a fixed red block 70 pixels wide at the right edge. Iconography is line-drawn: ticket, calendar, clock, search, arrow, share, play, pause, volume, close, menu, plus, minus, and dropdown chevrons, each with its own small hover transform specified in the motion table.

## §2 Utility bar and header

A slim utility bar sits above the header carrying a fictional ticket-hold notice and account links; it hides on scroll, fading opacity and visibility over 300 milliseconds, and returns at the top of the page. The main header holds the wordmark placeholder "Ostravane" with a circular motif of arcs beside the letters, a desktop navigation of five items — Calendar, Programme, Orchestra, Education, About — a language toggle labelled with two invented language names, social icon links, a search button, an account link, a basket link with a count badge, and a red Tickets button. Navigation items stagger in on load: transform and opacity over 300 milliseconds on the house curve cubic-bezier(0.165, 0.84, 0.44, 1), with per-item delays stepping by about 20 milliseconds from 120 milliseconds upward. Each navigation link is 18 pixels, ink coloured, with colour transitioning over 300 milliseconds on cubic-bezier(0.5, 0, 0.2, 1), and a semicircular outline motif beneath the active item, 112 pixels wide and 56 pixels tall with a full bottom radius. Hovering a navigation item opens a submenu panel of plain text links in columns; the About submenu lists Conductors, Orchestra musicians, Academy, History, Releases, and Recruitment, and the Tickets submenu lists Subscription, Season tickets, Gift cards, and Retrieve your ticket, all fictional destinations.

The wordmark animates on load: its circular arcs transform over 500 milliseconds on cubic-bezier(0.5, 0, 0.2, 1) after a 450 millisecond delay, their fill following the same timing, while the letters fade and slide from a horizontal offset over 500 milliseconds with the same delay. A fixed red sticky ticket tab at the right edge carries a ticket icon and the word Tickets; its `right` position transitions over 500 milliseconds on the house curve with a 100 millisecond delay when it docks, its background layer scales horizontally over 450 milliseconds on cubic-bezier(0.165, 0.84, 0.44, 1), and its `top` shifts over 300 milliseconds when the utility bar hides. The ticket icon itself slides horizontally over 300 milliseconds on cubic-bezier(0.5, 0, 0.2, 1) on hover, and its perforated cut rotates around a transform origin near the icon centre on the same timing. The search button opens a full-width dark overlay: the overlay fades opacity over 500 milliseconds on the house curve, its inner wrapper transforms over 500 milliseconds, the search icon fades over 300 milliseconds, and the close icon rotates and fades over 300 milliseconds. On mobile the header collapses to wordmark, search, basket, and a hamburger whose three bars scale and rotate into a close mark, transform transitioned over 300 milliseconds on the house curve; the mobile logo fades over 200 milliseconds.

## §3 Hero rotator

The hero fills the viewport with three rotating featured programmes. Each slide is a full-bleed placeholder panel — captioned, for example, "Placeholder — hall interior with organ pipes" — under a dark gradient, with a serif headline, a date and time, and a Read more link with an arrow icon. The three fictional slides are: a seasonal greeting programme with a gift-card message; a guest-orchestra evening billed with invented ensemble, conductor, and soloist names and a river-themed title, dated the twenty-fourth of January at six in the evening; and a new-season announcement. Only one slide is current at a time. Slide text is split into masked lines; on change, outgoing info blocks slide horizontally and fade, incoming info blocks stagger in over 700 milliseconds with a 50 millisecond stagger, and headline lines rise from a vertical offset of 110 percent over 600 milliseconds with a 20 millisecond stagger. Rotator bullets fade in over 400 milliseconds after a 600 millisecond delay with a 50 millisecond stagger. The current slide title opacity transitions over 200 milliseconds. A progress indicator and previous and next arrow controls sit at the hero edge; the arrows translate horizontally over 500 milliseconds on the house curve on hover. The rotator advances automatically on a generous interval, pauses on hover, focus, or touch, and never advances under reduced motion. Screen-reader text announces slide position, and off-screen slides are hidden from assistive technology.

## §4 Upcoming ticker

Directly under the hero, a ticker band headed "Upcoming concerts" lists the next ten fictional concerts as a horizontally scrolling strip of date and title pairs, for example a late-December festive jazz evening, an open rehearsal, a crooner tribute evening, a chamber programme of love songs, a waltz evening, and an early-music programme, each with an invented title and invented performers. Ticker items are separated by hairlines, dates in the experimental sans, titles in the grotesque. The strip scrolls slowly and continuously, pauses on hover, and can be dragged; under reduced motion it is a static, manually scrollable row. A "full calendar" link with an arrow closes the band; the arrow icon translates over 300 milliseconds on the house curve on hover, its shaft line rotating slightly around its origin.

## §5 Concert tile grid

The main grid is headed by a guest-concerts and new-in-calendar eyebrow. Ten concert tiles follow, each a link card containing a category label such as Guest concerts, Special concerts, Chamber music, Subscription, Early music, or Jazz club; a large date; a year; a start time; a serif or grotesque title naming invented performers and a fictional programme; a hall label, Concert Hall or Chamber Hall; an availability note such as "Last tickets" in red where applicable; and a Buy ticket action with the ticket icon. Half tiles span two columns with a wide placeholder image; standard tiles span one. Tile images fade from opacity zero to one over 500 milliseconds on cubic-bezier(0.5, 0, 0.2, 1) as they load, and on hover the image scales slightly while the title and ticket icon shift, transform transitioned over 300 to 500 milliseconds on the house curve. A clock icon beside the time nudges upward by two pixels on tile hover, transform over 300 milliseconds. Category chips use the tint palette from section one. A "show more" control with a dropdown chevron sits under the grid; the chevron rotates with an overshoot curve, cubic-bezier(0.175, 0.885, 0.32, 2.175), over 600 milliseconds after a 100 millisecond delay. Filter controls, where shown, slide a content panel horizontally over 350 milliseconds and expand filter groups by animating padding over 400 milliseconds with a sine ease-out, collapsing over 200 milliseconds.

## §6 Season and subscription categories

A band headed "Season" with an invented season label, followed by category tiles: My Carnet, Chamber music, Organ concerts, Jazz club, Special concerts, and Orchestra. Each tile is a large text block with a tint chip, a short fictional description, and an arrow link. Tiles invert on hover — background to ink, text to paper — with colour and background transitioning over 300 milliseconds on the house curve, and the arrow slides over 300 milliseconds. This band teaches the subscription system without prices; any amount mentioned is written in words.

## §7 Orchestra and venue stories

Two story rows. The first, headed "Orchestra", links to Conductors and About the orchestra, with a placeholder panel of the ensemble and copy about a fictional founding, a fictional music director, and touring. The second, headed "About us", links to Seat, Venue hire, and Plan your visit, with a placeholder panel of the hall exterior and copy about the fictional building, its organ, and its chamber hall. Story images use the same 500 millisecond load fade, and outline buttons fill on hover: the button outline pseudo-elements scale vertically over 300 milliseconds on the house curve while the label colour flips, and a donate-style variant fills red. A share icon, where present, slides its paths horizontally over 300 milliseconds on hover.

## §8 News strip

Headed "What is up" in a playful stacked setting, three news tiles with dates in December of the current fictional season: a seasonal greeting, an audition announcement for a principal viola chair, and a partnership announcement with an invented brand. Each tile has a placeholder image, date, and title, using the standard tile hover behaviour. Audition and partnership copy is invented; no real vacancy, brand, or person is named.

## §9 Newsletter

A newsletter block headed "Sign up for our newsletter" with an email field, a consent checkbox with a short fictional privacy line and a More link, and a Subscribe button in red. Validation errors appear inline in red with an error icon; the field border colour transitions over 300 milliseconds on the house curve. The block sits on paper with a hairline top border, and a small note gives the contact address as boxoffice@ostravane.example, with a comma after the address, for box-office questions.

## §10 Social strip

A strip headed "Instagram" showing four square placeholder panels in a row, each captioned as a social placeholder with the invented handle repeated beneath. Panels use the standard image fade and a slight scale on hover over 500 milliseconds. No real handle, photograph, or external link target beyond a dead link.

## §11 Footer

A near-black footer. The top row carries text links — News, Venue hire, Contact, Newsletter, Accessibility declaration — and social icons. The institution name is set large in stacked serif lines: "Ostravane Philharmonic Orchestra in Velmira". Beneath it, an invented address on an invented square with an invented postcode, the language toggle repeated, and a credit line for a fictional website studio. A funding acknowledgement paragraph in small grey text mentions fictional co-financing in generic terms, with a "more about this project" link. Footer links fade opacity over 200 milliseconds on the house curve on hover, and the credit link transitions colour over 200 milliseconds. A donation dialog exists in the reference pattern and may be included as a closed dialog: amount written in words, name, email, city, and postcode fields, consent checkboxes, and a Donate button, opening with a fade of 400 milliseconds ease-out; it must not process any payment.

## §8A Motion Table

Sources are labelled by evidence tier: CDP means the animation was recorded as a browser animation event during headless capture of the reference page while loading, scrolling, hovering, and clicking; CSS means the value was measured in the served stylesheet but the state was not triggered during capture; JS means the value was read from served JavaScript literals. CDP outranks CSS, which outranks JS. Headless capture is not live-browser observation, and that caveat applies to every row. One captured event belonged to a consent button and is excluded from the genuine count; image load fades are counted as genuine page motion but are listed separately from interaction motion.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Navigation items transform and opacity | Offset and transparent to resting and opaque | 300ms, delays stepping about 20ms from 120ms per item | cubic-bezier(0.165, 0.84, 0.44, 1) | None; plays once on load | CSS transitions with per-item delay; native alternative | Items visible immediately | CDP |
| 2 | Page load | Wordmark circular arcs transform and fill | Rotated and unfilled to resting and filled | 500ms, delay 450ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions on SVG; native alternative | Wordmark static | CDP |
| 3 | Page load | Wordmark letters opacity and transform | Offset and transparent to resting and opaque | 500ms, delay 450ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions; native alternative | Letters visible immediately | CDP |
| 4 | Hero slide change | Current slide title opacity | Transparent to opaque | 200ms, delay 0ms | ease, as captured | None | CSS transitions; native alternative | Slide swaps instantly, no auto-advance | CDP |
| 5 | Scroll away from top | Utility bar opacity and visibility | Visible to hidden, and reverse at top | 300ms, delay 0ms | ease, as captured | Scroll-driven | CSS transitions; native alternative | Bar hides instantly | CDP |
| 6 | Scroll away from top | Sticky ticket tab `top` | Lower docked position to raised position | 300ms, delay 0ms | ease, as captured | Scroll-driven | CSS transitions; native alternative | Tab jumps | CDP |
| 7 | Search open | Search overlay opacity and wrapper transform | Transparent and offset to opaque and resting | 500ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | Body scroll locked while open | CSS transitions; native alternative | Overlay appears instantly | CDP |
| 8 | Search open and close | Close icon transform and opacity | Rotated and transparent to resting and opaque | 300ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) with opacity on cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transitions; native alternative | Icon swaps instantly | CDP |
| 9 | Media finishing load | Tile and story image opacity | 0 to 1 | 500ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions; native alternative | Images visible immediately | CDP |
| 10 | Hover on ticket actions | Ticket icon transform and perforation rotation | Resting to shifted, cut rotated about its origin | 300ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions on SVG; native alternative | No shift | CSS |
| 11 | Hover on arrow links | Arrow icon transform and shaft rotation | Resting to translated, shaft slightly rotated | 300ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions on SVG; native alternative | No translation | CSS |
| 12 | Hover on tiles | Tile image scale, title shift, clock icon rise | Resting to scaled image, shifted title, clock up 2px | 300ms to 500ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions; native alternative | No scale or shift | CSS |
| 13 | Hover on outline buttons | Button outline scale and label colour | Outline collapsed to filled, label flips | 300ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS pseudo-element transitions; native alternative | Instant fill | CSS |
| 14 | Show-more and dropdown controls | Chevron transform rotate | Pointing down to pointing up | 600ms, delay 100ms | cubic-bezier(0.175, 0.885, 0.32, 2.175) overshoot | None | CSS transitions; native alternative | Chevron flips instantly | CSS |
| 15 | Mobile menu toggle | Hamburger bars transform | Three bars to close mark | 300ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | Body scroll locked while open | CSS transitions; native alternative | Icon swaps instantly | CSS |
| 16 | Footer link hover | Link opacity and credit colour | Full opacity to reduced, colour shift | 200ms, delay 0ms | cubic-bezier(0.5, 0, 0.2, 1) | None | CSS transitions; native alternative | Instant change | CSS |
| 17 | Hero slide change | Slide info blocks horizontal slide and fade | Offset by full width to resting, staggered | 700ms, stagger 50ms | Project easing in code; reproduce with cubic-bezier(0.5, 0, 0.2, 1) | None | TweenMax-style tween; free alternative is the Web Animations API or CSS transitions | Blocks visible, no slide | JS |
| 18 | Hero slide change | Headline lines vertical rise from mask | Offset 110 percent to resting, staggered | 600ms, stagger 20ms | Power2 ease-out equivalent | None | TweenMax-style tween; free alternative is CSS keyframes | Headline visible at rest | JS |
| 19 | Hero load | Rotator bullets fade in | Opacity 0 to 1, staggered | 400ms, delay 600ms, stagger 50ms | Project easing in code; reproduce with the house curve | None | TweenMax-style tween; free alternative is CSS transitions | Bullets visible immediately | JS |
| 20 | Filter panel open and close | Panel horizontal slide; group padding expand and collapse | Off-canvas to resting; padding grows then shrinks | Slide 350ms; expand 400ms; collapse 200ms | Project easing for slide, sine ease-out for padding | None | TweenMax-style tween; free alternative is CSS transitions | Panel appears instantly | JS |
| 21 | Calendar month change | Month content fade | Opacity 0 to 1 for incoming month, outgoing fades first | 400ms out, 600ms in | Project easing in code; reproduce with the house curve | None | TweenMax-style tween; free alternative is CSS opacity transitions | Month swaps instantly | JS |

Rows 1 to 9 were recorded as genuine browser animation events during capture, including the staggered navigation entrance, the delayed wordmark assembly, hero title fades, scroll-driven utility bar and sticky tab changes, and the search overlay opening. Rows 10 to 16 are stylesheet-measured hover and toggle states that capture did not trigger. Rows 17 to 21 are JavaScript-literal values: tween durations of 200, 350, 400, 600, and 700 milliseconds, staggers of 20 and 50 milliseconds, and a 600 millisecond bullet delay were read from the served script; the script refers to a shared project easing whose exact curve was not resolved from literals, so the house curve cubic-bezier(0.5, 0, 0.2, 1) is specified as the reproduction value and that substitution is labelled, not hidden.

## Responsive

Breakpoints at 1800, 1100, 1024, 1023, 900, 660, 659, 640, 600, 350, and 321 pixels, with 1023 and 660 carrying most changes. Below 1023 pixels: desktop navigation hides behind the hamburger, the hero headline scales down while staying serif and oversized, half tiles become full width, the ticker remains a horizontal strip, and the sticky ticket tab stays fixed at the right edge. Below 660 pixels: tiles stack one per row with the date above the title, category tiles stack, news tiles stack, the social strip becomes two by two, footer links wrap, and the institution name stacks in three lines. Nothing may overflow horizontally at 390 pixels wide. Touch targets are at least 44 pixels tall, Buy ticket actions remain visible without hover, and hover-only shifts never hide information on touch devices.

## What does not exist

- No cart, seat map, payment countdown, checkout, or account area; basket and account links are dead links.
- No real concert photography, performer portraits, or institution logo; every visual is a labelled placeholder.
- No audio player, video player with controls, or live stream in the finished page.
- No cookie banner recreation and no chat widget in the finished page.
- No secondary routes; calendar, programme, and story links are in-page anchors or dead links.
- No prices with currency symbols or codes; amounts, if any, are written in words.
- No map embed and no real address, postcode, or place name.

## Build

Build one self-contained page. Structure it as utility bar, header with navigation and search overlay, hero rotator, ticker, tile grid, season categories, story rows, news strip, newsletter, social strip, and footer, with the donation dialog closed by default if included. Implement the house motion system first: define the two house curves, cubic-bezier(0.5, 0, 0.2, 1) and cubic-bezier(0.165, 0.84, 0.44, 1), plus the overshoot curve for chevrons, and reuse them everywhere so the page feels like one instrument. Implement the rotator with masked headline lines, staggered info blocks, bullets, pause on hover and focus, and a static first slide under reduced motion. Implement navigation stagger on load, wordmark assembly with its 450 millisecond delay, scroll-driven utility bar hiding, the sticky ticket tab, and the search overlay with focus trapping and Escape to close. All copy is the fictional copy specified here; the single email address is boxoffice@ostravane.example, followed by a comma. Placeholders are panels with captions, never external media.

## Verify

Check the finished page against this list. On load, navigation items stagger in over about 300 milliseconds with stepping delays, and the wordmark arcs and letters assemble after about 450 milliseconds over about 500 milliseconds. The hero rotator advances, pauses on hover and focus, staggers its info blocks and headline lines, and shows a static first slide under reduced motion. Scrolling hides the utility bar and raises the sticky ticket tab over about 300 milliseconds. Search opens as a dark overlay fading over about 500 milliseconds and closes with Escape, returning focus. Tile images fade in over about 500 milliseconds, and hovering a tile shifts its image, title, clock icon, and ticket icon on the house curve. The show-more chevron rotates with a visible overshoot over about 600 milliseconds. At 390 pixels wide there is no horizontal overflow, the hamburger opens a usable menu, and every Buy ticket action is tappable. Search the source for currency symbols, real institution or place names, and any email other than the fictional example address; there must be none. Note honestly in your handover that this specification was derived from raw fetch, stylesheet dissection, script inspection, and headless capture, not from live-browser observation, so hover states that capture did not trigger are stylesheet-measured rather than observed, and the shared script easing curve is reproduced with the house curve as labelled in the motion table.
