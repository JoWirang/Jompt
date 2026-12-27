---
title: Sourdawn — Rise Each Day, Warm Every Table
sourceUrl: https://tartinebakery.com/
siteType: Food & Drink
author: agot
tags: bakery, locations, bread story, book shelf, order hub
---
# Sourdawn — Rise Each Day, Warm Every Table

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional bakery group. Work from this specification only. Every colour, size, duration, and easing below was measured from a reference implementation by raw HTML/CSS/JS inspection, terminal CSS dissection, JS literal grep, and a headless-Chrome CDP Animation-domain capture. One capture caveat belongs up front: live headless visits to the reference were met by a bot-check wall, so the successful CDP capture fulfilled the page and its stylesheet and script requests from the real fetched bytes of that same page, with consent and accessibility-overlay scripts blocked, and then scrolled and hovered through the rendered result. That disclosure is repeated in §8A so the motion evidence is never overstated. Where a state could not be triggered, its row is labelled CSS-measured or JS-measured instead of being presented as observed. Do not invent extra pages, ordering, prices, or locations beyond the fictional ones given here.

## Goal

Recreate the feel and structure of a warm, editorial bakery homepage: a holiday pre-order notice, a header with locations, story, and order navigation, a welcoming hero with three regional location groups, a happenings band inviting people to join the team, practical cards for nationwide shipping, special-order cakes, pre-order cakes and tarts, and gift cards, a short film chapter card, a who-we-are story with a press quote, a book shelf, and a tall footer repeating the motto. The page should feel calm, spacious, and print-like, with motion limited to small colour transitions on navigation, outlined buttons filling black on hover, and carousel arrows changing colour. All copy, place names, people, and publications in your build are the fictional ones given here. All photography is labelled placeholder media; never hotlink or reproduce real photography, packaging, or book covers.

## Rules

- One page only. No routing, no real ordering, no cart, no checkout, no account system, no map, no reservation flow. Buttons and links are visual affordances pointing to in-page anchors or `#`, except the header dropdowns and order dialog described in §2, which open and close visually.
- Use the exact palette hex values in §1. Do not substitute near colours. Framework default blues, reds, and greens that appear in generic component CSS are not part of this page palette and must not be used.
- Typography is a single grotesque family in light, regular, semibold, and bold weights, with uppercase letter-spaced labels. Use the free alternative named in §1; do not load proprietary font files.
- Motion must match §8A exactly: trigger, property, from-to, duration, delay, stagger, easing, and scroll behaviour. Source order of trust is CDP rendered first, then CSS measured, then JS literal. Rows marked untriggered are measured declarations the capture did not fire; implement them as specified but do not claim they were observed.
- Respect `prefers-reduced-motion: reduce` globally as specified in §8A: transitions collapse to instant, carousel movement is removed, and content is visible without any fade.
- No currency symbols and no numeric prices anywhere. Lead times and counts may be written as words or plain numbers where they are not prices, for example "seven day lead time" and "four locations".
- The only email addresses allowed are the fictional ones in the footer section, written mid-sentence so none is sentence-final.
- Accessibility: a skip-to-content link that appears on focus, visible focus outlines, alt text on every placeholder image describing the intended photograph, aria-expanded on dropdown toggles, and carousel arrows with clear labels and a visible focus outline.
- No consent banner, no analytics, no accessibility overlay, no external-link warning dialogs, no embedded video player. Artefacts of that kind in the reference are excluded from this build and from the motion counts.

# Replica Specification

## §1 Palette and type

Palette, measured from the page stylesheet, inline section styles, and global colour variables. The page is deliberately near-monochrome with one warm accent:

