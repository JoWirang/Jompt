---
title: Ember Smash Burger House
sourceUrl: https://www.cravburgers.shop
siteType: restaurant
author: tole
tags: [restaurant, food, bold-typography, playful, landing-page]
---

# Ember Smash Burger House

## Role

You are a senior front-end developer and visual designer building a single-page marketing site for a fictional artisan smash-burger restaurant. Work from this specification alone. Recreate the layout, colour energy, typographic scale, section rhythm, and motion character described here, using entirely fictional branding, copy, imagery placeholders, and links.

## Goal

Build a loud, joyful, poster-like homepage that sells one hero burger through oversized stacked lettering, saturated food colours, floating ingredient artwork, and a scrolling story that moves from the burger itself to nutrition badges, takeaway quality, a row of city stops, an ingredient-by-ingredient journey, and a final order call to action. The page should feel like a printed fast-food poster brought to life: huge rounded display type, tilted stickers and badges, layered cut-out food photography, and constant gentle floating motion.

## Rules

- Use only the fictional brand name, copy, and place names in this document. Do not copy any real brand, logo, slogan, photograph, or domain.
- Every image is a labelled placeholder media box with a fixed aspect ratio and descriptive alt text; do not hotlink external photography.
- Any link that leaves the page points to a `.example` address, for example `https://order.ember.example/menu`.
- Do not add a cookie banner, consent dialog, newsletter modal, chat widget, account system, cart, checkout, or any section not listed here.
- Keep the measured colour values in §1 exact and introduce no additional hex colours.
- Describe type by character and use freely available equivalents; do not claim a specific commercial typeface.
- Motion timings come only from the Motion Table in §8A. Where a timing is marked not recorded, choose a restrained value and do not present it as measured.
- Respect `prefers-reduced-motion` by disabling floating loops, marquee drift, and large entrance travel while keeping all content visible.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Deep maroon-brown `#4C0016` — primary dark ground, footer, and headline ink on light sections.
- Flame orange `#EF6F2E` — hero accents, buttons, sticker fills.
- Butter yellow `#FFD750` — badges, highlights, secondary ground.
- Signal red `#F91814` — emphasis words, small labels, price-style stickers.
- Pickle green `#60A905` — freshness accents and ingredient callouts.
- Amber `#F4A804` — gradients, cheese tones, hover states.
- Warm cream `#F5E3CD` — light section ground and text on dark grounds.

Use flat colour fields and hard-edged shapes rather than soft shadows. Gradients, where used, blend only the orange, amber, and yellow above. Text on dark grounds is cream or yellow; text on cream is deep maroon-brown.

Type character: the display face is an extra-bold, rounded, inflated poster sans with tight letter spacing, used in all caps at very large sizes for stacked headlines, the wordmark, and city names. The supporting face is a tall, narrow, hand-lettered condensed sans with slightly irregular energy, used for navigation, labels, badges, and short paragraphs. Body copy stays short, large, and confident; there are no long articles. Headlines routinely break one word per line and overlap the food imagery, sitting both behind and in front of the hero burger layer.

## §2 Header and navigation

A slim fixed header overlays the hero. On the left, a compact two-line wordmark lockup: the fictional name in the rounded display face with the word "Burger" beneath it in the condensed face. In the centre or right, pill-shaped navigation links labelled Home, About, Our Spices, Locations, and Contact, plus a prominent Menu pill in flame orange. A duplicated, oversized version of the wordmark may peek behind the header area as decoration. On scroll the header stays legible against both dark and light sections, for example by keeping its own contrasting pill backgrounds. The exact scrolled-header treatment is not recorded; keep it simple and readable.

## §3 Hero

