---
title: Saltmarsh Table — River Dining, Wine and Gatherings
sourceUrl: https://junctionmoama.com.au/
siteType: Food & Drink
author: agot
tags: restaurant, river dining, wine list, reservations, functions
---

# Saltmarsh Table — River Dining, Wine and Gatherings

## Role

You are a front-end developer rebuilding a regional restaurant and bar home page from measured evidence: exact pixel sizes, exact hex colours, exact millisecond timings, and exact easing curves. You label every motion value by its source — CDP-rendered when it was observed in a rendered browser session, CSS-measured when it was read from a stylesheet, and JS-literal when it was read from a script bundle. You never invent a timing to fill a gap, and you state plainly when a state could not be triggered during measurement.

## Goal

Build a self-contained, responsive one-page site for the fictional Saltmarsh Table, a restaurant and bar on the fictional Wren River near the fictional town of Alderport. The page opens with a full-viewport hero slider whose first slide carries a muted looping background video, tells the house story, presents a grid of news and award cards, and ends with reservations, a mailing-list signup, and a footer. All names of people, places, producers, awards, dishes, and prices are fictional, and any amount of money is written out in words. Every photograph and the hero video are labelled placeholder boxes; no real image or footage is reproduced.

## Rules

- Use only the fictional identity Saltmarsh Table and the fictional places, producers, and awards named in this specification. Do not use any real restaurant name, town name, river name, or producer name anywhere.
- Every image is a labelled placeholder box with a visible caption such as "Placeholder — dining room at dusk, 1800 by 1200 pixels". The hero video is a labelled placeholder panel with a play-state caption; never embed real footage.
- Contact details use the reserved example domain only, written mid-sentence, for example "write to hello@saltmarsh-table.example for functions" and never as the final token of a sentence. Telephone numbers use the fictional 555 range.
- Prices are written in words, for example "ninety-five credits per guest", with no currency symbol and no currency code anywhere in the file.
- Motion values are exact: durations, delays, and staggers in milliseconds, easings named or as cubic-bezier curves, and every animation carries a reduced-motion fallback.
- The page must remain readable with JavaScript disabled: story text, card titles, and footer links stay in document order, and the hero shows its first slide as a still placeholder.
- Do not add sections that do not exist in this specification, such as a full menu with prices, an online shop, a blog archive, or customer reviews.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet and confirmed in the rendered page:

- Deep river navy: #00253d, the dominant brand colour, used for text, the news-card overlay at 90 percent opacity, the year markers in the story, and menu link text. It is the most frequent colour token in the stylesheet.
- Warm stone: #e1dad5, the page background confirmed in the rendered session, used behind the story and footer zones.
- Pale linen: #f1efea, the story section background, one step lighter than the page stone.
- Cool mist: #f4f8fa, used for pale panels and form fields.
- Pure white: #ffffff, used for hero text, card titles over imagery, and the hamburger bars.
- Hairline grey: #cccccc and #dddddd for borders; mid grey #a5a7aa for captions; body grey #333333 on white panels.
- Link blue #0073aa and alert red #dc3232 appear only in form and admin-style states; keep them confined to form validation and focus, never in the brand surfaces.

Type system, with system fallbacks so the build needs no webfont download:

- Display serif light: a light transitional serif, fallback Georgia, Times New Roman, serif. This is the body face confirmed in the rendered session, set in #00253d on #e1dad5. Headings use the same serif; the primary heading renders at 32px at both 1920px and 390px viewport widths (CDP-rendered at both sizes).
- Sans for interface text: a neutral grotesque, fallback Helvetica, Arial, sans-serif, used for navigation, card metadata, buttons, and form labels. Navigation links are uppercase with letter-spacing 0.08em at 13px.
- The wordmark is a graphic lockup, 280px wide by 57px tall on desktop and 221px by 45px on small screens, rendered as a labelled placeholder box with the text "Saltmarsh Table" in the display serif; the heading text remains available to assistive technology.
- Story lead heading: display serif at 34px desktop and 26px mobile, line-height 1.25, colour #00253d. Card titles: display serif at 24px, line-height 1.2, white over imagery. Card metadata and read-more links: sans at 12px uppercase.
- Body copy: display serif at 18px, line-height 1.6. Small print: sans at 12px, line-height 1.5, colour #333333 on stone.

