---
title: Ostrel
sourceUrl: https://wearedaima.framer.website/
siteType: Agency & Studio
author: agot
tags: agency, branding, portfolio, loader-counter, hero-carousel
---

# Ostrel — Independent Creative Studio Site

## Role

You are a senior front-end engineer and motion designer. Build a complete, polished multi-page creative-studio website matching the layout, rhythm, typography scale, and motion behaviour described below as closely as possible, while using only the fictional brand, fictional clients, fictional people, and fictional copy supplied in this prompt.

## Goal

Recreate a dark, image-led studio site that opens with a black loading counter, reveals a full-bleed auto-rotating hero carousel under a huge white headline, then flows through a manifesto, three full-screen selected-work cards, an about teaser, a client wordmark row, five numbered services, two testimonials, four article cards, and a footer with a giant wordmark and a soft blue-to-pink gradient blur. Supporting pages cover About, Works with a Load More reveal, a work detail, Articles with Load More, an article detail with share buttons, a draggable Playground canvas, a Contact page with no form, a designed 404 page, and a Terms page.

## Rules

- Use only the fictional name Ostrel and the fictional clients, people, places, and copy in this prompt. Never use a real agency, client, product, or person name.
- Every image, portrait, logo, and video is a labelled placeholder box with a caption such as "Placeholder: raked gravel garden, monochrome". Do not hotlink stock photography and do not reproduce any real logo artwork; client logos are plain fictional wordmarks in text.
- Contact details use a reserved example domain placed mid-sentence, for example write to hello@ostrel.example for new work, and keep that pattern whenever an address appears.
- No prices appear anywhere on this site. Do not invent pricing, currency, a shop, a cart, or checkout behaviour.
- Motion values in the motion table are measured values with a stated source. Where a row says "not recorded", implement a sensible equivalent and label it in code comments as an estimate; never present an estimate as measured.
- Keep exactly one H1 per page, visible focus states, semantic landmarks, and alt text on every placeholder.
- The site language is English only. There is no language switcher and no theme switcher.

# Replica Specification

## §1 Palette and type

- Ink black `#000000` is the dominant ground: loader screen, footer, and large section fields.
- Paper white `#ffffff` carries headlines, body copy on dark fields, and light section grounds.
- Near-black panel `#141414` and `#0d0d0d` separate stacked cards and overlays from the pure black ground.
- Charcoal `#1a1a1a` is the quiet border and divider tone on dark fields.
- Signal blue `#0099ff` appears sparingly as an accent, including the cool end of the footer gradient blur.
- Ember orange `#ff5e00` is a single rare accent, used at most once per view.
- Bark brown `#513c2e` appears once as a warm neutral inside imagery-adjacent panels.
- The footer wordmark sits over a soft radial blur running from blue at the lower right into pink; treat the pink as a photographic gradient, not a flat brand colour.
- Type system, three families: a grotesque sans in the Inter family for headlines and body, a geometric sans in the Manrope family for secondary headings and buttons, and a monospace in the Geist Mono family for labels, strips, counters, and metadata.
- Measured font-size ladder from the served CSS: 16px body text dominates, then 18px, 20px, and 24px supporting sizes, 56px section headings, and 128px display headings at desktop width. The hero H1 renders at 48px in the 390px-wide mobile pass.
- Labels and strips are uppercase monospace with wide letter-spacing. Headlines are tight-tracked, sentence case except the hero wordmark line, which is uppercase with a registered-trademark-style superscript mark after the brand name.

## §2 Loader and first paint

- On first load a black intro screen covers the viewport: the Ostrel wordmark, the word "LOADING..." in monospace, and a very large three-digit counter that runs from 000 up to 099 before the hero is revealed.
- The counter element remains in the DOM after load as a hidden overlay; keep it mounted but inert, exactly as observed.
- The hero headline enters from a measured initial state: opacity 0.001, filter blur 10px, translateY 10px, resolving to opacity 1, blur 0, translateY 0. The entrance timing is measured in the motion table.
- A second entrance wave lands around three and a half seconds after navigation start, consistent with the loader completing and the hero chrome settling; reproduce that two-wave rhythm rather than revealing everything at once.
- Reduced motion: skip the counter animation, show the hero immediately, and set the headline to its final state with no blur.

