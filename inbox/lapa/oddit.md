---
title: Tweakline — Conversion Audits for Fast-Moving Stores
sourceUrl: https://www.oddit.co/
siteType: Business & Services
author: agot
tags: conversion-audit, ecommerce-ux, marquee, carousel, before-after
---

# Tweakline — Conversion Audits for Fast-Moving Stores

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Tweakline, a fictional conversion-rate and user-experience audit studio that helps online stores sell more without redesigning everything. You care about loud, confident typography, hard offset shadows, electric blue on a near-white mint ground, and motion that is measured rather than guessed: every duration, delay and easing in this specification comes from a rendered-motion capture, a stylesheet measurement, or a script literal, and each row of the motion table says which.

## Goal

Build one self-contained page that a store owner can scan in ninety seconds and leave wanting an audit. The page must, in order: state the promise in an oversized condensed headline, prove breadth with an endlessly scrolling client-name marquee, explain three service offers as purchasable-looking cards, show before-and-after redesign pairs in a carousel with chunky round arrow buttons, list four capability features, run a second marquee of short client quotes, land a mission statement with a call to action, and close with a large footer containing a newsletter field and menu columns. The visual signature is flat colour blocks in pastel tints, one-pixel blue borders, square corners almost everywhere, and buttons that cast a hard blue offset shadow which collapses on hover while the button slides five pixels toward the shadow.

## Rules

- Fictional brand only: the studio is Tweakline, every client name, quote, statistic and price-free offer on the page is invented placeholder copy written for this build, and no real company, person or place is named anywhere.
- Media is labelled placeholder boxes only: grey-blue rectangles with a centred caption such as "Storefront screenshot placeholder" or "Portrait placeholder". Never hotlink, embed or imitate a real photograph, logo or screenshot.
- No currency symbols or currency codes anywhere; if an amount must be mentioned, write it in words, for example "a flat fee in the low four figures".
- Contact addresses use the reserved example domain, for example hello@tweakline.example for general enquiries, and never end a sentence with that domain.
- Motion is specified, not improvised: use the exact millisecond values, easings and stagger steps in section 8A, and honour the reduced-motion fallbacks given there.
- The page must work with JavaScript disabled as a readable static document; marquees may pause, but no content may be hidden behind a script-only reveal.
- Keyboard focus must be visible on every link, button and input, using a two-pixel blue outline offset by three pixels.
- Do not add a cart, checkout, search overlay, account menu or cookie banner; none of those belong to this fictional page even though audit studios often sell through a storefront.

## Measurement caveats (read before building)

This specification was assembled from fetched markup, stylesheets and scripts plus a rendered-motion capture in a local headless browser; no live interactive browser session was available, so states that need a human hand — opening the mobile menu drawer, dragging the carousel, submitting the newsletter form — are stylesheet- or script-measured rather than observed, and are labelled CSS or JS in the motion table. The rendered capture was healthy: thirty-two genuine animation events were recorded on the scroll-and-hover pass, covering the marquees, the scroll-triggered slide-in reveals with their stagger delays, and the carousel arrow hover transitions. Where the capture and the stylesheet disagreed on easing, the capture won and the table says so. Treat pixel sizes quoted from the capture at a 1920 by 1000 viewport as anchors, not as a licence to freeze the layout; the responsive rules govern smaller screens.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheets and confirmed in the rendered capture:

- Primary blue `#0000ff` — headline text, body text, borders, hard shadows, marquee text. This is a pure, unsoftened blue; do not mute it toward navy.
- Page ground `#f8fffd` — a near-white with a green cast, used for the body background and the footer.
- Ink `#121212` — footer secondary text at seventy-five percent opacity, and the default foreground token.
- White `#ffffff` — card surfaces and button faces.
- Pastel tints for section blocks and cards, rotated so no two neighbours match: lavender `#dcd6ff`, pale yellow `#fffebd`, mint `#e2ffe0`, peach `#fff2e0`, blush `#ffd7d7`, sky wash `#eef3fe`, lilac `#dad4ff`, aqua `#dbfff6`, cream `#f9f2e9`.
- A deeper indigo `#2431dd` and a violet-blue `#2b29ef` appear in small accents and link states; a bright periwinkle `#5c5cff` is used for secondary highlights.
- Success green `#2e7d32` and alert red `#ff5c5c` exist only for form feedback states.

