---
title: Goldantler Film
sourceUrl: https://www.peryton-film.com/
siteType: Agency & Studio
author: agot
tags: film studio, advertising, video marketing, carousel, accordion
---

# Goldantler Film

## Role

You are a senior front-end engineer and interaction designer building a bold single-page marketing site for a fictional advertising film studio. Reproduce the layout, section order, interaction states, and measured motion values in this specification, using only the fictional brand, people, clients, places, prices, and copy given here. Every photograph, film still, logo, portrait, and poster is a labelled placeholder box with fixed dimensions and a centred caption; do not hotlink media, do not invent image addresses, and do not use a real person's likeness.

## Goal

Build "Goldantler Film", a video-marketing studio based in the fictional town of Thornmere and serving the fictional region of Kestrel Vale through to the fictional city of Brannock. The page opens on a dark-green hero with a still portrait placeholder, a two-part headline ending in one oversized gold word, and a gold call to action. It then runs, in order, through a client-logo strip, a four-pillar concept section, a draggable industry film carousel, a three-step process, a looping testimonial carousel, a crew section with space-themed props, an eight-question accordion, a radial insights slider, and a three-column footer. A full-screen gold menu, a cookie dialog, and a page-transition overlay complete the experience. There is no shop, cart, checkout, account, or newsletter anywhere in the build.

## Rules

1. Use the fictional names and copy in this specification exactly. Do not substitute real brands, real people, real clients, real cities, or real product names.
2. Keep exactly one level-one heading on the homepage. The oversized gold word under it is a styled division, never part of the heading element and never a second heading.
3. Every animation must carry the duration, delay, stagger, and easing stated in the motion table. Where a row says "not recorded", build the state change without inventing a timing value and leave a code comment naming the gap.
4. Media is always a labelled placeholder box: a solid fill, a 1px dashed inner border, and a centred caption naming what belongs there, for example "Placeholder: hero portrait, 900 by 1100px".
5. Contact details use reserved example domains only, written mid-sentence inside parentheses, for example (hello@goldantlerfilm.example) for studio enquiries. Never print a real telephone number, postal address, tax identifier, or booking address; booking and messaging actions are buttons that open an in-page panel instead of leaving the site.
6. Money is written in words with no currency symbol and no currency code, for example "2,400 to 9,600 euros per month". Prices appear only in the insights and terms copy described below, never on the homepage hero.
7. The hero photograph is static. Do not add a hero video, parallax drift, or ambient loop to the hero image; the only hero motion is the delayed intro fade described in the motion table.
8. Keyboard access is mandatory: the menu button, accordion headers, slider arrows and dots, and dialog buttons are real buttons, focus is visible in gold, and Escape closes the menu and the cookie dialog.
9. Honour the reduced-motion branch in the motion table. With reduced motion requested, the hero intro is skipped with content fully visible at once, dialogs change instantly, and any starfield twinkle becomes a static layer at 0.8 opacity.
10. The build is self-contained. It must not reference any external design file, capture tool, or source document.

# Replica Specification

## §1 Palette and type

- Deep forest green `#182d19`: hero background, dark section backgrounds, and primary text on light sections.
- Antler gold `#ecc779`: call-to-action fill, full-screen menu background, accordion open border, slider active dot, and focus rings.
- Pale gold `#ffd989`: hover tint on gold controls and small highlights on dark green.
- Warm cream `#eae0d0`: light section background, testimonial cards, and footer text on dark green.
- Near white `#fafafa`: page background between dark sections and card surfaces.
- Ink `#201d1d`: body text on cream and near white.
- Mid grey `#c8c8c8`: hairline dividers, inactive slider dots, and placeholder borders.
- Headings use a heavy condensed display face with tight letter spacing and uppercase styling for the oversized hero word; a free alternative with the same posture is a heavy grotesque set in uppercase at weight 800. Body copy uses a clean humanist sans at 16px to 18px with 1.55 line height. Eyebrow labels are 12px uppercase with 0.18em letter spacing in gold on dark sections and forest green on light sections.
- Corners are mostly square on section blocks, 999px pills on primary buttons, and 16px radius on cards. Section padding is 96px vertical on desktop, content maximum width 1280px, side gutters 48px.

