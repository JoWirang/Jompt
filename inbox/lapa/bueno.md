---
title: Virello
sourceUrl: https://bueno.art
siteType: Tech & SaaS
author: agot
tags: no-code creator tools, generative collections, dark interface, marquee, slider
---

# Virello

## Role

You are a senior front-end engineer and motion designer rebuilding a single marketing homepage as a faithful structural and motion replica with entirely fictional branding and copy. Work from this specification alone. Match the layout rhythm, section order, dark surfaces, pill controls, card geometry, typography scale, and every measured timing value below. Do not invent extra pages, pricing tables, dashboards, checkout flows, or account screens.

## Goal

Build one long, dark, creator-focused homepage for Virello, a fictional no-code studio for generative collectible collections, limited editions, interactive miniature worlds, owned contracts, and audience forms. The page must feel playful and premium at once: near-black fields, white type, violet primary actions, a magenta-to-orange-to-yellow gradient used sparingly, rounded sixteen-pixel cards, dashed feature tiles, a horizontal product slider, story cards, testimonials, and a closing call to action with three large action tiles. Every image is a labelled placeholder panel, never a photograph of a person.

## Rules

- Fictionalize everything: the brand is Virello, all product names, people, collections, testimonials, statistics, and links in this specification are invented for the replica.
- Use no real logos, no real collection artwork, and no photographs of people. Where artwork would appear, render a labelled placeholder such as "Placeholder artwork: layered character study" inside a coloured panel with a simple geometric motif.
- Amounts, counts, and earnings figures are written in words in visible copy, for example "twenty million in creator earnings" with no currency symbol and no currency code.
- Links are inert in-page anchors or fictional addresses ending in .example placed mid-sentence, for example write to hello@virello.example for a guided tour, never as the final token of a sentence.
- Keep the page a single homepage. Navigation labels may open dropdown panels, but they must not navigate to invented sub-pages.
- Respect prefers-reduced-motion: the source stylesheet contained no reduced-motion block, so the fallback in this specification is an accessibility requirement added for the replica, and it must be labelled as such in code comments.
- Motion values are measured or rendered values, not decorative guesses. Where a value is marked not observed, implement the static end state and do not fabricate a timing.
- The signature easing for large interactive surfaces is cubic-bezier(0.165, 0.84, 0.44, 1). Small opacity fades use ease-out. Do not replace these with generic ease everywhere.

# Replica Specification

## §1 Palette and type

### Palette

- Page black: #0f0f0f for the deepest header and navigation field.
- Panel black: #242424 for resource rows, story surfaces, and the reverse background.
- Card black: #131214 for near-black inset panels.
- Soft black text on light chips: #222b31.
- White: #ffffff for primary type on dark fields and for light button faces.
- Muted white at fifty percent: #ffffff80 for secondary copy on dark fields; faint white at eight percent: #ffffff14 for hairline fills.
- Dark violet primary: #7e0ac2 for filled pill actions and highlight borders.
- Bright violet accent: #c877f8 for reverse-theme highlights and small markers.
- Deep purple: #58048a and midnight purple #2c064a for gradient depth in placeholder artwork.
- Gradient stops, in order: magenta #ff54ff at ten percent, orange #fd993d at seventy percent, yellow #fce300 at one hundred and three percent, angled at one hundred and seventy degrees. This exact gradient is the feature-tile hover wash.
- Coral: #ff6957, apricot #ffa05f, gold #ffd476, lavender #f3e2fe, and pale blue #a7d4f5 for placeholder artwork panels and category chips only.
- Royal blue: #2836e0 for the legacy rectangular button variant; bright blue #3898ec appears only in inherited form focus styling and should not become a brand colour.
- Greys: #fafafa, #f3f3f5, #dde3e7, #cccccc, #94a3ad, #667c89, #4a5a64, and #333333 for borders, disabled states, and muted labels.
- Success green #30c428 and danger coral #fc6a55 exist in tokens but have no visible homepage role; do not add status banners to use them.

### Type