- Ink: `#231F20`. Primary text, headings, navigation, footer text, and the global primary, secondary, text, and accent variables, which all resolve to this one colour.
- Warm ochre: `#C87E1E`. The single brand accent: outlined-button borders, active tab underline, small rules and markers.
- Charcoal grey: `#4A494A`. Carousel arrow glyphs, secondary text, and muted labels.
- Plum-grey: `#413941`. Outlined-button text colour before hover.
- Pale lavender-grey: `#C8C4CA`. Inactive tab text on dark dialog ground.
- Warm paper: `#FDF9F5`. Tinted section background.
- Light grey: `#D8D8D8`. Hairlines and image placeholder fields.
- Mid grey: `#69727D`. Captions and meta text where charcoal would be too strong.
- Pure white: `#FFFFFF`. Page background and card surfaces.
- Pure black: `#000000`. Outlined-button hover fill and border, with white text.
- Hairline grey: `#DEE2E6` and soft panel grey `#F8F9FA` are available from component CSS for dividers and quiet panels only; keep them subordinate to the ink and ochre.

Type system:

- One grotesque family throughout, weights 300, 400, 600, and 700, body size `16px`. Free alternative: Public Sans or Inter, which keep the neutral, slightly condensed feel; load weights 300, 400, 600, and 700 only. Fallback stack after it: system-ui, then Helvetica/Arial.
- Small uppercase eyebrow labels: `0.6875rem` (11px), weight 600, uppercase, line-height `1rem`, letter-spacing `0.1rem`, ink `#231F20`.
- Navigation links: `1rem`, weight 600, letter-spacing `0.03rem`, line-height `1.5rem`, right margin `30px`, no horizontal padding, white-space nowrap.
- Quick links in the header area: weight 600, `1rem`, letter-spacing `0.029375rem`, line-height `1.5rem`, uppercase, right aligned.
- Outlined buttons: weight 600, `1rem`, letter-spacing `0.04125rem`, line-height `1.0625rem`, padding `1rem 1.5rem`, radius `1px`, border `1px solid #C87E1E`, transparent background, text `#413941`.
- Order-hub headings: weight 600, `1.125rem`, line-height `1.4`, letter-spacing `0.1em`, uppercase, margin-bottom `1rem`. Hub column titles: weight 600, `18px` on `24px` line-height, letter-spacing `2.2688px`, uppercase, centred, ink.
- Dialog title: `1.25rem`, weight 600, centred, uppercase.
- Hero heading rendered at `40px` in the desktop capture at `1920px` viewport width, with page height about `8115px` in the fulfilled capture; treat that height as a density reference, not a fixed height to force. Section headings sit near `24px` to `32px`, card headings near `18px` to `24px`, and body copy at `16px` with line-height near `1.5`.
- Layout constants: breakpoints measured across the stylesheets are `576px`, `768px`, `992px`, `1024px`, `1200px`, and `1400px`, with tablet rules spanning `768px` to `1024px` and small-screen rules at and below `767px` and `1024px`. Carousel arrows are `20px` squares in the base carousel CSS, with glyphs at `24px` inside `22px` boxes in the page overrides, coloured `#4A494A`. Cards and buttons are nearly square-cornered; the outlined button radius is `1px`, and that restraint is part of the look.

## §2 Notice, header, dropdowns, and order dialog

A slim notice bar at the very top, ink ground with white centred text at `14px`: "Click here to pre-order your holiday pastry and pies", as one link affordance. It does not rotate, dismiss, or animate.

The header below it is white, with the Sourdawn wordmark at the left in ink, and navigation at the right: Locations, About Us, Join Sourdawn, Order, and Press, with Order styled as the ochre outlined button. Locations and About Us are dropdown toggles. The Locations dropdown lists three fictional regions with counts and fictional neighbourhood names: North Coast with four locations (The Bakery, The Mill House, West Hill, Harbour Town), South Coast with seven locations (Palm Court, Sycamore Row, Silver Hill, West Field, Rosewood, Shoreline, Garden District), and Overseas with eight locations (Hillcrest, Riverbend, Pine Quarter, South Gate, Clearwater, East Vale, North Field, Old Market). Each region heading carries a "View all" text link. The About Us dropdown lists Our Story, Our Bread, Join Sourdawn, and Press. Dropdown links are the navigation-link style from §1 and transition colour over `150ms ease-in-out` on hover and focus (§8A row 1, the most frequent event in capture). Dropdown panels open on hover on desktop and on click or keyboard focus everywhere, with aria-expanded maintained; panel entrance has no measured tween, so open instantly or with the same `150ms` colour-only treatment, and do not invent a slide.