Layout constants: content column 1200px maximum, centred; story section height 685px on desktop with content vertically centred; hero slider exactly 100vh; news grid three columns on desktop, two at tablet widths, one on mobile; section vertical padding 96px desktop and 56px mobile; page horizontal padding 24px desktop and 16px mobile. Measured breakpoints: 1024px, 1030px, 767px, and a tablet band from 768px to 1024px with a portrait variant.

## §2 Hero slider and background video

The page opens with a full-viewport slider. The first slide is a video slide: a background panel with a cover placeholder image, a muted looping background video placeholder centred over it, and an overlay layer. In the measured build the video is an embedded player set to autoplay, loop, muted, volume zero, no controls, no title, background mode, width 640 in its embed options; the iframe is scaled to 1.5 times its size, fills 100vh, ignores pointer events, and starts at opacity 0, fading in when playback passes one tenth of a second and the parent gains a playing class. The iframe transition is all properties over 500ms with cubic-bezier(0.165, 0.84, 0.44, 1) (CSS-measured). Reproduce that behaviour with a labelled placeholder panel: caption "Placeholder — muted looping river and dining room video, 1920 by 1080", scale 1.5, opacity 0 to 1 over 500ms with the same curve once the simulated player reports playing. The slider itself is a fading slider: slides cross-fade with opacity over 600ms using the default ease (JS-literal animationSpeed 600), auto-advancing every 7000ms (JS-literal slideshowSpeed), pausing on hover and on focus within. In the rendered session the slide list changed opacity and transform across twenty sampled frames, confirming the cross-fade runs in normal play (CDP-rendered sampling). A second, smaller slider variant in the page uses 200ms transitions (JS-literal) for its panels. Over the hero sits the wordmark at top centre, an "EXPLORE" prompt, and a "Next section" anchor link at the bottom that smooth-scrolls to the story. Previous and next controls appear as text labels at the sides once the slider initialises. Reduced motion: no autoplay advance, no video motion — show the still placeholder at opacity 1 with no scale — and slide changes become instant cuts with manual controls only.

## §3 Header, hamburger, and slide-in menu

A fixed header carries the wordmark on the left and a hamburger control on the right. The hamburger is 30px wide and 27px tall, built from four white bars, each 4px tall and full width, absolutely positioned; the control rotates from 0 degrees with a 500ms ease-in-out transition, and each bar transitions all properties over 250ms ease-in-out (CSS-measured). In the rendered session, activating the control produced eight genuine transition events on the bars — transform, left, top, and width, each 250ms ease-in-out, twice over as the icon morphs to a close cross and back — plus a 400ms ease transform transition on the page wrapper as it shifts for the menu (CDP-rendered). The menu itself is an off-canvas panel: the page wrapper and the panel translate with transform over 400ms ease (CSS-measured, and the wrapper event was CDP-rendered at exactly 400ms ease). Inside the panel: the wordmark at 280 by 57px, then the link list — Our Story; Food and Drinks; Reservations; Functions; Gift Vouchers; News; Explore; Contact; Careers — each link in #00253d, sans uppercase 13px, transitioning all properties over 150ms ease-in-out on hover to an underlined, letter-spaced state (CSS-measured). Below the links: contact lines with a fictional telephone number in the 555 range and the example-domain address written mid-sentence, a "Join the Saltmarsh Society" link opening the signup modal, and text links for three social profiles pointing to placeholder addresses on the example domain. Escape and the close cross both dismiss the menu and return focus to the hamburger. Reduced motion: bars morph instantly, panel and wrapper cross-fade in 150ms linear with no translation.

## §4 Our Story section