- Display and interface family: a geometric humanist sans in the spirit of the measured stack, with Gordita named first for buttons and Haffer named first for navigation in the source; in the replica use a locally available rounded geometric sans, then system sans, and never load a real brand font file. Letterforms should feel friendly, with open apertures and compact line height.
- Navigation links: fourteen pixels, weight six hundred, line height one point four, white at eighty-five percent opacity, padding eight pixels vertical and twenty pixels horizontal.
- Hero headline: clamp between forty-eight and ninety-six pixels, weight six hundred, line height near one point zero five, centred. On a three-hundred-and-ninety-pixel-wide mobile viewport the rendered headline measured about forty-nine point nine pixels with no horizontal overflow.
- Section headings: forty to fifty-six pixels, weight six hundred, line height one point two, centred for feature and closing sections, left aligned for story sections.
- Product slide headings: twenty-eight to thirty-six pixels, weight six hundred. Body copy in slides and cards: sixteen to twenty pixels, line height one point five, muted white.
- Footer links: twenty pixels, line height one point two. Small labels and category chips: fourteen pixels, weight five hundred to six hundred, uppercase only for tiny category markers.
- Buttons: sixteen to twenty pixels depending on variant, weight five hundred to six hundred, letter spacing half a pixel on the rectangular variant only.

### Geometry tokens

- Card radius sixteen pixels; large media radius thirty-two pixels; pill radius sixty-four pixels or fifty viewport-width units for circular arrows; small radius eight pixels.
- Feature tile: square aspect ratio, maximum width two hundred and eighty pixels, one-pixel dashed white border at fifty percent opacity, radius sixteen pixels.
- Product slide: minimum and maximum width three hundred and seventy-six pixels, height six hundred and eighty-eight pixels, radius sixteen pixels.
- Circular arrow buttons: forty by forty pixels for slider arrows, forty-eight by forty-eight pixels for story and testimonial arrows.
- Page side padding sixteen pixels on the outer section, with an inner container capped near twelve hundred and eighty pixels and generous vertical padding between sections.

## §2 Sticky dark navigation

A sticky bar sits at the top with z-index one hundred, background #0f0f0f, white type, horizontal padding forty pixels, vertical padding eight pixels, and a colour plus background-colour transition of three hundred milliseconds. Rendered capture confirmed the background-colour transition at three hundred milliseconds with ease, firing twice during load and scroll. Left: a simple white wordmark "Virello" with a small sparkle glyph, no image logo. Centre-left links: Discover, Pricing, Product with a dropdown chevron, Drops, Resources with a dropdown chevron. Right: a white pill button with dark text labelled "Create now", border two pixels solid #0f0f0f, radius thirty-two pixels, padding twelve by sixteen pixels, line height one.

Dropdown panels list fictional entries. Product panel: Collection Generator, Smart Contract, Forms, Virello Worlds. Resources panel: Help docs, Blog, Made with Virello, Virello School. Each dropdown row has an icon placeholder at left, label text, opacity eighty-five percent at rest, and full opacity on hover over two hundred milliseconds ease-out. The toggle itself uses the same two-hundred-millisecond ease-out opacity transition. Do not animate the panel opening with an invented scale; the panel reveal timing was not observed, so show and hide it instantly while keeping the row opacity fades measured above.

On narrow screens the centre links collapse behind a menu button; the exact mobile menu choreography was not observed in rendered capture, so implement a simple instant toggle with the same link styling and no fabricated slide timing.

## §3 Hero: imagination to reality

The hero is centred on the near-black field, pulled up under the navigation with negative top margin in the source and restored padding, overflow hidden. Headline, exactly: "From imagination to reality". Subcopy, exactly: "Empowering creators to transform ideas into generative art, drops, and worlds with zero code." Below, a dark-violet pill button labelled "Create now" with a small arrow icon at right, radius sixty-four pixels, padding about thirteen by twenty pixels, twenty-pixel semibold white text. Its background transitions over six hundred milliseconds with the signature easing, and a white circular wash rises from below the pill on hover over three hundred and forty milliseconds with the same easing; the arrow nudges over four hundred and sixty milliseconds.