## §2 Header and full-screen menu

- A fixed header sits over the hero: wordmark "GOLDANTLERFILM" at the left in cream, a hamburger button at the right. Navigation links are not clickable while the menu is closed; the hamburger is the only entry point.
- Activating the hamburger opens a full-screen gold menu covering the viewport. It lists eight large links in order: Home, About Us, References, Services, Contact, Careers, Insights, Podcast. Below the links sit fictional contact details and a gold winged-deer emblem placeholder captioned "Placeholder: winged deer emblem, 160 by 160px".
- Menu motion is layered: hamburger bars rotate over 500ms, list items fade over 500ms, links slide over 750ms, link text settles over 500ms, and the emblem and a decorative tile reveal by clip-path over 1000ms, all with the easings in the motion table.
- Choosing a menu link shows a brief full-screen transition overlay carrying the emblem, then lands on the target section or linked view. The overlay duration was not recorded; build it as a short state change and do not invent a value.
- Linked views, each with exactly one level-one heading, are: About Us ("Your film studio in Kestrel Vale"), References ("References: advertising film from Thornmere to Brannock", fourteen fictional case studies), Services ("Our services at a glance": advertising film, social media, recruiting film, image film, product film, campaigns), Contact ("Contact"), Careers ("Join our crew", four fictional open roles: open application, social media manager, videographer, internship), Insights ("Everything about video marketing", twelve fictional articles with filter buttons All, Podcast, News, Social Media, Marketing), Podcast ("Behind the Business"), and three legal views titled Imprint, Privacy, and Terms. Detail pages for individual case studies, articles, and services do not exist in this build.

## §3 Hero

- The hero fills the first viewport on deep forest green `#182d19`. A still portrait placeholder stands right of centre, captioned "Placeholder: founder portrait leaning back, 900 by 1100px", with a poster placeholder behind it carrying the word "BUZZ".
- The single level-one heading reads "With video marketing from hidden gem to" at medium size, followed immediately by a separate styled division reading "BUZZ" in oversized gold display type on its own line. Keep the two elements separate in the markup.
- Sub-copy reads: "Strategic advertising films and social ads from Thornmere, across Kestrel Vale to Brannock. For brands that want to be bought, not only seen."
- One gold pill call to action reads "Ignite the drive". On hover its fill shifts to a muted gold-olive tint; the button text and icon micro-motion use the 150ms to 250ms values in the motion table.
- Hero entrance is a safety fade: heading, oversized word, button group, sub-copy, and emblem start hidden and fade and rise into place over 600ms after a 4500ms delay, ease timing, forwards fill. After that the hero is completely still; a two-second pixel comparison of the reference hero changed only 0.02 percent of sampled pixels, which is capture noise, so add no ambient hero motion.
- Under reduced motion the intro is skipped entirely and every hero element is visible at full opacity immediately.

## §4 Client-logo strip

- Directly under the hero, a strip of client logo placeholders scrolls as a loop. Build 36 logo slots including loop duplicates, each a 180 by 72px box captioned with a fictional client name, for example "Placeholder: logo, Marrowgate Bakery", "Placeholder: logo, Northgate Translations", "Placeholder: logo, Velvet Antler Hotels", "Placeholder: logo, Kestrel Vale Savings Bank", "Placeholder: logo, Thornmere Summer Festival", "Placeholder: logo, Brannock Energy", and thirty further invented local businesses across food, banking, hotels, trades, culture, and energy.
- The strip has no heading. The exact count of distinct brands behind the 36 slots was not recorded, so keep the slot count and invent the names.
- The loop speed was not recorded. Build a continuous linear marquee, pause it on hover and on keyboard focus, and do not claim a measured duration.

## §5 Concept pillars