Type: the display and body face is a tall condensed sans in the spirit of a grotesque poster face; specify a condensed sans stack with a free alternative such as "Oswald" or "Archivo Narrow" from a public font library, falling back to Arial Narrow and sans-serif. A second, rounder grotesque is used for supporting copy at small sizes; specify a humanist sans stack with a free alternative such as "Schibsted Grotesk" or "Inter". Measured anchors at 1920 pixels wide: the hero headline renders at 85px with a line-height of exactly 85px, weight 400, uppercase, in primary blue, inside a column about 822px wide; the base font size is fluid, scaling with viewport width from a 16px root, so body copy measured a large 34px with 61.2px line-height at desktop width — reproduce the fluid scale rather than fixing body text at 16px. Supporting paragraphs inside feature blocks sit near 20px (1.25rem) with 1.5 line-height, dropping to 16px below the medium breakpoint. Headings are uppercase, tightly leaded, and never letter-spaced beyond a hair.

Layout constants: square corners are the default — buttons, cards, inputs and media frames have a 0px radius; only pills, badges and the round carousel arrows are fully rounded. Borders are one pixel solid primary blue. The signature shadow is a hard offset with no blur, five pixels right and five pixels down in primary blue. Section padding is generous: feature blocks use about 112px (7rem) vertical padding on desktop, collapsing to roughly 50px top and bottom on small screens.

## §2 Header and navigation

A sticky header, about 117px tall at desktop width, sits on the page ground with no shadow until the page scrolls. Left: the wordmark "TWEAKLINE" in the condensed face, uppercase, blue, roughly 34px. Centre or right: a horizontal menu of five invented links — Services, Results, Process, Pricing in words, About — each a text link whose underline thickens on hover over 100ms. Far right: a square-cornered call-to-action button with white face, blue border, blue text and the hard offset shadow; on hover it translates five pixels right and five pixels down while the shadow shrinks to nothing, over 300ms. Below 990px the menu collapses behind a hamburger button that opens a drawer from the left; the drawer panel and its menu items animate in with the menu-open keyframes described in section 8A. The header must remain usable by keyboard, with the drawer trapping focus while open and closing on Escape.

## §3 Hero

The hero is a two-column composition on the mint-white ground. Left column: an eyebrow line in small uppercase blue, then the headline across three lines at 85px, for example "A FRESH SET OF EYES ON YOUR CHECKOUT", followed by a supporting paragraph in the secondary grotesque at about 20px explaining that the studio audits storefronts and returns a ranked list of fixes. Under the paragraph, two buttons side by side: a filled blue primary button with white text and the hard shadow in a darker blue, and a white secondary button with blue border. Beneath the buttons, a row of three small proof points with star glyphs, invented copy such as "Loved by hundreds of store teams". Right column: a large labelled placeholder box, portrait-leaning, bordered in blue with the hard shadow, captioned "Storefront audit screenshot placeholder", with a smaller overlapping placeholder card at its lower-left corner captioned "Annotated finding placeholder" and a rotating circular badge — a ring of uppercase text around a star — turning slowly in the corner. On scroll into view the hero blocks use the slide-in reveal; on first load they are simply present, because hiding the hero behind a reveal harms the first paint.

## §4 Client marquee

Directly under the hero, a full-bleed marquee strip with one-pixel blue borders top and bottom carries a row of invented client wordmarks — plain text names in the condensed face separated by star glyphs — scrolling continuously. The track is duplicated so the loop is seamless: the animation translates the track from 0 to minus fifty percent of its width over 20000ms, linear, infinite. A second, slower variant of the same strip elsewhere on the page runs at 25000ms in the opposite direction, starting at minus one hundred percent and ending at zero. Pause both marquees on hover and under reduced motion, and mark the duplicated half aria-hidden so screen readers hear each name once. The strip background is white; the text is primary blue; vertical padding is about 24px.

## §5 Service offers

A section headed by a large uppercase line such as "CONVERSION-FIRST DESIGN FOR STORES THAT MOVE FAST" introduces three offer cards in a row on desktop, stacking below 990px. Each card is a pastel block — lavender, pale yellow, mint — with a blue border, square corners, an icon placeholder box at the top, a condensed uppercase title such as "Audit an existing store", "Design something new" or "Build and rebuild", two sentences of invented description, a short checklist of three deliverables with tick glyphs, and a white button with the hard shadow that collapses on hover. Cards reveal with the slide-in animation and a 75ms stagger between siblings. No prices are printed; each card says the fee is quoted in words after a short call, which keeps the page free of currency marks.

## §6 Before-and-after carousel

