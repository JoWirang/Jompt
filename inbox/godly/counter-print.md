---
title: Pressmark — Design Books, Prints, and Records From an Independent Publisher
sourceUrl: https://www.counter-print.co.uk
siteType: Shopping & Retail
author: agot
tags: independent bookshop, product grid, Helvetica catalogue, sold out badges, newsletter footer
---

# Pressmark — Design Books, Prints, and Records From an Independent Publisher

## Role

You are a senior front-end engineer building a single-page storefront homepage for Pressmark, a fictional independent publisher and online shop specialising in design and visual culture. The page is a plain, dense, catalogue-style shop front: a small centred logo, a menu and search row, and then a long scroll of product grids grouped by category, each tile a cover image with a title and a price written underneath, some tiles marked sold out. Between the grids sit a short publisher statement, a news row, a sample-sale banner, and a newsletter signup above a spare footer. There is no hero banner, no carousel, and no promotional splash; the books themselves are the entire visual argument. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a header with menu, search, and cart affordances around a small centred logo; a first grid of roughly eighteen book tiles under an all-books heading; a one-paragraph publisher statement; a news section with four dated items; a grid of the publisher's own titles; a merchandise grid; a sample-sale banner explaining discounted imperfect copies; a vinyl records grid; a newsletter signup; and a footer with follow and information links and a country selector. Every title, name, date, price, and sentence in your build is invented for Pressmark. Every cover, print, garment, and record sleeve is a labelled placeholder tile drawn locally, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real shop name, publisher name, book title, author name, artist name, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder tiles with short text labels for every book cover, print, garment, badge, voucher, and record sleeve. Tiles are drawn locally with flat colour, simple geometric shapes, and invented titles; they must not imitate any real cover design.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to shop@pressmark.example for wholesale enquiries. Write every price and amount in words, with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page, hovered twenty-three links and buttons, and scrolled in steps, recording the animations the browser actually started. Rows labelled CSS-measured were read from served code and were not triggered in that session, so implement them faithfully and label them untriggered in your own notes without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML of about five hundred and fifty-three kilobytes, two stylesheets totalling about ninety kilobytes plus about seventeen kilobytes of inline styles, and sixteen script files totalling about one hundred and thirty-seven kilobytes, plus rendered capture sessions. A first interact attempt timed out waiting for the document to finish loading, which is recorded here rather than hidden. A commit-mode capture then recorded twenty-four genuine events, and a hover capture that hovered twenty-three controls and scrolled in twelve steps recorded one hundred and twenty-six genuine events, with no artefact events among them. A mobile pass at three hundred and ninety by eight hundred and forty-four pixels recorded no horizontal overflow, a page height near ten thousand six hundred and fifty-four pixels, and body text at fifteen pixels; the desktop page height was near eight thousand four hundred and fifty-five pixels with six hundred and fifty-three links and thirteen buttons. The served homepage contains no video element and no canvas element. No purchase, search submission, or newsletter signup was performed.
- Artefacts are excluded from the motion table: checkout loading skeletons, payment-button spinners, search loading indicators, and consent-surface styling are not design motion and must not be presented as signature animation. A small spinner may exist inside a loading label, but it is functional only.
- Reduced motion is a first-class requirement. The fetched stylesheets contain no reduced-motion blocks, which is recorded honestly in section 8A; the fallbacks there are therefore prescribed by this specification rather than copied from the reference, and they must still be implemented in full.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. The cart, search, country selector, and newsletter form are visual and locally interactive only; submitting shows a local confirmation note and sends nothing anywhere.

# Replica Specification

## §1 Palette and type

- Page background: #ffffff. Primary ink: #1c1c1c. Hairline border and tile backing: #dedede. Secondary grey for sold-out and muted text: #6b7280. Pale grey wash: #e5e7eb.
- Accent: #ff4f79, a saturated pink used sparingly for the solid button background, link emphasis, and the sample-sale banner. Error red: #f50000. Success green: #00d700, reserved for local confirmation notes only.
- A dark colour scheme exists in the served tokens, with background #1c1c1c, text #ffffff, and accent #4fff99. The homepage renders in the light scheme; do not add a theme toggle, but the token pair may be noted in code comments as measured values.
- Type: one Helvetica and Arial sans stack carries everything, headings and body alike, with no display face and no serif anywhere. Base size is fifteen pixels. Section headings sit near twenty pixels on desktop, only modestly larger than body text, in the same weight family; the catalogue feel comes from density and alignment, not from typographic drama. Product titles and prices sit near fifteen pixels, left-aligned under each tile.
- Tiles are square-cornered or nearly so, with cover images filling the tile width and titles below. There are no card shadows, no rounded product cards, and no badge pills except a plain sold-out label. White space between grid rows is generous; the page reads as a printed catalogue sheet.
- Buttons are plain rectangles or lightly rounded, ink or accent filled with white text, or white with an ink border. Links underline on hover; that underline behaviour appears on forty elements in the served markup.