- A dark section headed "BUZZ" at level two, introduced by an eyebrow reading "The Goldantler method".
- Four pillar cards in a row, each with a level-three heading: "Video marketing", "Infrastructure", "Thought further", and "Anchoring". The first card body begins "No content for the next scroll, but images that shape a brand." Write two further fictional sentences per card in the same voice; the full reference body copy was truncated during observation and must not be reconstructed as quotation.
- A six-phase process is mentioned in the questions section and the services view, but the six phases are never enumerated on the homepage. Do not invent a six-phase list anywhere in the build.

## §6 Industry film carousel

- A section headed "Endless possibilities." with a visible "DRAG" label and a counter reading "Over 400 projects".
- Twenty-five film-tile placeholders in a horizontally draggable row, each 360 by 480px, captioned by category. The twelve categories are: Clubs, Industry, Education and Consulting, Banking and Finance, Trades, Events and Culture, Politics, Hospitality, Food, Health and Care, Retail, and Software and IT. Repeat categories across the twenty-five tiles.
- Tiles are still placeholders with a play glyph drawn in CSS; no tile plays media in this build. The drag behaviour and its timing were not recorded, so implement pointer drag with momentum-free snapping and mark the timing as not recorded in the motion table.

## §7 Process

- A section headed "How do we know what your business needs?" with three visible steps in large type: "We find out what counts and set the right course"; "From that, strong ideas for the shoot are born."; "And we show them to exactly the right people." A closing line reads "That is how buzz begins."
- Steps reveal on scroll using the scroll-reveal values in the motion table. Do not add further steps.

## §8 Testimonials

- A section headed "Companies with BUZZ" at level two. Eleven unique fictional video-testimonial cards loop in a carousel, duplicated in the markup to sixty-six review links, matching the reference structure.
- Each card is a portrait placeholder with a play glyph, a fictional name, a fictional role, and a fictional company, for example "Marta Ellison, press spokesperson, Marrowgate Grocers", "Jonas Feld, chief executive, Feld and Daughter Jewellers", "Priya Anand, managing director, Anand Organic Market", "Kelly and Lydia, studio owners, Soft Light Photography", "Clara Brandt, founder, Little Darling Place"; invent the remaining names in this pattern to reach eleven unique cards. Each card links with the text "Read the review".
- A small caption under the section reads "Some images are AI-generated", keeping the disclosure visible.
- The strip auto-motion interval was not recorded; the wrapper transition is 200ms. Build a looping carousel with pause on hover and focus, and do not claim a measured auto-advance interval.

## §9 Crew

- A section with the group heading "The right crew for big missions" and a link "More about Goldantler" leading to the About Us view.
- A grid of team portrait placeholders, each member holding a space-themed prop: a satellite model, a ringed-planet model, a golden winged-deer figure, a star chart, an astronaut helmet, a light orb, a telescope, a rocket model, and a globe. Caption every box, for example "Placeholder: crew portrait with telescope, 600 by 750px". Invent fictional first names only under the portraits.

## §10 Questions accordion

- A section headed "Frequent questions" at level two with eight accordion items, each a button with a chevron icon:
  1. "What is an advertising film with a story?"
  2. "Why does an advertising film with a story work?"
  3. "Who is an advertising film with actors right for?"
  4. "What is the Goldantler concept?"
  5. "What is a retainer model?"
  6. "Why is a campaign worthwhile?"
  7. "What sets Goldantler Film apart from other film studios?"
  8. "Does Goldantler Film fit my existing marketing strategy?"
- The retainer answer is verified and reads, in fictionalised form: "A retainer is an ongoing partnership instead of a single project. We regularly produce new content that fits your brand and performs at the same time, and we run it as advertising. Production and placement from one house keep the line consistent over months." Write the other seven answers as fresh fictional copy of two to three sentences each; their reference text was truncated and must not be presented as quotation.
- Opening an item gives it a gold border, rotates the chevron upward, and expands the answer by grid-template-rows over 600ms with cubic-bezier(0.625, 0.05, 0, 1); the item shell itself resolves to an effective 200ms duration from its duration longhand, and the chevron rotates over 600ms with the same easing. Only one item needs to be open at a time; after a page reload every item is closed again.