The Order button opens a centred dialog titled "Ordering for", with region tabs across the top. Tabs on the dark dialog ground have a `2px` white border, inactive text `#C8C4CA`, weight 600, horizontal margins `1rem`; the active tab drops its side and top borders, keeps a `2px` ochre `#C87E1E` bottom border, turns text ink `#231F20`, and gains `2px` horizontal padding. Below the tabs, location names for the chosen region appear as a simple list with a Cancel text button. Choosing a location does nothing beyond closing the dialog in this build. The dialog itself has no measured entrance tween in capture; implement an instant open with focus trapped inside and Escape to close, labelled as an implementation choice.

## §3 Hero and regional groups

The hero opens with a labelled placeholder photograph filling the width: morning light across a bakery counter with loaves in the foreground, no people, `object-fit: cover`. Over or directly beneath it, the heading "Welcome to Sourdawn" at `40px` desktop size, and the sentence "a thoughtful expression of modern craft through good food and warm experiences." in `18px` to `20px` text. Keep the sentence lower-case as written; that quiet casing is part of the reference rhythm, but the words are the fictional build copy given here.

Under the hero, three regional group cards in a row on desktop, stacked on small screens: North Coast, four locations, with a right-arrow link; South Coast, seven locations; Overseas, eight locations. Each card is a placeholder photograph with the region name at `24px` and the count beneath, and the whole card is one link affordance. The group row appears twice in the reference markup for different breakpoints; build it once responsively and do not duplicate it in the accessibility tree. Card hover has no measured transform; keep hover to the link colour transition in §8A row 1 and do not add a lift or zoom.

## §4 Happenings and practical cards

A happenings band on warm paper `#FDF9F5`: eyebrow "Sourdawn Happenings", heading "Come join Sourdawn", line "Rise each day. Warm every table. Join Sourdawn.", and an ochre outlined button "Join Sourdawn". The outlined button fills black `#000000` with black border and white text on hover, transitioning background-color over `320ms ease-in-out` (§8A row 2, CDP rendered; three further events rendered at about `312ms` to `318ms` because the hover was interrupted mid-transition, which is recorded honestly rather than rounded away).

Then a stack of practical cards, each a two-column row with placeholder photograph and text, alternating sides on desktop:

- Nationwide shipping: heading in sentence case, copy explaining that readers who do not live near a bakery can order loaves and pastry shipped across the country through a fictional partner, button "Order nationwide" in the outlined style.
- Special order cakes: uppercase heading, copy noting a seven day lead time for celebration cakes, and an uppercase text link with a right arrow, "Click here to order your special order cake — pick-up from the flagship bakery".
- Pre-order cakes and tarts: uppercase heading, one line of copy, and the same arrow-link pattern for pre-ordering.
- Gift cards: heading "Gift cards", copy explaining cards can be bought online, sent as a gift or kept, and redeemed at the flagship, the mill house, and the south coast locations, button "Buy a gift card" with a right arrow.

No prices, no denominations, no real street address anywhere in these cards. Arrow links transition colour over `150ms ease-in-out` (§8A row 1).

## §5 Film chapter and who we are

A film chapter card: heading "Sourdawn: Inside Stories, Chapter 3: Stewardship", one line "The final exploration in the series. Watch chapter three below:", and a labelled placeholder video panel with a centred play affordance. The reference homepage served no video element of its own and one embedded frame; this build uses a static placeholder panel only, with no player, no fake duration, and no autoplay. Pressing play does nothing.

