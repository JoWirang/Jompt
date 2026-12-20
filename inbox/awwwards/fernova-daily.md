---
title: Fernova Daily
sourceUrl: https://vitaboost.framer.website/
siteType: Health & Wellness
author: tole
tags: supplements, wellness-landing, green-hills-hero, product-cards, newsletter
---

# Fernova Daily

## Role

You are a front-end developer building the marketing homepage of Fernova Daily, a fictional health and nutrition brand that sells everyday vitamin and supplement products. The build is a single homepage view, presented in this order: a top navigation bar, a full-bleed hero over a photograph of bright green hills with one large orange supplement bottle centred in the frame, a best-sellers section with product cards in rows of three, a formula section, a two-column explainer section with text on the left and an image on the right, a customer-trust section with three testimonial cards in a static row, a blog section with cards in a row, a frequently-asked-questions section listing six questions, a green newsletter band with an email field, and a dark green footer. There is no separate About page in this build, no shop page, no product detail page, no cart, and no checkout, because none of those views were verified during observation; the navigation labels for them exist as labels only. All photography is shown as labelled placeholder boxes; no real media is loaded, and no external assets, fonts, or scripts are fetched.

## Goal

The page should feel like a bright morning outdoors: saturated green hills filling the first screen, a single warm orange bottle standing in the middle of that landscape like a small monument, and a wide white headline set below it. Below the hero the mood settles into calm commerce — cream and off-white section grounds, tidy rows of three product cards, generous white space, bold rounded-feeling sans-serif headings, and plain regular sans-serif body text. Orange returns as the accent colour for buttons and small highlights, green returns in force for the newsletter band, and the footer closes the page in deep dark green. Motion is soft and slow at the top of the page — the hero photograph settles from a slight zoom, the bottle swings upright as it fades in, and the headline block drops gently into place — then becomes a quiet, staggered fade-and-rise for text and cards as each section scrolls into view. Nothing bounces hard, nothing loops for attention, nothing auto-plays, and every element comes to rest in a still, fully readable final state.

## Rules

- Use only the fictional brand name, product names, people, prices, and copy written in this prompt. Invent no further sections, products, prices, ratings, reviews, partners, addresses, or contact details.
- Keep the palette to the five measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone — bright green, orange, cream, off-white, dark green, white — is set as a named colour word or mixed from the measured colours at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration, delay, easing, or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing and no invented visual change.
- The testimonial section is a static row of three cards. It does not auto-move, it has no carousel controls, and no testimonial body text is shown, because only names and roles were verified and carousel motion was not confirmed.
- The FAQ section lists the six questions only, with no answers and no expanding behaviour, because no answers were verified.
- The formula section and the two-column explainer section show their headings and layout only; no body copy is invented for either, because none was verified.
- The blog section shows cards in a row with placeholder image boxes only; no post titles, dates, or excerpts are invented, because none were verified.
- Product cards show a placeholder image box, the product name, and the price only. No descriptions, ratings, badges, or per-card button labels are invented.
- Navigation labels other than the brand mark are inert: they do not navigate anywhere, because their destinations were not verified. The two shop actions are presentational buttons that submit nothing and open nothing.
- The newsletter email field and its button are presentational: they accept typing but submit nothing and show no success or error state, because no submission result was observed.
- The footer brand sentence is reproduced exactly as written in this prompt, trailing off with an ellipsis; do not complete it, and do not invent a footer link list.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: green hills photograph with a large orange supplement bottle centred".
- Respect reduced-motion preferences: under reduced motion the hero zoom, bottle swing, headline drop, and every staggered fade-and-rise are skipped, and all content rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values. The measurements did not verify each colour's exact role on the page, so the roles below are the build assignment, matched to the tones observed on screen — olive-green grounds and accents, near-black text, and a pale grey for hairlines and card grounds:

