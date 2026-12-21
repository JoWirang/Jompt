---
title: Lullhaven
sourceUrl: https://getloume.com
siteType: E-commerce
author: tole
tags: sleep-products, photographic-hero, product-cards, warm-cream, serif-display
---

# Lullhaven

## Role

You are a front-end developer building a one-page e-commerce homepage for Lullhaven, a fictional sleep-products brand from the invented harbour city of Brightholm. It sells two devices: a bedside companion that combines gentle light, guided breathing and soft sound, and noise-quieting earbuds shaped for side sleepers. The page is spare and calm: a header, one full-height photographic hero with a single headline and one call to action, two large product cards with prices, a four-item reassurance strip, a newsletter block, a rich footer, and a closing summary of the brand's story page. Add nothing beyond this specification: no comparison table, no testimonials, no questions accordion, no announcement bar, no star-rating line, and no extra product cards.

## Goal

One self-contained page that feels like the last quiet minute before sleep: warm cream grounds, deep brown near-black text, white panels, and dark photographic cards with white text. Every photograph and clip is a labelled placeholder box describing the scene in words, because no real media is embedded. Motion is exact only where it was measured in the stylesheet values and rendered re-capture recorded below — the desktop pass started 204 animations on a 3,453 px-tall page and the mobile pass started 206 on a 4,082 px-tall page — and anything without a measured value rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, people, prices, places, and copy written in this prompt.
- Keep the palette to the five measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Warm photographic tones inside placeholder boxes are described in words and mixed from the measured colours at partial opacity.
- Motion must follow the measured stylesheet and rendered-confirmed values in the motion table. Where a duration is marked not recorded, keep that element in its final state or change state plainly with no invented timing. In particular, never invent a timing for drawers, panels, popups, or any expandable row.
- Respect reduced-motion preferences: when reduced motion is requested, show hero copy, sections, and cards settled at once, with no fade, scale, or arrow shift.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@lullhaven.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: warm bedroom at dusk, linen bedding, bedside companion glowing softly".
- No banner, popup, newsletter prompt overlay, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no floating consent icon.
- The newsletter field and every call to action are inert in this build; nothing can be submitted, added to a cart, or purchased.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Warm cream #f1eeea: the page ground and the quiet field behind the products and newsletter sections.
- Near-black brown #121212: primary text, headings, and the dark overlay tint over photography at partial opacity.
- White #fff: cards, the reassurance panel, badges, and text set over dark photography.
- Muted taupe #6b6865: secondary text, captions, prices notes, and footer labels.
- Black #000: the deepest photographic shading inside placeholder boxes, used at partial opacity as a gradient toward the bottom of each card.

Sage, sand, and warm skin tones belong to the photography and are described in words on placeholder labels; do not introduce green, beige, or brown hex values to paint them. If a placeholder needs a tonal field behind its label, mix cream, taupe, and near-black at partial opacity so the hero and the two product panels read as three distinct warm darknesses.

Typography by character only, never by name. Large headings use an elegant serif with tight letter spacing, stepping through generous display sizes — roughly 80 px at the largest, then 60, 50, and 40 px — with product names around 40 px. Body text, labels, and buttons use a clean, neutral sans-serif, mostly between 12 px and 18 px. Kickers and button text are small, uppercase, and letter-spaced. Corner rounding is generous: large panels and product cards around 20 px, smaller panels 16, 12, and 10 px, and pills, badges, and circular arrows fully round.

## Header

A slim header sits over the top of the hero. On the left, three quiet text links: "Products", "Our story", and "App", followed by a "Help and contact" link. In the centre stands the wordmark "Lullhaven" in the serif display face. On the right sit three small controls in a row: search, account, and cart, each a simple line icon with a text label available to assistive technology. Header text is white while it rests over the hero photograph. Nothing else stands in the header: no announcement bar above it, no tagline, no social icons, and no rating line. Any menu, cart, or help panel behind these controls stays closed in this build; do not render an open drawer, sheet, or panel, and invent no timing for one.

## Hero

The hero is a full-height rounded panel, inset slightly from the page edges, holding a warm bedroom photograph with a muted looping clip behind a dark overlay. Build it as one labelled placeholder box: "Placeholder: warm bedroom at dusk, rumpled linen, a small glowing bedside companion on the nightstand, soft light pooling on the wall". Centred over it, in white serif display type, stands the headline "Sleep is your quiet superpower", with one white pill call to action beneath it reading "Discover the collection". The hero copy fades in on load at the stylesheet-measured 789 ms timing (that duration was not observed as a rendered event in either re-capture pass, so it is kept as a stylesheet value only); the pill inverts its colours on hover at the rendered-confirmed 200 ms timing. There is no sub-headline, no price, no rating, and no second button in the hero.

