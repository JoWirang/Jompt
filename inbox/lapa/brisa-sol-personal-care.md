---
title: Brisa Sol Sunlit Personal Care
sourceUrl: https://vazzi.fun/
siteType: E-commerce
author: tole
tags: yellow, editorial, e-commerce, spiral, playful
---
# Brisa Sol Sunlit Personal Care

## Role
You are a front-end builder recreating a single playful, sunlit e-commerce homepage for a fictional water-based personal-care gel and its small accessory range. Build one self-contained page: a scrolling announcement rail, a hairline header with a product menu, a full-bleed video hero with oversized serif lettering, a benefits strip, a featured-product editorial block, a founders' story, a slowly rotating spiral gallery of product tiles, a pre-footer slogan, and a saturated yellow footer with a newsletter form. The mood is cheeky, warm, and editorial — big serif type, thin black rules, flat colour fields, and product imagery treated like posters. All branding, people, prices, and sentences below are invented.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while using only the fictional brand and copy in this specification. A visitor should understand, in order: that shipping is free above a threshold, what the hero product is, its four benefits, the two hero formats, who founded the fictional company and why, which playful accessories exist, and how to join the mailing list. It is a shop front door, not a checkout: product tiles link out to placeholder pages and the cart is a simple drawer shell.

## Rules
- Use only the fictional brand "Brisa Sol", the invented founders, product names, and copy supplied here. Do not copy any real brand, person, place, or product name into the build.
- Every link is a placeholder on an invented `.example` domain, for example `https://brisa-sol.example/products/sun-drop-bottle`. The only email address shown is `hello@brisa-sol.example`.
- All photography and video are labelled placeholder boxes: flat colour rectangles with a thin black edge and a small caption inside naming what would live there, such as `[Placeholder: looping hero video — hands under a sunlit shower]`. The rotating spiral and the announcement rail are animated with CSS because their motion is the point.
- Do not build any cookie banner, consent dialog, age gate, toast, chat widget, or newsletter popup, even as decoration.
- Keep corners mostly square with hairline black borders; pills appear only on small tags and buttons. No drop shadows, no gradients except inside placeholder boxes, no glassmorphism.

# Replica Specification

## §1 Palette and type
Measured palette, five values only: signal yellow `#FFEB33` for the announcement rail, footer, and accent fields; near-black `#000000` for text, rules, and the dark button; white `#FFFFFF` for hero text and light fields; warm stone `#DEDCD4` for quiet section backgrounds; pale mist `#F0F4F7` for hairline separators on light panels. Yellow is a full-bleed field colour, never a small highlight: whole bands go yellow with black type on top.
Type character: an elegant high-contrast serif with soft, slightly old-style letterforms carries headlines and the giant hero word; a condensed grotesque sans carries navigation, labels, and product names; a bold grotesque sans carries body copy at weight 700 with tight 1.15 line-height. Body size is fluid, roughly 16px rising to 19px. Headlines step through fluid sizes around 25–40px, 36–58px, 40–48px, 48–75px, and 50–100px, with the hero wordmark reaching roughly 65–230px. Labels are small, around 14–15px, often uppercase. Container side margin is 15px; the grid gap is 15px.

## §2 Announcement rail and header
A yellow rail, one line tall, sits above everything with a 1px black bottom border. Inside, the phrase "Free shipping on orders over $80" repeats at least ten times in a nowrap inline-flex list that slides continuously leftward and loops seamlessly; duplicate the list so the loop has no visible seam. Below it, the header is a full-width bar split by a hairline: left, a "Products" menu button with a three-line burger mark; centre, the fictional wordmark "Brisa Sol" as a wide serif logo placeholder; right, a language toggle "EN / FR", a "Pause motion" text button, an "About" link, and a "Cart (0)" button. Opening Products drops a full-width panel listing seven product tiles in a row, each tile a placeholder image, a name, and a "View product" link with a small arrow. The header starts in white type over the hero and switches to black type on light sections as the page scrolls.

