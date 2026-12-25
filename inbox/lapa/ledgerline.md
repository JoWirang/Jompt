---
title: Northpay Commerce Platform
sourceUrl: https://www.coda.co/
siteType: Finance
author: agot
tags: payments-platform, webstore, marquee, mega-menu, scroll-reveal
---

# Northpay Commerce Platform

## Role

You are a senior front-end engineer building a marketing homepage for Northpay, a fictional digital-commerce platform that helps publishers of games and digital goods accept payments, run direct webstores, and distribute through consumer storefronts. You write semantic HTML, utility-style CSS with design tokens, and a small amount of JavaScript for menus, reveals, marquees, and carousels. The design language is warm off-white paper, charcoal ink, heavy grotesque headlines, monospace micro-labels, and one saturated accent colour per product area.

## Goal

Build a long, confident homepage: a sticky header with a full mega-menu, a centred hero with a two-line heavy headline, a row of publisher logo placeholders, an autoplaying product video panel, a three-product highlight stack, a benefits grid, a metrics band, an awards row, a press carousel, and a pre-footer call to action above a dense footer. Motion is restrained and systematic: 500ms fade-and-rise reveals as blocks enter, 150ms to 300ms hover transitions, a logo marquee, and a choreographed mega-menu that drops in with staggered items.

Important honesty note for the builder: this specification was assembled from served HTML, CSS, and JavaScript plus a headless rendered-motion capture at 1920 by 1000 and a mobile pass. No live visual browser session was available while writing it, so exact photography and some hover states could not be eyeballed directly. The motion table labels every value as CDP rendered, CSS measured, or JS measured so you can see what was observed and what was read from code. Use labelled placeholders for every logo, photograph, illustration, and video.

## Rules

- Use only fictional Northpay copy written in this prompt. Never use a real company, publisher, product, person, place, award body, or price anywhere in the build.
- Every logo, image, illustration, and video is a labelled placeholder box with visible placeholder text and a dashed outline. Do not hotlink external media.
- No currency symbols and no currency codes anywhere. Write quantities in words or as plain counts with plus signs.
- Links use the reserved example domain with a path, for example https://northpay.example/products, and never end a sentence with that address.
- The mega-menu must work with mouse hover, keyboard focus, and touch, must close on Escape, and must never trap focus.
- Respect reduced-motion preferences: reveals become instant final states, the marquee stops, carousels stop auto-advancing, and the video placeholder shows a static labelled panel.
- Keep the page self-contained with no required build step, although a bundler is acceptable if the output is equivalent.

# Replica Specification

## §1 Palette and type

Palette, measured from served design tokens. The tokens store red-green-blue triplets; the hex equivalents below are exact conversions. Use these hex values:

- Paper off-white: #f8f9eb, the page background tint.
- Slight white: #fcfcfc and pure white #ffffff for cards and panels.
- Charcoal ink: #202020 for headlines and primary text; pure black #000000 for the darkest surfaces.
- Grey scale: #edeee1 for pale fills, #c0c2a9 for borders and muted marks, #7c7d76 for mid grey text, #5a5a4f for secondary body text, #f3f3f3 for light panel fills.
- Purple family: #d3beff, #a47aff, #671fff, #2d0078 from pale to deep.
- Blue family: #b0f4ff, #4eaaff, #002eff, #041668.
- Green family: #aafdc0, #1bc97a, #007c44, #003d21.
- Pink family: #ffc0e6, #fe77c7, #d62c92, #3f0929.
- Yellow family: #fff293, #f6df5a, #efce0a, #945e0c.
- Orange family: #ffbcad, #f68068, #ed4521, #721b08.

Each product area owns one family: payments use purple, the webstore uses blue, distribution uses green, and rewards use pink, with yellow and orange reserved for highlights and warnings. Dark sections invert to charcoal or deep family shades with off-white text.

Type system, measured from font-face declarations. Two families:

- Heavy grotesque for headlines and body: weight 800 for display, weight 500 for medium text, with a heavy italic for emphasis. A free alternative with similar weight and tight spacing is Archivo Expanded or Inter Tight at weight 800; self-host whichever you choose.
- Monospace for micro-labels, navigation eyebrows, and metric captions: weight 400. A free alternative is JetBrains Mono.

