---
title: Oddlittle Objects
sourceUrl: https://areaware.com
siteType: E-commerce
author: tole
tags: design-objects, playful-shop, grid-layout, sale, editorial-commerce
---

# Oddlittle Objects

## Role

You are a front-end developer building the homepage for Oddlittle Objects, a fictional design-objects shop selling small, cheerful, useful things for the home: storage tins, serving utensils with faces, night lamps, bottle openers and bottle stoppers. The page is a single scrolling storefront, not an application. It opens with a slim sale announcement bar and a compact shop header, then a large two-panel hero, a featured sale collection of four products, a full-width editorial band about serving utensils, a second editorial band about bottle stoppers, two design-story cards, a social and newsletter band, and a dense footer. Everything sits on a strict twelve-column grid separated by hairline rules, so the page reads like a printed catalogue sheet divided into cells rather than a stack of floating cards.

Add nothing beyond this specification: no blog index, no lookbook gallery, no account dashboard, no checkout flow, no product-detail pages, no filters, no search results page, and no chat widget. The header search, account, menu and cart controls, the drawers they would open, and every product and story link are present as visible controls and inert placeholder links in this build. The only form that accepts input is the newsletter email field in the closing band, and submitting it shows a plain thank-you line in place.

## Goal

One self-contained homepage that feels friendly, a little goofy, and very deliberate: near-black type on white, one saturated blue, one acid lime, one sky blue, hairline black cell borders everywhere, and bold tight-tracked headlines in a plain grotesque sans. Products are photographed objects on flat colour or plain grounds, represented here by labelled placeholder panels. The commercial job is simple: announce a sale, show four discounted pieces with both prices, then sell the personality of the objects through two editorial bands and two short design stories before asking for an email address. Motion is restrained and functional — short opacity and transform transitions on controls, drawers and image swaps — detailed in the motion table. Where a duration is not recorded, do not invent one. Load nothing external and play no audio.

## Rules

- Use only the fictional shop name, product names, prices and copy written in this prompt. Do not substitute real brands, real designers, real products or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; tints are made with opacity of those colours only.
- Type is described by character only. Do not name or load any proprietary font; use a generic system grotesque sans stack throughout.
- Motion must follow the motion table. Anything not listed there is not recorded and must rest settled — no invented parallax, reveals or hover scaling.
- Respect reduced-motion preferences: with reduced motion requested, every transition and animation is removed and all content is shown settled and readable at once.
- All links point to in-page anchors or to addresses ending in .example, for example https://oddlittle.example/shop and hello@oddlittle.example. Never use any other domain.
- Media are labelled placeholder panels naming what belongs there, for example "Placeholder: red-orange storage tin with a smiling face, on white". Never embed real photography or external media.
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, and no newsletter popup; the newsletter lives only in its closing band.
- Prices are fictional and fixed exactly as written, each sale product showing a struck-through regular price and a sale price.
- The sale announcement, the hero sale message and the featured-collection heading must agree with each other: twenty percent off, or thirty percent off three or more pieces.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: the primary page ground, product-card grounds, header ground and placeholder panel grounds.
- Near-black #020202: all primary text, every hairline cell border and grid rule, the footer ground's inverse text where noted, and placeholder labels and outlines.
- Saturated blue #0a5ac9: the primary accent — sale announcement bar ground, links and small accent marks, and the cart-count dot.
- Acid lime #d2f37f: the secondary ground, used for the serving-utensils editorial band and secondary buttons, always with near-black text on it.
- Sky blue #63a4ff: the tertiary ground, used for the bottle-stopper editorial band and tertiary accents, with near-black text on it.
- Deep oxblood #811d21: the secondary accent, used sparingly for sale-price emphasis and small editorial marks.
- Warm paper #f2efe6: a quiet warm off-white for the design-story band ground and soft placeholder fills, separating it from the pure-white shop cells.

No other colours appear. Product placeholder panels may use the lime, sky, paper and white grounds plus near-black outlines so the object areas stay inside the system; do not tint them with new hues. Selection is near-black ground with white letters.