The story section sits on pale linen #f1efea, 685px tall on desktop, inside the 1200px column. Eyebrow text reads "OUR STORY" in sans uppercase 12px. The lead heading reads "Rich in heritage and abundant in local produce, Saltmarsh Table is a gathering place celebrating the region at its finest." Body copy, two short paragraphs in display serif 18px: the first describes a restaurant and bar on the banks of the Wren River in the Alderport visitor district, an escape for food, wine, cocktails, and craft beer showcasing the region in one sophisticated setting; the second states the house rule that the venue is for guests aged eighteen and over at all times, including infants, in plain language. A respectful acknowledgement paragraph follows, thanking the fictional traditional custodians of the fictional land in generic words, with respect to elders past, present, and emerging; keep it fictional and do not name any real people or nation. Contact lines close the section: a fictional telephone number and the example-domain address mid-sentence. A circular year marker, 50px diameter, navy #00253d background, white text, line-height 50px, centred text, transitions all properties over 100ms ease-in-out on hover (CSS-measured); markers label story milestones and scale to 1.08 on hover. A "Next section" anchor at the section foot smooth-scrolls onward. The section action link style is navy text, 24px tall with 4px bottom padding, transitioning over 150ms ease-in-out (CSS-measured). Reduced motion: markers do not scale; anchor jumps are instant.

## §5 News and awards grid

Below the story, a grid of ten cards in three columns on desktop, each card a full-bleed placeholder image with a navy overlay link covering the whole card. Resting state on the home page: overlay background transparent and opacity 1 for the text layer, transitioning background over 200ms ease; on inner listing pages the overlay rests at opacity 0 over a navy background at 90 percent opacity and fades to full on hover over 200ms ease (CSS-measured, both variants). In an earlier rendered pass, background-color and background-position transitions of 200ms ease were observed on page elements, consistent with this card behaviour (CDP-rendered). Each card shows a title in display serif 24px white and a "Read more" link in sans uppercase 12px. The ten fictional cards, in order: Say Hello to 2027 in Style; Wine List of the Year 2025; Spring Special Set Menu; Wine List of the Year 2024; Wine List of the Year 2023; The Alderport Distillery Visit; Wine List of the Year 2021; Wine List of the Year 2019; Make a Reservation; Stay in Touch. Below the grid, four category links — Explore; Events; Artisans; Press — in navy sans uppercase with the 150ms ease-in-out hover. Cards are links with descriptive aria-labels; the whole card is one tab stop. On touch devices the overlay text is always visible. Reduced motion: overlay changes are instant.

## §6 Reservations, signup modal, and footer

A reservations block invites guests to book, with a note that proceeding confirms every guest in the booking is over eighteen, a proceed control, and a close control. The booking widget itself is an external embed in the measured build; reproduce it as a labelled placeholder panel reading "Placeholder — external reservation widget, 640 by 480 pixels" with date, time, and party-size fields drawn as static labelled boxes, and never submit real data. A date-time picker style accompanies the form: its loading spinner is a 20px circle with a 2px border, rotating over 1000ms linear infinite (CSS-measured keyframes), shown only while availability loads. The mailing-list modal, opened from "Join the Saltmarsh Society", is a centred dialog with a heading, one email field, a join button, and a close cross; the measured modal system fades the dialog in over 400ms (JS-literal fadeIn 400) and the newsletter popup variant slides its bottom position over 900ms ease-out (CSS-measured). Use the 400ms fade for the modal and reserve the 900ms slide for a bottom-anchored signup bar if one is shown. Form validation messages use alert red #dc3232 text on white; success text uses navy #00253d. The footer sits on warm stone #e1dad5 with the wordmark, the line "© Saltmarsh Table" followed by Privacy and Site Map links, the society signup link, three social text links, and a studio credit line reading "Site by the fictional Fern Studio" as plain text. Footer links transition colour over 150ms ease-in-out. Reduced motion: modal appears instantly, signup bar does not slide, spinner is replaced by static loading text.

## §8A Motion Table

