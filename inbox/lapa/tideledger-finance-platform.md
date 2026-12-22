---
title: Tideledger — Finance Infrastructure Landing Page
sourceUrl: https://getanchor.co/
siteType: SaaS
author: tole
tags: fintech, banking-api, landing-page, motion, slider
---

# Tideledger — Finance Infrastructure Landing Page

## Role

You are a senior front-end engineer building a single, polished marketing homepage for Tideledger, a fictional business-to-business finance infrastructure platform. You work from this specification alone. Every brand name, sentence, customer, address, and example in the finished page is invented for Tideledger; nothing is copied from any real company. Media are labelled placeholder boxes, never hotlinked photographs, logos, or screenshots.

## Goal

Build one long scrolling homepage that convinces two audiences at once: product teams who want to launch accounts, payments, cards, credit, and savings features without becoming a bank, and developers who want to see that the API is simple. The page must feel playful but trustworthy: a pale mint canvas, deep green ink, chunky rounded product blocks that tumble in like toys, oversized friendly headlines, a colourful customer-story slider, a dark developer section with a code panel, and a calm, well-organised footer. Motion is a first-class part of the design, not decoration added afterwards: headline lines rise with a three-dimensional tilt, product blocks fall and settle with an elastic bounce, scrolling slides the product suite sideways out of the hero, and story slides choreograph their tag, headline, image, list, and icons in sequence.

## Rules

- One homepage only. Navigation items are visual links to in-page sections or to `https://tideledger.example/...` placeholder routes; do not build sub-pages, dashboards, sign-in flows, or checkout.
- All copy is fictional and written for Tideledger. Customer names are invented sector labels, never real companies. Contact details use `.example` domains only, for example `hello@tideledger.example`.
- No cookie banner, consent bar, privacy pop-up, chat widget, loader screen, spinner, skeleton screen, or progress bar anywhere in the build.
- No real logos, photographs, screenshots, bank marks, card-network marks, or map imagery. Every visual is a labelled placeholder box with a short caption describing what would sit there.
- Use only the seven measured hex colours listed in §1. Every other colour is described in words (white, black, warm grey) and derived by tinting or shading those seven.
- Type is described by character, not by proprietary family name: a geometric humanist sans for display headlines and a neutral grotesque sans for interface text, with a plain monospace for code.
- Respect `prefers-reduced-motion`: when it is set, every entrance, fall, slide, and marquee resolves instantly to its final resting state with no travel, rotation, or looping.
- Keyboard focus must be visible on every link, button, dropdown toggle, slider arrow, and form field. Dropdowns open on hover for pointer users and on focus or click for keyboard and touch users, and close with Escape.
- Do not invent motion timings beyond §8A. Where §8A says "not recorded", use a plain instant state change or the nearest listed transition, and do not add new keyframe animations.

# Replica Specification

## §1 Palette and type

Measured palette, seven hex values maximum, used consistently across the whole page:

- Pale mint wash `#f1f9f6` — the default page background and the lightest panel fill; most sections sit directly on this.
- Deep green ink `#23322d` — headline and body ink on light sections, and the background of the dark developer and footer-adjacent panels.
- Primary green `#045137` — primary buttons, active states, link hover colour, and the strongest green panels.
- Warm sand `#eedabe` — the savings product block, soft highlight panels, and warm card backgrounds.
- Muted purple `#433968` — one customer-story slide background and the credit product accents.
- Burnt orange `#d05f0d` — sparing calls to action, the cards product accent, and small emphatic details; never a large background.
- Pale teal `#cee9df` — secondary panels, icon chips, dropdown hover wash, and quiet dividers on mint.

White cards and white text on dark green are plain white described in words; hairlines are a warm light grey; secondary text is a mid grey-green derived from the deep green ink at reduced opacity. Product blocks each own one colour family: accounts in pale teal, payments in primary green with white text, cards in burnt orange tints, credit in muted purple tints, savings in warm sand. Customer-story slides rotate through purple, green, and blue-grey tinted backgrounds derived from the palette, always with white or deep-green text chosen for contrast.