## §3 Header and navigation

- Sticky header, transparent over the hero, with the Ostrel wordmark at the left, five centred links (Home, About, Works, Articles, Playground), and a Contact link at the right.
- At desktop width there is no hamburger button and no menu overlay; the nav is a single inline row.
- Hovering a nav link produces no visible underline or colour change in the observed build; keep the hover state effectively silent, but retain a clear keyboard focus ring for accessibility.
- The same header appears on every page, including Contact and the 404 page. The About and Playground pages have no footer; every other main page does.

## §4 Hero

- Full-viewport hero with a full-bleed photographic carousel that auto-rotates without any visible controls, dots, or arrows. At least five distinct images cycle: a monochrome raked-gravel garden with dark stones, a white van in a pale desert, a metallic architectural structure, a portrait with red-framed glasses, and a beige gradient frame seen mid-transition. Use labelled placeholders for each.
- The single H1 reads "OSTREL® Creative Studio" in huge white type, left-of-centre over the imagery. It stays fixed while the background image changes beneath it.
- A "Showreel" button sits at the lower left. Its behaviour was deliberately not operated during observation, so wire it to a labelled placeholder video panel and note the assumption in a code comment.
- A "Scroll" indicator sits at the lower right.
- A monospace strip runs along the hero foot: "CREATIVE STUDIO / WORK / ABOUT / CONTACT / PROJECTS".
- A pixel comparison of two hero frames about 4.35 seconds apart showed 36.33 percent of sampled pixels changed, explained entirely by the carousel swapping the background photograph while headline and chrome stayed still. The exact rotation interval was not measured; choose an interval in that neighbourhood and label it an estimate.
- The hero is initially pinned while the page begins to scroll, then releases into the manifesto section in large steps.

## §5 Manifesto

- One large statement line: "A brand is not a logo — it is the feeling people remember."
- One supporting paragraph: "We craft brands, websites and campaigns that move people and grow businesses."
- Generous vertical padding, left-aligned, on a light ground. No buttons in this section.

## §6 Selected work

- Eyebrow "SELECTED WORK", heading "Our Work, Our Story" as an H2.
- Three large, near-full-screen work cards stacked vertically, each a full-bleed placeholder image with a project title and a discipline tag:
  1. "Helvion Rebrand" — tag "BRANDING" — placeholder caption "Placeholder: pale flower study".
  2. "Solenne" — tag "WEBSITE" — placeholder caption "Placeholder: portrait with sheet mask".
  3. "Merrick Health" — tag "WEB DESIGN" — placeholder caption "Placeholder: person wearing a virtual-reality headset".
- Card images scale and parallax slightly against scroll. The exact scale range and timing were not measured; keep the movement subtle and label the values estimates.
- A "View All Works" link follows the third card and routes to the Works page.

## §7 About teaser

- Eyebrow "ABOUT US", heading "How We Think and Work".
- Lead line: "We believe great design is equal parts strategy, craft and curiosity."
- One paragraph about the studio, a "More About Us" link, and a portrait placeholder captioned "Placeholder: person in a grey suit, back to camera".

## §8 Clients

- Eyebrow "CLIENTS", heading "Clients Who Trust Our Vision".
- A single row of six fictional text wordmarks: Pell, Arcline, Solenne, Brask, Helvion, Kett. Plain type, no logo artwork, evenly spaced, muted against the ground.

## §9 Services

- Eyebrow "SERVICES", heading "What We Do Best", plus a monospace strip reading "OUR SERVICES".
- Five numbered rows, each with a title, one sentence, and an "Explore" link:
  1. 01 Brand Strategy — "Positioning, naming, messaging, and brand architecture that gives your brand a clear voice and direction."
  2. 02 Visual Identity — marks, type systems, colour, and guidelines that hold together across every touchpoint.
  3. 03 Digital Experience — websites and product surfaces designed around how people actually move through them.
  4. 04 Web Development — fast, accessible builds that keep the design intact in production.
  5. 05 Creative Direction — campaigns and content systems with one clear point of view.
