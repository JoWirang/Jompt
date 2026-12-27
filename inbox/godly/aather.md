---
title: Emberhour Candles
sourceUrl: https://aather.com
siteType: E-commerce & Retail
author: tole
tags: scented-candles, editorial-commerce, marquee-header, warm-minimal, serif-display
---

# Emberhour Candles

## Role

You are a front-end developer building a one-page storefront homepage for Emberhour, a fictional studio making twelve signature scented candles. The page is an editorial shopfront, not a catalogue grid: it sells a mood first and a product second. In order it contains a scrolling announcement marquee, a slim header with a centred wordmark, a full-width photographic hero carrying one short serif line and one button, a short manifesto paragraph above exactly two large candle product cards, a second full-width mood photograph with no text at all, a warm tan purpose band, an image-and-text row about the twelve scents, a second image-and-text row presenting a home interview, a strip of six square social photographs under a social handle, and a generous footer with link columns, a newsletter form, and a currency selector. A slide-in cart drawer and a full-screen menu overlay complete the page; both start closed.

Everything is quiet, warm, and spacious. Photography does the persuading: people gathered around candlelight, packaging still lifes, interiors at dusk. Copy is short, lowercase-calm, and written in complete gentle sentences rather than sales slogans. The two featured candles are both sold out, and the page is honest about that — each card says so plainly, with no price, no countdown, and no restock form. The only calls to action are soft rectangular buttons reading "Shop Candles", "About Emberhour", and "Read Interview".

Add nothing beyond this specification: no search results page, no product detail page, no checkout, no account area, no blog index, no testimonials carousel, no star ratings, and no second page. Every link points to an in-page anchor or an address ending in .example and goes nowhere. The newsletter form and currency selector are inert.

## Goal

One self-contained page that feels like opening a candle box in a calm room: a white ground, black text, one warm tan band, hairline rules, square corners everywhere, and a refined pairing of a very light serif for display lines with a light grotesque sans for everything else. Uppercase micro-labels with wide letter spacing handle navigation and metadata; the serif carries the emotional lines at large sizes with tight line height. Motion is slow and candle-like — a 40-second announcement marquee (20 seconds on mobile), a one-second whole-page fade on load, one-second fade-in reveals as sections scroll into view, and a family of 200–500 ms ease transitions on hover, drawers, and image swaps, all detailed in §8A. Where a duration is not recorded, do not invent one. All photography is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, people, and copy written in this prompt. Do not substitute real names, real products, real social handles, or real contact details anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, overlays, and placeholder fills. Opacity variants of black and white are allowed; new hues are not.
- Type is described by character only. Do not name or load any proprietary font; use a generic light serif stack for display lines and a generic light sans stack for body and labels.
- Motion must follow §8A, whose timings come from rendered capture and measured stylesheet values. Anything not listed there is not recorded and must rest settled — no invented parallax, scroll reveals, or hover zooms.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once — the marquee static, every section already visible, drawers opening without travel, no transitions.
- All links point to in-page anchors or to addresses ending in .example. The newsletter form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: photograph of friends around a candlelit table at dusk".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The announcement marquee, menu overlay, and cart drawer are the only moving furniture, and the marquee is part of the header, not a popup.
- The two product cards are exact: Woodland Hut and Shared Table, in that order, both marked sold out, both 200 g with a 50-hour burn. Do not add prices or buy buttons to them.
- Keep the fictional names consistent everywhere they repeat, including the footer wordmark, the social handle, and the copyright line.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- `#ffffff` — page ground, header ground, footer ground, text on dark photography.
- `#000000` — all primary text, buttons' text and borders, the wordmark, hairline rules at full strength.
- `#dec39d` — the warm tan purpose band; the single saturated surface on the page.
- `#f7f7f7` — the pale grey ground of the cart drawer surface and its tools strip.
- `#edebe8` — the cart drawer's ground and its sticky tools strip; a pale warm grey.
- `#e8e8e8` — hairline borders, dividers between footer columns, input outlines.
- `#9b9b9b` — muted grey for the empty-cart icon stroke and secondary metadata.