Typography by character: display headlines use a rounded geometric humanist sans with tight letter-spacing and a line-height near 1.05, set large and confident; section headlines step down through roughly 56px, 48px, 40px, and 32px on desktop. Body and interface text use a neutral grotesque sans at 16px to 18px with a 1.5 line-height; small labels, tags, and footer links sit at 12px to 14px, often uppercase with slight tracking for tags. Code uses a plain monospace at 13px to 14px. Measured text sizes on the page cluster at 12, 14, 15, 16, 18, 20, 24, 30, 40, and 48px, with fluid clamp sizing on the largest headlines. Corner radius is generous and consistent: 8px on small controls, 10px to 16px on cards and panels, 20px to 24px on large blocks and slides, and fully pill-shaped buttons and tags.

## §2 Top navigation

A slim sticky header sits on the pale mint background, roughly 72px tall on desktop, with the Tideledger wordmark at the left as a simple text logotype beside a small rounded-square placeholder mark. The centre holds three dropdown groups — Products, Resources, Company — plus a plain Developers link. Products opens a panel listing Accounts, Payments, Cards, Credit, Savings and Investment, and Financial Tools, each row a short label with a one-line description. Resources lists Blog, Guides, Use Cases, Case Studies, and FAQs. Company lists About Us, Compliance, and Contact Sales. Dropdown panels are white, radius about 16px, with a soft shadow; rows wash pale teal on hover. At the right sit a quiet "Sign in" text link and a pill-shaped primary-green "Get started" button with white text. On mobile the centre links collapse behind a menu button that toggles a full-width panel under the header; the wordmark and menu button remain visible, and the sign-in and get-started actions move inside the opened panel. The header itself fades in as part of the hero entrance described in §8A; after that it stays fixed and opaque enough that content scrolling beneath remains legible.

## §3 Hero

The hero opens on pale mint with generous top padding. A centred headline in two or three lines reads, in fictional copy, "The simplest way to launch financial products." Beneath it a centred paragraph: "Tideledger gives your business the complete infrastructure to build, launch, and grow account, payment, and card products of your own." A single primary pill button, "Get started", sits below the paragraph, with a small muted line under it such as "No banking licence required to begin." Headline and paragraph are split into lines for the entrance animation in §8A: each line starts transparent, shifted down by its own height, and tilted back in three dimensions, then rises into place. The call to action and the header fade in after the paragraph lines. There is no hero photograph; the visual weight comes from the falling product blocks in §4 directly below.

## §4 Falling product blocks and hero scroll sequence

Immediately below the hero text is a wide stage of chunky rounded blocks, like oversized toy bricks in the five product colours, each block roughly 308px wide on desktop and 205px on mobile, labelled Accounts, Payments, Cards, Credit, and Savings and Investment with a small placeholder icon chip. Between and around them sit several empty decorative blocks in quieter tints. On first load, if the page is at the very top, the five labelled blocks fall in from far above the viewport, each arriving rotated by a different large angle and settling upright with an elastic bounce over 3000ms, staggered in quick succession; see §8A for the exact rotations and offsets. As the visitor then scrolls through the stage, a scrubbed timeline plays: the empty blocks slide outward left and right and fade away, the labelled blocks straighten, shrink to a uniform width, and slide off in sequence toward the edges, and a centred line of text fades in behind them announcing the integrated suite. Because this sequence is scrubbed to scroll position, its internal durations are proportions of the scroll journey, not wall-clock milliseconds; §8A records them honestly as such. On reduced-motion or no-JavaScript, the blocks simply rest in a tidy static row or grid with the centred text visible.

## §5 Product suite

Following the hero stage, a section headline states that one integrated suite covers the whole product, with a supporting sentence about having every tool needed in one place. Five large product cards then present the suite; on desktop they slide in from the right in a staggered elastic entrance when the section approaches, each card carrying an icon placeholder, a title, a two-sentence description, and a labelled placeholder image area. Fictional card copy: Accounts — "Open custom deposit, savings, and virtual accounts in minutes through one clean API." Payments — "Move money with fast, fairly priced transfers and bill payments your customers can trust." Cards — "Issue branded physical and virtual debit cards without negotiating with a card programme manager." Credit — "Launch lending with ready-made loan accounts, schedules, and repayment tracking." Savings and Investment — "Offer tailored savings plans and simple investment products for individuals and businesses." Cards are white or softly tinted, radius about 20px, with the product colour used for the icon chip and a thin top accent. On tablet the cards form a two-column grid; on mobile they stack full width, and the entrance travel shortens so nothing overflows horizontally.

## §6 Customer story slider

