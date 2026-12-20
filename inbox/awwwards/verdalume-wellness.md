---
title: Verdalume Wellness
sourceUrl: https://wellora.framer.ai/
siteType: Health & Wellness
author: tole
tags: wellness-store, supplements, editorial-shop, collections, comparison-table
---

# Verdalume Wellness

## Role

You are a front-end developer building a one-page storefront for Verdalume, a fictional modern wellness brand selling calm, natural daily supplements. The page is a light cream single-column shop: a thin shipping banner, a header with a centred wordmark, a centred hero with text above one large product photograph, a featured-products grid, a row of seven collection cards, a two-column ingredients section, a comparison table with a bright green centre column, a testimonials section, a short closing invitation, and a black footer. Add nothing beyond this specification: no account area, no working cart or checkout, no blog index, no newsletter popup, and no extra marketing sections.

## Goal

One self-contained page that feels calm, trustworthy, and premium: warm beige ground, black text, muted brown-grey secondary text, soft rounded display type for headlines, small plain sans-serif for labels and body copy, and generous white space around every product. Photography is represented by clearly labelled placeholder panels describing supplement jars and botanical still-life scenes in words, because no real photography is embedded. Motion is restrained and exact only where it was measured; anything unrecorded rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional brand name, collection names, and copy written in this prompt.
- Keep hex colours to the three measured values in the palette section. Other tones — the cream ground, black text and footer, the bright green label bars — were observed but not measured as hex, so describe and mix them in words from the measured colours at partial opacity; do not invent further hex values anywhere, including shadows, gradients, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, every section appears settled and sharp at once, with no fade, rise, pulse, or hover transition.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@verdalume.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: three matte supplement jars on a warm beige studio backdrop".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no email-capture popup on scroll.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values:

- Pale green #98db8b: the soft green field behind the brand column of the comparison table and quiet green accents.
- Warm beige #d9cdc1: the product-photography backdrop tone, card fields, and tinted panels over the cream ground.
- Muted brown #807166: secondary text, captions, and quiet labels on the cream ground.

The remaining tones are described in words only, because no hex was measured for them: a warm cream page ground lighter than the beige above, black for primary text and the footer field, white for text on the black footer, a muted green-grey for some secondary text, and a bright saturated green for the collection label bars and the centre of the comparison table. Mix the measured beige and pale green at partial opacity to reach the cream and soft fields; never add a fourth hex.

Typography by character only, never by name. Headlines — the hero line and each section title — are set large in a soft, rounded serif-style display face with gentle curves and a calm editorial feel. Everything else — navigation, labels, buttons, product captions, table text, footer links — is small plain sans-serif. Eyebrow labels and navigation are uppercase with calm letter-spacing. Buttons are small pill or softly rounded rectangles. Cards have softly rounded corners; the comparison table and footer are squarer. Nothing is set in a heavy condensed or technical face.

## Shipping banner

A thin strip runs across the very top of the page carrying one repeated uppercase line: "FREE DELIVERY ON EVERY ORDER • SHOP NOW • FREE DELIVERY ON EVERY ORDER • SHOP NOW •". It is static text in small letter-spaced sans-serif; no scrolling marquee was recorded, so the line does not move.

## Header

Below the banner, a header holds three groups on one row: at the left, six small uppercase text links — "HOME", "CATALOGUE", "COLLECTIONS", "ABOUT", "JOURNAL", "CONTACT"; centred, the wordmark "Verdalume" in the rounded display face; at the right, two small uppercase links, "SEARCH" and "BASKET". All eight links are presentational and lead only to in-page anchors in this build; no search field, basket drawer, or menu overlay opens.

## Hero

The hero is centred text above one large product photograph. The headline, in the large rounded display face, reads "Calm begins here." Beneath it, one quiet line in muted brown: "Natural daily supplements for a steadier, more balanced life." Below that, two buttons side by side: a filled dark pill reading "Shop now" and a lighter outlined pill reading "Our story". Under the buttons sits the large hero panel, a wide rounded rectangle labelled "Placeholder: matte supplement jars arranged on a warm beige studio backdrop with soft shadows". The hero text and panel fade in on load at the measured 600 ms timing; no slower fade-in is reproduced. Both buttons are presentational anchors.

