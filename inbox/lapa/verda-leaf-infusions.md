---
title: Verda Leaf Infusions
sourceUrl: https://matelibre.com/
siteType: Shopping & Retail
author: tole
tags: botanical drinks, e-commerce, hero carousel, product tiles, editorial commerce
---

# Verda Leaf Infusions

## Role

You are a senior front-end developer and visual designer building a complete, self-contained marketing and shopping homepage for a fictional canned botanical-leaf drink brand. Build the page as a polished single-page storefront experience: a full-viewport hero carousel, a product range, a benefits story, a sourcing and commitments section, a community article rail, frequently asked questions, and a newsletter footer. Everything named in this specification is fictional. Use only the copy, prices, people, places, and product names given here; do not substitute real brands, real retailers, real publications, or real testimonials.

## Goal

Recreate the structure, rhythm, density, and motion character of a bold, photography-led drinks homepage. The first screen should feel like a poster: an oversized lowercase headline, a full-bleed drink photograph placeholder, a short supporting line, and one pill-shaped call to action. Scrolling then alternates between commerce and story. Product cards are large and image-led, benefit blocks are plain and confident, article tiles feel editorial, and the closing sections slow down into questions and a newsletter invitation. The page must work as a convincing front-end replica with placeholder media, working carousel controls, a working menu overlay, working accordion rows, and hover states, without any real checkout, account system, or back end.

## Rules

- Use only the fictional brand, products, copy, and prices in this document.
- Media must be labelled placeholder boxes, never external image URLs. Each placeholder states what photograph belongs there, for example "[Placeholder: three chilled cans on a sunlit picnic table]".
- Placeholder boxes should still carry the composition: full-bleed where specified, portrait where specified, with a subtle tonal wash so the layout reads correctly before real photography exists.
- Do not add a cookie banner, consent bar, age gate, chat widget, pop-up discount modal, or announcement ticker. None of those belong in the build.
- Do not invent additional colours beyond the measured palette in section 1. Product photography placeholders may suggest flavour colour through their labels and a muted tonal wash, but interface chrome stays within the palette.
- Do not name or imitate any real typeface. Follow the type character description only.
- Every link is inert or points to a section on the same page. Any email address shown uses a .example address, and any external-looking link uses a .example domain.
- Motion timings must come from the Motion Table in section 8A. Where the table says "not recorded", do not invent a duration; either omit that motion or make it instant.
- Respect reduced-motion preferences: when reduced motion is requested, disable carousel auto-advance, parallax, and entrance translation, and show all content in its final state.
- Keep the page usable with a keyboard: visible focus states, real buttons for controls, aria labels on icon-only controls, and accordion rows that announce their expanded state.

# Replica Specification

## §1 Palette and type

Measured interface palette, seven values maximum, used exactly as written:

- Ink black `#000000` — primary text, header text on light surfaces, filled buttons, footer ground.
- Paper white `#ffffff` — page ground, text on dark surfaces, card surfaces.
- Pale grey `#f4f4f4` — quiet section grounds, input fills, placeholder washes.
- Mid grey `#d6d6d6` — hairlines, dividers, disabled and secondary borders.
- Stone grey `#949494` — secondary text, captions, muted labels.
- Slate `#242c31` — deep neutral for dark panels and image-placeholder shading where pure black would be too flat.
- Mist `#f0f4f7` — cool tinted ground for the benefits band and article section.

The interface itself is essentially monochrome. Colour arrives through the drink photography and the cans: peach, green, and tropical fruit tones live inside the placeholder imagery, not in buttons, links, or backgrounds. Do not introduce a brand accent colour for links or calls to action; emphasis is created with scale, weight, black fills, and white space instead.

Type character: a bold, tight, grotesque sans-serif for display and interface, used at heavy weight for headlines and navigation, with a regular weight of the same family character for body copy. Headlines are lowercase, very large, tightly tracked, and set with a line height close to 0.9 so multi-word phrases stack like a poster. Body text is plain, left-aligned, and unadorned, around a 16px base. Small labels, tags, and buttons use the bold weight at small sizes, often lowercase as well. There is no serif anywhere, no italic display treatment, and no decorative lettering; the personality comes from scale contrast between huge lowercase headlines and small, quiet supporting text.