The hero fills the first viewport on a deep maroon-brown or saturated warm ground. Small condensed text near the top reads "Est. 1998 — Valderra Valley" as a fictional origin line. The headline is stacked in enormous rounded display type, one phrase per line, alternating cream, yellow, and orange: "THE BURGER", "SMASHED FRESH", "BOLD FLAVOR". The fictional wordmark repeats at large scale as a graphic element. A cut-out placeholder media box for a towering cheeseburger sits centre-right, overlapping the headline layers, surrounded by smaller floating placeholder cut-outs: fries, a tomato slice, lettuce, a cheese wedge, and a smiling burger mascot illustration. A short paragraph beside or below the burger reads, in fictional copy: "Smashed hot on the flat top, our prime patties lock in juiciness under a caramelised crust, finished with melted cheddar and a signature chilli-honey glaze." A tilted sticker badge reads "TOP CLASSIC — juicy, cheesy, fully loaded", with each adjective stacked. The hero copy closes with a line about being back and bolder than ever, honouring rich roots, and a large orange pill button labelled "Order Now" linking to `https://order.ember.example/menu`.

## §4 Experience and nutrition badges

The next section switches to a cream or yellow ground. A small label reads "EXPERIENCE" and the headline, in mixed display and condensed type, reads "food that feels good", with words staggered across lines at different sizes and slight rotations. A wide placeholder media box shows hands holding a burger. Around it, circular and pill badges carry short claims: "450 kcal", "High Protein", "Fresh Ingredients", "BOLD FLAVOUR", "100% Organic", "Zero Guilt", "True Taste", and "Pure quality". Badges use the palette colours in rotation, sit at playful angles, and drift gently. A stacked sub-headline reads "Every Layer Packed With Signature Flavor", paired with placeholder cut-outs of tomato, cheese, patty, and lettuce arranged as an exploded ingredient column.

## §5 Takeaway section

A contrasting section, deep maroon-brown ground with cream and yellow type, is labelled "take away" in the condensed face. The headline reads "QUALITY THAT TRAVELS WITH YOU". Supporting copy explains that freshly packed smash-burger servings stay hot and juicy from the flat-top to anywhere, every layer intact. A placeholder media box shows a burger held in two hands, with a small paper-plane illustration placeholder arcing across the section, suggesting delivery distance. Keep the composition poster-like: one big image, one big headline, one short paragraph, generous empty colour field.

## §6 City stops

A horizontal sequence of five fictional city stops, each a tall placeholder media box with a cityscape or street-food photograph described in alt text, labelled in huge display type: "ALDERPORT", "BRIGHTHAVEN", "CAPELLA CITY", "DUNMORE", and "ELDER BAY". A small degree-like symbol or star glyph punctuates each name. The row may scroll horizontally, pin and translate on vertical scroll, or wrap into a grid on small screens; the exact scroll mechanism is not recorded, so choose one that keeps all five stops reachable by keyboard and touch. Above the row, a line reads "A story in every bite. From fresh farms to your hands, every layer matters."

## §7 Ingredient journey and finale

Below the city row, five short ingredient stories repeat the city labels as chapter markers, each pairing a headline claim with one sentence: grilled patties that are juicy, smoky, and unforgettable; sun-ripened tomatoes bringing natural sweetness; rich creamy cheese melting into every bite; a second grilled note for the patty's crust; and soft toasted buns crafted to hold everything together. Present these as alternating rows or cards with small placeholder cut-outs of patty, tomato, cheese, and bun. The finale returns to a saturated ground with the label "FEEL IT" and the headline "feel the Change", words staggered and rotated, followed by the paragraph: "Smashed for the bold, built for the hungry. Dive into a legendary craft experience where every crispy edge and juicy layer rules." A second large "Order Now" pill links to `https://order.ember.example/menu`, flanked by the mascot placeholder.

## §8 Footer

The footer uses the deep maroon-brown ground. Navigation repeats as large display-type links: Home, Burger, Spices, Contact, each word optionally duplicated in an outline style behind the solid word. The fictional wordmark appears at very large scale, letter by letter across the width, above the line "Smashed patties · toasted buns · est. 1998" and a copyright line for the fictional brand with the current year. A small playful status word such as "Hungry..." may sit in a corner. No social icons, newsletter form, or legal link farm beyond a single fictional privacy link to `https://ember.example/privacy`.