The who-we-are section follows: eyebrow "Who we are", heading "A thoughtful expression of modern craft.", paragraph beginning "Sourdawn began with a mission: bring bread with an old soul into the lives of our friends and family", continuing with two fictional sentences about slow fermentation and neighbourhood tables, and an arrow link "Learn about us". Beside or beneath it, a large press quote in `24px` to `32px` light weight: "Fresh out of the oven, each loaf has a shell of blistered mahogany and an interior so chewy and moist that it shimmers in the light", attributed to a fictional magazine name, "The Morning Review". Do not use any real publication name.

## §6 Book shelf

A book shelf section headed "Sourdawn at home", with a horizontally scrolling row of five fictional book covers as labelled placeholder rectangles with title and spine colour only: "Sourdawn Bread", "Sourdawn: A Classic Revisited", "Sourdawn All Day", "The Sourdawn Notebook", and "Bread, Book Three". One cover carries a badge "Bread book available for pre-order". Under the row, a paragraph explaining that in the year the first bread book was published, the baking community was surprised the bakery would share the secret to its country loaf, and that the magic is in endless thought and experimentation with each loaf. Carousel previous and next arrows sit at the sides: glyphs `24px` in `22px` boxes, colour `#4A494A`, transitioning background-color and colour over `300ms ease` on hover and focus (§8A row 3, CDP rendered on both arrows). Slide movement itself uses the carousel library pattern measured in JS: a track translating by slide width with a default speed of `500ms` in the bundled carousel code (§8A row 6, JS-measured from the library defaults; the page-specific slide speed was not isolated, so `500ms` is labelled a library default, not a page measurement). Keyboard arrows must move the shelf when it has focus, and under reduced motion the shelf becomes a plain scrollable row with no animated translation.

## §7 Footer

A tall white footer with ink text. Top: four text links in a row, Locations, National Shipping, About Us, Join Sourdawn, Press. Then three fictional contact lines in running text, for example: For events write to events@sourdawn.example and for press write to press@sourdawn.example and for general questions write to hello@sourdawn.example and the team replies within two working days. Then social text links labelled Facebook and Instagram separated by a slash, the motto "Rise each day. Warm every table." at `24px`, and a bottom row with copyright for the fictional brand and current year, "All rights reserved", and text links Privacy Policy, Do Not Sell or Share My Personal Information, Site Map, and Terms of Service. The reference repeats footer blocks for breakpoints; build the footer once responsively. Footer links transition colour over `150ms ease-in-out` (§8A row 1). No real address, phone number, or email address may appear.

## §8A Motion Table