## Products

Below the hero, on the cream ground, a centred small uppercase kicker reads "For calmer nights", above the serif heading "Our products". Two tall photographic cards stand side by side, each a labelled placeholder box with a dark gradient rising from its bottom edge. The first card carries a white pill badge at its top left reading "Bestseller"; along its bottom, in white, stand the product name "Dawnveil Companion", one quiet line — "Light, breath and sound, easing you down and waking you gently" — the price "€159", and a "Discover" link with a small circular arrow. Its placeholder label reads "Placeholder: bedside companion glowing amber beside a bed, morning light through linen curtains". The second card carries a badge reading "New", the name "Hushbud Earbuds", the line "Soft silicone buds that quiet the room without pressing your ear", the price "€119", and the same discover link with circular arrow; its label reads "Placeholder: small matte earbuds resting on folded bedding in evening light". On card hover, the card media scales up gently at the rendered-confirmed 800 ms timing (product image and video, both viewports) while the circular arrow shifts sideways at the rendered-confirmed 300 ms timing. Beneath the cards sits one small centred price note in taupe: "Prices include taxes; shipping calculated at checkout." There are exactly two cards — no mouth-tape, strip, or bundle card joins them.

## Reassurance strip

A white rounded panel holds four reassurance items in a row, each a small line icon above a short label and one quiet line: "45 trial nights — sleep on it, return it if it is not for you"; "Free shipping — dispatched from Brightholm within two working days"; "Three-year warranty — every device covered, no forms in triplicate"; and "Designed in Brightholm — shaped with sleep researchers and side sleepers". The strip is static text; no item links anywhere and no carousel moves it.

## Newsletter

A centred block on the cream ground carries the serif heading "Letters for lighter nights", one line inviting a monthly note on sleep routines and early access to small batches, an email field with the label "Email address", and a dark pill button reading "Subscribe". Beneath the field sits one small taupe consent line explaining that the address is used only for the letter and can be withdrawn at any time. The field and button are inert: no form submission, no success message, and no popup follows them.

## Story summary

A closing section summarises the brand's story page rather than building it as a separate document. A kicker reads "Our story", above a serif heading naming the fictional founders, Mara Ellison and Jonah Feld, and a short chapter list in order: the problem of wired, restless nights; the journey from a kitchen-table prototype; the making of the first companion, including a note about a television appearance in an invented spring season; the idea that became the two devices; the mission of calmer nights for more than 8,000 fictional customers; and a closing line with links back to the two products. Keep it to headings and one or two sentences per chapter; invent no press logos, awards, or investor names.

## Footer

The footer spreads four columns on the cream ground: "Products" with the two device names and the app; "Company" with story, journal, and jobs; "Service" with contact, shipping, returns, and warranty; and "App" with two quiet store-badge placeholders described in words. Below the columns run a social row labelled "Follow along" with simple icon placeholders, a payment row labelled "Payment methods" with plain text marks, and a legal row with imprint, privacy, and terms links plus a "Cookie settings" text control that opens nothing in this build. Footer product links and store badges change background, border, and text colour on hover at the rendered-confirmed 200 ms timing, and any footer product thumbnail placeholder uses a 600 ms transform transition. The last line carries the copyright notice for Lullhaven and the contact address hello@lullhaven.example. Footer columns are plain lists; on narrow screens they may become expandable rows, but no expansion timing is recorded, so any such change of state is plain and instant.

## §8A Motion Table