## §11 Insights slider

- A section headed "Insights from video and marketing" at level two, with a link "Show all" to the Insights view.
- A radial card slider with twelve slides mixing podcast and marketing articles. Example fictional slide titles: "What nobody tells you about growth: a founder conversation on the podcast", "Having social media videos made: what it involves and what it costs", and "Image film costs: what a production really costs in 2026". Invent the remaining nine titles in the same pattern.
- Previous and next arrows move the centred card; a row of dots tracks position, the active dot in gold. Dot colour changes over 200ms, arrows transition over 200ms, and cards and card links transition over 400ms. The slide travel timing itself was not recorded.
- Price copy lives here and in the terms view only, written in words: social media support "between 2,400 and 9,600 euros per month", a recruiting campaign story mentioning "what 16,500 euros brought at the reservoir", a cancelled shoot day at "1,900 euros", and extra correction time at "150 euros per hour". No price list appears on the services view.

## §12 Cookie dialog and contact

- On first load a cookie dialog appears with the text "We use cookies to improve your experience, analyse our services, and provide personalised content." and three buttons: "Accept all", "Reject all", and "Settings". Rejecting dismisses it and it does not reappear after reload. A "Cookie settings" button remains in the footer.
- Dialog motion: backdrop fades over 800ms ease, the inner panel translates over 800ms with cubic-bezier(0.77, 0, 0.175, 1), the inner slot fades and rises over 500ms ease after a 500ms delay, and the close button fades and moves over 500ms ease. Under reduced motion every dialog transition is removed.
- The contact view carries a form with fields for full name, email, telephone, project type, project start, budget, and message, submitted by a button reading "Request project". The form is presentational in this build: validate locally, show a thank-you state, and send nothing. Beside it, buttons reading "Book an intro call" and "Message us" open in-page panels; the studio email (hello@goldantlerfilm.example) appears mid-sentence in the contact copy for direct enquiries.
- The fictional postal address is "14 Antler Lane, 35390 Thornmere" in the imprint view. Keep one consistent address everywhere; do not reproduce any street-name conflict.

## §13 Footer

- Three columns on deep forest green: "Navigation" (Home, About Us, References, Services, Careers, Insights, Podcast), "Social Media" (Instagram, LinkedIn, YouTube as text links to reserved example domains, written mid-sentence in the column copy, for example profiles at (instagram.example) and (linkedin.example) for the studio), and "Contact" (the studio email (hello@goldantlerfilm.example) for enquiries, Imprint, Privacy, Cookie settings, Terms).
- A credit line reads "Made with care by Studio Marrowgate" and the copyright line reads "Copyright 2026 Goldantler Film". Footer text links transition over 200ms.


## §8A Motion Table

Sourcing note: values below are CSS-measured from the served stylesheets and inline style blocks, cross-checked against live observation, with script-side literals recorded separately where they exist. A rendered-animation capture was attempted twice for this remake and timed out on page load both times, so no rendered values are claimed; the site itself answered normally to a direct fetch, so it is treated as live but capture-resistant, and every timing keeps its measured or observed source label. Trust order applied throughout: rendered capture, then CSS measured, then script literal, then live observation.