## Featured products

A section headed by a small uppercase eyebrow "Featured", the display-face title "Featured products", and a row holding "Best sellers" at the left and a quiet "View all" link at the right. Below, a grid of product cards, each a beige placeholder panel labelled with a jar still-life description, for example "Placeholder: single supplement jar with a pale green label on beige", with a short caption line beneath. Individual product names and prices were not recorded, so captions stay generic — "Daily blend", "Evening blend", "Focus blend", "Restore blend" — and no prices are shown. "View all" is a presentational anchor.

## Collections

A section headed by the uppercase line "EXPLORE OUR COLLECTIONS", followed by a row of seven collection cards. Each card is a tall beige placeholder panel with a bright green label bar across its lower edge carrying the collection name in small uppercase text and a small "+" mark at one end. The seven names, in order: "VITALITY", "ESSENTIALS", "RECOVERY", "SLEEP", "ENERGY", "BALANCE", "MUSHROOM". Hovering a card changes its small "+" to a "×" on that card only; the change was observed as fast, under half a second, and the measured stylesheet shorthand for the page is 150 ms, so use 150 ms for that swap and claim no finer timing. The cards are presentational; no collection page opens.

## Ingredients

A two-column section. One column carries a display-face statement: "Every formula is made from clean, natural ingredients, carefully sourced to support body and mind." Beneath it, a list of four short assurances, each with a small marker: "Organic botanicals", "Clinical-grade blends", "Independently tested", "Science-backed". The other column is a tall still placeholder panel labelled "Placeholder: dried botanicals and glass jars on a linen cloth". A pair of quiet "Previous" and "Next" arrow controls sits with the section; whether they change the content was not verified, so they render presentational and change nothing.

## Comparison

A section titled in the display face "Verdalume vs. Others". Below it, a three-column comparison table: the first column headed "Ingredients", the centre column headed "Verdalume" and filled with the bright green field so it stands proud of the table, and the third column headed "Synthetic supplements". The one recorded row reads "No fillers", with a clear tick mark in the Verdalume column and a muted cross in the synthetic column. Build only that recorded row; do not invent further comparison rows.

## Testimonials

A section with the display-face title "Our customers", the line "Hear what our community has to say.", and a small uppercase line "200+ VERIFIED FIVE-STAR REVIEWS". Below sit testimonial cards as quiet beige panels; individual quote text was not recorded, so each card carries a placeholder label such as "Placeholder: verified customer review card" with a row of five small star marks, and no invented quotations or customer names. A pair of "Previous" and "Next" arrow controls accompanies the cards and, as with the ingredients arrows, renders presentational because its behaviour was not verified.

## Closing invitation

A short closing block above the footer: the display-face heading "Explore Verdalume", one quiet line "Discover more", and a single filled pill button reading "SHOP NOW". The button is a presentational anchor.

## Footer