- The services heading visibly blurs and ghosts while scrolling, a scroll-linked blur effect. The blur radius curve was not measured; implement a scroll-progress blur that peaks mid-pass and label the values estimates. The same treatment applies to testimonial text in the next section.

## §10 Testimonials

- Eyebrow "TESTIMONY", heading "Voices That Inspire Us", subline "What Our Clients Say About Us".
- Two quotes with fictional attribution:
  - "Ostrel did not just design our brand — they gave it a soul." — Maren Holt, Managing Director, Helvion.
  - "Working with Ostrel felt like adding a world-class design team overnight." — June Park, Chief Executive, Solenne.
- Testimonial paragraphs blur while scrolling, matching the services heading treatment.

## §11 News

- Eyebrow "NEWS", heading "Insights and News".
- Four article cards, each with a placeholder image, a category tag, and a title:
  1. "Building Brands That Age Well" — BRAND STRATEGY.
  2. "Crafting Digital Experiences That Feel Human" — UX STRATEGY.
  3. "Designing for Movement and Momentum" — INTERACTION DESIGN.
  4. "Designing With Depth in a Flat World" — CREATIVE DIRECTION.
- A "View All Articles" link follows the grid. The homepage then goes straight to the footer; there is no separate call-to-action section.

## §12 Footer

- Two link columns: WEBSITE (Home, About, Works, Playground, Contact, 404) and SOCIAL (Instagram, LinkedIn, X, Threads) as plain text links pointing at reserved example addresses mid-sentence in the surrounding copy where an address must appear.
- A legal line: "© 2026 Ostrel. All Rights Reserved", a "Terms of Service" link, and a small builder-credit line reading "Made with a visual site builder".
- A giant Ostrel wordmark spans the footer width and slides in on scroll, over the soft blue-to-pink gradient blur at the lower right. The slide timing was not measured; label the chosen values estimates.

## §13 Sub-pages

- About: one H1, the full sentence "Ostrel is an independent creative studio partnering with ambitious companies to define, design, and scale their brands across digital and physical touchpoints." Below it four columns — SERVICES (the five services), PROCESS (Discovery, Definition, Design, Implementation), SELECTED CLIENT INDUSTRIES (Technology, Software as a Service, Healthcare, Luxury and Fashion, Financial Technology, E-commerce, Creative and Media), and RECOGNITION (four awards honourable mentions, three site-of-the-day honours, five featured branding projects, one rising-star honour, two brand-impact awards, all written as fictional claims). The whole page fits one viewport, does not scroll, and has no footer and no team photos.
- Works: H1 "All Works". Six project cards in a three-column grid (Helvion Rebrand, Solenne, Merrick Health, Brask Identity, Kett Commerce, Pell Mobile App), then a "Load More" button revealing two more (Northpay Mobile Wallet, Axbridge Admin Panel) for eight total, after which the button disappears.
- Work detail: H1 is the project name, a discipline tag, a "THE SOLUTION" paragraph, a "TESTIMONY" quote that is distinct from the solution text, a "MORE PROJECTS" row of three cards, and Previous/Next project links.
- Articles: H1 "News and Articles". Six cards first, "Load More" reveals two more ("The Quiet Power of Minimal Interfaces" — UI DESIGN; "The Role of Story in Modern Branding" — BRAND NARRATIVE), eight total, then the button disappears.
- Article detail: H1 is the article title, a category tag, four short sections with H2 subheads, a "Share this article" row (Copy Link, X, Facebook, LinkedIn, WhatsApp), and a "Next Article" link. The Copy Link button must show visible confirmation feedback when used.
- Playground: H1 identical to the homepage H1. A draggable canvas of stacked labelled placeholder tiles (FLOWER, PROJECT NAME, PEACE, MOUNTAIN DOME, AURORA, DEXTEROUS, and a repeated FLOWER tile). Dragging moves the whole canvas, revealing new tiles and partly covering the headline. No footer.
- Contact: H1 "Contact", headline "Let's Build Something Beautiful", line "Tell us about your project, idea or ambition — we usually respond within 24 hours." Blocks for EMAIL (write to hello@ostrel.example for new work, or partners@ostrel.example for partnerships, each placed mid-sentence), PHONE (two fictional numbers in international format), and OFFICES (two fictional street addresses in two different countries, plain text, not linked). A full-height portrait placeholder at the right. There is no contact form anywhere on the site; do not add one.
- 404: a designed page linked from the footer as "404". H1 "404", line "Page is missing", support text "We could not find what you were looking for — or the link may have been moved.", and a "Go back home" button.
- Terms of Service: H1 "Terms of service" with eight numbered sections of genuine fictional studio terms. Write real terms for Ostrel; do not ship template licence text or bracketed placeholders.