Type scale, measured: the hero headline renders at 76.8px with line-height 76.8px at a 1920px viewport, weight 800, letter-spacing -0.01em, colour charcoal #202020. The largest title style is 72px with line-height 64.8px, uppercase, weight 800, scaling fluidly through calc(7vw + 28px) and calc(5.6vw + 44.8px) steps up to 134.4px with line-height 120.96px on very wide screens. A large body style is 22.5px, weight 800, line-height 26.325px, scaling through calc(1.875vw + 7.5px) and calc(1.5vw + 12px) up to 36px with line-height 40.68px. A smaller heading style is 32px, weight 800, line-height 32px. Body text sits in grey #5a5a4f on off-white, centred in the hero and left-aligned in cards.

Layout tokens, measured: a twelve-column grid with 16px gutters and 16px page margins on small screens, widening margins on desktop. Spacing steps run 0px, 2px, 4px, 8px, 12px, 16px, 20px, and 24px before larger section gaps. Breakpoints, measured from media queries: 600px, 800px, 1200px, 1600px, and 2000px min-width steps, with 800px as the main mobile-to-desktop switch. Corner radii are generous: medium radius on cards, larger radius on product panels, pill radius on buttons.

## §2 Header and mega-menu

A sticky header spans the top: logo placeholder at the left, primary navigation in the centre, and actions at the right. Navigation groups are Products, Solutions, Resources, Company, and Pricing, plus a language selector showing "en", a "Login" link, and a pill "Get started" button in charcoal with off-white text. Each group opens a mega-menu panel.

The Products panel lists five fictional offerings with one-line descriptions: "Northpay Payments" with "Unlock global payment coverage", "Northpay Links" with "Link out of app seamlessly", "Northpay Webstore" with "Build your webstore instantly", "Northpay Distribution" with "Scale globally with full control", "Northpay Storefronts" with "Instant global distribution", and "Giftbridge" with "Business digital rewards platform". The Solutions panel groups industries such as mobile and online gaming, creator economy, digital entertainment, online learning, digital utilities, and dating, plus use cases such as agentic commerce and merchant of record. Resources lists technical documentation, reports, case studies, payment guides, and market guides. Company lists about, events, press, careers, and contact. Each panel includes one featured card with a labelled media placeholder and a short headline.

Menu items carry a small arrow or icon that grows on hover: the icon container width animates from zero to 1.2em at desktop widths while the row background fills with pale grey #edeee1. The panel itself drops in with the choreography in the motion table: background layer slides down, items fade and rise with a 30ms stagger, and the featured card follows. On mobile the header collapses to logo, "Get started", and a menu button opening a full-screen list with expandable groups and a back control per group.

## §3 Hero

The hero is a centred column with generous vertical rhythm: a small row of inline icons, the headline, a paragraph, two buttons, a publisher logo row, and a media panel. The headline reads "Digital commerce solutions for global growth" over two lines on desktop, breaking into three lines on mobile. The paragraph reads: "Everything you need to sell and scale digital goods globally. Global payments, merchant of record, and smart webstores, consumer storefronts, and rewards for gaming and beyond." Buttons are "Contact sales" as a filled charcoal pill and "Get started" as an outlined pill. Above the headline a small eyebrow line reads "Get started" beside the language mark, matching the served structure where the hero repeats the primary action.

Below the buttons, a caption reads "Trusted by leading publishers and brands worldwide" above a row of eight publisher logo placeholders, each a labelled box of equal height. The hero media panel is a wide rounded rectangle containing an autoplaying, muted, looping, inline video placeholder with object-fit contain, labelled "Product film placeholder", with a caption line for visitors whose browser cannot play video. The whole hero block, headline, paragraph, buttons, logos, and media each reveal with the standard 500ms fade-and-rise on load, captured in rendered motion.

## §4 Product highlight stack

A section headed "Explore Northpay Products" with the line "Purpose-built for digital goods. Proven infrastructure for global revenue growth." and a paragraph about reaching hundreds of millions of consumers through a portfolio of storefront platforms, naming only fictional storefronts. Three large product cards stack with sticky offset as the visitor scrolls, each card a full-width rounded panel in its family colour with a media placeholder, an eyebrow, a headline, copy, and a link.