Typography by character: one plain, neutral grotesque sans in the system-ui character — even stroke, closed apertures, no display quirks — used for everything. Headings are bold (weight about 700), tight-tracked at about minus five percent letter spacing, line height about 1.0, sentence case, never uppercase except the small header and announcement labels. Body text is regular weight at a base size near eighteen pixels with 1.2 line height. Product names and prices sit at small-to-base size; card metadata and footer links are small; the announcement bar and header labels are small, medium weight, and may be uppercase. Hero headlines are the largest type on the page, roughly three to four times body size on desktop, stepping down on narrow screens; editorial band headlines are about twice body size. There is no serif, no monospace except tiny placeholder labels if needed, and no italic except inside story copy emphasis.

Layout character: a twelve-column grid with a one-pixel gutter that is itself the border colour, so adjacent cells share hairline black rules. Sections are full-bleed bands divided into cells; content inside cells is padded generously, about twenty-four to forty-eight pixels on desktop and sixteen on mobile. Corners are square throughout — no rounded cards, no pill buttons except small attribute pills on product cards. Shadows are absent; separation comes only from the rules and the colour grounds.

## Announcement bar and header

At the very top, a slim full-width bar on the saturated blue ground with white centred small text: "The Sale: 20% off, or 30% off 3+". It is a single line, about thirty-six pixels tall, and does not rotate, scroll or dismiss.

Below it, the header is a white bar about sixty-six pixels tall with a hairline near-black rule beneath. On desktop it holds, left to right: the wordmark "Oddlittle" in bold tight-tracked type; a primary link "SHOP" in uppercase; and at the right a cluster of small controls — "Log in", "Search" with a magnifier mark, and a cart control with a small blue count dot showing "0". A second, quieter row or side cluster carries the tagline "Friendly objects for designy people" and a "Shop All" link. On mobile the header compresses to a menu button at the left, the wordmark, and search and cart controls at the right; the tagline moves into the hero area. The header is not sticky in any recorded behaviour — do not add shrink, hide-on-scroll or background-change behaviour.

The menu, search, account and cart controls are visible and focusable. In this build they are inert placeholders: activating them does not navigate, and any drawer behaviour beyond a simple settled open state is not recorded, so do not invent drawer choreography. A "Skip to content" link is the first focusable element and jumps to the main content.

## Hero: small batch, big sale

The hero is a two-cell band on the twelve-column grid. The larger cell, about half the width on desktop, is a full-bleed placeholder panel: "Placeholder: colourful tissue-box cover with a white tissue standing up, styled on a speckled green table beside a blue chair against a dark green curtain". The panel fills its cell edge to edge with no padding and no caption.

The other cell, on white, carries the sale message, left-aligned with generous padding: a bold tight headline over two lines, "Small Batch." then "Big Sale."; beneath it a supporting line, "20% off or 30% off 3+."; and a solid near-black button with white text, "Shop The Little Big Sale", linking to https://oddlittle.example/shop/sale. Nothing else is in the cell — no countdown, no code, no secondary link. On mobile the two cells stack, image first, message second, headline stepping down but staying the largest type on the page.

## Featured collection: select pieces, on sale

A white band headed by a row with the bold heading "Select Pieces, On Sale." at the left and a small "View all" link at the right, both inside the grid rules. Beneath, four product cards in a row on desktop, each occupying three of the twelve columns, separated by hairline rules; on mobile they become a single column or a two-by-two grid with the same rules.

Each card contains, top to bottom: a square placeholder panel for the product photograph on white; the product name in medium weight; a price row showing the regular price struck through and the sale price beside it, the sale price emphasised in oxblood; and, where noted, a small variant line in muted small text. The four fictional products, exactly:

1. "Stash Tin" — placeholder: "small red-orange storage tin with a simple smiling face, on white" — regular $34.00, sale $27.00 — variant "Small / Red-Orange".
2. "Wavy Table Buddies" — placeholder: "pair of wavy wooden serving utensils with friendly faces, on white" — regular $44.00, sale $35.00 — no variant line.
3. "Sunface Night Lamp" — placeholder: "scalloped sun-shaped night lamp with a pale blue face and red trim, on white" — regular $39.00, sale $31.00 — variant "Blue Sun Face".
4. "Rainbow Bottle Opener" — placeholder: "bottle opener in red, green and blue sections, on white" — regular $38.00, sale $30.00 — variant "Red-Green-Blue".