Black and white may also appear at reduced opacity for overlays and secondary text (for example a half-strength black for captions), but no other hue may be introduced. Placeholder panels are filled from this palette only — alternate `#f7f7f7`, `#edebe8`, and `#dec39d` — with black label text.

Type, by character only:

- Display serif: a very light, high-contrast serif with thin strokes, used at large sizes for the hero line, section headings, and the manifesto. Italic of the same serif appears for emphasis inside sentences. Line height is tight, around 1.17–1.2. Headings are sentence case, never uppercase, and end with a full stop where written.
- Body sans: a light-weight grotesque sans with neutral apertures, used for paragraphs, buttons, navigation, and metadata. Body line height sits around 1.375; small text around 1.2–1.25.
- Micro-labels: the same sans, uppercase, with letter spacing between 0.5 px and 1 px, for navigation items, card metadata, footer headings, and the announcement marquee.
- Corners are square throughout: buttons, cards, inputs, and images have a border radius of 0. The only round shapes are small icon glyphs.
- Buttons are rectangular outlines or quiet filled rectangles with uppercase micro-label text; they never pill, never shadow, and never lift on hover.

## §2 Announcement marquee and header

At the very top, a full-width announcement bar with 7 px of vertical padding and hidden overflow. Inside it, a message track twice the width of the bar carries the sentence "Free shipping on all domestic orders." repeated four times in equal quarters, set as an uppercase micro-label, scrolling continuously (see §8A: a 40-second linear loop on desktop, 20 seconds on mobile). The bar sits above the header in stacking order and never pauses on hover in this build; under reduced motion it rests static with the sentence visible once, centred.

Below it, the header: a white bar with about 6 px of vertical padding, the Emberhour wordmark centred on desktop as a simple black logotype, a "Menu" control and primary navigation on the left, and a "Cart" control with a small bag icon on the right. Primary navigation labels, in order: Home, An Introduction, Making, Candle Care, Stories, and Shop, where Shop opens a small submenu with two items, Candles and Gift Card. Navigation text is uppercase micro-label; the active or hovered item simply darkens — no underline animation is recorded, so none is built.

On desktop, Menu and Shop each open a dropdown panel beneath the header: Menu reveals the five story pages (Home, An Introduction, Making, Candle Care, Stories), Shop reveals Candles and Gift Card, and each item pairs its uppercase label with a small photographic thumbnail placeholder. The panel and its items fade and toggle visibility over 300 ms (see §8A), and the small chevron beside Menu and Shop rotates and recolours over the same 300 ms. On mobile, pressing Menu opens a full-screen white overlay: a close control at the top, then the navigation as a large stacked list — Shop first, opening a sub-panel with Candles, Gift Card, and a Back control, then Home, An Introduction, Making, Candle Care, Stories — each row separated by a hairline, set larger than the header labels. The overlay fades in and out over 300 ms with the measured cubic-bezier curve in §8A; it does not slide, and its Shop sub-panel fades over 450 ms. Pressing Cart opens the cart drawer described in §7. A "Skip to content" link is the first focusable element and appears on focus only.

## §3 Hero

Immediately below the header, a full-bleed photographic hero spanning the whole viewport width, roughly 16:9 in feel, filled by a placeholder panel labelled "Placeholder: wide photograph of people gathered around candlelight in a dim room". Centred low over the image, or centred within it, sits one display-serif line in white: "Light a candle to match the mood." Beneath the line, a single quiet button with white text and a white outline reading "Shop Candles". There is no subheading, no badge, no scroll indicator, and no second button. The hero image does not move, zoom, or crossfade in this build; any slideshow behaviour is not recorded and must not be invented. On narrow screens the line wraps to two or three lines and the button stays beneath it, full attention on the photograph.

## §4 Manifesto and the two featured candles

On the white ground below the hero, a wide content column with generous side margins. First, a manifesto paragraph set in the display serif at a large reading size, occupying roughly the left five-twelfths of the column on desktop: "Let's look ahead. Let's move — our mindsets, our bodies, to a place we love or somewhere we've yet to discover. Let's reset, wake invigorated, find our similarities and discuss our differences. Sometimes we just need an adventure, and sometimes it's one that's only for our minds." It is left-aligned, ragged right, with no heading above it.