Under the button sits a "New" announcement strip: a small sparkle marker, the word "New", then a linked phrase "Virello Vault keeps your collection safely stored and displaying beautifully, and your community can help." Keep this as one centred line wrapping to two lines on mobile, muted white with the product name underlined at a three-pixel offset.

Behind and below the copy, a collage of twenty-two placeholder artwork tiles in five loose columns suggests generated characters, objects, and scenes. Each tile is a rounded panel with a flat colour from the palette, a simple geometric motif, and a tiny label such as "Placeholder artwork: fox spirit study". Tiles enter from opacity zero, translated down five percent and scaled to one point zero two for the nearer row, or down ten percent and scaled to one point one for the farther row; these are the measured inline start states. The entrance duration and easing were not captured as rendered events, so drive the reveal with an intersection observer and the signature easing, and record in a code comment that the start state is measured while the entrance timing is not observed. Do not claim a measured duration for this reveal anywhere in the interface.

## §4 Statistics row

Three centred statistics sit in a row, each with a plus sign above or before the figure, a large figure, and a muted label. Copy, exactly: "twenty million in creator earnings", "two million tokens generated", and "twenty-one thousand happy creators". Figures use thirty-two to forty pixel semibold type; labels use sixteen pixel muted white. No count-up animation was measured; render the final values statically. Separators are whitespace only, no rules or boxes. On mobile the three statistics stack or wrap two-plus-one without horizontal scrolling.

## §5 Feature tiles: ditch the code

Section heading, exactly: "We ditch the code, but keep the magic" followed by a sparkle glyph. Below it, a row of five square dashed feature tiles, each two hundred and eighty pixels maximum, containing a centred line icon placeholder and a short label. The tiles correspond to the five products detailed in the slider section. At rest the tile background is transparent with a dashed white border at fifty percent opacity. On hover, three measured changes happen together: the background colour and border transition over six hundred milliseconds with cubic-bezier(0.165, 0.84, 0.44, 1); the gradient wash layer fades from opacity zero to full over six hundred milliseconds with the same easing; and the dashed overlay fades over two hundred milliseconds ease-out. Rendered capture recorded this tile family heavily: two hundred and twenty-three transform transitions and seventeen opacity transitions, all six hundred milliseconds with the signature easing and zero delay, confirming the six-hundred-millisecond value as the rendered truth for this component. The inner tile repeats the background and border transition at six hundred milliseconds so the edge stays crisp while the wash glows behind it.

Tiles are links with no destination beyond an in-page anchor to the slider. Focus state must show a visible two-pixel outline in bright violet #c877f8, since keyboard users need the same affordance as hover.

## §6 Product slider

A horizontal slider presents five tall slides, each three hundred and seventy-six pixels wide and six hundred and eighty-eight pixels tall, radius sixteen pixels, with an outline overlay that fades in over two hundred milliseconds. Slide content, top to bottom: a row of small circular avatar placeholders, an icon in a circular well at the right, a heading, a paragraph, and an arrow button at the lower right. The arrow well is forty-eight pixels, near-transparent white fill, radius eighty pixels, and its icon transitions over three hundred milliseconds ease-out.

Slide copy, exactly:
- "Generative art" — "Create your generative collection in a few clicks. Adjust layers, set rules, add rarity and preview within one tool. Making each collectible spot-on."
- "Drops" — "Transform your art, be it illustrations, videos, or photos, into limited or open edition collectibles and launch them on three fictional networks."
- "Virello Worlds" — "Turn ideas into interactive worlds and games. Collaborate with friends in real-time, choose from our expansive library of two thousand five hundred assets, or sketch your concept and watch our generator work its magic."
- "Smart contracts" — "Easily mint your collectibles without writing a single line of code. We give you the power to create a custom smart contract that is owned by you, not a marketplace."
- "Forms" — "Create any kind of form you need, from allowlists and surveys to email collection and event registration. Customize it just how you want with fields that require people to connect with their wallets and check balances, roles, and token ownership."