Trust order used throughout: CDP-rendered values first, then CSS-measured values, then JS-literal values. The rendered session produced nine genuine animation events in the interactive pass and eight in an earlier pass, plus sampled slider changes; rows that rest on stylesheet or bundle evidence are labelled honestly.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Hero load, playback starts | Background video frame, opacity and scale | Opacity 0 to 1, scale 1.5 held, pointer events none | 500ms, delay 0, begins after 100ms of playback | cubic-bezier(0.165, 0.84, 0.44, 1) | Fixed within hero | Embedded player script; free alternative is a native muted looping video element | Still placeholder at opacity 1, no scale | CSS-measured and JS-literal |
| 2 | Autoplay timer and manual controls | Hero slides, opacity cross-fade | Active slide opacity 1 to 0, next slide 0 to 1 | 600ms per fade, advance every 7000ms | ease | Pauses on hover and focus | FlexSlider-style jQuery plugin; free alternative is a small vanilla fade rotator | No autoplay; instant cuts, manual only | JS-literal, CDP-rendered sampling of twenty frame changes |
| 3 | Secondary panel change | Smaller slider panels, opacity | 0 to 1 and back | 200ms, delay 0 | ease | None | Same slider plugin; free alternative is CSS opacity transition | Instant | JS-literal |
| 4 | Hamburger activation | Four icon bars, transform, left, top, and width | Bars morph from stack to cross and back | 250ms per property, delay 0 | ease-in-out | None | CSS transition | Instant morph | CDP-rendered, eight events |
| 5 | Hamburger activation | Hamburger control, transform rotate | 0 degrees to the open rotation and back | 500ms, delay 0 | ease-in-out | None | CSS transition | Instant | CSS-measured |
| 6 | Menu open and close | Page wrapper and menu panel, transform | Wrapper shifts aside, panel translates in, both reverse on close | 400ms, delay 0 | ease | Scroll locked while open | Off-canvas menu plugin; free alternative is a CSS transform with a class toggle | 150ms cross-fade, no translation | CDP-rendered for the wrapper, CSS-measured for the panel |
| 7 | Hover on menu or category link | Link colour, underline, letter-spacing | Navy resting to underlined hover state | 150ms, delay 0 | ease-in-out | None | CSS transition | Instant | CSS-measured |
| 8 | Hover on news card | Card overlay, opacity and background | Transparent to navy at 90 percent opacity, text layer held at opacity 1 on the home variant | 200ms, delay 0 | ease | None | CSS transition | Instant | CSS-measured, with 200ms background transitions CDP-rendered |
| 9 | Hover on story year marker | Circular marker, transform scale | 1 to 1.08 | 100ms, delay 0 | ease-in-out | None | CSS transition | No scale | CSS-measured |
| 10 | Hover on section action link | Action link underline and colour | Resting navy to hover state | 150ms, delay 0 | ease-in-out | None | CSS transition | Instant | CSS-measured |
| 11 | Next-section anchor activation | Window scroll position | Hero to story, story to grid | 600ms chosen from the bundle scroll pattern | swing, equivalent to a sine in-out | Animates scroll itself | jQuery animate scrollTop; free alternative is scroll-behavior smooth | Instant jump | JS-literal, duration chosen |
| 12 | Society link activation | Signup modal, opacity fade | 0 to 1, reverse on close | 400ms, delay 0 | swing | Scroll locked while open | Modal plugin fade; free alternative is a native dialog element | Instant | JS-literal |
| 13 | Signup bar appearance | Bottom-anchored popup, bottom position | Off-screen below to resting offset at 5 percent from the right | 900ms, delay 0 | ease-out | None | CSS transition | Bar appears in place | CSS-measured, state not triggered in session |
| 14 | Availability check | Date-time picker spinner, rotation | 0 to 360 degrees, infinite | 1000ms per turn, linear | linear | None | CSS keyframes | Static loading text | CSS-measured |
| 15 | Form field focus | Input outline width and background | Resting border to focused outline | 500ms outline-width ease-in-out; 200ms background ease | ease-in-out; ease | None | CSS transition from the picker stylesheet | Instant | CDP-rendered in the earlier pass |
| 16 | Slider initialisation | Previous and next labels, opacity | 0 to 1 | 300ms, from the bundle animation speed default | swing | None | Slider plugin; free alternative is CSS opacity | Visible at once | JS-literal |