Cards have no badges, no ratings, no quick-add buttons and no colour swatches. The whole card is one inert placeholder link to its .example product address. Hover behaviour beyond the recorded short opacity transition on the image panel is not recorded; do not add lift, shadow or zoom.

## Editorial band: serving utensils

A full-width band on the acid lime ground with near-black text, divided by the grid into a wide image cell and a text cell. The image placeholder: "Placeholder: flower-shaped wooden serving spoons on a bright kitchen counter beside eggs, butter and a bag of sugar". The text cell carries a bold headline, "Whoever said food isn't to be played with hasn't met Table Buddies." and one button, "Shop Table Buddies", solid near-black with lime text, linking to https://oddlittle.example/shop/table-buddies. No body paragraph, no price, no secondary link. On mobile the cells stack, image first.

## Editorial band: bottle stoppers

A full-width band on the sky blue ground with near-black text, mirroring the previous band but with the text cell first on desktop. Headline, over two lines: "Knobstopper" then "Around". One button, "Shop Now", solid near-black with sky text, linking to https://oddlittle.example/shop/knobstopper. The image cell holds a placeholder: "Placeholder: six coloured glass bottle stoppers in blue, amber and green, upright and inverted in bottle necks against a light grey ground", and a second smaller placeholder may sit beside it: "Placeholder: trio of glass bottle stoppers in a sparkly silver holiday scene, one in a bottle and one on a wrapped present". On mobile the cells stack with the image after the headline, keeping the button reachable without scrolling past both images.

## Design stories

A warm paper band with two story cards side by side on desktop, stacked on mobile, each inside its own ruled cell with padding. Each card has a placeholder image panel at the top, a bold heading, two or three lines of body copy, and a small "Read more" link.

Card one: placeholder "Placeholder: red-orange storage tin sketches and prototypes on a studio desk"; heading "Design Story: Stash Tin"; copy: "Designer Mara Venn shares the process of developing her first design for Oddlittle, from the first spark of inspiration to the finished object."; link "Read more" to https://oddlittle.example/stories/stash-tin.

Card two: placeholder "Placeholder: sun-shaped night lamp glowing softly in a dark hallway"; heading "Design Story: Sunface Night Lamp"; copy: "The Sunface Night Lamp was designed to meet a very basic need — to help you find your way in the dark — using a very un-basic vessel."; link "Read more" to https://oddlittle.example/stories/sunface-night-lamp.

No dates, no author avatars, no category labels, no third card.

## Social and newsletter band

A white band in two cells. The first cell carries a bold heading "Want to be pals?" and a line "Follow us @oddlittle" with two small text links, "Instagram" and "TikTok", pointing to .example addresses. Beneath the heading, a slow-drifting strip of small square placeholder panels ("Placeholder: customer photo of a smiling object at home", repeated with varied object labels) slides horizontally as specified in the motion table; it is decorative, pauses on hover and focus, and contains no links. The second cell carries the heading "Keep In Touch", the line "Sign up for our emails — we might say hi from time to time.", an email field labelled "Email address", and a solid near-black "Subscribe" button. The field and button sit in one row on desktop and stack on narrow screens. Submitting a valid address replaces the form with the line "Thanks — talk soon."; an empty or invalid address shows "Please enter a valid email address." beneath the field. No discount bribe, no popup, no pre-ticked boxes.

## Footer