## §8A Motion Table

Timings below are CDP rendered-capture measurements (desktop 1440×900 and mobile 390×844). Rows marked not recorded were not observed as rendered events and must not be given invented millisecond values.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Nav pill label roll, hover (desktop) | Duplicated label translates vertically (group-hover roll) | 300ms | cubic-bezier(.4, 0, .2, 1) | CDP rendered |
| Bottom-bar buttons, hover | Border/background colour transition | 200ms | cubic-bezier(.4, 0, .2, 1) | CDP rendered |
| Menu pill, hover | Scale up with border/background colour transition | 400ms | cubic-bezier(.4, 0, .2, 1) | CDP rendered, both viewports |
| Wordmark / nav links, hover (desktop) | Scale and background colour transition | 300ms | cubic-bezier(.4, 0, .2, 1) | CDP rendered |
| Scroll progress bar, scroll | Width transition | 75ms | cubic-bezier(.4, 0, .2, 1) | CDP rendered, both viewports |
| Hero headline lines, load | Rise and fade in sequence | not recorded | not recorded | Not observed as rendered event |
| Floating ingredient cut-outs, idle loop | Gentle vertical bob | not recorded | not recorded | Not observed as rendered event |
| City row, scroll | Horizontal translation or reveal | not recorded | not recorded | Not observed |

Entrances should trigger once, keep content visible if scripting fails, and never hide text behind a loader. Do not reproduce a blocking preloader or any consent/popup UI — render content immediately and animate from visible states.

## Responsive

At desktop width (around 1440px) headlines span most of the viewport width, the hero burger overlaps the type, badges orbit the central image, and the five city stops sit in one row or a pinned horizontal sequence. At mobile width (around 390px) the navigation collapses to the wordmark, a Menu pill, and a compact menu control; headline words stack one per line at a size that never overflows; the hero burger moves below or behind the first headline lines; badges wrap into a loose grid without covering body copy; ingredient rows stack vertically; and the footer wordmark scales to fit one line. Exact intermediate breakpoints and the precise mobile menu behaviour are not recorded — verify by testing at 1440×900 and 390×844 and at one width between, and state any remaining uncertainty honestly rather than claiming pixel parity.

## What does not exist

No online ordering flow, cart, checkout, prices, full menu page, reservation system, loyalty programme, blog, careers page, franchise form, newsletter signup, account login, search, language switcher, cookie banner, consent dialog, chat widget, or social feed. The homepage is a single poster-like scroll ending in the footer; every call to action is a simple outbound pill link to a `.example` address.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per numbered block above, and footer. Use CSS custom properties for the seven palette values and fluid type sizing with `clamp()` so display headlines scale between mobile and desktop without overflow. Layer hero type and media with explicit stacking order so some words sit behind the burger and the sticker sits in front. Placeholder media boxes are `figure` elements with aspect-ratio, a palette-coloured ground, a dashed inner border, and a visible caption naming the intended artwork, plus descriptive alt text on any `img` used. Implement entrances with an intersection observer and CSS transitions using the Motion Table values, floating loops with keyframes, and the paper-plane arc with a transform path or offset-path where supported, falling back to a static placement. All interactive elements are real links or buttons with visible focus states. No external fonts, images, or scripts are required; system font stacks approximating the described character are acceptable.

## Verify

Check that: the fictional brand appears consistently and no real brand or domain appears anywhere; only the seven palette hex values occur in the stylesheet; every outbound link uses a `.example` address; there is no cookie or consent UI; headlines never overflow at 390px width; all five city stops and five ingredient stories are present; badges list all eight claims; both Order Now pills are present; motion durations and easings match the Motion Table and unrecorded rows are not described as measured; reduced-motion mode shows all content without loops; keyboard focus is visible on every link; and placeholder boxes keep their aspect ratios before any artwork is added.