A section headline introduces the businesses building on the platform, followed by a full-width slider with previous and next arrow buttons at the top right. Each slide is a large rounded panel, radius about 24px, in a rotating tinted background, split into text on one side and a labelled placeholder image on the other. Every slide carries a small uppercase sector tag, a bold headline, a short list of the product capabilities used, and a row of small icon placeholder chips. Invented examples: a software firm running business payments with Accounts and Collections; an expense platform using Accounts, Payouts, Transfers, and Payroll; a digital health wallet using Transfers, Cards, and Savings; an online electronics store using Collections, Payouts, and instalment credit; a bookkeeping service for small firms using business accounts, Collections, Payouts, and onboarding checks. Slides advance only by arrow, swipe, or keyboard — no autoplay. The slide change itself takes 1000ms, and the incoming slide choreographs its tag, headline lines, image, list items, and icon chips as detailed in §8A. Arrows disable or dim at the first and last slide if looping is off; the active slide is announced politely to assistive technology.

## §7 Developer section

A dark deep-green panel with white text carries the headline "Made for developers, by developers." and a paragraph explaining that everything needed to build, embed, and launch is available through one API, plus a "View docs" button linking to `https://docs.tideledger.example/`. Below, a code window placeholder shows a fictional request in monospace: a `curl` call to `https://api.sandbox.tideledger.example/v1/accounts` with an `x-tideledger-key` header shown as a redacted placeholder and a small JSON body naming a deposit account for a fictional business customer. Line numbers run down the left of the code window, and syntax is tinted with palette-derived greens, sand, and pale teal on the dark background. Beside or beneath the code window, a row of small tilted developer-tool chips — Accounts, Payments, Cards, Credit, Exports — lifts and rotates slightly on hover, and hovering or focusing a chip swaps the visible code sample to the matching fictional request. The swap is a class change; its timing is governed by the hover transitions in §8A, and the code text itself does not type or scramble. On mobile the code window scrolls horizontally rather than wrapping, and the chips wrap into two rows.

## §8 Platform benefits and closing call to action

A section headline promises shipping new, compliant products faster, followed by a grid of six benefit cards, three across on desktop, two on tablet, one on mobile. Fictional benefits: Complete solution — every financial feature in one integrated platform; Fully customisable — a flexible modern REST API that adapts to each customer journey; Own your customer relationship — the platform stays behind the scenes while your brand stays in front; Smooth compliance — licensing, bank partnerships, and regulatory reporting handled for you; Build and launch faster — clear documentation, developer tools, and guides that get teams live in weeks; Scalable and secure — infrastructure that grows from first launch to large transaction volumes. Cards are white with hairline borders and radius about 16px; hovering a card deepens its background toward the deep green with white text, or warms it toward sand with a tan border, over the transitions in §8A. Below the grid, a closing call-to-action panel in primary green repeats the invitation in fictional copy — "Start building with Tideledger" — with one sentence about tested, compliant APIs for payments and banking features, and a contrasting pill "Get started" button. A thin marquee strip of invented capability words may run above the footer, translating steadily and looping; it pauses under reduced-motion and never carries essential information.

## §8A Motion Table