A dense footer on white with a hairline rule above, in small text, organised as ruled cells. One cell holds the wordmark and the line "Friendly objects for designy people". Link columns list, in order: "FAQ", "Contact Us", "About Us", "Our Designers", "Press", "Blog", "Terms of Service", "Shipping Policy", "Return Policy", "Privacy Policy". A social cell repeats "Instagram" and "TikTok" as text links. The bottom row carries "© 2026 Oddlittle Retail" at the left and a language selector labelled "Language" offering "English", "简体中文" and "Español" at the right; choosing a language is inert in this build. All footer links point to .example addresses. There is no payment-icon row, no app badge and no back-to-top button.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Both viewports were captured (desktop 1440 by 900, mobile 390 by 844) and both produced genuine motion, so the timings below are not desktop-only. A bottom popup panel also slid in during capture; it is a consent-style artifact, is excluded from the genuine counts, and must not be built.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Image finishes loading / enters view | Hero, product and editorial image panels | Opacity fades from 0 to 1 | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, both viewports, repeated |
| Page settles / social band present | Social image strip in the "Want to be pals?" band | Slow horizontal transform drift of the strip wrapper, restarting in steps | 6000 ms per step | linear | Rendered capture, both viewports |
| Hover / focus on links and buttons | Header links, buttons, card links | Colour, border-colour and background-colour cross-fade | 120 ms | ease-in-out | Measured stylesheet |
| Generic interactive state change | Controls using the default transition | Background, border, colour, fill, stroke, opacity, shadow and transform | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Panel / drawer state change | Slide-over panels generally (not the excluded popup) | Opacity fade | 333 ms | cubic-bezier(0.4, 0, 0.22, 1) | Measured stylesheet |
| Panel / drawer state change | Slide-over panels generally (not the excluded popup) | Transform slide | 333 ms | cubic-bezier(0.4, 0, 0.22, 1) | Measured stylesheet |
| Scroll | Section headings, product cards, editorial bands | Reveal animation | not recorded | not recorded | No scroll reveal observed; content rests settled |
| Hover | Product cards | Lift, zoom or shadow | not recorded | not recorded | Not observed; do not add |
| Load | Hero headline and sale message | Entrance animation | not recorded | not recorded | Not observed; text is present settled |
| Load | Announcement bar | Marquee or rotation | not recorded | not recorded | Not observed; bar is static |

Build only the recorded rows. The 200 ms image fade must never leave a panel blank if loading fails: panels start visible without scripting and fade only as an enhancement. The social strip drift pauses on hover, focus and reduced-motion, and its placeholder panels remain readable if it never moves.

## Responsive

Desktop capture at 1440 by 900 and mobile capture at 390 by 844 were both attempted; the honest limits of what each showed are stated in the motion table, and anything not observed in either is marked not recorded there. Layout breakpoints follow the measured stylesheet: the twelve-column grid and multi-cell bands apply from about 1024 pixels up; between about 768 and 1023 pixels cells wrap two to a row; below about 768 pixels every band stacks to a single column, the header compresses to menu, wordmark, search and cart, and hero and editorial headlines step down while staying bold and tight-tracked. Product cards go four across, then two, then one. Hairline rules and square corners persist at every width; no cell gains rounded corners or shadows on mobile. Tap targets for header controls, buttons and footer links stay at least about forty-four pixels tall on touch widths. Text never overlaps placeholder panels, and the announcement bar stays one centred line, truncating gracefully rather than wrapping to three lines on very narrow screens.

## What does not exist

No consent or cookie banner, no newsletter or sale popup, no chat widget, no countdown timer, no discount-code field, no product ratings or reviews, no badges on cards, no quick-add, no filters or sorting, no search results, no account pages, no checkout, no blog index, no lookbook, no loyalty programme, no app download prompts, no payment icons, and no second page of any kind. The cart count stays at zero. Nothing autoplays, nothing makes sound, and no element follows the visitor down the page.

## Build

Build one self-contained page with semantic landmarks: announcement bar, header with navigation, main containing the hero, featured collection, two editorial bands, design stories and newsletter band in that order, then the footer. Use the twelve-column ruled grid for every band so hairlines align across sections. Placeholder panels are labelled boxes with the exact labels given, using only the seven palette colours. Buttons are solid near-black with the band colour as text where specified, square-cornered, with a visible focus outline in saturated blue. The newsletter form validates in place as specified. All links use in-page anchors or .example addresses. With scripting disabled, every section, price and link must still be readable in order, and the newsletter form must degrade to a plain labelled field and button.

## Verify

Check that the announcement, hero and collection headings agree on the sale terms; that all four products show both prices exactly as written with the regular price struck through; that only the seven palette hex values appear anywhere in the build; that every link ends in .example or is an in-page anchor; that no banner, popup or chat element exists; that the page stacks cleanly at 390 pixels wide with no horizontal scrolling and no overlapping text; that the newsletter accepts a valid address, rejects an invalid one, and shows the specified lines; that reduced-motion removes all transitions; and that keyboard focus is visible on every control in order, starting with the skip link.