Corner character: generous rounding. Cards, image tiles, and panels use large radii in the 30px to 50px range; buttons and tags are fully pill-shaped; small controls use roughly 20px. Nothing in the interface is sharp-cornered except full-bleed section edges and the viewport itself.

## §2 Header and menu

A fixed header sits over the hero. On load it begins translated above the viewport and settles into place. Left side: a "Menu" button with a two-line burger icon. Centre or left-of-centre: the fictional wordmark "verda leaf" in bold lowercase. Right side: an "Explore" link, a language toggle labelled "Fr", a "Login" link, and a "Bag 0" button. Header text is white while it overlays the hero photograph and switches to ink black on a white ground once the visitor scrolls past the hero; the switch is a colour transition, not a shadow or border appearing.

The Menu button opens a full-screen menu overlay. The overlay has a photographic placeholder background that fades in, a large vertical list of links — Products, Explore, Our story, Fair Trade, FAQ, Community — a secondary row (About us, Retailers, Wholesale, FAQ, Contact), a currency choice (CAD $, USD $), a language choice (Français), a newsletter line "Subscribe and never miss a drop", and a prominent pill button "Build your box". Menu items rise and fade in with a stagger. The burger icon lines animate into a close state. Closing the menu reverses the overlay fade. The Explore control opens a dropdown panel under the header with a clipped reveal and a dimmed page overlay behind it; dropdown links are large and bold. Neither overlay traps scroll incorrectly, and both close with the Escape key.

## §3 Hero carousel

The hero fills the first viewport. It is a carousel of full-bleed photographic slides, each with a lowercase poster headline, a one-line supporting phrase, and a single pill call to action. Slides, in order:

1. Headline "the ideal dose of energy", supporting line "botanical energy infusions", button "discover". Placeholder: a hand holding a chilled can against bright daylight, condensation visible.
2. Headline "the ideal dose of nature", supporting line "organic & fair trade", button "discover". Placeholder: green leaves and harvested botanical sprigs in soft morning light.
3. Headline "the ideal dose of creativity", supporting line "balanced energy, no crash, no jitters", button "discover". Placeholder: a studio desk with sketches, a notebook, and a can beside a window.
4. Headline "new variety pack", supporting line "available now", button "shop". Placeholder: a mixed case of cans in three flavour colours on a pale backdrop.
5. Headline "new orchard peach flavour", supporting line "available now", button "shop". Placeholder: ripe peaches and a single peach-coloured can on linen.

Each slide's photograph sits inside a parallax layer that drifts slightly against the scroll and against slide changes. When a slide becomes active, its image settles from a slight scale-up and partial opacity to full size and opacity, the headline block rises from below while fading in, and the button rises and fades with a masked label reveal. Small pill tags may appear on slides and scale in from nothing. Previous and Next controls sit at the lower edge of the hero as plain text buttons with arrow glyphs. The carousel auto-advances on a slow cycle and pauses on hover, on focus within, and under reduced motion. Slide changes move the track with a smooth transform; do not use crossfades that hide the track movement entirely, because the sliding track is part of the character.

## §4 Product range

Below the hero, a section headed "Discover our most popular botanical infusions" in large bold type. The products sit in a horizontal rail with Previous and Next controls, each card large and portrait-led:

- "orchard peach" with a small "New" tag. Copy: "The sweetness of perfectly ripe peach meets the freshness of botanical leaf. A natural, simple, and ultra-refreshing match." Button "Discover". Placeholder: peach-coloured can with halved peaches.
- "garden mint & lime", rated 5.0 from 11 reviews. Copy: "It is like happy hour in a can. Refreshing and fresh, perfect for a late day on the patio or a hot day by the pool." Button "Discover". Placeholder: green can with mint leaves and lime wedges.
- "tropical passion", rated 4.4 from 7 reviews. Copy: "Exotic, rich, and dangerously fruity. A taste worthy of the fruit markets of the far south." Button "Discover". Placeholder: amber can with halved passion fruit.
- A closing tile, "See more products", with a "Discover" button and a placeholder of the full range lined up on a shelf.