| Motion | Trigger | Timing | Source / status |
|---|---|---|---|
| Hero intro safety fade (heading, oversized word, button group, sub-copy, emblem) | Page load | 600ms duration, 4500ms delay, ease, forwards fill | CSS measured; selector present; intro not isolated live |
| Hero photograph ambient motion | None | No motion; 0.02 percent of sampled pixels changed over about 2 seconds | Live pixel comparison; static still |
| Scroll reveals (process steps, section headings) | Scroll into view | Script literals: durations 400ms to 2400ms across reveals, stagger 120ms steps, easings power2.out, power3.out, power4.out, expo.out, elastic.out(1, 0.3), back.out(1.6) | Script literal; exact per-element mapping not recorded |
| Smooth scrolling | Wheel and touch scroll | Duration not recorded | Script literal presence only; library loaded, parameters not recorded |
| Hamburger bars rotate | Menu button activation | 500ms, cubic-bezier(0.7, 0, 0.3, 1) | CSS measured; menu opened live |
| Menu list items fade | Menu opens | 500ms opacity, cubic-bezier(0.7, 0, 0.3, 1) | CSS measured |
| Menu links slide | Menu opens | 750ms transform, cubic-bezier(0.7, 0, 0.3, 1) | CSS measured |
| Menu link text settle | Menu opens | 500ms transform, cubic-bezier(0.7, 0, 0.3, 1) | CSS measured |
| Menu emblem and tile clip reveal | Menu opens | 1000ms clip-path, cubic-bezier(0.9, 0, 0.1, 1) | CSS measured |
| Page-transition overlay with emblem | Menu link chosen | Not recorded | Live observation; timing not recorded |
| Bold navigation words | Hover and focus | 200ms, all properties | CSS measured |
| Button text shift | Button hover | 150ms transform; 150ms opacity, cubic-bezier(0.215, 0.61, 0.355, 1) | CSS measured; hero call to action hover seen live |
| Circle button text | Hover | 250ms duration | CSS measured |
| Button icon wrapper | Hover | 200ms transform | CSS measured |
| Button background fill | Hover | 450ms duration | CSS measured |
| Magnetic button text | Pointer proximity | 600ms, cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Accordion item shell | Question activation | 600ms shorthand with cubic-bezier(0.625, 0.05, 0, 1); effective 200ms from duration longhand | CSS measured; retainer item opened live |
| Accordion answer expansion | Question activation | 600ms grid-template-rows, cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Accordion chevron rotate | Question activation | 600ms transform, cubic-bezier(0.625, 0.05, 0, 1) | CSS measured |
| Insights slider dots | Slide change | 200ms background colour | CSS measured; next slide operated live |
| Insights slider arrows | Hover and activation | 200ms, all properties | CSS measured |
| Insights cards and card links | Hover | 400ms, all properties | CSS measured |
| Insights slide travel | Arrow or dot activation | Not recorded | Live observation; timing not recorded |
| Testimonial wrapper | Carousel movement | 200ms, all properties | CSS measured |
| Testimonial auto-advance interval | Automatic | Not recorded | Looping structure observed; interval not recorded |
| Logo strip loop | Automatic | Not recorded | Structure observed; speed not recorded |
| Industry carousel drag | Pointer drag | Not recorded | Label observed; drag not tested live |
| Grid card tags | Hover | 250ms opacity and transform, ease | CSS measured |
| Infinite grid fade | Grid status change | 500ms opacity, ease | CSS measured |
| Infinite grid cards | Hover | 200ms duration | CSS measured |
| Decorative icons | Hover | 250ms transform | CSS measured |
| Footer text links | Hover | 200ms, all properties | CSS measured |
| Cookie dialog backdrop | First load and dismissal | 800ms opacity, ease | CSS measured; dialog dismissed live |
| Cookie dialog inner panel | Dialog opens | 800ms transform, cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| Cookie dialog inner slot | Dialog opens | 500ms opacity and transform, ease, 500ms delay | CSS measured |
| Dialog close button | Hover | 500ms opacity and transform, ease | CSS measured |
| Starfield twinkle, layer A | Automatic, script-injected | 7300ms, cubic-bezier(0.3, 0, 0.8, 0.15), infinite alternate | CSS measured; carrier absent from served markup, never observed live; build only as optional decoration |
| Starfield twinkle, layer B | Automatic, script-injected | 11100ms, cubic-bezier(0.3, 0, 0.8, 0.15), minus 3400ms delay, infinite alternate | CSS measured; not observed live |
| Lightbox spinner | Lightbox loading | 800ms linear, infinite rotation | CSS measured; lightbox never opened live; do not count as verified motion |
| Film tiles playing | Tile activation | Not recorded | Tiles reported unable to play in text-only observation; no playback verified |
| Reduced motion branch | Reduced-motion preference | Hero intro removed with opacity 1; dialog transitions removed; twinkle removed at 0.8 opacity | CSS measured, six declarations |