Measured stylesheet values plus rendered re-capture evidence. Both passes completed: desktop started 204 animations (page height 3,453 px) and mobile started 206 (page height 4,082 px). Rendered-confirmed motions are the 800 ms product image/video transform in both viewports, the 300 ms circular-arrow transform, the 300 ms ease header menu/icon colour and logo filter change on desktop, the 200 ms footer product/badge colour change, the 200 ms hero-button colour change, and the 600 ms thumbnail-image transform. The 789 ms reveal fade shared by the hero copy and reveal-wrapped sections is a stylesheet value only: no 789 ms duration appears among the rendered events in either pass, so do not claim it as rendered-observed, but still build it at that stylesheet timing. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero heading and call to action in the reveal wrapper | Copy fades in from transparent to full; stylesheet value only, not observed as a rendered event in either pass | 789 ms | cubic-bezier(.46,.03,.52,.96) |
| Scroll | Reveal-wrapped sections | Section opacity fades in as it is revealed; stylesheet value only, no 789 ms rendered event in either pass | 789 ms | cubic-bezier(.46,.03,.52,.96) |
| Hover | Product card media panel (image and video) | Media scales up gently inside the card; rendered in both desktop and mobile passes | 800 ms | cubic-bezier(.2,.6,.2,1) |
| Hover | Circular arrow on each product card | Arrow shifts sideways; rendered-confirmed, including on mobile | 300 ms | cubic-bezier(.2,.6,.2,1) |
| Hover | Hero call-to-action pill | Background and text colour invert; rendered-confirmed on desktop | 200 ms | cubic-bezier(.4,0,.2,1) |
| Hover | Header menu links, account/cart icons, and wordmark | Colour (and wordmark filter) changes; rendered-confirmed on desktop | 300 ms | ease |
| Hover | Footer product links, their arrows, store badges, newsletter send button, and newsletter field border | Background, border, and text colour change; rendered-confirmed | 200 ms | cubic-bezier(.4,0,.2,1) |
| Hover | Footer product thumbnail image placeholder | Transform transition; rendered-confirmed in both viewports | 600 ms | cubic-bezier(.4,0,.2,1) |
| Click | Menu, cart, help, chat, and popup panels | Panels stay closed in this build; no opening motion is built | not recorded | not recorded |
| Click | Footer column rows on narrow screens | Rows may expand plainly; no timing recorded | not recorded | not recorded |
| Auto | Hero and product clips | Muted looping clips exist on the reference page; here they are static placeholder boxes with no motion | not recorded | not recorded |
| Scroll | Page itself | No parallax, pinning, or scroll-jacking recorded | not recorded | not recorded |

## Responsive

Stylesheet breakpoints are known and a rendered mobile pass completed (page height 4,082 px, against 3,453 px on desktop), confirming the page renders taller in one column at narrow width; the detailed hierarchy below is still described from the stylesheet, so preserve it as written. Declared steps cluster around 1024, 989, 767, 749, 600, and 599 px, with small-phone steps near 372, 359, and 356 px. Preserve this hierarchy at narrow widths: the header keeps the wordmark centred with its controls reachable and the text links moving behind a menu control; the hero shortens while keeping its headline and single pill centred and fully readable; the two product cards stack in one column with badge, name, line, price, and arrow still along the bottom; the reassurance strip collapses from four columns to two, then one; the newsletter field and button stack full width; and the footer columns become expandable rows above the social, payment, and legal rows. Nothing may scroll sideways, every control stays keyboard reachable, and hover effects must never be the only way to read card content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, award badge, or chat widget anywhere; the footer "Cookie settings" control opens nothing.
- No real photography, video, audio, logos, or external media; labelled placeholder boxes and text only.
- No announcement bar, star-rating line, comparison table, testimonials, or questions accordion.
- No third product card, bundle offer, discount countdown, or stock counter.
- No open menu drawer, cart drawer, help panel, account panel, or search overlay.
- No working form, checkout, cart, account, or subscription; every field and button is inert.
- No separate story page; the story appears only as the closing summary section.
- No invented timing for panels, footer rows, clips, or scrolling.

## Build

One self-contained page with semantic landmarks: a header with the wordmark and controls, a main region holding the hero, products, reassurance strip, newsletter, and story summary in that order, and a footer with its four columns and legal rows. Custom properties for the five measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly. The hero copy fades in once on load; reveal-wrapped sections fade as they enter, falling back to fully visible when scripting is disabled or reduced motion is requested. Product cards are links in spirit only — anchors to in-page targets — with the media scale and arrow shift on hover and on keyboard focus alike. Every placeholder box carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because all copy, prices, and sections are present in their final state.

## Verify

Check the finished page against this prompt: header with links left, serif wordmark centred, and search, account, and cart controls right, with no announcement bar; a full-height rounded hero placeholder with the centred headline "Sleep is your quiet superpower" and one pill call to action, copy fading in at the stylesheet-measured 789 ms and the pill inverting on hover at the rendered-confirmed 200 ms; header menu and icon colour changing at 300 ms ease; a products section with kicker, heading, and exactly two tall cards carrying badges, names, one-line descriptions, the prices €159 and €119, and discover links with circular arrows, media scaling at the rendered-confirmed 800 ms and arrows shifting at 300 ms on hover; footer product links and badges changing colour at 200 ms with thumbnail transforms at 600 ms; a small centred price note; a white four-item reassurance strip covering 45 trial nights, free shipping, three-year warranty, and Brightholm origin; a centred newsletter block with an inert email field and consent line; a story summary naming the fictional founders with its chapters in order; a footer with product, company, service, and app columns, social and payment rows, legal links, an inert cookie-settings control, and the .example contact address; only the five measured hex values anywhere, with photographic warmth carried by words on placeholder labels; no external media, no real brand, people, or place names, and no addresses other than .example; and reduced-motion mode showing everything settled with no fade, scale, or shift.