Card one, purple, eyebrow "NORTHPAY PAYMENTS", copy: "Accept the overwhelming majority of the ways the world prefers to pay, across dozens of markets, with a single integration. Turn in-app engagement into direct payments and direct webstore purchases with seamless link-out experiences." Card two, blue, eyebrow "NORTHPAY WEBSTORE", copy: "Launch a branded direct webstore with everything you need to sell, engage, and grow." Card three, green, eyebrow "NORTHPAY DISTRIBUTION", copy: "Extend your reach through a global distribution network and unlock new sales channels for your digital products." Each card also carries a small marquee strip of payment-method or channel logo placeholders along its base, moving continuously, pausing on hover.

## §5 Benefits grid

A section headed "Why Northpay" presents six benefit cards in a grid, two columns on tablet and three on desktop, each with a numbered monospace eyebrow, a heading, and two sentences. The six fictional benefits are: "Proven over time", about a decade spent maximising growth for leading publishers; "Complete solutions", about dozens of strategic markets across six continents and a wide range of local and global payment methods; "Trusted and transparent", about near-perfect uptime and transparent commercials; "Built for global expansion", about merchant-of-record expertise, local marketing, and support in many languages; "Optimize and customize", about refining the experience to match brand, interface, and integration needs; and "Launch fast", about one simple integration unlocking a large global paying audience. Cards lift slightly and deepen their shadow on hover over 300ms.

## §6 Metrics band

A dark charcoal band headed "Built to operate at scale" shows four metrics in a row, each a huge heavy-grotesque number over a monospace caption: "2B+" processed transactions, "300+" publishers served, "600+" brands represented, and "55m+" active users in a recent year. Numbers count up when the band enters the viewport, over 1200ms with an ease-out curve, and settle exactly on the stated values; under reduced motion they appear at final value immediately. These figures are fictional display copy for the replica and must not be presented as audited claims anywhere else in the build.

## §7 Awards and press

An awards row headed "Awards and recognition" shows four award cards, each with a fictional award name, a fictional publication, a year, and a "Learn more" link. Invent neutral names such as "NextGen Tech Thirty", "Fastest Growing Companies", "Fintech Innovators", and "Top Fintech Companies", attributed to fictional publications, never real ones. Below, a press section headed "Explore more from Northpay" is a horizontal carousel of article cards with labelled media placeholders and headlines about resale programmes, direct linkouts, and distribution partnerships, written generically. The carousel supports drag, arrow buttons, and keyboard navigation, advances one card at a time, and does not auto-advance under reduced motion. A featured-press strip of publication logo placeholders sits above the pre-footer.

## §8 Pre-footer and footer

The pre-footer is a centred block reading "Ready to grow? We are ready to go" with a single "Get started" pill button, on a pale grey #edeee1 panel with large radius. The footer is dense and multi-column on charcoal or off-white: Products, Solutions, Resources, and Company columns repeating the header link lists, a contact column headed "How can we help?" with a "Contact us" link, and a legal row with fictional company name, year, and links to privacy and terms placeholders. Footer links use the 200ms colour transition and an underline offset animation on hover.

## §8A Motion Table

Sources are labelled honestly. "CDP rendered" means recorded by a headless browser animation inspector during capture at 1920 by 1000 while loading and scrolling. "CSS measured" means read from the served stylesheet, including utility classes. "JS measured" means read from served JavaScript literals; the mega-menu and split-text states were read from code because a click-driven capture variant navigated away, so their timing is measured data rather than observed playback. The capture recorded twenty-two animation events in total: sixteen genuine reveal and hover transitions plus six marquee scroll animations. Consent, loader, spinner, and skeleton artefacts were excluded; none were counted.

Global rules for every row unless stated otherwise: library is GSAP core for menu and split-text choreography, free, with a free alternative of the Web Animations API; CSS transitions need no library. Reduced-motion fallback is instant final state, no marquee movement, no counting, and no carousel auto-advance. Scroll behaviour is reveal-on-enter for section blocks and none for hover states.

Row 1, hero block reveal. Trigger: page load. Element and property: hero container, opacity 0 to 1 and transform translateY from a small offset and scale below 1 to translateY 0 and scale 1. Duration 500ms, delay 0ms, no stagger. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, two events, one per property. The inline style on the block also sets transition-duration 500ms, confirming the value in served markup.