## §2 Header

- The header is spare: a menu affordance and a search affordance at the left, a small centred logo image roughly eighty pixels wide, and a cart affordance at the right. In your build the logo is a locally drawn wordmark tile with the fictional name, never a copied image.
- Beneath the header row, category navigation lists invented groupings in the same spirit as the reference: all books, the publisher's own books, news, vouchers, merchandise, sample sale, and vinyl. Each entry is a plain text link that underlines on hover.
- Search opens a full-width search panel with a text field, a close control labelled with an escape hint, and a view-all-results link. The panel exists in the served markup; its open transition was not isolated in the capture session, so build it with the two-hundred-and-eighty-millisecond gentle easing recorded in section 8A and label that application as inferred in your notes.
- The cart affordance shows a count of zero and opens nothing in your build beyond a local note that the basket is empty; no checkout flow exists.

## §3 First book grid

- The page opens directly into commerce: a section heading for all books with a view-all link, then a grid of roughly eighteen book tiles. On desktop the grid runs four to six columns depending on width; each tile is a cover placeholder with an invented title beneath it and a price written in words beneath the title, for example a price expressed as sixty-five pounds in words rather than figures with a symbol.
- Roughly a quarter of the tiles carry a sold-out label in place of, or above, the price. Sold-out tiles remain fully visible and hoverable; they are not greyed into invisibility.
- Every tile image fades in from opacity zero to one over three hundred milliseconds as it loads, and scales from one to one point zero three when its tile is hovered or focused, over the same three hundred milliseconds with the same curve. Both behaviours dominate the rendered capture: the hover session recorded sixty-two opacity transitions and fifty-five transform transitions on tile images, plus a commit-mode session recording twenty-four opacity fades before any hovering. Two further transform events were interrupted mid-flight by the pointer moving on, recorded at roughly twenty-six and two milliseconds; those are partial plays of the same three-hundred-millisecond transition, not separate timings, and they are noted here so nobody invents a fast variant from them.
- Invent every title. Titles in this grid span invented subjects in the spirit of the reference: graphic standards, packaging history, poster collections, typography annuals, and visual-culture monographs, each with a fictional author or editor line where the reference shows one.

## §4 Publisher statement and news

- After the first grid, a single short paragraph states, in invented words, that the shop is an independent publisher and store specialising in design and visual culture, producing and curating books gathered from around the world. It sits in a narrow measure, left-aligned, at body size, with no pull-quote styling.
- A news section follows, headed with an invented label and a more-news link, showing four items. Each item is a cover or print placeholder tile, an invented headline, and a publication date written out in words and figures as a normal date. Dates in the reference run across recent months; invent four plausible recent dates and never reuse the reference headlines.
- News tiles share the same three-hundred-millisecond fade-in and one-point-zero-three hover scale as book tiles; there is no separate news motion.

## §5 Own titles, vouchers, and merchandise

- A grid of the publisher's own titles follows, headed with the fictional imprint name and a view-all link, with roughly sixteen tiles. Several are sets and bundles, labelled as such in invented words, with prices written in words. A vouchers tile or small voucher row offers printed gift vouchers from a stated starting amount in words.
- A merchandise grid follows with roughly twelve tiles: prints, a hat, badges, bookmarks, and mugs, each an invented design on a labelled placeholder tile, each with a price in words, and at least one tile labelled as a combined bundle. One merchandise tile may carry a sold-out label.
- Section headings in this part of the page repeat the same pattern every time: heading at the left, view-all link at the right, grid beneath. Do not vary the pattern for visual interest; the repetition is the design.

## §6 Sample-sale banner and vinyl grid

- A sample-sale section is introduced by a heading and one sentence explaining, in invented words, that books in this section are discounted because they carry a small defect, with a browse-here link. The banner may use the accent colour as a background band with white text; that application is a builder choice, since the accent token is measured but its exact banner use was not isolated.
- A vinyl grid follows, headed with an invented label and a view-all link, showing roughly six record tiles. Half of them carry sold-out labels, matching the reference pattern where several records are unavailable. Sleeves are square placeholder tiles with invented artist and album names; never reuse a real recording title or performer name.
- Prices under record tiles are written in words like every other price on the page.

## §7 Newsletter and footer