A black footer field with white and muted text. It carries the line "© 2026 VERDALUME INC.", a row of social links — "Instagram", "Twitter", "YouTube", "TikTok" — and two quiet link columns: "Privacy Policy", "Terms of Service", "Returns Policy", "Shipping", "Contact", "FAQs" and "Home", "Collections", "Journal", "About", "Catalogue". Every footer link is presentational, pointing to an in-page anchor or an .example address; the contact address hello@verdalume.example may appear as the contact link target.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 21 started animations and the mobile capture at 390 by 844 recorded 25, on a long page of roughly ten thousand pixels on desktop and fourteen thousand on mobile, with no errors. The headline findings overturn the older static reading of this page, in which every timing was unrecorded: the hero fades in at 600 ms, section containers fade in at 1000 ms as they are scrolled to — twelve caught on desktop, sixteen on mobile — one small element pulses endlessly at 1500 ms, and a timed promotional overlay springs in after a ten-second wait, which this build deliberately does not reproduce. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero text and product panel | Two elements fade from transparent to full opacity on load | 600 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Scroll | Section containers | Each container fades from transparent to full opacity as it enters the viewport; twelve caught on desktop, sixteen on mobile | 1000 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Load | One small indicator element | Opacity pulses endlessly; its exact placement was not pinned down, so build it as a small dot beside the verified-reviews line and stop it under reduced motion | 1500 ms, infinite | ease-in-out |
| Timed | Promotional overlay | After a 10000 ms wait, three elements spring in at 1050 ms with a spring-like curve; recorded for honesty and NOT built — no popup appears in this page | 1050 ms after 10000 ms | spring-like |
| Hover / scroll | One link-like element | A single 300 ms fade toward full opacity was caught mid-capture; its element and phase were not pinned down, so build no separate effect for it | 300 ms | cubic-bezier(0.5, 0, 0.88, 0.77) |
| Hover / focus | Collection cards | The small "+" in the green label bar becomes "×" on the hovered or focused card; observed fast, under half a second, with the measured stylesheet shorthand of 150 ms and no distinct rendered event | 150 ms | not recorded |
| Click | Previous / Next arrows | Behaviour was not verified; the arrows change nothing | not recorded | not recorded |
| Load | Shipping banner | The repeated delivery line is static; no marquee movement was recorded | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the page is a long single column at each, roughly ten thousand pixels tall on desktop and fourteen thousand on mobile, and the same load fade, scroll fades, and pulse run at both sizes. Exact breakpoint widths were not recorded and must not be presented as measured. Keep the single centred column at every width: the header groups stay on one row while they fit and wrap gracefully below that, with the wordmark remaining centred; the hero headline scales down before it can overflow; the featured grid steps from several columns to two and then one; the seven collection cards wrap or scroll sideways within their own row without widening the page; the ingredients columns stack with the statement first; the comparison table keeps its three columns, shrinking text before it scrolls; testimonial cards stack; and the footer link columns wrap. Choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone — the collection "+" to "×" change must also respond to keyboard focus.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere; in particular no email-capture club popup appears on scroll.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only. No auto-playing or looping product video.
- No working search, basket, checkout, account area, or navigation to other pages; every link is a presentational anchor or an .example address.
- No individual product prices, invented customer quotations, or customer names; none were recorded.
- No further comparison rows beyond the single recorded "No fillers" row.
- No behaviour behind the Previous and Next arrows in the ingredients and testimonials sections; their effect was not verified.
- No slow hero fade-in, no scrolling banner marquee, and no scroll-reveal choreography beyond the measured 1000 ms container fades in the motion table.
- No template-marketplace listing page, thumbnail strip, or add-to-cart controls; this build is the storefront only.

## Build

One self-contained page with semantic landmarks: a banner strip, a header with navigation and wordmark, a main element holding the hero, featured, collections, ingredients, comparison, testimonials, and closing sections in that order, and a footer. Custom properties for the three measured colours, with the cream, black, and bright green tones mixed from them at partial opacity or described in comments as unmeasured words. Transform and opacity for any animation, at exactly the durations in the motion table. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, the collection mark swap responds to focus as well as hover, and the page remains fully readable with scripting disabled because all copy and panels are present in their final state.

## Verify

Check the finished page against this prompt: a static shipping banner with the repeated delivery line; a header with six uppercase links at the left, the centred "Verdalume" wordmark, and "SEARCH" and "BASKET" at the right; a centred hero reading "Calm begins here." with its quiet sub-line, "Shop now" and "Our story" pills, and one large labelled product placeholder fading in at 600 ms; section containers fading in at 1000 ms on scroll and one small 1500 ms pulsing dot beside the verified-reviews line; a featured section with eyebrow, title, "Best sellers" and "View all", and generic captioned cards with no prices; seven collection cards in the recorded order, each with a bright green label bar whose "+" becomes "×" on hover and focus at 150 ms; a two-column ingredients section with the statement, four assurances, still placeholder, and inert arrows; a comparison table titled "Verdalume vs. Others" with a bright green centre column and only the "No fillers" row; testimonials with title, community line, verified-reviews line, placeholder cards, and inert arrows; a closing "Explore Verdalume" block with a "SHOP NOW" pill; a black footer with the copyright line, social links, and two link columns; only the three measured hex values anywhere; no external media, no real brand or place names, no addresses other than .example; and reduced-motion mode showing everything settled with no transitions.