Slider arrows are forty-pixel circles at fifty percent opacity, fading to full opacity over two hundred milliseconds; rendered capture caught one such opacity transition at two hundred milliseconds ease on a disabled next arrow. Pagination dots, if shown, transition background colour and colour over one hundred milliseconds, and the pagination bar fades over three hundred milliseconds. Slide translation itself is handled by the slider library; a free alternative is a scroll-snap row with arrow buttons scrolling by one slide width. Do not add autoplay, because none was measured.

## §7 Learning resources

Heading, exactly: "Let us dive in and learn the basics" — note the replica copy uses the expanded form to keep the fictional text clean. Three resource rows follow, each a dark panel #242424 with radius sixteen pixels, a one-pixel border in faint white, padding twenty-eight pixels, a left icon placeholder, a heading, and a right arrow in a forty-pixel circular well. Rows: "Watch tutorials", "View guides", "Read articles". The whole row transitions all properties over five hundred milliseconds with the signature easing; the arrow icon transitions over three hundred milliseconds ease-out, and a white circle behind the icon scales from zero point seven and opacity zero to full over six hundred milliseconds with the signature easing on hover. Rows are full-width links to in-page anchors.

## §8 Creator stories

Heading, exactly: "Real stories from top creators" with a sparkle glyph, plus a right-aligned "More from creators" link whose underline offset is three pixels and whose transform transitions over four hundred and fifty milliseconds with the signature easing. Four story cards in a grid, each with aspect ratio about five point eight four to four point seven four, radius sixteen pixels, a two-pixel solid outline in transparent at rest, overflow hidden, and a four-hundred-millisecond ease-out transition on all properties. Each card shows a placeholder artwork panel, a small category chip, a heading, and a circular arrow well of forty-eight pixels whose icon transitions over three hundred milliseconds ease-out.

Card copy, exactly:
- Category "Collectibles" — "Shaping the future of digital art with a fictional illustrator".
- Category "Worlds" — "A case study in building interactive miniature worlds".
- Category "Worlds" — "Simple tips to make your miniature world more engaging".
- Category "Collectibles" — "The drop spotlight: a review of open and limited editions".

Headings inside cards use a transform origin at the top left and a four-hundred-and-fifty-millisecond signature-easing transform transition, matching the measured blog heading rule, so a slight upward shift on hover feels consistent with the rest of the page. Keep the shift to four pixels maximum.

## §9 Testimonials

Two testimonial blocks sit side by side on desktop, each with a large quote in twenty-four to twenty-eight pixel type, an attribution line, and previous and next circular arrows of forty pixels at fifty percent opacity fading over two hundred milliseconds ease-in-out. Quote one, exactly: "As an artist, Virello gave me the peace of mind needed to generate a collection. The team is also super passionate and quick to help with any questions; you do not just get a platform, but top-notch support as well." Attribution: "Founder of a fictional collectible studio". Quote two, exactly: "I find the generator really inspiring creatively. You put all your traits into the tool and it creates really surprising collectibles." Attribution: "A fictional character artist". No automatic rotation was measured; arrows swap the visible quote instantly, with only the arrow opacity fade timed.

## §10 Closing call to action and marquee

Heading, exactly: "Start free and create your own story", with a violet pill "Create now" button using the same wash behaviour as the hero button: wash three hundred and forty milliseconds, arrow four hundred and sixty milliseconds, background six hundred milliseconds, all with the signature easing. Below, three large action tiles labelled "Generate a collection", "Drop your artwork", and "Build your world", each a tall rounded panel with placeholder artwork and a big two-line label. A horizontal marquee track may run above the footer with repeated short phrases such as "Generate", "Drop", "Build", separated by sparkle glyphs; the measured marquee animation is forty thousand milliseconds linear infinite, translating from zero to minus fifty percent, with the track absolutely positioned, white-space nowrap, and will-change transform. Duplicate the phrase list exactly twice so the minus-fifty-percent loop is seamless.

## §11 Footer