- Olive green #555b39: deep green accents, the darker end of the newsletter band's green family, and footer-adjacent detailing where a measured green is needed.
- Moss green #565c3a: a near-twin of the olive above, used for secondary green surfaces such as section eyebrow labels, small rules, and placeholder fills in the green family.
- Near-black #1b1b1b: primary heading and body text on cream and off-white sections.
- Soft black #212121: secondary text, price figures, and footer text detailing on lighter grounds.
- Pale grey #e8e8e8: hairline dividers, card borders, and the lightest placeholder fills.

Colour beyond these five values is described in words only, because no further hex values were measured: bright green for the hero hills photograph and the newsletter band, orange for the supplement bottle, the main buttons, and small accents, cream and off-white for the page sections below the hero, dark green for the footer ground, and white for the hero headline, card faces, and text on green. Set those tones as named colour words or as opacity mixes of the measured colours; never write them as new hex values, and never use rgb, rgba, hsl, or hsla notation anywhere in the build.

Typography is described by character only; no proprietary or named font is specified. Headings use a bold, rounded-feeling sans-serif — friendly, slightly soft letterforms, set tight and large, in sentence case for section headings and wide across the hero for the main headline. Body text uses a regular-weight neutral sans-serif at a comfortable reading size with relaxed line height. Prices and small labels use the same body sans-serif, with prices given slightly more weight so they read as the second line of each product card. Eyebrow-style subheadings sit above or below their section heading in smaller, quieter type. No serif, script, or monospace face appears anywhere. If a generic stack is needed, use a plain sans-serif stack for both headings and body and let weight and size carry the hierarchy.

## §2 Navigation

A single navigation bar sits at the top of the page, over or directly above the hero. From left to right it carries the brand mark "Fernova" first, then the text links "Home", "About", "Shop", "Blog", "FAQ", and "Contact", and finally two actions: "Explore Our Products" and "Shop Now". The brand mark is a plain wordmark in the heading sans-serif; no logo graphic, icon, or badge is built. The six text links are quiet, evenly spaced, and set in the body sans-serif. "Explore Our Products" and "Shop Now" read as the two calls to action, with orange used as the accent for button styling in keeping with the palette words above; the exact button shapes were not separately verified, so keep them simple, generously padded, and clearly tappable without inventing decorative detail. Every link and both actions are inert in this build: clicking them navigates nowhere and opens nothing, because no destination was verified, and there is no About page, shop page, blog index, or contact page behind them. No search field, account icon, cart icon, language switcher, or announcement bar is built, because none was verified. On narrow screens the exact navigation arrangement was not verified; keep the brand mark and the two actions reachable and let the text links wrap or stack without inventing a menu button, drawer, or overlay that was not observed.

## §3 Hero

The hero is a full-bleed photograph of bright green rolling hills under open sky, filling the first screen edge to edge, with one large orange supplement bottle standing centred in the frame, big enough to read as the page's main character. In this build the photograph and bottle together form one labelled placeholder box reading "Placeholder: green hills photograph with a large orange supplement bottle centred", filled with a bright green named colour and an orange named-colour bottle shape or label so the composition — landscape behind, bottle in the middle — stays legible without any real image. Above or with the headline sits the brand word "Fernova" in white. The headline itself is wide, white, bold, and set below the bottle across the lower part of the hero: "Build Your Morning Shield Routine". Beneath the headline sits the supporting line, also in white: "The everyday vitamin ritual your body needs to stay energised, steady, and protected." The exact placement of that supporting line within the hero was recorded as present but not separately verified, so place it directly under the headline as the natural reading order and do not add any further hero copy. One button, "Explore Our Products", sits in the hero as the primary action, styled with the orange accent; it is presentational and leads nowhere in this build. No price, rating, badge, scroll indicator, secondary button, or social-proof strip is built into the hero, because none was verified. The hero's entrance motion is the richest on the page and is specified in the motion table: the background settles from a slight zoom, the bottle fades in while swinging upright from a tilted, scaled-down start, and the headline block fades in while dropping a short distance into place, each on its own recorded timing.

## §4 Best sellers

The first section below the hero sits on a cream or off-white ground. Its heading is "Shop the Favourites" and its subheading, set smaller and quieter, is "Chosen for your morning shield". Below the heading pair, product cards stand in rows of three, evenly spaced, each card a clean white or off-white face with a pale grey hairline border. There are exactly three products, in this order:

- "Vitamin C Daily 500mg" — "$27.50"
- "Multivitamin+ Daily" — "$37.50"
- "Vitamin C + Zinc Daily" — "$32.50"

Each card contains a labelled placeholder image box for the product photograph, for example "Placeholder: orange supplement bottle product photograph", followed by the product name in the heading sans-serif and the price beneath it. That is all each card shows: no description, no rating stars, no review count, no badge, no discount strike-through, and no per-card button, because none of those were verified. The three cards form one row of three on a wide screen; the section does not continue into a second row, a carousel, a filter bar, or a "view all" link, because none was verified. As the section scrolls into view, its heading text and cards arrive with the staggered fade-and-rise described in the motion table, then rest still.

## §5 Formula section

The next section is headed "Inside Every Fernova Formula". It sits on the same cream and off-white family of grounds as the sections around it, with the heading set in the bold rounded-feeling sans-serif at section-heading size. No body copy for this section was verified, and none is invented here: the build shows the heading and the section's breathing room only, with no ingredient list, no benefit tiles, no icons, no statistics, no image, and no button. That restraint is deliberate — the section exists in the page order and in the scroll rhythm, its heading arrives with the same staggered fade-and-rise as the other section headings, and then the page moves on. Do not fill the space with plausible supplement claims, nutrient names, percentages, or certification marks; anything added here would be invention, not replica.

## §6 Why support your shield

The following section is headed "Why Support Your Shield?" and uses a two-column layout: text on the left, image on the right. The right column is one labelled placeholder image box, for example "Placeholder: bright lifestyle photograph beside the explainer text", filled from the green and cream colour words. The left column carries the heading in the bold heading sans-serif. No body copy for this section was verified, so the left column shows the heading only — no paragraphs, bullet lists, statistics, or button are invented to fill it. The two columns are balanced against each other with generous gutter space, and the section ground stays in the cream and off-white family. On narrow screens the columns stack with the heading first and the image placeholder below it; that stacking is a build necessity for small viewports, not a verified behaviour, and it is flagged as such in the responsive section. The heading text and the image placeholder arrive with the staggered fade-and-rise on scroll, then rest.

## §7 Customer trust

The next section is headed "Loved by Customers Everywhere". Below the heading, three testimonial cards stand in a static row, evenly spaced, on white or off-white card faces with pale grey hairlines. Each card shows a name and a role, and nothing else:

- "MAYA R. — Verified Buyer"
- "ELENA K. — Nutrition Coach"
- "DANIEL T. — Fitness Trainer"

No testimonial body text, quotation, star rating, avatar photograph, or date is shown on any card, because only the names and roles were verified and no quotes may be invented. The row does not move: there is no auto-play, no sliding, no fading rotation, and no next or previous control, because carousel motion was not confirmed during observation. The cards simply arrive with the staggered fade-and-rise as the section scrolls into view and then sit still for reading. Do not add a review-platform logo, an aggregate score, a customer count, or a press strip to this section; none was verified.

## §8 Blog

The next section is headed "From Our Journal". Below the heading, blog cards stand in a row, each card carrying a labelled placeholder image box, for example "Placeholder: blog article cover photograph". No post titles, dates, categories, excerpts, author names, or read-more links were verified, and none are invented: the cards present their image placeholders and card shapes only, keeping the section's place in the page order and its visual rhythm without fabricating editorial content. The number of cards beyond "a row" was not separately verified, so build a single tidy row that matches the three-across rhythm of the product and testimonial rows and add no pagination, category filter, or archive link. Card grounds stay white or off-white with pale grey hairlines, consistent with the other card sections, and the heading and cards arrive with the staggered fade-and-rise on scroll.

## §9 Questions

The next section is headed "Have Any Questions?". Below the heading, six questions are listed in this exact order, each on its own line or row, set in the body sans-serif with comfortable spacing and pale grey hairline separation:

- "What is Fernova?"
- "How should I take Fernova?"
- "Is Fernova suitable for vegetarians?"
- "When will I see results?"
- "Is Fernova safe for children?"
- "Do you offer refunds?"