## §3 Hero
The hero is a tall, full-bleed stage pulled up underneath the rail and header, separated from the next section by a 1px black rule. Its background is `[Placeholder: looping muted hero video — sunlit water and skin tones, portrait crop on mobile, landscape on desktop]`, with a still placeholder image fading in first. Centred over it: three small rotating badge labels reading "Stay playful", "Stay free", and "Stay sunny", each label tilted and scaling in sequence; one enormous serif headline "Stay sunny" at up to about 230px; a short paragraph, "Brisa Sol is a water-based personal gel made for comfort, ease, and everyday pleasure. How you use it is entirely up to you."; and a pill call-to-action "Shop the gel" with an arrow. On scroll, the headline block drifts at a different speed from the background (inner parallax), and a second fold of the hero repeats the slogan lines at large size before the benefits strip.

## §4 Benefits strip
Four benefits in a row on desktop: "Natural ingredients", "Body safe", "Made in small batches", and "100% playful", each set in condensed sans over two lines, centred, separated by generous whitespace on a white field. On narrow screens the strip becomes a swipeable, auto-advancing carousel with linear timing — one benefit visible at a time, sliding continuously rather than snapping page by page. A screen-reader-only heading "Benefits" precedes the list.

## §5 Featured product editorial
A two-part editorial block on white. Left: a small tag pill "Water-based personal gel", a serif headline around 48–75px, and a paragraph: "A natural, water-based gel designed for comfort and everyday ease — gentle on skin, and handsome enough to leave on the bedside table." Right: a three-cell collage of placeholder images with thin black frames, the centre cell taller than its neighbours. Below, two large product tiles side by side — "Sun Drop Bottle 100 ml" marked with a "Favourite" tag, and "Sun Drop Refill 500 ml" — each tile a square placeholder image on a stone field, the product name in condensed sans, and a "View product" arrow link. Hovering a tile drops its opacity to about 70%.

## §6 Founders' story
A centred editorial section with a four-line serif headline, each line revealing in sequence: "Made for you," / "your energy," / "your" / "pleasure." Beneath it, two short paragraphs introducing the fictional founders: "We are Mara and Theo, the pair behind Brisa Sol. Curiosity, openness, and fluidity drive everything we make." and "We started Brisa Sol to take the awkwardness out of personal care, so exploring what feels good can simply feel good." A wide placeholder portrait of the two founders sits below the text, framed with a hairline. Keep the measure narrow and the whitespace large.

## §7 Spiral gallery and accessories
First a short intro in serif: "Invite freedom. Invite play. However you go about it, these small accessories keep the sunny feeling going." Then the signature spiral: sixteen square placeholder tiles arranged in a ring inside a square stage that occupies the middle columns of a 12-column grid, slightly overflowing its container on both sides. The whole ring rotates one full turn very slowly while each tile independently pulses, growing and shrinking out of phase with its neighbours; a second, delayed ring layer sits absolutely over the first. Under the spiral, a grid of five accessory tiles — "Sweat Skipping Rope", "Sunny Water Bottle", "Wet-Look T-Shirt", "Garden Water Slide" (tagged "Out of stock"), and "Cute Bracelet" — each with a placeholder image, name, and "View product" link. A second full-bleed placeholder video band closes the section.