Footer background #232323, white type, top padding ninety-six pixels. Four link columns with small muted headings: Product (Virello Worlds, Drops, Collection generator, Smart contract, Forms), Resources (Help docs, Virello School, Discover, Blog, Made with Virello, Newsletter), Company (About us, Careers), Connect (four fictional social labels as text links). Footer links are twenty pixels, padding about ten pixels vertical, opacity transition three hundred milliseconds ease-out on hover. Bottom row: a fictional copyright line with the year written as two thousand twenty-four, plus Privacy Policy and Terms of Service links. No address, no phone number, and no real social handles anywhere.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Scroll or load state change | Sticky navigation background-colour and colour | transparent dark to #0f0f0f field | 300 / 0 / none | ease for background, ease-out family for colour | CDP rendered |
| Hover | Navigation link and dropdown toggle opacity | 0.85 to 1 | 200 / 0 / none | ease-out | CSS measured |
| Hover | Dropdown row opacity | 0.85 to 1 | 200 / 0 / none | ease-out | CSS measured |
| Hover | Pill button white wash circle position | below pill, inset auto 0 minus 100 percent, to covering pill | 340 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Pill button arrow icon transform | rest to nudged | 460 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Violet button background | #7e0ac2 to lightened violet | 600 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | White navigation pill colour, background, border | dark on white to inverted | 220 colour, 300 background and border / 0 / none | ease, not stated in shorthand | CSS measured |
| Hover | Feature tile background colour and border | transparent dashed to washed | 600 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered |
| Hover | Feature tile gradient wash opacity | 0 to 1 | 600 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered |
| Hover | Feature tile dashed overlay opacity | 1 to 0 | 200 / 0 / none | ease-out | CSS measured |
| Hover or disabled state | Slider arrow opacity | 0.5 to 1, or to disabled lock | 200 / 0 / none | ease rendered, ease-out family in CSS | CDP rendered |
| Hover | Product slide outline overlay opacity | 0 to 1 | 200 / 0 / none | ease, not stated | CSS measured |
| Hover | Product slide surface, all properties | rest to lifted | 400 / 0 / none | ease-out | CSS measured |
| Hover | Resource row, all properties | rest to highlighted | 500 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Resource arrow white circle scale and opacity | scale 0.7 opacity 0 to scale 1 opacity 1 | 600 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Story card, all properties including outline | transparent outline to visible outline | 400 / 0 / none | ease-out | CSS measured |
| Hover | Story heading and more-link transform | rest to shifted up to 4px | 450 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Testimonial arrow opacity | 0.5 to 1 | 200 / 0 / none | ease-in-out | CSS measured |
| Hover | Footer link and social link opacity | 1 to 0.7 | 300 / 0 / none | ease-out | CSS measured |
| Continuous | Marquee track transform | translateX 0 to translateX minus 50 percent | 40000 / 0 / none, infinite | linear | CSS measured |
| Loading | Lightbox spinner rotation | rotate 0deg to 360deg | 800 / 0 / none, infinite | linear | CSS measured |
| Loading | Slider preloader rotation | rotate 0deg to 360deg | 1000 / 0 / none, infinite | linear | CSS measured |
| Pagination change | Slider pagination bar opacity | 0 to 1 | 300 / 0 / none | ease, not stated | CSS measured |
| Pagination change | Dynamic bullet transform and offset | rest to shifted | 200 / 0 / none | ease, not stated | CSS measured |
| Scroll into view | Hero collage tiles opacity and transform | opacity 0, translateY 5 or 10 percent, scale 1.02 or 1.1, to rest | not observed / not observed / not observed | not observed | CSS measured start state only |
| JavaScript literal | One duration literal in chunks | unknown element | 300 / unknown / none | not stated | JS literal, unmapped |

Library notes: the slider is a Swiper-family component in the source, with its bundle stylesheet present; a free alternative is CSS scroll-snap with buttons, or the open-source Swiper package. Intersection observers exist in the JavaScript chunks, two references, consistent with scroll reveals, but their thresholds were not extracted, so use a threshold of zero point two and label it an implementation choice. No spring, stiffness, damping, or stagger literals were found in the JavaScript; do not add spring physics. One duration literal of zero point three seconds exists unmapped to an element; it is recorded in the table and must not be assigned to a guessed component.