Star ratings render as five small star glyphs with the numeric rating and review count in stone grey. Cards have large rounded corners, the image area clips with a reveal when the card enters the viewport, and card content rises and fades in. Hovering a card lifts its image slightly with a slow scale. Prices are not shown on these homepage cards; the cards sell flavour and story, and the button leads onward. If a price is needed for a cart preview mock, use fictional prices such as $18.00 for a six-pack and $64.00 for a variety case, clearly as placeholder commerce data.

## §5 Benefits band

A tinted band on the mist ground introduces the drink itself. A stat row leads: "Energy infusions", "65 mg of caffeine", "Awakens the mind", "No crash", set as four quiet columns with bold figures or phrases and small labels. Then a heading, "The benefits of botanical leaf?", followed by three benefit blocks:

- "Stimulates your mind" — "Put your brain in focus mode: the infusion can help stimulate brain activity thanks to the natural presence of plant polyphenols. The end of your sessions will be much more productive."
- "No crash" — "Prolonged, better-controlled energy without palpitations. The natural combination of caffeine and theobromine helps regulate energy. Bye bye, coffee down."
- "Sport & recovery" — "Whether it is for sport or after a night out, we have you covered. Naturally occurring caffeine could improve exercise performance and recovery."

A wide editorial block follows: "verda leaf is made from an infusion of a South American tree leaf. A superfood with multiple benefits." with a "Discover the leaf" button and a full-width placeholder of leaf harvest at golden hour. Reference markers such as [1] [2] [3] may appear after benefit claims in small superscript, matching the evidence-led tone, and the corresponding fictional reference list lives near the footer in very small stone-grey text.

## §6 Commitments and vision

A commitments section headed "Committed from our raw material to packaging." Body copy: "We are not perfect, but we are committed to making an environmental and social difference as best we can. Our carbon-neutral delivery is just one way to work towards making a positive impact, because it has never been more important." Three commitment rows with small icons: "Carbon-free delivery in the greater harbour city", "Fair trade leaf", "Certified organic". Button: "Discover our commitments". Placeholder: hands packing cans into a recycled cardboard case.

Beside or below it, a vision statement in large type: "Our vision extends beyond mere drink sales. We aspire to give individuals the energy to feel free, through our mission to support artists, athletes, communities, and everyone who embodies the spirit of the north." A small carousel of community portraits follows with Previous and Next controls; each portrait is a labelled placeholder, for example "[Placeholder: portrait of a fictional trail runner, Mara]". Only first names of fictional people appear, such as Mara, Jonas, and Priya.

## §7 Community articles and FAQ

A community section headed "Our community" with a "See all articles" link. Three article tiles in a row, each with a rounded image placeholder, a bold title, a date, and a "Learn more" link:

- "What does botanical leaf taste like?" — August 8, 2024. Placeholder: a glass of pale golden infusion with leaves.
- "The different flavours of verda leaf" — August 8, 2024. Placeholder: three cans in a row on a coloured backdrop.
- "The garden mule" — September 1, 2023, tagged Recipes. Placeholder: a copper mug with mint and lime.

Article tiles rise from well below their final position while fading in when scrolled into view, their image areas reveal with a clip, and the inner image settles from a slight scale. Hovering a tile scales its image gently.

Then a frequently asked questions section headed "Frequently asked questions" with a "Visit our faq" link and three accordion rows:

- "What is botanical leaf?" — answer explaining the fictional leaf, its southern origin, natural caffeine, and traditional preparation in a gourd with a filter straw and hot water, ending with a "Learn more" link.
- "What are the benefits of botanical leaf?" — answer as a short list: rich in antioxidants; can boost energy and increase mental alertness; regulates energy levels; increased sport recuperation; anti-inflammatory. Ends with a "Read more about the benefits" link.
- "Is it safe to drink botanical leaf every day?" — answer comparing it to tea or coffee as part of a daily routine, advising a gradual start and following the cautions on the can.