The centrepiece is a carousel of redesign pairs. Each slide shows two labelled placeholder boxes side by side, captioned "Before placeholder" and "After placeholder", each with a small uppercase tag in its corner and a one-line invented result note underneath, for example "Checkout completion rose by a fifth after the address form was shortened". Slides sit on alternating pastel grounds. Navigation is by two round arrow buttons, 56px in diameter on desktop, 48px at medium widths and 64px on small screens, with a teal-tinted face, blue border, a small chevron glyph, and the hard offset shadow; on hover the shadow disappears and the button translates five pixels right and five pixels down over 300ms with the standard easing cubic-bezier(0.4, 0, 0.2, 1) — this transition was captured live in the rendered pass. The carousel itself is a swipeable track: implement it with a scroll-snap container plus button scrolling as the free approach, or a small carousel library if preferred, but keep the slide change near 300ms and never autoplay it. Provide visible slide position text such as "Pair two of four" for assistive technology.

## §7 Features, quotes and mission

Four capability features follow, each a row or card pairing a placeholder illustration box with a condensed heading and a paragraph: navigation and wayfinding, page layout, credible visual design, and research-backed rationale with testing tips. Alternate the illustration side on desktop; stack on mobile. Next, a quote marquee reuses the scrolling strip at 15000ms in reverse, carrying short invented testimonials with a five-star row, a one-sentence quote, and an invented first name plus store type, for example "Mara, homeware store founder". The mission block is a centred rich-text section: a large uppercase statement, a supporting paragraph at 20px, and a button row; its text and buttons reveal with slide-in delays of 150ms and 225ms respectively, exactly as captured. A ratings strip may sit above the footer: three large condensed numerals with labels, all invented, such as "nine in ten clients return for a second audit".

## §8 Footer and newsletter

The footer is tall — measured near 1490px at desktop width because it carries a newsletter block, three menu columns and a bottom bar. The newsletter block has a heading, one sentence of invented copy, an email input with square corners and blue border, and a submit button with the hard shadow; on submit, show an inline success message in the success green or an error in the alert red, without navigating away. Menu columns list invented links under condensed headings; the columns reveal with slide-in and stagger delays of 75ms, 150ms, 225ms, 300ms, 375ms and 450ms across the footer blocks, as captured. The bottom bar carries the wordmark again, a line of small print with an invented year, and text links for privacy and terms. Footer background is the same mint-white ground, separated from the page by a one-pixel blue top border.

## §8A Motion Table

Source labels: CDP means the value was recorded in the rendered-motion capture; CSS means measured in the stylesheet; JS means read from a script literal or configuration. Trust order is CDP first, then CSS, then JS. Every row lists trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, source, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Page load, continuous | Client marquee track, transform translateX | 0% → -50% of track width, looped | 20000 / 0 / none | linear | CDP | Track static, names wrap in a centred row |
| 2 | Page load, continuous | Secondary marquee strip, transform translateX | -100% → 0, looped, reverse feel | 25000 / 0 / none | linear | CDP | Strip static |
| 3 | Page load, continuous | Quote marquee wrapper, transform translateX | -50% → 0, looped | 15000 / 0 / none | linear | CDP | Quotes shown as a static grid of three |
| 4 | Scroll into view (observer, root margin bottom -50px) | Reveal blocks, transform translateY and opacity | translateY(32px), opacity 0.01 → translateY(0), opacity 1 | 600 / 0–450 stagger in 75ms steps / 75 | cubic-bezier(0, 0, 0.3, 1) | CDP for duration and delays; CSS for easing token | Blocks appear instantly at final state |
| 5 | Scroll into view | Mission paragraph reveal | translateY(32px), opacity 0.01 → final | 600 / 150 / none | cubic-bezier(0, 0, 0.3, 1) | CDP | Instant |
| 6 | Scroll into view | Mission button row reveal | translateY(32px), opacity 0.01 → final | 600 / 225 / none | cubic-bezier(0, 0, 0.3, 1) | CDP | Instant |
| 7 | Hover | Carousel arrow buttons, transform and box-shadow and colour | shadow 5px 5px 0 blue, translate(0,0) → shadow none, translate(5px,5px) | 300 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | CDP | Colour change only, no translation |
| 8 | Hover | Primary and card buttons, transform and box-shadow | hard shadow present → shadow collapsed, translate(5px,5px) | 300 / 0 / none | ease | CSS | Shadow change only |
| 9 | Hover | Text links, text-decoration-thickness | 1px → 2px underline | 100 / 0 / none | ease | CSS | Same, it is not vestibular motion |
| 10 | Menu open (mobile) | Drawer menu items, opacity and translateY | opacity 0, translateY(-24px) → opacity 1, translateY(0) | 200 / 0 / none | ease | CSS | Drawer appears without translation |
| 11 | Announcement rotation | Announcement bar message, opacity and translate | opacity 0, offset → opacity 1, settled; then out again | 250 / 0 / none | ease | CSS | Message swaps instantly |
| 12 | Scroll into view | Fade-only reveal variant, opacity | 0.01 → 1 | 600 / 0 / none | cubic-bezier(0, 0, 0.3, 1) | CSS | Instant |
| 13 | Continuous | Rotating circular badge, transform rotate with slight scale | rotate(0deg) scale(1.2) → rotate(360deg) scale(1.2) | 30000 / 0 / none | linear | CSS | Badge static |
| 14 | Hover on card (fine pointer only) | Card lift variant, transform and shadow | flat → raised with deeper shadow | 500 / 0 / none | ease | CSS | No lift |
| 15 | Focus or hover | Input label float, top and font-size | resting label → floated small label | 100 / 0 / none | ease | CSS | Instant label swap |
| 16 | Carousel button press | Slide track, scroll position | current pair → next or previous pair | about 300 / 0 / none | ease-out | JS | Instant jump to the pair |