Reduced-motion fallback, added for the replica because the source had none: under prefers-reduced-motion reduce, stop the marquee and spinners, remove the collage entrance transform, and make all hover transitions instant while keeping focus outlines visible.

## Responsive

Measured breakpoints: one thousand two hundred and eighty, nine hundred and ninety-one, eight hundred and thirty-four, seven hundred and sixty-seven, six hundred, four hundred and seventy-nine, and three hundred and seventy-five pixels, plus a two-hundred-pixel guard. At nine hundred and ninety-one and below, navigation links collapse, feature tiles wrap to two per row, and story cards go to one column. At seven hundred and sixty-seven and below, hero type steps down, statistics wrap, resource rows keep icon plus heading with the arrow pinned right, and the product slider remains a horizontal swipe row with slides capped at eighty-five viewport width. At four hundred and seventy-nine and below, side padding stays sixteen pixels, buttons stretch to full width up to three hundred and twenty pixels, and footer columns stack two per row then one. Rendered mobile emulation at three hundred and ninety by eight hundred and forty-four pixels gave a hero headline near forty-nine point nine pixels, scroll width equal to viewport width, and no horizontal overflow; the replica must pass the same check.

## What does not exist

- No pricing table, no checkout, no wallet connection flow, no login form, and no dashboard on this homepage.
- No video element and no video file reference in the served homepage code; do not add a hero video.
- No source maps were available for any JavaScript chunk; every map request returned not found, so no original source recovery is claimed.
- No reduced-motion stylesheet block in the source; the fallback above is an added accessibility requirement, not a measured behaviour.
- No count-up statistics, no autoplay slider, no testimonial auto-rotation, and no spring physics were measured.
- No live-browser observation was performed for this specification; structure comes from served markup and text, motion from CSS dissection and rendered capture during load and stepped scroll. Dropdown opening, mobile menu choreography, and hero entrance timing remain not observed and are specified as instant or start-state-only.
- No real people, real collections, real network names in visible copy, real addresses, or real contact details.

## Build

Build a single static page with semantic landmarks: header navigation, main with hero, statistics, features, slider, resources, stories, testimonials, closing action, and footer. Use CSS custom properties for the palette tokens in section one, the signature easing as a variable, and component classes mirroring the measured geometry. Placeholder artwork is generated with layered CSS gradients and simple inline SVG geometry, each with a visible small label and an accessible name. The slider uses scroll-snap with arrow buttons and keyboard support; arrows update disabled opacity at the ends using the measured two-hundred-millisecond fade. Dropdowns open on hover for pointer users and on focus or click for keyboard and touch, closing on escape. The marquee duplicates its content twice, pauses on hover, and stops under reduced motion. Keep total JavaScript small: dropdown toggling, slider arrows, intersection reveal for collage tiles, and testimonial swapping only.

## Verify

- Check the header fences, title uniqueness, and that the fictional brand appears consistently while no real brand root appears outside the source address.
- Measure the hero headline at three hundred and ninety pixels wide: near fifty pixels, no horizontal overflow, statistics readable without sideways scrolling.
- Hover a feature tile and confirm the gradient wash and border change complete in six hundred milliseconds with the signature easing, and the dashed overlay fades in two hundred milliseconds.
- Hover a pill button and confirm the wash rises in three hundred and forty milliseconds and the arrow nudges in four hundred and sixty milliseconds.
- Confirm slider arrows fade in two hundred milliseconds, slides are three hundred and seventy-six by six hundred and eighty-eight pixels on desktop, and no autoplay occurs.
- Confirm the marquee loops seamlessly over forty thousand milliseconds linear and stops under reduced motion.
- Confirm every amount is written in words, no currency symbol or code appears, fictional addresses end in .example mid-sentence, and no person photograph or real contact detail exists.
- Confirm keyboard focus is visible on tiles, cards, rows, and buttons, and that dropdowns close with escape.