Implementation guidance: a scroll-trigger animation library with named power, expo, elastic, and back easings matches the script literals; a free alternative is IntersectionObserver reveals with cubic-bezier approximations, keeping the same durations and the 120ms stagger. Smooth scrolling can be a small inertia scroller or native scrolling with scroll-behavior set to smooth, since its parameters were not recorded. Every other row is plain CSS transitions and keyframes; no library is needed for the menu, accordion, slider, or dialog.

## Responsive

- Desktop reference viewport is 1920 by 1000px with the hero filling the first screen. Content maximum width is 1280px with 48px gutters and 96px section padding.
- At tablet widths the four pillar cards become two columns, the crew grid becomes three columns, and the oversized hero word scales with viewport width while staying on one line.
- At mobile widths (390px class) gutters shrink to 20px, section padding to 56px, pillar and crew grids become one and two columns respectively, the industry tiles shrink to 280 by 380px, testimonial cards take 85 percent of the viewport width, and the full-screen menu links step down to 32px. These mobile values come from stylesheet breakpoints, because the observation viewport could not be resized; treat exact breakpoint widths as not recorded and choose 1024px and 640px.
- The logo strip, industry carousel, and testimonial carousel keep horizontal overflow hidden on the page itself at every width; only their inner tracks move.

## What does not exist

- No shop, cart, checkout, account, login, search, or newsletter.
- No hero video and no ambient hero animation; the hero is a still image after its delayed intro fade.
- No enumerated six-phase process list, despite the concept being mentioned.
- No price list on the services view and no prices on the homepage.
- No detail pages for individual case studies, articles, or services.
- No real telephone number, real postal address, tax identifier, external booking link, or messaging link; contact actions stay in-page.
- No verified film playback, industry drag timing, logo-loop speed, testimonial interval, or transition-overlay timing; each is marked not recorded rather than invented.

## Build

Build one self-contained page plus the linked views named in the header section, sharing the header, menu, cookie dialog, and footer. Structure the homepage in the exact section order given: hero, logo strip, concept pillars, industry carousel, process, testimonials, crew, questions, insights, footer. Use semantic landmarks, one level-one heading, level-two section headings, and level-three pillar headings. Represent every image, logo, portrait, poster, and film tile as a labelled placeholder box with the dimensions stated. Implement the menu, accordion, radial slider, carousels, dialog, and form states with real buttons and visible focus. Apply every motion-table value literally, including the 4500ms hero delay, the accordion longhand resolution, and the reduced-motion branch. Keep all copy fictional, all money in words, and all contact domains on reserved example domains written mid-sentence.

## Verify

1. Confirm exactly one level-one heading exists and the oversized gold word is a separate division.
2. Confirm the section order matches the specification and the logo strip holds 36 slots, the industry row 25 tiles, testimonials eleven unique cards duplicated to sixty-six review links, questions eight items, and insights twelve slides.
3. Open and close the menu, one accordion item, the insights slider in both directions, and the cookie dialog by keyboard alone; check Escape closes overlays and focus returns to the invoking button.
4. Measure the hero intro (600ms after 4500ms), menu link slide (750ms), emblem clip reveal (1000ms), accordion expansion (600ms), and dialog backdrop (800ms) against the motion table.
5. Reload after rejecting cookies and after opening an accordion item; the dialog stays away and every question is closed.
6. Enable reduced motion and confirm the hero is instantly visible, dialogs change without transition, and no twinkle animates.
7. Check a 390px viewport for horizontal page overflow, readable menu links, and carousel tracks that move without widening the page.
8. Search the finished build for currency symbols, real brand or place names, and sentence-final example domains; every search must return zero hits.