## §8A Motion Table

Source labels: CDP rendered means captured live from the running page with the Chrome DevTools Protocol Animation domain; CSS measured means read from the served stylesheet text; live means operated and seen in a browser without a numeric capture; not recorded means the movement exists but no timing was measured. The served CSS contains zero transition declarations, zero animation declarations, and zero keyframes: every timed movement on this site is driven by JavaScript through the Web Animations API, which is why the CDP column carries the numbers. A grep of the served HTML found no duration, easing, stagger, or spring literals; the script bundles were not dissected, so no JS-literal values are claimed.

| # | Element and trigger | Property, from to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Loader counter 000 to 099 on first load, then hero reveal | counter value, overlay opacity 1 to 0 | not recorded | second entrance wave begins near 3500ms after navigation | not recorded | live, with CDP wave timing |
| 2 | Hero headline and hero chrome entrance on load | opacity 0.001 to 1, blur 10px to 0, translateY 10px to 0 | 800ms | delays 200ms to 600ms, 50ms stagger steps | cubic-bezier(0, 0.4, 0.56, 1) | CDP rendered; initial state CSS measured |
| 3 | Post-loader settle wave, hero elements re-entering after the counter | opacity and transform, values not captured | 800ms | delays 3500ms, 3550ms, 3600ms | cubic-bezier(0, 0.4, 0.56, 1) | CDP rendered |
| 4 | Two spring-settle elements after the loader | transform, values not captured | 400ms | delays 3700ms and 3775ms | sampled spring curve, fast attack with a long soft tail, equivalent to a stiff spring with high damping | CDP rendered |
| 5 | Single interface element transition on load | property not captured | 500ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP rendered |
| 6 | Hero carousel auto-rotation, no controls | background image crossfade or swap | interval not recorded; 36.33 percent of pixels changed across about 4.35s | continuous | not recorded | live |
| 7 | Hero pin then release on scroll | position sticky, then normal flow | scroll-linked | none | scroll-driven | live |
| 8 | Work-card image scale and parallax on scroll | transform scale and translateY | scroll-linked, range not recorded | none | scroll-driven | live |
| 9 | Services heading and testimonial text blur while scrolling | filter blur, ghosting mid-scroll, sharp at rest | scroll-linked, radius not recorded | none | scroll-driven | live |
| 10 | Footer giant wordmark slide-in on scroll | transform translateY into place | not recorded | not recorded | not recorded | live |
| 11 | Load More on Works and Articles, six cards to eight, button then removed | card opacity and transform on reveal | not recorded | not recorded | not recorded | live |
| 12 | Playground canvas drag | canvas transform follows pointer, tiles reveal and cover headline | pointer-linked | none | direct manipulation | live |
| 13 | Nav link hover | no visible change observed | none | none | none | live |
| 14 | Article Copy Link button | no visible feedback observed; add a confirmation state in the build | not recorded | none | not recorded | live |