Below the paragraph, exactly two product cards side by side on desktop, each half the column width, separated by a narrow gutter. Each card is a portrait image area in a 4:5 ratio (height 125% of width) filled by a placeholder panel, with a second placeholder image that crossfades in on hover over 300 ms (see §8A). Under the image, left-aligned metadata in the sans: the candle name in a slightly larger size, repeated once as the card's title line, then the scent notes, then the specification line "200 g (50 hrs)", then the words "Sold out" in muted grey. The two cards, in order:

1. Woodland Hut — scent notes "Juniper smoke and cracked pepper" — placeholder labels "Placeholder: studio photograph of the Woodland Hut candle jar on a plain ground" and, for the hover state, "Placeholder: Woodland Hut candle burning beside a cabin window".
2. Shared Table — scent notes "Worn leather and dark cedar" — placeholder labels "Placeholder: studio photograph of the Shared Table candle jar on a plain ground" and, for the hover state, "Placeholder: Shared Table candle at the centre of a dinner table".

There are no prices, no star ratings, no quick-add buttons, and no badges on the cards. The whole card is a link to a .example address. Beneath the pair, a single centred or left-aligned outline button reading "Shop Candles". On mobile the cards stack full-width, image first, metadata below, in the same order.

## §5 Mood photograph and purpose band

Next, a second full-bleed photographic section with no text, no button, and no caption: a placeholder panel labelled "Placeholder: lively evening photograph, friends laughing around a table lit by several candles". It acts as a breath between the products and the brand story. Its height is generous — comparable to the hero — and it is purely decorative.

Directly after it, the purpose band: a full-width section filled with the tan `#dec39d`, black text, generous vertical padding. Inside the content column, a two-part layout. On the left, roughly one third of the width, a display-serif heading: "Bring people together" (no full stop). On the right, offset by a column of whitespace, a sans paragraph: "Emberhour's purpose, our why, is to draw people together. We've created twelve signature scents to help punctuate life's chapters." Beneath the paragraph, a quiet outline button in black reading "About Emberhour". On mobile the heading stacks above the paragraph and button, left-aligned, with the tan ground unchanged.

## §6 Twelve scents, interview, and social strip

Two image-and-text rows follow on the white ground, separated by hairline rules above and below.

The first row: image on the left (a placeholder labelled "Placeholder: still life of candle packaging, boxes and jars arranged in a row", portrait-leaning, roughly 0.89 width-to-height), text on the right offset by whitespace. The text is a single display-serif heading, "Twelve distinct candle scents.", with an outline button beneath it reading "Shop Candles". Nothing else — no paragraph, no list of the twelve.

The second row mirrors it: text on the left, image on the right (a landscape placeholder, about 1.71 width-to-height, labelled "Placeholder: interior photograph of a calm living room with candles on a side table"). The heading reads "At home with Mara Linden" and the button beneath it, aligned toward the image on desktop, reads "Read Interview". Mara Linden is a fictional interviewee; do not add a biography, pull-quote, or date.

Then the social strip: a centred display-serif heading giving the fictional handle "@emberhour.studio", above a single row of six equal square placeholder panels, each labelled "Placeholder: square social photograph of candlelight" with a distinguishing detail (a lit jar by a window, hands striking a match, a table setting, a shelf of jars, an evening interior, a close flame study). The squares sit edge to edge with hairline gutters and link to .example addresses. On mobile they wrap to two or three per row.

## §7 Footer and cart drawer

The footer sits on white, separated from the social strip by a hairline. Its upper area is a row of columns inside the content width: a Shop column (Candles, Gift Card), a Studio column (An Introduction, Making, Candle Care, Stories), a Help column (Terms of Service, Refund Policy, FAQ, Shipping and Returns, Account Login, Contact, Press, Retailers), and a Follow column (Instagram, Spotify — text links only, to .example addresses). Column headings are uppercase micro-labels; links are small sans, black, darkening on hover over the standard 300 ms transition.