Source labels: `CDP rendered` means the headless-Chrome Animation domain recorded the transition starting during the fulfilled capture described in the Role section, while scrolling and hovering. `CSS measured` means the declaration was read from the served stylesheet. `JS measured` means the value was read from bundled script code or its defaults. Rendered easing is what the browser reported; declared easing is what the stylesheet wrote. The library column names the reference mechanism and a free alternative with equivalent behaviour. The global reduced-motion rule is: under `prefers-reduced-motion: reduce`, component transitions collapse toward instant in the measured stylesheet, carousel translation is removed, and every duration below becomes an instant state change with content visible.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing (rendered / declared) | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover / focus | Navigation and footer links — colour | ink `#231F20` → hover colour | 150 / 0 / 0 | ease-in-out / color 0.15s ease-in-out with background and border colour in the same declaration | None | Component CSS transition; free alt: same CSS | Instant | CDP rendered (44 colour events) |
| 2 | Hover / focus | Ochre outlined button — background-color, border, text | transparent, ochre border `#C87E1E`, plum text `#413941` → black `#000000` fill and border, white text | 320 / 0 / 0 | ease-in-out / background-color 320ms ease-in-out | None | Custom CSS class; free alt: same CSS | Instant fill swap | CDP rendered (5 full events, 3 interrupted near 312 to 318ms) |
| 3 | Hover / focus | Carousel previous/next arrows — background-color, colour | transparent, charcoal glyph `#4A494A` → hover ground and glyph | 300 / 0 / 0 | ease / ease | None | Carousel CSS overrides; free alt: same CSS | Instant | CDP rendered (2 events per arrow per property, 8 total) |
| 4 | Hover / focus | Generic buttons — colour, background, border, shadow | resting → hover | 150 / 0 / 0 | not rendered / ease-in-out on all four properties | None | Component CSS; free alt: same CSS | Instant | CSS measured, untriggered |
| 5 | Focus / typing | Form inputs — border-color, shadow | hairline → focus ring | 150 / 0 / 0 | not rendered / ease-in-out | None | Component CSS; free alt: same CSS | Instant | CSS measured, untriggered; no form required on homepage |
| 6 | Arrow click / swipe | Book shelf track — transform or left offset | one slide width per step | 500 library default / 0 / 0 | not rendered / library easing default | None; no autoplay claimed | Slick-style carousel; free alt: Embla Carousel or scroll-snap track | Plain scroll row | JS measured library default, page speed not isolated |
| 7 | Dialog / dropdown open | Panels — opacity, transform | hidden → visible | 300 transform, 150 opacity in component CSS / 0 / 0 | not rendered / ease-out transform, linear opacity | None | Component CSS; free alt: same CSS | Instant open | CSS measured, untriggered in capture |
| 8 | Accordion toggle | Accordion icon — transform rotate | closed → open | 200 / 0 / 0 | not rendered / ease-in-out | None | Component CSS; free alt: details element plus CSS | Instant | CSS measured, untriggered; no accordion required |
| 9 | Height / width change | Collapsible regions — height, width | collapsed → expanded | 350 / 0 / 0 | not rendered / ease | None | Component CSS; free alt: grid-template-rows transition | Instant | CSS measured, untriggered |
| 10 | Continuous | Progress stripes — background position | striped offset cycle | 1000, infinite / 0 / 0 | not rendered / linear | None | Component keyframes; free alt: same keyframes | Static | CSS measured keyframes, untriggered; do not add progress bars |
| 11 | Loading state | Spinner — transform rotate | 0deg → 360deg | library speed variable, infinite / 0 / 0 | not rendered / linear | None | Component keyframes; free alt: same keyframes | Static | CSS measured keyframes, untriggered; excluded from build |
| 12 | Hover | Text links with all-property transition — all | resting → hover | 300 / 0 / 0 | not rendered / default ease in all 0.3s declarations | None | Page CSS; free alt: same CSS | Instant | CSS measured, untriggered |
| 13 | Hover | Quick links and cards — all properties | resting → hover | 250 / 0 / 0 | not rendered / ease-out in all 0.25s ease-out declarations | None | Page CSS; free alt: same CSS | Instant | CSS measured, untriggered |
| 14 | Scroll into view | Section blocks — opacity | 0 → 1 if entrance class applied | not isolated / 0 / 0 | not rendered / no entrance animation class found in homepage markup | None claimed | Page builder; free alt: IntersectionObserver | Visible immediately | CSS/JS measured absence; do not invent a reveal |

Genuine CDP count for this page: live headless captures, standard load and a media-blocked domcontentloaded variant with hover interaction, both landed on a bot-check wall page rather than the bakery homepage; the four colour transitions recorded there belonged to the wall itself and are excluded entirely, never counted and never replicated. The successful variant fulfilled the homepage and its CSS and JS requests from the real fetched bytes of the page, blocked consent and accessibility-overlay scripts, then scrolled through ten positions hovering visible links and buttons at each. It recorded 60 animation events, all genuine page transitions: 44 navigation-link colour transitions, 8 outlined-button background transitions including three interrupted ones, and 8 carousel-arrow transitions. No consent, loader, spinner, skeleton, shimmer, or challenge artefacts are in that count. Honest caveats: because the successful capture ran on fulfilled local assets, network timing, image loading, and any server-driven variation were not observed; the rendered page height of about `8115px` and hero heading size of `40px` come from that fulfilled render. The mobile-viewport pass only ever rendered the bot-check wall, so responsive behaviour below is derived from CSS media queries, not from a rendered mobile capture. No source maps were served with the fetched CSS or JS. JS inspection found a page-builder frontend, a component framework bundle, and a carousel library with a `500ms` default slide speed; no animation-library duration, easing-array, stagger, or spring literals specific to this page were found, and no entrance-animation classes were present in the homepage markup, which is why this page has no scroll-reveal row.