Evidence order used here: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Anything not observed is written as "not recorded" and must not be invented. Consent, loader, spinner, skeleton, progress, and zero-duration artifacts were excluded from every count and are not replicated. Rendered capture found genuine started transitions on both viewports: desktop 40 genuine of 43 started (58 raw events), mobile 39 genuine of 46 started (64 raw events), all with `ease` timing; the excluded remainder were zero-duration and consent-element artifacts. The dominant rendered motions are hover transitions of 400ms and 500ms, which match the measured stylesheet, where transition durations cluster at 400ms (most frequent), then 500ms, 300ms, 800ms, 200ms, 600ms, 250ms, 350ms, 100ms, 1000ms, and 1500ms. Script-driven entrances below come from measured script literals; scrubbed timelines have no wall-clock duration and are labelled accordingly.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load, headline enters | Hero headline lines | Fade in, rise one line-height, untilt from a 75-degree backward rotation | 1000ms, delay 1000ms, stagger 100ms per line | expo.out |
| Page load | Hero paragraph lines | Fade in and rise one line-height | 1200ms, delay 1500ms, stagger 150ms per line | expo.out |
| After hero paragraph | Hero call-to-action button | Fade to full opacity | not recorded (timeline offset only) | Positioned 500ms into the paragraph step |
| After hero paragraph | Top navigation bar | Fade to full opacity | 1250ms | Starts with the call-to-action fade |
| Page load at scroll top | Five product blocks | Fall from 120–140vh above, rotating from 50, 70, 60, -80, and -60 degrees to upright | 3000ms each, staggered by about 100–150ms | elastic.out(0.75, 0.45) |
| Scroll through hero stage | Empty decorative blocks | Slide outward to -200% / +200% and fade out | scrubbed, not recorded in ms | power2.out within the scrub |
| Scroll through hero stage | Labelled product blocks | Straighten from small tilts, resize to uniform width, slide off sideways in sequence | scrubbed, not recorded in ms | Timeline proportions only |
| Scroll through hero stage | Centred suite text | Fade in | scrubbed, not recorded in ms | power1.out within the scrub |
| Section approaches | Five product-suite cards | Slide in from 200–500% to the right, fading in, staggered | 1500ms each, offset about 250ms apart | Very soft elastic.out variants |
| Section headline enters | Section headline lines | Fade in, rise, untilt from 75 degrees | 1000ms, stagger 100ms | expo.out, trigger at 75% viewport height |
| Section paragraph enters | Section paragraph lines | Fade in and rise | 1200ms, delay 200ms, stagger 200ms | expo.out |
| Slider arrow / swipe | Whole slide change | Track translates to the next slide | 1000ms | Slider default easing, not recorded further |
| Slide becomes active | Slide tag | Fade in | not recorded | Default duration |
| Slide becomes active | Slide headline lines | Fade in, rise, untilt from 75 degrees | 1000ms, stagger 100ms | expo.out |
| Slide becomes active | Slide placeholder image | Fade in while rising from 100% below | 1250ms | power3.out |
| Slide becomes active | Slide capability list items | Fade in one by one | not recorded, stagger 100ms | autoAlpha fade |
| Slide becomes active | Slide icon chips | Drop in from -150% above, fading in | 1200ms, stagger 150ms | elastic.inOut with very soft parameters |
| Continuous | Capability marquee strip | Translate -100% and loop seamlessly | 20000ms per loop | linear, infinite repeat |
| Scroll | Parallax placeholder images | Drift up or down by 20% of their height | scrubbed, not recorded in ms | linear within the scrub |
| Scroll | Section background image | Background position drifts | scrubbed, not recorded in ms | linear within the scrub |
| Hover / focus | Primary and secondary buttons | Lift upward by about 7px | 500ms rendered; 400–500ms measured | ease |
| Hover / focus | Navigation links | Colour shifts to primary green | 400ms rendered | ease |
| Hover / focus | Dropdown rows | Background washes pale teal | 300–400ms measured | ease |
| Hover / focus | Developer-tool chips | Lift about 8px and rotate to a chip-specific tilt | 500ms rendered | ease |
| Hover / focus | Benefit cards | Background and border warm or deepen, text inverts on the dark variant | 300–500ms measured | ease |
| Hover / focus | Footer and text links | Colour shifts toward primary green | 400ms rendered | ease |
| Click | Mobile menu button | Panel toggles open or closed | not recorded | Plain class toggle |
| Hover / focus | Developer chip code swap | Matching code sample becomes active | not recorded | Class change only |

Measured stylesheet details behind the table: the most common transition is "all 400ms", followed by "transform 500ms"; colour transitions run 300–400ms; opacity transitions run 200–600ms with one 1500ms fade; a small set of controls use a 100ms background-and-colour transition and cubic-bezier curves equivalent to a standard material ease. The only keyframe animation in the measured styles is a generic spin, which belongs to loading artifacts, is excluded from genuine counts, and must not be replicated. Smooth scrolling is eased by a scroll-smoothing library on the original page; replicate the feel with native smooth scrolling only where it does not fight the scrubbed hero sequence, and never hijack the scrollbar.

## Responsive