Row 2, hero title reveal. Trigger: page load. Element and property: hero title wrapper, opacity and transform as row 1. Duration 500ms, delay 0ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, two events.

Row 3, hero paragraph reveal. Trigger: page load. Element and property: paragraph block, opacity and transform. Duration 500ms, delay 0ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, two events.

Row 4, publisher logos reveal. Trigger: page load. Element and property: logo row container, opacity and transform. Duration 500ms, delay 0ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, two events.

Row 5, hero buttons reveal. Trigger: page load. Element and property: inline buttons row, opacity and transform. Duration 500ms, delay 0ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, two events.

Row 6, hero media reveal. Trigger: page load. Element and property: inline media panel, opacity and transform. Duration 500ms, delay 0ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, two events.

Row 7, featured card opacity. Trigger: mega-menu open and featured card state change. Element and property: featured card in the menu panel, opacity. Duration 150ms, delay 0ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CDP rendered, four events across panel states.

Row 8, logo marquee. Trigger: continuous after load. Element and property: marquee track, transform translateX looping, named scroll animation, linear easing, infinite iterations. The inspector reported duration 0ms for these events, which is a reporting artefact of a variable-driven duration, so treat the loop period as a build value: one full loop in 30000ms, linear, pausing on hover. Source: CDP rendered for existence and linearity, six events; period is a stated build choice. The marquee auto-fills its track so the loop has no gap, and on mobile a separate full-width marquee instance renders.

Row 9, utility transition system. Trigger: hover, focus, and state classes throughout the page. Element and property: all properties, or colour family, or transform, or opacity, depending on utility. Durations measured: 150ms default eight times, 300ms eight times, plus 100ms, 200ms, 500ms, and 700ms once each; duration utilities at 200ms, 300ms, and 500ms are used heavily in markup, with 200ms and 300ms the most common. Easing cubic-bezier(0.4, 0, 0.2, 1) twelve times, and cubic-bezier(0, 0, 0.2, 1) for ease-out once. Source: CSS measured.

Row 10, menu icon growth. Trigger: hover on a menu item at desktop widths. Element and property: icon container width from 0 to 1.2em, row background to pale grey #edeee1. Duration 300ms. Easing cubic-bezier(0.4, 0, 0.2, 1). Source: CSS measured classes plus row 9 timing.

Row 11, mega-menu open choreography. Trigger: hover or focus on a navigation group. Element and property: panel and inner wrapper opacity 0 to 1 over 500ms ease power2 out; background layer translateY -100 percent to 0 over 500ms ease power2 in-out; menu items opacity 0 to 1 and translateY -35 percent to 0 over 350ms, stagger 30ms, delay 200ms, ease power2 out; featured card opacity 0 to 1 and translateY -10 percent to 0 over 350ms, delay 400ms, ease power2 out. Source: JS measured literals. Library GSAP; free alternative Web Animations API with the same values, mapping power2 out to cubic-bezier(0.25, 0.46, 0.45, 0.94) if needed.

Row 12, mega-menu close choreography. Trigger: pointer leave, focus leave, or Escape. Element and property: panel opacity to 0 over 350ms with delay 350ms; inner wrapper opacity to 0 over 500ms; background layer translateY to -100 percent over 500ms power2 in-out; featured card opacity to 0 over 350ms; items opacity to 0 over 500ms. All ease power2 out except the background layer. Source: JS measured literals.

Row 13, split-text headline swap. Trigger: headline word rotation in animated headings. Element and property: incoming split items opacity 0 to 1 and translateY 20px to 0 over 300ms, stagger 100ms, ease power3 out; replaced items opacity 0 to 1, width 0 to 0.9em, translateX -20px to 0 over 300ms, stagger 200ms, ease power3 out, sequenced after the first group. Source: JS measured literals.

Row 14, content image visibility. Trigger: image block entering. Element and property: visibility keyframes holding hidden until 99 percent then visible, duration 400ms; fade-in keyframes opacity 0 to 1 over 500ms ease-in-out; turn-on-visibility opacity over 250ms, 350ms, and 400ms variants with fill both or forwards; turn-off-visibility opacity 1 to 0 with visibility held until 99 percent, over 250ms, 350ms, and 400ms. Source: CSS measured keyframes. These belong to media and lightbox states; apply the fade-in to placeholder panels entering the viewport.