- A newsletter block invites signup with one invented sentence promising special offers and a first look at new titles, an email field, and a subscribe button. Submitting shows a local confirmation note in the success green and sends nothing anywhere. The email field placeholder may show an address on the reserved example domain, written so it is never the final token of a sentence.
- The footer carries a follow column, an information column with invented links for about, contact, distribution, terms, and news, and a country and region selector. The selector in the reference lists a very long set of countries with local pricing; in your build it is a short invented list of a dozen fictionalised region names with a note that prices are shown in words, and choosing one updates a local label only. Never reproduce the full real country and currency list, and never print a currency code or symbol.
- Footer links underline on hover. There is no large wordmark, no social icon row beyond text links, and no payment badge row in your build; payment marks in the served markup are checkout artefacts and are excluded.

## §8A Motion Table

Trust order for every row: rendered capture first, then CSS-measured values from served stylesheets and inline styles, then script literals. Artefacts excluded from this table: checkout skeletons, payment spinners, search loading indicators, and consent styling; none appeared among the recorded events. Genuine rendered events: one hundred and twenty-six in the hover capture, plus twenty-four in an earlier commit-mode capture. A first interact attempt timed out on document load and produced no events; that failure is part of the record.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Product tile image, on load completion | Opacity zero to one | Three hundred milliseconds, no delay | Cubic bezier zero point four, zero, zero point two, one | Fires as each image finishes loading during scroll; tiles below the fold fade when reached | Plain CSS opacity transition on loaded images; no library needed | Images appear at full opacity immediately | Rendered, sixty-two times in the hover capture and twenty-four times in the commit capture |
| 2 | Product tile image, on tile hover or focus | Scale one to one point zero three | Three hundred milliseconds, no delay, no stagger | Cubic bezier zero point four, zero, zero point two, one | Hover only; no scroll link | Plain CSS transform transition | No scaling; image stays at scale one | Rendered, fifty-five completed plays plus two interrupted partial plays near twenty-six and two milliseconds |
| 3 | Absolutely positioned tile overlay image, on load | Opacity zero to one | Three hundred milliseconds | Cubic bezier zero point four, zero, zero point two, one | On load during scroll | Plain CSS opacity transition | Immediate full opacity | Rendered once |
| 4 | Text links across navigation, grids, and footer, on hover | No underline to underline | Instant; no transition duration is declared for the underline in the fetched stylesheets | Not applicable | Hover only | Plain CSS text decoration | Unchanged; underline is not motion | CSS-measured from served markup, where forty elements carry the hover underline |
| 5 | Default utility transition on interactive elements | Colour, background, border, opacity, shadow, and transform properties transition together | One hundred and fifty milliseconds | Cubic bezier zero point four, zero, zero point two, one | State change only | Plain CSS transition; this is the default duration and curve in the served stylesheet | Instant state change | CSS-measured; the rendered tile events used the three-hundred-millisecond override instead |
| 6 | Search panel and drawer-style surfaces, on open and close | Panel slides or fades into place; exact from-to was not isolated | Two hundred and eighty milliseconds, the duration carried by three elements in the served markup | Gentle curve, cubic bezier zero point five, zero, zero point four, one | Click only | Plain CSS transition on transform and opacity | Panel appears and disappears instantly | CSS-measured duration and easing; application to the search panel is inferred and labelled as such |
| 7 | Energetic timing token, available to emphatic state changes | Property dependent | Duration set by the element; the token supplies easing only | Cubic bezier one, zero, zero point four, one | State change only | Plain CSS custom property | Instant state change | CSS-measured token, untriggered in session |
| 8 | Neutral timing token, available to balanced state changes | Property dependent | Duration set by the element; the token supplies easing only | Cubic bezier zero point four six, zero point zero three, zero point five two, zero point nine six | State change only | Plain CSS custom property | Instant state change | CSS-measured token, untriggered in session |
| 9 | Radio and checkbox indicator dot, on selection | Opacity zero to one | One hundred and fifty milliseconds | Cubic bezier zero point four, zero, zero point two, one | Click only | Plain CSS opacity transition | Instant indicator | CSS-measured declaration, untriggered in session |
| 10 | Payment button background, on state change | Background colour shift | Two hundred milliseconds | Ease-in-out | State change only | Plain CSS transition | Instant change | CSS-measured declaration; checkout surface itself is an artefact and is not built |
| 11 | Marquee keyframes present in the served stylesheet | Track translation loop; no element using it was found on the homepage | Duration not stated in the fetched stylesheets | Not stated | Not applicable | Plain CSS keyframes if ever used | No movement | CSS-measured keyframes only; honestly recorded as unused on this page, so do not add a marquee |
| 12 | Script-driven motion in fetched files | No duration or easing literals were found in the sixteen fetched script files | Not applicable | Not applicable | Not applicable | None required; plain CSS covers every row above | Honour the reduced-motion query in any script you add | JS-measured absence, partial census of the referenced scripts |