Notes on the table: the reveal system is driven by an intersection observer with a bottom root margin of minus fifty pixels, so blocks start revealing slightly before they are fully on screen; elements begin at opacity 0.01 rather than zero, which keeps them technically painted. The stagger delays captured in the footer — 75, 150, 225, 300, 375 and 450 milliseconds — come from an index-based delay in the observer callback, so reproduce them as index times 75ms capped at 450ms. Marquee speeds are duration-based, not velocity-based: if you change the number of names, keep the durations and let the speed change, or the loop point will drift. There is no video anywhere in this design; do not add a hero video, background film or animated product clip.

## Responsive

Breakpoints measured in the stylesheets: 479px and 480px for small phones, 749px and 750px as the main mobile-to-tablet switch, 767px and 768px for medium adjustments, 989px, 990px and 991px for the desktop menu and multi-column layouts, and 1199px and 1360px for wide refinements. At 390px wide the hero headline measured about 32px in the capture, the page showed no horizontal overflow, and the layout is a single column: header with hamburger, hero stacked with the placeholder below the buttons, marquee unchanged, offer cards stacked, carousel pairs stacked with the before box above the after box and 64px arrows, features stacked, footer columns in two narrow columns with the newsletter full width. The fluid root font size means type scales smoothly between breakpoints; test at 360, 390, 768, 990, 1280 and 1920 pixels wide and confirm no horizontal scrollbar at any of them. Touch targets stay at least 44px tall; the marquee pause-on-hover must not trap touch users, so also pause while a finger is down on the strip.

## What does not exist

No video, no audio, no canvas scene, no three-dimensional viewer, no dark mode, no cart or checkout, no product grid with prices, no search overlay, no account system, no blog index, no pricing table with figures, no live chat widget, no cookie banner, and no exit-intent popup. The only form is the newsletter email field. The only continuous animations are the marquees and the rotating badge. If a component is not described in sections two to eight, it is not part of this page.

## Build

Build as a single static page with semantic landmarks: header, nav, main with labelled sections, and footer. Use CSS custom properties for the palette and for the duration scale — 100, 200, 250, 300, 500, 600 and 750 milliseconds — so the motion table maps directly onto tokens. Implement reveals with one intersection observer adding a class; implement marquees with duplicated tracks and CSS keyframes; implement the carousel with scroll-snap and buttons as the free approach, or a lightweight carousel library if the team prefers, keeping the 300ms slide feel. Fonts: load a condensed sans and a humanist sans from a public font library with display swap, and never block first paint on them. Placeholder boxes are divs with a dashed or solid blue border, a pale fill, and a centred caption; give each an appropriate role and label. Keep the whole page self-contained: no external images, no trackers, no third-party embeds. Write to hello@tweakline.example only as printed copy; the newsletter form is a front-end demo that validates the address shape and reports success inline.

## Verify

Check the finished page against this list before calling it done. One: headline at desktop width is near 85px condensed uppercase blue on the mint-white ground, and near 32px at 390px wide with no horizontal overflow. Two: both marquees loop seamlessly with no visible jump, pause on hover, and stop under reduced motion. Three: reveal blocks rise 32px and fade over 600ms with 75ms stagger steps when scrolled into view, and appear instantly with reduced motion or with scripts disabled. Four: buttons and carousel arrows collapse their hard shadow and translate five pixels on hover over 300ms. Five: the carousel moves one pair per press, announces position, and works by keyboard and swipe. Six: every colour on the page matches a hex value in section one, corners are square except pills and arrows, and borders are one pixel blue. Seven: no real brand, person, place, price or currency mark appears anywhere, every image is a labelled placeholder, and the only email address uses the example domain mid-sentence. Eight: focus outlines are visible, contrast of blue text on pastel grounds passes for large text, and the page reads in a sensible order with styles disabled.