Implementation guidance per row: rows 2 to 5 are Web Animations API calls; reproduce them with element.animate or a motion library with a free equivalent such as the Motion library for JavaScript, GSAP, or plain WAAPI, keeping the exact durations, delays, and cubic-bezier values. Row 4 is a spring: use a spring solver with high damping so the sampled curve matches, or approximate with cubic-bezier(0.16, 1, 0.3, 1) and comment the substitution. Rows 7 to 9 are scroll-linked: use IntersectionObserver plus requestAnimationFrame, or GSAP ScrollTrigger as the free alternative, mapping scroll progress to pin release, image scale, and blur radius. Row 6 needs a timer with crossfade; pause it when the tab is hidden or the hero is off-screen. Row 12 needs pointer events with grab and grabbing cursors and touch support. Reduced-motion fallback for every row: no counter animation, no carousel rotation (show the first image), no pin, no parallax, no blur, instant reveals, and the Playground canvas still draggable because it is user-driven.

## Responsive

- Measured breakpoints in the served CSS: a tablet band from 810px to 1439px, a phone band at 809px and below, and a wide band at 1440px and above.
- In the 390px-wide mobile pass the hero H1 renders at 48px and the page has no horizontal overflow.
- Below 810px: stack the three work cards full-width, collapse the Works grid to one column, stack the footer columns above the giant wordmark, and keep the nav as a compact row or a simple menu button; the observed desktop build has no menu overlay, so any mobile menu is an addition and must be labelled as such in code comments.
- Keep tap targets at least 44px, keep the monospace strips from wrapping mid-token, and let the client wordmark row wrap to two lines rather than shrink below legibility.

## What does not exist

- No prices, fees, shop, cart, or checkout anywhere.
- No contact form; contact is email, phone, and office addresses only.
- No hamburger menu or menu overlay at desktop width.
- No carousel controls, dots, or arrows on the hero.
- No language switcher, theme switcher, search, or account system.
- No team member names or founder portrait on the About page; no footer on About or Playground.
- No separate call-to-action section on the homepage; News flows straight into the footer.
- No CSS transitions, CSS animations, or keyframes in the served stylesheet; all motion is JavaScript-driven.
- No reduced-motion rules in the served CSS; the reduced-motion behaviour in this prompt is a required addition, not an observed feature.

## Build

- Build as a small multi-page site or a single-page app with routes for Home, About, Works, work detail, Articles, article detail, Playground, Contact, 404, and Terms.
- Use semantic landmarks, one H1 per page, labelled placeholder boxes with captions for every image, and fictional copy throughout.
- Implement motion with the Web Animations API or a free motion library, honouring the measured values in the motion table and commenting every estimate.
- Keep the loader counter, hidden post-load overlay, two-wave entrance, pinned hero, scroll blur, Load More reveals, and draggable Playground canvas as first-class behaviours, not decorations.
- No external photography, no real logos, no analytics, and no third-party embeds beyond font loading.

## Verify

- Load the homepage: counter runs 000 to 099, hero reveals, headline resolves from blur, and a second settle wave lands near three and a half seconds.
- Leave the hero untouched for ten seconds: the background image rotates on its own with no controls, headline and chrome unchanged.
- Scroll the full homepage: hero pins then releases, work images parallax, services heading and testimonial text blur mid-scroll and sharpen at rest, footer wordmark slides in.
- Open Works and Articles: six cards first, Load More reveals eight total and the button disappears.
- Drag the Playground canvas: tiles move with the pointer and partly cover the headline.
- Check Contact: no form, email addresses sit mid-sentence on the reserved example domain, two phone numbers, two office addresses.
- Visit the 404 route from the footer link and confirm the designed page with a working home button.
- Resize to 390px wide: hero headline near 48px, no horizontal overflow, all sections stacked and legible.
- Enable reduced motion: no counter, static hero image, no pin, parallax, or blur, instant reveals.
- Confirm no prices, no real brand or person names, and no currency symbols appear anywhere in the build.