Beside or below the columns, the newsletter block: an email input with the placeholder "Email address" and an adjoining rectangular "Subscribe" button, square corners, hairline outline. Under it, one small line: "By signing up to our newsletter you agree to our Terms & Conditions & Privacy Policy." The form is inert and posts to a .example address.

The secondary footer row holds a currency selector labelled "Currency:" offering GBP £, EUR €, and USD $ (inert, GBP preselected), a row of small legal links — T&Cs, Cookie Policy, Privacy Policy, Refund Policy — and the copyright line "© Emberhour 2026" with a small wordmark at the right on desktop. Legal links point to .example addresses; mentioning a cookie policy as a footer link is required, but no cookie banner of any kind is built.

The cart drawer is fixed to the right edge, at most 480 px wide (full width under 640 px), ground `#edebe8`, sliding in from off-canvas right over a dimmed page when Cart is pressed, and sliding back out on Close. Inside: a "Close" control at the top, the centred message "Your cart is empty.", a "Shop" button, and a sticky tools strip at the bottom of the drawer on the same `#edebe8` ground carrying the line "Free domestic shipping", an "Add a Gift Message" affordance, and a "Checkout" button — all inert, since the cart is empty and stays empty in this build. The drawer's travel uses the measured transitions in §8A; do not add a quantity stepper, line items, or a subtotal.

## §8A Motion Table

Timings below are confirmed by rendered capture in both viewports and by measured stylesheet values. Anything not listed is not recorded: it must rest in its final state with no invented animation.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Whole page body | Fades from transparent to opaque | 1000 ms | ease-in-out |
| Scroll into view | Manifesto paragraph, product grid, section headings, buttons, and image-and-text rows | Fade from transparent to opaque, staggered by element (delays of 0, 200, and 400 ms across a group) | 1000 ms | linear |
| Continuous | Announcement marquee track | Travels from left 0 to left −100% of its double-width track, looping seamlessly with the repeated sentence | 40000 ms desktop / 20000 ms mobile, infinite | linear |
| Hover / click | Desktop Menu and Shop dropdown panels and their items | Opacity and visibility toggle as the panel opens and closes | 300 ms | ease-in-out / ease-out |
| Hover / click | Chevron icons beside Menu and Shop | Rotate and recolour to signal the open panel | 300 ms | ease-in-out |
| Hover / focus | Links, buttons, navigation labels | Colour and background-colour settle to the hover state | 200 ms | cubic-bezier(0.44, 0.13, 0.48, 0.87) |
| Hover / state change | General interactive elements (cards, icons, controls) | All-property transition to the new state | 300 ms | ease-in-out |
| Image load | Photographic placeholder panels | Opacity fades in as the image becomes ready | 350 ms | ease |
| Hover | Product card image | Second (lifestyle) image crossfades over the studio image | 300 ms | ease-in-out |
| Menu open / close | Full-screen menu overlay | Fades between transparent-hidden and opaque-visible; no slide | 300 ms | cubic-bezier(0.29, 0.63, 0.44, 1) |
| Cart open / close | Cart drawer and its dimmed backdrop | Drawer translates in from off-canvas right; backdrop fades to half-strength black | 500 ms | cubic-bezier(0.2, 0, 0.1, 1) |
| Accordion-style height changes (submenu, gift message) | Expanding panels | Height opens and closes smoothly | 600 ms | cubic-bezier(0.44, 0.13, 0.48, 0.87) |
| Slow emphasis transitions | Large surfaces changing state | All-property transition | 450 ms | cubic-bezier(0.29, 0.63, 0.44, 1) |

Notes on what is deliberately absent: a fade-and-rise keyframe (opacity 0 and translateY(50%) to settled) and a two-second intro-frame fade exist in the measured stylesheet but are not applied to any homepage element, so no rise and no intro cover are built; the recorded scroll reveal is the plain one-second fade above. Loading spinners and image-loading shimmer exist in the stylesheet as infrastructure and are not replicated as visible design. No parallax, no sticky-header shrink, no hero crossfade, and no card zoom were recorded; all such elements rest still. Under reduced motion, every row above resolves instantly to its end state and the marquee rests static.