## §8 Pre-footer and footer
A pre-footer slogan repeats the three hero phrases at large serif size — "Stay playful. Stay free. Stay sunny." — with each phrase scaling in as it enters view. The footer is a full-bleed yellow field with black type and a four-column grid on desktop collapsing to two columns on mobile: column one lists the seven products, column two lists "About", "Shipping and returns", "Help and FAQ", "Terms", "Privacy", and "Contact", column three holds the newsletter block ("Sign up for our newsletter to keep the sunshine flowing to your inbox", an email input labelled "Email address", and a dark "Sign up" pill button), and column four holds social links "Instagram", "TikTok", and "X" plus the line "© 2026 Brisa Sol". A final small-print row credits the fictional studio and notes the land acknowledgement in invented, generic wording. Text selection inside the footer inverts to black background with yellow type.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded"; no duration below is invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Load, loops | Announcement rail list | Slides left by one full list width, infinite | 25000 ms | linear | Rendered, both viewports |
| Load, loops | Spiral ring | Rotates 0 to 360 degrees, infinite | 60000 ms | linear | Rendered, both viewports |
| Load, loops | Each of 16 spiral tiles | Scales 0.7 → 1.1 → 0.7, infinite | 4200 ms | ease per keyframe | Rendered, both viewports |
| Load / scroll into view | Product and editorial images | Opacity fade-in | 600 ms | cubic-bezier(0.38, 0.005, 0.215, 1) | Rendered, both viewports |
| Load | Hero background still | Opacity fade-in | 200 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Load | Hero picture frame | Transform settle | 1200 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Load | Wordmark logo | Transform settle | 1000 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Load | Hero headline | Transform rise, 300 ms delay | 700 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Load | Hero call-to-action wrapper | Transform rise | 1400 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Load / scroll | Three hero badge labels, pre-footer phrases | Scale-in, 200 ms delay | 400 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Scroll into view | Featured-product title | Transform rise | 1000 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Scroll | Header bar, announcement rail, fixed UI shell | Slide up/down out of the way | 400 ms | linear | Rendered, both viewports |
| Scroll into view | Background video bands | Opacity fade-in as they enter view | 400 ms | cubic-bezier(0.38, 0.005, 0.215, 1) | Rendered, both viewports |
| Click "Products" | Menu product tiles | Transform stagger in, 50 ms delay | 600 ms | cubic-bezier(0.6, 0, 0.3, 1) | Rendered, both viewports |
| Click "Cart" | Cart drawer | Height opens | 600 ms | linear | Rendered, both viewports |
| Click "Cart" | Cart shell | Height settles | 200 ms | linear | Rendered, both viewports |
| Mobile, auto-advance | Benefits carousel track | Continuous linear slide | 3000 ms per pass | linear | Rendered, mobile only |
| Hover | Links and product tiles | Opacity drops to 0.7 | not recorded | not recorded | Stylesheet value only |
| Scroll | Smooth-scroll easing | Exponential ease-out on wheel scroll | 750 ms | script literal | Script literal only |
| Page change | Main and footer fade | Opacity crossfade | not recorded | not recorded | Stylesheet class only |

Respect a "Pause motion" toggle and the operating system's reduced-motion preference: when either is active, stop the rail, spiral, tile pulses, and background videos, and show all revealed content in its final state.

## Responsive
Two main breakpoints organise the layout: 700px and 1000px, with a minor adjustment at 500px and a wide-screen step at 1600px. At 1000px and above, the header shows its full row, benefits sit four-across, the spiral occupies columns 3 to 11 of 12, and the footer uses four columns. Below 1000px, the header collapses to burger, centred wordmark, and cart; the hero switches to a tall portrait crop (roughly 375 by 2690 units of stage height across its folds, versus roughly 1514 by 3075 on desktop); benefits become the auto-advancing carousel; product and accessory tiles stack two-across then one-across; and the footer grid becomes two columns with stacked areas. Type is fluid throughout via clamp() between the sizes in §1, so no headline ever jumps. Hover-only effects apply only on devices that report hover capability.

## What does not exist
No prices on the homepage tiles, no quantity pickers, no checkout form, no account or login, no search, no reviews or star ratings, no blog cards, no map, and no chat widget. The cart drawer is an empty shell with a close button and a disabled checkout pill. The newsletter form does not submit anywhere. There is exactly one page: every other destination is a placeholder link.

## Build
Build a single self-contained page with semantic landmarks: header, main, footer, one h1, and section headings in order. Use CSS custom properties for the five palette values, fluid clamp() type, a 15px container margin, and hairline borders. Implement the rail and spiral with CSS keyframe animations at the durations in §8A, the benefits carousel with a small script or scroll-snap plus auto-advance on mobile only, the product menu and cart drawer as toggleable panels with the recorded timings, and scroll-reveal fades via an intersection observer. Placeholder media are labelled boxes with the captions given above; background video bands are placeholder boxes with a slow scale drift. Keep all copy exactly as supplied in this specification.

## Verify
Check at 1440 by 900 and 390 by 844: the rail loops without a seam at 25000 ms; the spiral completes one turn in 60000 ms while tiles pulse at 4200 ms; hero headline, badges, and call-to-action reveal with the recorded delays; images fade in at 600 ms; the Products panel staggers its seven tiles; the cart drawer opens at 600 ms; on mobile the benefits carousel advances linearly and the footer collapses to two columns; yellow fields carry black type and the hero carries white type; no placeholder link leaves the `.example` domain; and pausing motion or enabling reduced motion stills every loop. Confirm no real brand, person, or place name appears anywhere in the build.