No answers are shown and none are invented. The rows do not expand, collapse, or respond to clicks in this build, and no plus icons, chevrons, or accordion behaviour are added, because no answer text and no expanding behaviour were verified. The section ground stays in the cream and off-white family, the heading uses the bold heading sans-serif, and the heading and question rows arrive with the staggered fade-and-rise as they scroll into view. No contact prompt, support email, or chat button closes the section, because none was verified.

## §10 Newsletter

The next section is a full-width bright green band, the strongest block of green below the hero. Centred in the band is the heading "Join Our Wellness Circle" in white bold heading type, followed by the line "Subscribe to get everyday wellness tips and member offers in your inbox." in white body type. Below the text sits an email field and one button labelled "Join Now", the button carrying the orange accent so it stands out against the green. The email field is a plain, clearly bordered input with room for a full address; any placeholder text inside it was not verified, so keep it empty or use a neutral "Email address" label rather than inventing branded microcopy. The field and button are presentational: typing is accepted, but submitting sends nothing, validates nothing, and shows no success message, error message, or confirmation state, because no submission result was observed. No privacy note, discount promise, subscriber count, or social links are added to the band, because none was verified. The heading, line, field, and button arrive with the staggered fade-and-rise on scroll, then rest on the green.

## §11 Footer

The page closes with a dark green footer. It carries two lines of text: first "Fernova is a health and nutrition brand…" — reproduced exactly as written here, trailing off with the ellipsis and never completed — and second "Your Health, Our Priority." Both lines are set in white or a pale tone readable on the dark green, the brand line in body type and the priority line given slightly more presence. No footer link list, column headings, social icons, payment marks, copyright line, address, or contact details are built, because none was verified. The footer is a quiet closing band: dark green ground, the two lines, and generous padding. It arrives settled or with the same gentle fade as the sections above it, and nothing in it is interactive in this build.

## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured: a desktop viewport and a mobile viewport, each scrolled through the full page with hover passes at each scroll step. The desktop capture recorded 321 animation-started events and the mobile capture recorded 280; the headline timings below were consistent across both unless a row says otherwise. The dominant pattern is a 400 ms fade-and-rise applied to hundreds of individual text spans and blocks, staggered by delay. Effect-level easing for the long hero animations was recorded as linear, with the real curve carried per keyframe; the short reveals use a spring-like sampled easing curve that rises smoothly to its final value without overshoot for text spans, and with a slight overshoot to about 1.015 of final value for certain desktop blocks.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Load | Hero background photograph | Settles from a slight zoom, scale about 1.18–1.20 down to 1, fully opaque throughout | 1220 | 0 | linear at effect level, curve per keyframe | scale 1.18–1.20 → 1 |
| Load | Hero supplement bottle image | Fades in while swinging upright: opacity about 0.001 → 1, starting tilted roughly 20 degrees and scaled to about 0.6, ending upright at full size | 1670 | 100 | linear at effect level, curve per keyframe | opacity 0.001 → 1; rotate about 20deg → 0; scale about 0.6 → 1 |
| Load | Hero headline block | Fades in while dropping into place: opacity about 0.001 → 1, starting 50px above its resting position | 1670 | 400 | linear at effect level, curve per keyframe | opacity 0.001 → 1; translateY -50px → 0 |
| Load | Hero supporting container | Fades in with the same 50px drop as the headline block | 1670 | 400 | linear at effect level, curve per keyframe | opacity 0.001 → 1; translateY -50px → 0 |
| Load / scroll into view | Section heading and body text spans, page-wide | Each span fades and rises a short distance: opacity about 0.001 → 1, starting 10px below rest; 240 such span animations recorded in each viewport, delays staggered in 40 ms steps from 0 up to 1280, with a few 50 ms steps mixed in | 400 | 0–1280, staggered | spring-like sampled curve, no overshoot | opacity 0.001 → 1; translateY 10px → 0 |
| Scroll into view / hover pass | Desktop content blocks and card-like containers | Short block reveals on the same 400 ms timing, 64 recorded on desktop with no delay, easing overshooting slightly to about 1.015 of final value before settling; only 6 such block animations recorded on mobile | 400 | 0 | spring-like sampled curve, slight overshoot | final state reached with about 1.5% overshoot; exact property split not recorded |
| Hover | Desktop card and button containers | A short hover-state transition was recorded 4 times on desktop and 18 times on mobile; the visual property it changes was not recorded, so no visual hover change is built from it | 200 | 0 | cubic-bezier(1, 0.03, 0.56, 1) | not recorded |
| Hover | Mobile button | A short button hover-state transition was recorded 4 times on mobile only; the visual property it changes was not recorded | 200 | 0 | cubic-bezier(0.44, 0, 0.56, 1) | not recorded |
| Load | Two unidentified page containers | A longer soft reveal was recorded twice on desktop and once on mobile with a 400 ms delay; which elements these belong to was not established, so it is not assigned to any element in the build | 1500 | 400 | spring-like sampled curve | not recorded |
| Scroll | Two unidentified page containers | A mid-length reveal was recorded twice in each viewport with no delay; element identity not established, not assigned in the build | 1050 | 0 | spring-like sampled curve | not recorded |
| Load | One hero container | A very long linear animation was recorded once in each viewport; its visual effect was not established and it is not reproduced | 10000 | 0 | linear | not recorded |
| Hover | "Explore Our Products" hero button | No obvious visual change was observed on hover in the original observation; the recorded 200 ms hover transitions above could not be tied to this button, so it rests unchanged | not recorded | not recorded | not recorded | not recorded |
| Scroll | Sections generally | Sections were observed fading in as they entered view, caught mid-animation after a reload; a blur component was impressionistic only and was not confirmed by rendered sampling, which recorded opacity and transform only, so no blur is built | see span and block rows above | see above | see above | opacity and translateY as above; blur not recorded |
| Click | Testimonial next control | Not clicked and not confirmed; no carousel motion is built | not recorded | not recorded | not recorded | not recorded |
| Submit | Newsletter "Join Now" | No submission result observed; no success or error motion is built | not recorded | not recorded | not recorded | not recorded |

A single 150 ms transition shorthand was also measured in the page's styles, but it could not be mapped to any specific element, so it is not assigned to any row above and must not be applied as a general hover or reveal timing. Every animation recorded ran exactly once; no infinite or looping animation was recorded in either viewport, so nothing in the build loops. Under reduced-motion preferences, all of the above is skipped and every element rests in its final state.

## Responsive

Responsive behaviour was only partly verified, and the limits matter. The original observation covered a single desktop viewport, so no breakpoint, stacking order, or mobile navigation pattern was confirmed from that pass. A later rendered capture did run at both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling the full page in each: the mobile page was somewhat shorter overall than the desktop page, the hero entrance timings — background zoom, bottle swing, headline drop — were identical in both viewports, the 240 staggered 400 ms text-span reveals appeared in both, and the differences were in the short block and hover transitions, with far fewer 400 ms block reveals on mobile and a mobile-only 200 ms button hover transition. That capture establishes that the page renders and animates at a phone width; it does not establish the exact mobile layout. So build responsively in the straightforward way the sections imply — product, testimonial, and blog rows of three become a single stacked column on narrow screens, the two-column explainer stacks heading above image, the hero headline wraps within the screen width with the bottle placeholder still centred, and the newsletter field and button stack full-width — while treating those arrangements as build necessities, not verified facts. Do not invent a hamburger menu, drawer, sticky mobile buy bar, or breakpoint-specific content that was not observed. Text must never overflow its card or band at phone width, tap targets stay comfortably large, and the motion table timings apply unchanged at both sizes.

## What does not exist