Row 15, lightbox zoom. Trigger: opening a media lightbox, if you implement one for press imagery. Element and property: transform from a translated, scaled thumbnail position to translate(-50 percent, -50 percent) scale(1), duration 400ms; closing reverses over 400ms. Source: CSS measured keyframes. Optional state; if omitted, note it in the build rather than inventing a different zoom.

Row 16, progress and width transitions. Trigger: carousel progress and expanding rows. Element and property: width 300ms ease-out paired with transform 800ms delayed 800ms in one measured rule; width 2000ms ease-out in another; transform 300ms; opacity 200ms ease. Source: CSS measured. Apply the 2000ms width ease-out to the carousel progress bar and the 300ms transform to card hover lift.

Row 17, metrics count-up. Trigger: metrics band entering the viewport. Element and property: numeric text from zero to final value. Duration 1200ms as a build value, ease-out, no stagger beyond a 100ms offset per metric. Source: build choice, because counting runs in script and produced no CSS event in capture; label it as such in code comments.

Row 18, product card stack. Trigger: scroll. Element and property: sticky cards scale down slightly and dim as the next card covers them. Duration: scroll-linked, no fixed milliseconds; keep scale change under four percent. Source: layout pattern from served structure; reduced-motion fallback is a plain stacked list with no scaling.

## Responsive

Below 800px the header collapses to logo, action button, and menu button; the hero headline breaks into three lines at 32px as captured on the mobile pass; logo placeholders wrap two per row; product cards stack full width; benefits become one column; metrics become two by two; and the footer columns accordion. Between 800px and 1200px the mega-menu still opens but featured cards shrink, benefits run two columns, and the hero headline uses the fluid calc steps. At 1200px, 1600px, and 2000px the title and body scales step up through the measured calc formulas, page margins widen, and the twelve-column grid gutters stay at 16px. The mobile capture reported a layout width wider than the device width, suggesting a minimum layout width in the served page; do not reproduce that quirk. Build truly fluid at 390px with no horizontal overflow, and treat the captured 32px mobile headline as the size reference.

## What does not exist

There is no pricing table with amounts, no checkout, no account dashboard, no search, no blog index, and no live chat in this build. There are no real publisher logos, no real award bodies, no real press articles, and no real product screenshots; all are labelled placeholders or fictional copy. There is no cookie-consent design in the identity layer, even though a consent tool may load on the reference page; if consent is required, use a plain accessible banner that does not borrow the brand motion. Do not add sections the specification does not name.

## Build

Build one page with semantic landmarks: header with navigation, main with hero, products, benefits, metrics, awards, press, and pre-footer sections, and a footer. Use CSS custom properties for the section 1 palette and spacing, utility-style classes for layout, and component classes for the mega-menu, marquee, and cards. Reveals use an intersection observer adding a visible class that transitions opacity and transform over 500ms with cubic-bezier(0.4, 0, 0.2, 1), matching rows 1 to 6. The mega-menu and split-text use GSAP core from a public CDN or a local copy; the free alternative is the Web Animations API with identical millisecond values. The marquee duplicates its track for a seamless loop and pauses on hover and under reduced motion. The carousel uses scroll-snap with arrow buttons and keyboard support. All copy is fictional, all media are labelled placeholders, and no external assets are hotlinked.

## Verify

Check each item before calling the build done. One: hero blocks reveal at 500ms with cubic-bezier(0.4, 0, 0.2, 1) and the headline measures about 76.8px at 1920px width and 32px on mobile. Two: the mega-menu opens with the 500ms background drop, 350ms items at 30ms stagger and 200ms delay, and the featured card at 400ms delay, and closes on Escape. Three: menu item icons grow to 1.2em and rows fill pale grey #edeee1 on hover. Four: the marquee loops seamlessly, pauses on hover, and stops under reduced motion. Five: product cards stack on scroll, benefits lift over 300ms, and metrics count to their final values once. Six: at 390px width there is no horizontal overflow and the header collapses correctly. Seven: palette hex values match section 1 exactly, including off-white #f8f9eb and charcoal #202020. Eight: no real brand, publisher, person, place, price, currency symbol, or external media appears anywhere, and every placeholder is labelled.