Accordion rows are separated by hairlines, the question is bold and large, a plus icon rotates as the row opens, and the answer expands smoothly. Only one row needs to be open at a time, though allowing several open is acceptable.

## §8 Footer and newsletter

The footer opens with a newsletter block: "Subscribe to our newsletter and receive 10% off your first order." An email input with the label "Email address" and a pill "Subscribe" button. Submitting shows an inline fictional confirmation such as "Welcome to the grove. Check hello@verdleaf.example for your code." No real submission occurs.

Below, footer columns: Shop (All products, Variety pack, Build your box, Gift cards), Learn (Explore the leaf, Our story, Fair Trade, Community), Help (FAQ, Retailers, Wholesale, Contact), and a contact line using hello@verdleaf.example. Social links are plain text labels: Instagram, Facebook, YouTube, TikTok, each pointing to a .example address. A small-print row carries the fictional reference list for the benefit claims, then a legal row: "© 2026 Verda Leaf Infusions. A fictional brand." with Privacy and Terms links. The footer ground is ink black with white text, or white with ink text and a hairline above; either is acceptable if the contrast and quiet density match the rest of the page. A large lowercase wordmark may close the page.

## §8A Motion Table

Timings below reconcile rendered capture evidence first, then measured stylesheet values. Durations are milliseconds. Anything not observed is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Header | Slides down from above the viewport into place | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Page load / slide change | Hero photograph layer | Settles from scale 1.05 and 0.4 opacity to scale 1 and full opacity | 1200ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Page load / slide change | Hero headline block | Rises 40px while fading from transparent to opaque | 900ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Page load / slide change | Hero button and its label | Rises 40px, fades in, label unmasks with a clip reveal | 900ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Slide change | Hero carousel track and parallax layer | Track translates horizontally; parallax layer counter-drifts | 500ms | ease |
| Auto-advance | Hero carousel | Advances to the next slide on a slow cycle | 3000ms observed cycle component; full interval not recorded | not recorded |
| Menu open / close | Burger icon lines | Lines rotate and shift into a close state and back | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Menu open | Menu overlay background image | Fades from transparent to opaque | 300ms | ease |
| Menu open | Menu list items | Rise and fade in with a stagger | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Explore open | Header dropdown panel | Clip-path reveal downward with a fading page overlay | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Scroll into view | Product and article tiles | Rise from 120px below while fading in | 1000ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Scroll into view | Tile image area | Clip-path reveal; inner image settles from a slight scale and fade | 1200ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Scroll into view | Tile content | Rises and fades in after the image | 900ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Hover | Buttons, links, tags | Background and text colour swap; pill tags scale in from zero on entrance | 300ms | ease |
| Hover | Card and tile images | Gentle scale-up | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) |
| Image load | Photographs | Fade from transparent to opaque | 300ms | ease |
| Accordion toggle | FAQ answer panel and plus icon | Height expansion and icon rotation | not recorded | not recorded |
| Newsletter submit | Confirmation message | Appears inline | not recorded | not recorded |
| Cart add | Bag count | Count update treatment | not recorded | not recorded |

General character: one dominant easing curve, cubic-bezier(0.38, 0.005, 0.215, 1), carries almost all structural motion, with plain ease reserved for small colour and opacity changes. Entrance motion is generous and slow by interface standards — 900ms to 1200ms for hero and tile reveals — while hover feedback stays at 300ms. Measured stylesheet transitions cluster at 100ms, 150ms, 200ms, 250ms, 300ms, 400ms, 500ms, and 600ms, which supports the rendered values above; do not introduce durations outside the table for visible motion.

## Responsive

Desktop and mobile layouts were both observed in rendered capture; the tablet behaviour below is inferred from stylesheet breakpoints and is labelled as such.