## Responsive

At `1400px` and `1200px` the content column reaches its widest measure and the regional cards and practical-card rows sit in full multi-column layout. Between `768px` and `1024px`, tablet rules apply: practical cards keep two columns with narrower media, the book shelf shows fewer covers, and header navigation spacing tightens while keeping `30px` link margins where space allows. At `992px` the header navigation begins to compress. At and below `767px`: the header collapses behind a menu toggle with Locations, About Us, Join, Order, and Press stacked in a panel; regional cards stack in one column; practical cards stack with photograph above text; the hero heading steps down from `40px`; the order dialog goes near full width with tabs wrapping; footer link rows wrap and the motto stays at `24px`. At `576px` the notice bar text wraps to two lines and outlined buttons go full width inside their cards. Nothing may scroll horizontally at `390px` width, hover-only dropdowns must open by tap and keyboard at every width, and carousel arrows must remain at least `22px` targets with visible focus. These rules come from media queries in the measured stylesheets; exact small-screen heights are implementation choices within the stated breakpoints because the mobile capture never rendered the real page.

## What does not exist

No real ordering, pickup scheduling, shipping checkout, gift-card purchase, cake order form, or account system. No prices, currency, or denominations. No real locations, street addresses, maps, opening hours, phone numbers, or email addresses. No real press quote, publication, book cover, partner name, or social account. No consent banner, analytics, accessibility overlay, external-link warnings, chat widget, or embedded video player. No canvas element and no video element. No blog, story pages, careers page, or press page beyond the single page sections above. If a component is not described in §2 to §7, do not add it.

## Build

Build one self-contained page with semantic landmarks: notice bar, header with navigation and dropdowns, main with one section per numbered block, order dialog, and footer. Use plain CSS custom properties for the §1 palette, or a component framework configured down to exactly those colours so its default palette never shows. Implement dropdowns, the order dialog with region tabs, and the book shelf with small vanilla scripts; the free alternatives in §8A are sufficient and no page-builder runtime is required. Placeholder media are labelled boxes with the intended photograph described in alt text and a visible caption chip, using warm paper `#FDF9F5` and light grey `#D8D8D8` as their fields. Keep corners nearly square, with the `1px` outlined-button radius as the reference point, and keep the ochre `#C87E1E` rare enough that it still reads as an accent.

## Verify

Check the finished page against this list before calling it done. Palette hex values match §1 exactly, with ink `#231F20`, ochre `#C87E1E`, and white dominant and no framework blue, red, or green anywhere. Navigation link colour transitions measure `150ms ease-in-out`. Outlined buttons fill black over `320ms ease-in-out` on hover and focus. Carousel arrows transition over `300ms ease`. Book shelf steps one cover at a time by arrow, keyboard, and swipe, with no autoplay. Dropdowns and the order dialog open by hover, click, and keyboard, maintain aria-expanded, and close on Escape. Hero heading measures `40px` at desktop width, regional counts read four, seven, and eight, and the page has no horizontal scroll at `390px`. Reduced motion makes every transition instant and turns the shelf into a plain scroll row. No currency symbols, no prices, no real brand, place, person, publication, partner, or address anywhere, and the only email addresses are the fictional footer ones written mid-sentence.