## §9 Responsive behaviour

Measured breakpoints cluster at 640 px, 990 px, 1200 px, and 1400 px; the build uses 640 px and 990 px as its two working thresholds.

- At 990 px and above: centred wordmark, horizontal navigation, two product cards side by side, purpose band in two columns, image-and-text rows side by side with offset text, six social squares in one row, footer columns in a row, cart drawer capped at 480 px.
- Below 990 px: wordmark left-aligned, navigation collapses behind the Menu control, grid gutters narrow (from 30 px to 22 px), image-and-text rows stack with the image first for the scents row and text first for the interview row, footer columns wrap two per row.
- At 640 px and below: product cards stack full-width, the purpose band stacks heading over paragraph, social squares wrap to two or three per row, the newsletter input and button stack or shrink to fit one line without overflow, the cart drawer takes the full width, and the hero line wraps over the photograph with the button beneath.
- The announcement marquee runs at every width — 40 seconds per loop on desktop, 20 seconds on mobile — and its sentence quarters keep the loop seamless on narrow screens.
- Touch targets for Menu, Cart, Close, and all buttons remain at least 40 px tall. Nothing scrolls horizontally at 390 px or 1440 px.

## What does not exist

- No prices anywhere, and no buy, add-to-cart, or quick-add buttons on the product cards; both candles are simply sold out.
- No product detail page, collection page, search, filtering, sorting, or pagination.
- No account login form, registration, or order history — "Account Login" is a footer text link only.
- No blog index or article page; "Stories" and "Read Interview" are inert links.
- No testimonials, reviews, star ratings, press logos, or award badges.
- No consent or cookie banner, popup, chat widget, or email-capture modal of any kind.
- No video, audio, background music, or autoplaying media.
- No dark mode toggle; the page is white and tan at every setting.
- No real brand names, product names, people, handles, or contact details; everything named here is fictional.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts from a network. Use semantic landmarks — header, nav, main, section, footer — with the skip link first. Represent every photograph as a labelled placeholder panel filled from the §1 palette, preserving the aspect ratios given (hero and mood photograph wide, product cards 4:5 portrait, scents image portrait-leaning, interview image landscape, social squares 1:1). Implement the marquee as a double-width track with four equal sentence quarters translating from 0 to −100% over 40 seconds, linear, infinite. Fade the whole page in over 1 second ease-in-out on load, and fade each manifesto, grid, heading, button, and image-and-text group in over 1 second linear as it scrolls into view, with 0/200/400 ms stagger delays within a group; under reduced motion everything is simply present. The menu overlay and cart drawer are the only interactive state changes besides hover and the inert forms; both must be keyboard-operable, trap focus while open, close on Escape, and return focus to their trigger. All links use in-page anchors or .example addresses. Keep every hex value within the seven in §1 and every duration within §8A.

## Verify

- The page reads in order: marquee, header, hero, manifesto, two sold-out cards, mood photograph, tan purpose band, twelve-scents row, interview row, social strip, footer — with no section added, removed, or reordered.
- Exactly seven hex values appear in the build, matching §1; no other hue appears in any state.
- The marquee loops seamlessly at 40 seconds on desktop and 20 seconds on mobile; the page fades in over 1 second and sections fade in over 1 second on scroll; hover crossfades on the two cards run at 300 ms; the menu overlay fades at 300 ms; the cart drawer travels at 500 ms.
- Both cards show name, scent notes, "200 g (50 hrs)", and "Sold out", with no price or buy button anywhere on the page.
- At 390 px and 1440 px nothing overlaps, nothing scrolls horizontally, and the wordmark, Menu, and Cart remain reachable.
- With reduced motion requested, the page is fully settled on load: no marquee travel, no fade-ins, no transitions.
- No consent or cookie banner appears at any point; the only overlays are the menu and the empty cart drawer, both starting closed.
- Every link resolves to an in-page anchor or a .example address, and every placeholder panel carries its label.