- Wide desktop (1200px and up): hero headline at poster scale, product rail shows roughly three cards with the next peeking, article tiles in three columns, benefit blocks in three columns, stat row in four columns, full header navigation visible.
- Standard desktop and laptop (1000px to 1199px): the same structure with tighter gutters; this is the main structural breakpoint, below which navigation collapses into the menu.
- Tablet (700px to 999px, breakpoint-inferred, not directly captured): two-column article and benefit grids, product rail cards widen, hero headline scales down fluidly, header keeps wordmark, menu, and bag while secondary links move into the menu overlay.
- Mobile (below 700px, observed at 390px wide): single column throughout, hero headline wraps to three or four lines at fluid scale, product cards become near-full-width in the rail, stat row becomes two by two, article tiles stack, footer columns stack, and the header reduces to menu, wordmark, and bag. Page height grows substantially because tiles stack rather than shrink.
- Small phones (below 500px): gutters tighten further and the product rail may show one card at a time; inferred from the smallest stylesheet breakpoint.

Fluid type does most of the responsive work: headline sizes scale with viewport width between breakpoints rather than jumping, and the base font size steps up slightly on very wide screens. Touch targets for carousel controls, accordion rows, and menu links stay at least 44px tall on mobile.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No real checkout, payment form, account creation, or order tracking; the bag is a visual counter only.
- No prices on the homepage product cards, and no discount strikethrough pricing.
- No search box in the header.
- No sidebar, breadcrumb trail, or pagination.
- No video hero, background video, or autoplaying media with sound.
- No chat widget, loyalty pop-up, or exit-intent modal.
- No serif type, no script lettering, and no brand accent colour in the interface chrome.
- No sharp-cornered cards or square buttons; rounding is universal.
- No real testimonials with full names; community content uses fictional first names only.
- No map, store locator, or address block on the homepage.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main, sections with labelled headings, and footer. Implement the hero as a carousel with a translating track, five slides, Previous and Next buttons, keyboard arrow support when focused, auto-advance that pauses on hover, focus, and reduced motion, and aria-live politeness that does not announce every auto-advance. Implement the menu overlay and Explore dropdown as toggleable panels with Escape-to-close and focus returned to the invoking button. Implement the product rail and community portrait rail as horizontally scrollable or track-translated rails with Previous and Next controls that disable at the ends. Implement the FAQ as button-headed accordion rows with aria-expanded. Use an intersection observer for tile entrance reveals so content is visible even if scripting fails, by applying the hidden starting state only from script. Placeholder media are divs with role img and an aria label describing the intended photograph, a muted tonal wash from the palette, and the placeholder caption visible in small stone-grey text. Keep all copy exactly as fictionalised here. The newsletter form validates an email shape locally and shows the fictional confirmation without network activity.

## Verify

- Header overlays the hero in white, settles from above on load, and switches to ink on white after scrolling past the hero.
- Hero shows five slides in order with the exact fictional headlines, Previous and Next work, auto-advance pauses on hover and under reduced motion, and slide imagery settles from scale 1.05 and 0.4 opacity.
- Menu overlay opens full-screen with the full link list, currency and language choices, and Build your box button; burger lines animate; Escape closes it.
- Explore dropdown reveals with a clip and dims the page; it closes on Escape and on outside click.
- Product rail shows orchard peach with a New tag, garden mint & lime at 5.0 from 11 reviews, tropical passion at 4.4 from 7 reviews, and the See more products tile, with no prices on cards.
- Benefits band shows the four-stat row, three benefit blocks, and the wide editorial block with its button.
- Commitments section shows the three commitment rows; vision statement and portrait rail follow.
- Community section shows three dated article tiles; FAQ shows three accordion rows that expand and collapse with rotating plus icons.
- Newsletter accepts an email shape and shows the fictional confirmation referencing a .example address; no network request is made.
- Only the seven measured palette values appear in interface chrome; no additional accent colour is present.
- All motion durations match the Motion Table; nothing marked not recorded has an invented timing.
- At 390px wide the page is single-column with menu, wordmark, and bag in the header; at 1440px wide the product rail and article grid match the desktop description.
- No cookie banner, pop-up, chat widget, real brand name, real place name, or external image URL appears anywhere in the build.