A prefers-reduced-motion reduce block exists in one measured stylesheet, attached to a third-party component; it does not cover the hero, menu, or cards. The fallbacks in the table are therefore required additions for the brand surfaces, not measured behaviour, and must be implemented regardless. No skeleton shimmer, consent banner, or challenge animation was counted as site motion; the counts above exclude player chrome inside the embedded frame.

## Responsive

Measured breakpoints: 1024px, 1030px, the 768px to 1024px tablet band with a portrait variant, and 767px. At 1920 by 1000 the heading renders at 32px, the content column is 1200px, the story section is 685px tall, the news grid is three columns, and the measured page scroll height is about 2780px to 2921px depending on embed loading. At 390 by 844 the heading still renders at 32px, scroll width equals inner width at 390px with no horizontal overflow, the measured scroll height is about 2900px, the wordmark shrinks to 221 by 45px, the news grid is one column, the story section height becomes automatic with 56px vertical padding, and the menu panel covers the full width. The hero remains 100vh at every size with the video placeholder scaled 1.5 and clipped. Touch targets are at least 44px tall; card overlay text is always visible on touch. The reservation placeholder panel stacks its fields full width below 767px.

## What does not exist

No online shop, no gift-voucher checkout on the home page beyond a menu link, no full food or drinks menu with prices on the home page, no customer reviews or ratings, no blog archive on the home page beyond the news cards, no map embed visible in the home layout, no search box, no language switcher, and no cookie banner in the measured document. There is no audio at any point; the hero video is muted by design. Prices appear nowhere on the home page; set-menu cards describe the offer in words only. Do not add any of these.

## Build

Build as a single self-contained page with semantic landmarks: header, nav, primary content region, section for hero, story, and grid, footer. Use CSS custom properties for every palette token in §1 so colours stay exact. Implement the hero slider as a list of slides with opacity cross-fades, autoplay that pauses on hover, focus, and reduced motion, and manual previous and next controls with aria-labels. Implement the menu as an off-canvas panel with focus trapping, Escape to close, and focus return to the hamburger. Implement the modal with a native dialog element or an equivalent focus-trapped overlay. All placeholder boxes carry role img with an aria-label describing the fictional scene and its dimensions. The reservation area is a static labelled placeholder; no data leaves the page. Measurement caveat, stated honestly: this specification was derived from fetched document, stylesheet, and script bundles plus rendered browser captures at 1920 by 1000 and 390 by 844; no live interactive browsing session was available, embeds loaded slowly during capture, and the signup bar and availability spinner states were not triggered, so their rows are labelled accordingly.

## Verify

- Header block present with fictional title, exact source address, one allowed site type, author, and five tags on one line.
- Search the finished file for any real restaurant, town, river, or producer name outside the source address line; the count must be zero.
- Search for currency symbols and currency codes; the count must be zero, with every amount written in words.
- Confirm every contact address uses the example domain and never ends a sentence, and every telephone number uses the fictional 555 range.
- Confirm palette hex values appear with the hash character, including #00253d, #e1dad5, #f1efea, #f4f8fa, and #ffffff.
- At 1920 by 1000: heading 32px, content column 1200px, three card columns; at 390 by 844: heading 32px, one column, scroll width 390px, no horizontal overflow.
- Trigger each §8A row and check duration, delay, and easing against the table, starting with the hamburger morph at 250ms ease-in-out and the wrapper shift at 400ms ease; then enable reduced motion and confirm every fallback.
- Disable JavaScript and confirm the story, card titles, and footer links remain readable in order with the hero showing a still placeholder.