Rows one to three are the rendered core and must match exactly: three hundred milliseconds, cubic bezier zero point four, zero, zero point two, one, opacity to full on load, scale to one point zero three on hover. The fetched stylesheets contain no reduced-motion blocks, so every reduced-motion fallback in this table is prescribed by this specification rather than copied from the reference.

## Responsive

- Desktop reference viewport for the capture was one thousand nine hundred and twenty by one thousand pixels; page height was near eight thousand four hundred and fifty-five pixels with six hundred and fifty-three links, and the heading size computed near twenty pixels.
- At three hundred and ninety by eight hundred and forty-four pixels, body and heading text both computed at fifteen pixels, page height was near ten thousand six hundred and fifty-four pixels, and horizontal overflow was zero: the document width equalled the viewport width exactly. Your build must match that no-overflow result.
- Breakpoint behaviour to implement: product grids step down from six columns to four to two as width narrows, never to a single column of full-width covers; the centred logo stays centred; category navigation wraps or scrolls horizontally without causing page overflow; the newsletter field and button stack vertically on narrow screens; the footer columns stack.
- Touch targets for navigation, view-all links, and the subscribe button stay at least forty pixels tall on mobile. Hover scale has no touch equivalent and must not be required to reveal any information; sold-out labels and prices are always visible.

## What does not exist

- No hero banner, hero carousel, or promotional splash above the first product grid.
- No video element, no canvas element, and no WebGL scene anywhere on the page.
- No marquee in the built page, even though marquee keyframes exist unused in the served stylesheet.
- No theme toggle, even though dark-scheme tokens exist in the served styles.
- No pricing tiers, subscription plans, or membership offers; this is a shop, not a service.
- No testimonials, reviews, star ratings, or press logos.
- No cookie banner, consent wall, age gate, or checkout flow in your build; payment marks and accelerated-checkout surfaces are artefacts and are excluded.
- No real book covers, real titles, real authors, real artists, or real prices anywhere; every tile is an invented placeholder with its price written in words.

## Build

- One self-contained HTML document with inline styles and a small inline script. No external fonts, images, libraries, or network calls at runtime. Cover tiles are CSS-drawn placeholders with invented titles and simple geometric shapes; each tile is a link to the reserved example domain, never the final token of a sentence.
- Semantic structure: header with navigation, main with one section per grid in the order specified, newsletter section, and footer. Each grid is a list; each tile carries its title, price in words, and sold-out state in text, not only in colour.
- Image fade-in is implemented by starting tiles at opacity zero and adding a loaded class on load or on intersection, transitioning opacity over three hundred milliseconds with the recorded curve; hover and focus scale the inner tile to one point zero three over the same timing, with overflow hidden on the tile frame so the scale crops rather than overlaps neighbours.
- Search panel, cart note, country selector, and newsletter form all work locally and send nothing anywhere. The search panel closes with the escape key, matching its close-control hint.
- Implement reduced motion with a media query that removes the fade-in and hover scale entirely, presenting tiles at full opacity and scale one immediately, since the reference stylesheets provide no fallback of their own.
- Keyboard order follows visual order through the grids; focus on a tile link triggers the same scale as hover and shows a visible ink outline.

## Verify

- Load the page and scroll slowly; confirm tile images fade from opacity zero to one over three hundred milliseconds as they arrive, with no spinner or skeleton presented as design motion.
- Hover and keyboard-focus several tiles in different grids and confirm the inner image scales to one point zero three over three hundred milliseconds with cubic bezier zero point four, zero, zero point two, one, cropping inside the tile frame, and returns cleanly when the pointer leaves.
- Open and close the search panel, including with the escape key; submit the newsletter form and confirm a local confirmation appears and nothing is sent; change the country selector and confirm only a local label updates.
- Resize to three hundred and ninety by eight hundred and forty-four pixels and confirm zero horizontal overflow, fifteen-pixel body text, two-column grids, and forty-pixel touch targets.
- Enable reduced motion and confirm tiles appear instantly at full opacity, hover produces no scaling, and the search panel opens without animation.
- Search the built file for any real shop name, book title, author, artist, or sentence from the reference, any currency symbol or code, any telephone number, and any link outside the reserved example domain; all searches must return nothing. Confirm every price is written in words and no example address ends a sentence.