- No About page, shop page, product detail page, blog index or article page, FAQ page, contact page, cart, or checkout exists in this build; the navigation labels for them are inert, because no destination or distinct page content was verified.
- No banner, popup, chat widget, award badge, or consent prompt of any kind appears anywhere on the page.
- No real photography, video, logo graphic, icon set, or external asset is loaded; every image is a labelled placeholder box.
- No testimonial quotes, star ratings, avatars, review counts, or carousel controls exist; the three testimonial cards show names and roles only and never move.
- No FAQ answers and no expanding or collapsing question rows exist.
- No body copy, ingredient list, benefit tiles, statistics, or buttons exist inside the formula section or the two-column explainer section beyond their headings and, for the explainer, its image placeholder.
- No blog titles, dates, excerpts, categories, or author names exist on the blog cards.
- No product descriptions, ratings, badges, discounts, or per-card buttons exist on the product cards.
- No footer link list, social icons, copyright line, address, or contact details exist in the footer, and the footer brand sentence is never completed beyond its ellipsis.
- No looping, auto-playing, or infinite animation exists anywhere; every recorded animation ran once and came to rest.
- No blur effect is built into the scroll reveals, because rendered sampling recorded opacity and transform only.
- No loading screen, intro gate, or enter button exists; the hero is present from the first frame and animates in place.
- No prices, numbers, dates, or claims exist anywhere beyond the three product prices and the copy written in this prompt. The only email-style contact pattern permitted anywhere in the build, if one is ever needed, is a fictional address on the .example domain, and the only links permitted are inert in-page anchors.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio, and no network requests. Use only the five measured hex values from the palette section, plus named colour words and opacity mixes of those five for every other tone; use no rgb, rgba, hsl, or hsla notation, and no hex value beyond the five measured ones. Use a generic sans-serif stack for headings and body, letting weight and size carry the hierarchy, with bold rounded-feeling headings and regular body text. Lay the page out in the exact section order specified: navigation, hero, best sellers, formula, explainer, customer trust, blog, questions, newsletter, footer. Every photograph is a labelled placeholder box with a short descriptive label. Implement the motion table faithfully: hero background zoom settling over 1220 ms, bottle fade-and-swing over 1670 ms after a 100 ms delay, headline and supporting container fade-and-drop over 1670 ms after a 400 ms delay, and the page-wide staggered 400 ms fade-and-rise for text spans and blocks as they enter view, with delays stepped in 40 ms increments up to 1280 ms within each arriving group. The recorded 200 ms hover transitions have no recorded visual property, so do not invent a hover transformation from them; buttons and cards rest unchanged on hover beyond ordinary cursor affordance. The unassigned 1500 ms, 1050 ms, and 10000 ms animations are not reproduced, because their elements and effects were not established. Nothing loops, nothing auto-plays, the testimonial row never moves, the FAQ rows never expand, and the newsletter submits nothing. Honour reduced-motion preferences by presenting every element settled and fully opaque with no entrance motion. Keep all copy exactly as written in this prompt, including the trailing ellipsis in the footer brand sentence.

## Verify

Check the finished page against this list before calling it done. The section order matches the specification exactly, from navigation to footer, with no extra section added and none missing. The hero shows the green hills placeholder with the centred orange bottle placeholder, the brand word, the headline "Build Your Morning Shield Routine", the supporting line, and the "Explore Our Products" button, and nothing else. The three product cards show the correct fictional names and prices in order, with placeholder boxes and no descriptions, ratings, or buttons. The formula and explainer sections show headings without invented body copy. The testimonial row is static, shows the three fictional names and roles only, and has no controls. The blog cards show placeholders without titles or dates. The six FAQ questions appear in order with no answers and no expanding behaviour. The newsletter band is bright green with the correct heading, line, email field, and "Join Now" button, and submitting does nothing. The footer is dark green with the two specified lines and the brand sentence still trailing off. Only the five measured hex values appear anywhere in the code, with all other tones as named colour words or opacity mixes, and no rgb, rgba, hsl, or hsla notation appears at all. Motion timings match the table — 1220 ms hero zoom, 1670 ms bottle and headline entrances with their 100 ms and 400 ms delays, 400 ms staggered reveals — and no looping animation, blur reveal, or invented hover transformation exists. At a phone width around 390 pixels the page stacks cleanly with no horizontal overflow, and under reduced motion everything rests settled and readable. No banner, popup, or consent prompt appears at any point.