Measured breakpoints cluster at 1024px, 991px, 768px and 767px, 568px, and 479px, with an extra-large adjustment at 1920px. Apply them as follows. Above 991px: full navigation, five product blocks across the hero stage at about 308px wide, product cards and benefit cards in multi-column rows, slider split into text and image halves. Between 768px and 991px: navigation compresses and then collapses to the menu button, product and benefit cards move to two columns, slider text stacks above its image, and headline sizes step down one notch. At 767px and below: single-column stacking everywhere, product blocks about 205px wide, hero headline centred at a fluid size, slider arrows remain reachable above the slide, code window scrolls horizontally, and footer columns stack with generous spacing. At 479px and below: buttons stretch full width where they sit in cards or the closing panel, tags and list items wrap rather than truncate, and no horizontal scrolling occurs except inside the code window. The falling-block entrance and scrubbed hero sequence must be re-checked at mobile width so blocks never cover the headline or push content sideways; if space is tight, shorten travel distances while keeping the timings in §8A.

## §9 Footer

The footer sits on white or the palest mint with deep-green text, organised in columns. The first column carries the Tideledger wordmark, a one-sentence fictional description, and a newsletter signup: an email field labelled "Email", placeholder text inviting useful updates, and a submit button; success and error messages are plain inline text ("Thank you, your submission has been received." / "Something went wrong while submitting the form.") with no page reload. Link columns follow: Products (Accounts, Payments, Cards, Credit, Savings and Investment, Financial Tools), Company (About us, Licences, Contact us), Resources (Blog, Use Cases, Case Studies, FAQs, Get Help), and Legal (Privacy Policy, Terms of Use, Compliance). All links point to `https://tideledger.example/...` routes. A contact block lists two fictional offices with invented street addresses in invented districts, plus `hello@tideledger.example`. A final small-print paragraph states, in fictional terms, that Tideledger is a financial technology company and not a bank, and that banking services are provided by licensed partner banks. Footer links shift colour on hover over 400ms as recorded in §8A. No social icons are required; if added, they are labelled placeholder squares, never real network marks.

## What does not exist

- No cookie or consent banner, privacy pop-up, chat widget, loader, spinner, skeleton screen, or progress bar.
- No real company name, domain, logo, customer, photograph, screenshot, bank mark, card-network mark, or street address from any existing business.
- No sign-in, dashboard, account opening, payment flow, pricing table, or checkout; every action is a placeholder link or an in-page jump link.
- No autoplay on the customer-story slider, no video, no audio, and no scroll-jacking beyond the scrubbed hero sequence.
- No typing, scrambling, or character-by-character code animation in the developer section.
- No additional pages: blog, guides, documentation, and legal links are placeholder routes only.
- No motion beyond §8A; in particular no invented keyframe loops, bounces, or parallax amounts.

## Build

Build a single static homepage with semantic landmarks: header with navigation, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette colours and derive tints with opacity or colour mixing. Implement line-splitting for animated headlines in a way that keeps the full text readable to assistive technology and restores plain text if scripting fails. Drive entrances, the falling blocks, the scrubbed hero sequence, and the slider choreography with a timeline animation library or the Web Animations API, matching §8A timings exactly; keep scrubbed sequences tied to scroll progress with a smoothing factor so they feel weighty rather than twitchy. The slider needs arrow, swipe, and keyboard support with visible focus and an aria-live announcement of the active slide. Placeholder media are boxes with dashed or tinted fills, a small icon glyph drawn in CSS, and a caption label. Test with scripting disabled: all copy, cards, slides (stacked or horizontally scrollable), code samples, and footer content must remain present and readable, with animated elements resting in their final positions.

## Verify

- Header, hero, falling blocks, product suite, slider, developer section, benefits, closing panel, and footer all appear in order, fully fictional, with `.example` links and email only.
- Only the seven §1 hex values appear in the stylesheet; every other colour is a tint, shade, white, black, or grey derived from them.
- Hero lines, paragraph, call to action, and header animate with the §8A delays, durations, staggers, and easings; product blocks fall over 3000ms with the elastic settle and correct rotations.
- Scrolling the hero stage plays the scrubbed sequence smoothly in both directions without layout jump, horizontal overflow, or content becoming unreachable.
- Slider changes take 1000ms, incoming slide elements choreograph as tabled, arrows and keyboard work, and there is no autoplay.
- Hover and focus states match the rendered 400ms and 500ms transitions; focus is visible everywhere and dropdowns close with Escape.
- At 991px, 767px, and 479px widths the layout matches the Responsive section with no overlap and no horizontal page scroll.
- With `prefers-reduced-motion` set, nothing travels, rotates, loops, or parallaxes; final states are shown immediately.
- No cookie banner, loader, spinner, skeleton, progress bar, real brand, real customer, or hotlinked media appears anywhere.
