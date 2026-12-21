---
title: Northplain Studio
sourceUrl: https://simplestudio.is
siteType: Agency & Studio
author: tole
tags: product-design-studio, huge-grotesque-type, black-and-white, services-accordion, values-marquee
---

# Northplain Studio

## Role

You are a front-end developer building a one-page site for Northplain Studio, a fictional product design studio working between two invented cities, Valderra and Port Alba. The page is a single scrolling document with no second page: a minimal near-black header, a full-screen menu overlay reached from a centred two-line menu icon, a near-black hero with four enormous white headline lines, a services section of five expandable rows, a featured-work section of five large project cards, a people-and-culture section with founder portraits, a manifesto and two counter-scrolling photo tracks, a clients-and-partners section holding a seven-card collaboration slider, a values marquee of six very large words on two counter-scrolling tracks, and a near-black footer with a large contact call to action. Menu items are in-page anchors to the services, work, people, clients and contact sections; nothing leads off the page except the fictional contact and social addresses ending in .example. Add nothing beyond this specification: no pricing table, no blog, no newsletter form, no awards strip, no FAQ, and no chat widget.

## Goal

One self-contained page that feels like a confident studio poster stretched into a website: a strict black-and-white system warmed by tan, antique-white and linen accents, grotesque type set at poster scale, and a light high-contrast serif reserved for the large display word in each section heading. Saturated colour appears only inside the project-card imagery, which is carried here by labelled placeholder panels because no real photography, portrait, logo or video is embedded. Motion is exact only where it was measured: the values marquee and the manifesto photo tracks drift continuously in opposite directions, the collaboration slider carries a measured slide speed, and footer links shift colour on hover at a measured duration. Reveals, menu opening and row expansion whose timing was not recorded rest in their final readable state or change state plainly, with no invented timing.

## Rules

- Use only the fictional studio name, founder name, project names, partner names, cities and copy written in this prompt. No real brand, person, client or place is named anywhere in the build.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, focus rings and placeholder fills. Colour inside placeholder imagery is described in words on the label and suggested only by mixing the measured colours at partial opacity.
- Motion must follow the measured values in the motion table, in this order of trust: rendered capture first, then measured stylesheet values, then script literals, then plain observation. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly; never invent a timing for the hero reveal, the menu opening, the service-row expansion, or any automatic slider advance.
- Respect reduced-motion preferences: when reduced motion is requested, stop both marquee tracks and both photo tracks, show the collaboration cards as a static row, and present every reveal already settled.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@northplain-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: banking app screens fanned across a linen desk".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- There is no form anywhere on the page, no sign-in, and nothing to submit; the only conversion path is the email link in the footer.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black #0d0d0d: the header, hero, menu overlay and footer ground, and the darkest text on white sections.
- White #fff: the main section ground and the hero lettering.
- Warm tan #ccbaa9: footer link resting colour and quiet accent rules on dark ground.
- Antique white #e8dacc: footer link hover colour and soft highlights on dark ground.
- Pale linen #eee9e4: card surfaces, tag chips and placeholder panel fields on white.
- Muted mid-grey #595959: secondary text, captions and capability tags on white.
- Soft black #1f1f1f: raised panels and hairline divisions on the near-black ground.

Project-card photography is the only source of saturated colour on the reference page; here each card is a linen or soft-black placeholder panel whose label describes the photograph in words, and no additional hue is introduced to paint it.

Typography by character only, never by name. Two voices alternate through the page. The first is a bold grotesque sans-serif used at very large sizes: hero headline lines at about 7.5rem with line height 1, values marquee words at about 8.5rem uppercase with slight letter spacing, the footer title at about 5rem, and the same grotesque at reading sizes for body copy, row titles, labels and tags. The second is a light, high-contrast serif at weight around 300, used only for the large display word inside section headings at about 7.5rem, so each heading pairs a grotesque word with an oversized, delicate serif word and the contrast itself becomes the decoration. Small labels and capability tags are plain sans-serif, calmly tracked, never bold. Corners are essentially square: cards, panels and rows have no rounding worth naming, and tag chips are simple flat rectangles or plain text separated by hairlines. Scrollbars are hidden in the reference styling; keep the page scrollable by wheel, touch and keyboard regardless.

## Header and menu overlay

A minimal near-black header spans the top of the page. At the left sits the wordmark "Northplain" in white grotesque; at the exact centre sits a two-line menu icon, two short white horizontal strokes; at the right sits a plain "Contact" link in white. Nothing else stands in the header: no tagline, no social icons, no search field, no language switcher.

Activating the centred icon replaces the view with a full-screen near-black menu overlay listing five numbered anchor links, each with a small thumbnail image beside it: "01 Services", "02 Our work", "03 People", "04 Clients" and "05 Contact", set large in white grotesque with the two-digit numbers small and muted. Each thumbnail is a labelled placeholder panel, for example "Placeholder: studio wall covered in printed interface sketches". The overlay is a destination picker, not a sitemap: five entries only, no sub-menus, no footer inside it, and a plain close control returns to the page. The opening motion was observed as a full-screen takeover but its duration was not recorded, so the overlay appears and disappears plainly with no invented timing; in a static rendering it may be shown as a black panel directly under the header so its contents remain readable.

## Hero

The hero is a near-black field carrying four huge white uppercase grotesque lines, stacked with tight leading at about 7.5rem, reading:

"WE BUILD"
"CALM, CLEAR"
"DIGITAL"
"PRODUCTS"

The final word stands alone on its own line, so the statement lands in four beats. Below the headline, a short positioning paragraph in white reading-size grotesque states that Northplain designs digital products for companies in many countries and stays with them while those products grow, sitting beside a small embedded-media frame. In the reference that frame is a muted looping background video; here it is a static soft-black placeholder panel labelled "Placeholder: muted looping studio film, hands sketching wireframes beside a window". No video, iframe or audio is carried. The headline lines were observed revealing upward on load, but no duration was recorded for that reveal, so the lines rest in their final position from the first paint. The hero contains no button, no scroll indicator, no client logos and no statistics row; the type and the small film frame are the whole composition.

## Services

The services section opens on white with a heading pairing a grotesque word with a large light serif word: "Our" in grotesque followed by "services" in the oversized serif, the two baselines playing against each other. Beneath it, five expandable rows stand in this order, each row a hairline-divided band with a large grotesque title, a short paragraph and a row of capability tags when open:

1. "Product Design" — end-to-end design of web and mobile products, from first flows to a maintained design system. Tags: "UX research", "Interface design", "Design systems", "Prototyping".
2. "Design Strategy" — deciding what to build before drawing it, through audits, roadmaps and measurable design goals. Tags: "Product audits", "Roadmapping", "Design ops", "Workshops".
3. "Consulting" — senior designers embedded with an in-house team to raise quality and unblock delivery. Tags: "Team coaching", "Design reviews", "Hiring support".
4. "Branding" — identities that survive contact with product surfaces, from naming to motion principles. Tags: "Naming", "Visual identity", "Art direction", "Brand guidelines".
5. "Development" — front-end builds that keep the design intact, with performance budgets agreed up front. Tags: "Front-end", "Creative development", "Accessibility", "Performance".

Rows expand on click in the reference; the expansion timing was not recorded, so rows open and close plainly, and in a static rendering all five stand expanded so every paragraph and tag remains readable. Arrow icons at the row ends are small labelled placeholders or plain drawn strokes in near-black; they carry no extra colour.

## Featured work

The featured-work section follows on white, headed "Featured" in grotesque with "work" in the large light serif, and a quiet "View more" link near the heading that leads nowhere beyond an in-page anchor. Five large project cards stand in a single column rhythm, each card a wide placeholder photograph panel with the project name in large grotesque beneath or overlaid, plus its capability tags in muted grey:

1. "Ledgerly" — tags "Product Design", "Design System". Placeholder: "Placeholder: banking app screens fanned across a linen desk".
2. "Northroute" — tags "Branding", "Web Design". Placeholder: "Placeholder: route-planning dashboard glowing on a dark monitor".
3. "Fernhouse" — tags "E-commerce", "Art Direction". Placeholder: "Placeholder: plant shop storefront photographed in morning light".
4. "Pulseband" — tags "Mobile App", "UX Research". Placeholder: "Placeholder: fitness wearable beside a phone showing training rings".
5. "Alder Legal" — tags "Web Design", "Development". Placeholder: "Placeholder: law firm site on a tablet against a stone wall".

The cards are presentation only: no card opens a case-study page in this build, no filter bar stands above them, and no metrics, awards or testimonial quotes are attached to any project.

## People and culture

The people section, headed "People" in grotesque with "& Culture" in the large light serif, introduces the founder by name and role: "Mara Voss — Founder & Creative Director", beside two portrait placeholder panels labelled "Placeholder: founder portrait against a plain studio wall" and "Placeholder: founder reviewing printed screens with the team". A short paragraph states that the studio was founded in 2020 on a premise of transparency and close collaboration, working as one team with each client rather than handing work over a wall. A three-line manifesto statement in large grotesque reads, in paraphrase, that the studio is being built between Valderra and Port Alba, taking the inland city's patience and the coastal city's appetite for shipping. Behind and around the manifesto text, two horizontal photo tracks drift in opposite directions, each track a repeating set of ten small placeholder photographs — studio desks, whiteboard sessions, harbour walks, printed proofs — duplicated so the loop is seamless. The tracks are atmosphere, not a gallery: they carry no captions, no controls and no links, and the manifesto text stays legible above them.

## Clients and partners

The clients section is headed "Clients" in grotesque with "& Partners" in the large light serif. It holds a collaboration slider of seven cards; each card carries a partner name as a plain wordmark in grotesque, a one-or-two-line summary of the work, and nothing else — no star ratings, no quote marks, no portrait avatars. The seven fictional partners and summaries:

1. "Ledgerly" — a two-year product partnership rebuilding everyday banking for first-time savers.
2. "Northroute" — identity and web platform for a freight-routing company entering new markets.
3. "Fernhouse" — storefront and packaging direction for a houseplant retailer growing online.
4. "Pulseband" — companion app design for a wearable that coaches recovery, not just effort.
5. "Alder Legal" — a calmer public site and client portal for a mid-sized law practice.
6. "Cinder Coffee" — subscription flows and a loyalty programme for a roastery chain.
7. "Harbour Health" — appointment booking redesigned with clinic staff in the room.

The slider moves between cards by drag or scroll at a measured slide speed; it does not auto-advance on any recorded timing, and in a static rendering the seven cards stand as a plain row or wrapped grid on linen surfaces so every summary remains readable.

## Values marquee

Between the clients section and the footer runs a values marquee: six very large words, each followed by a small icon placeholder, repeated along two horizontal tracks that drift in opposite directions. The words mix cases exactly as a rhythm: "CANDOUR", "PURPOSE", "patience", "curiosity", "COLLABORATION" and "craft" — uppercase words in bold grotesque, lowercase words in the light serif at the same enormous scale, about 8.5rem with slight letter spacing. The marquee is decoration and declaration at once; the words are not links, carry no definitions, and pause for nobody except a reduced-motion preference, under which both tracks rest still with all six words readable.

## Footer

The footer returns to near-black. A large contact heading in grotesque at about 5rem reads "Start a project." followed by a short invitation line saying the studio replies within two working days and takes on a small number of new products each season. The email address hello@northplain-studio.example stands large enough to tap, in warm tan at rest shifting to antique white on hover. Below, two location lines read "Based in Valderra" and "Based in Port Alba" in muted white. A "Follow us" label introduces four social links — "Portfolio", "Professional network", "Photo feed" and "Short posts" — each pointing to an address ending in .example and sharing the same tan-to-antique-white hover shift. The closing line is a plain copyright notice: "© 2026 Northplain Studio. All rights reserved." There is no footer navigation column, no address block, no map, no newsletter field and no legal link row beyond the copyright line.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals, then plain observation. Honest capture status: a rendered animation capture completed at desktop 1440x900 and mobile 390x844 with no capture errors, recording 10 started animations on desktop and 14 on mobile; the running-animation snapshots held the same four infinite tracks after load, after scrolling and at the end in both viewports. That capture confirms the two counter-scrolling track pairs and the footer colour transition below at exactly the durations and easings listed. It did not start any hero reveal, menu opening, service-row expansion, manifesto scrub or slider movement — its click pass found no non-anchor buttons to exercise — so those timings remain not recorded, and the slider speeds remain measured script literals rather than rendered timings. Anything marked not recorded must stay in its final readable state or change state plainly; do not invent a value for it. The capture also started a rotating circular stroke (2000 ms, linear, 250 ms delay) and a dashing circular stroke (1500 ms, ease-in-out, 250 ms delay) on an unlabelled circle element in both viewports, later cancelled; no corresponding visible element is identified in this specification, so no spinner or preloader is built.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Values marquee tracks | Two tracks drift horizontally in opposite directions, looping seamlessly | 20000 ms | linear |
| Load | Manifesto photo tracks | Two photo tracks drift horizontally in opposite directions behind the manifesto text, looping seamlessly | 40000 ms | linear |
| Drag or scroll | Client collaboration slider | Slides between the seven collaboration cards | 600 ms | not recorded |
| Slider rewind | Client collaboration slider | Returns from the last card to the first | 400 ms | not recorded |
| Hover | Footer link wrappers | Link colour shifts from warm tan to antique white | 200 ms | ease |
| Load | Hero headline lines | Lines reveal upward into place | not recorded | not recorded |
| Click | Menu overlay | Full-screen near-black overlay replaces the view | not recorded | not recorded |
| Click | Service list rows | Row expands to show paragraph and capability tags | not recorded | not recorded |
| Scroll | Manifesto lines | A line-mask width scrub passes over the manifesto text | not recorded | not recorded |

No automatic slider advance, no hero loop, no cursor follower, no parallax rate and no page-transition timing was recorded; none is built. The marquee and photo-track drifts are infinite and linear; every other measured value above is a single pass.

## Responsive

Measured breakpoints stand at 991 px, 767 px and 479 px, with one min-width 768 px rule. Below 991 px the hero headline lines step down from about 7.5rem to about 6rem, the values marquee words from about 8.5rem to about 6.5rem, and multi-column rows — the hero paragraph beside its film frame, the founder portraits beside the manifesto, the footer location lines — stack into a single column. The header keeps its three-part arrangement at every width: wordmark left, menu icon centred, contact link right. Service rows, project cards and collaboration cards remain full-width bands whose text wraps rather than shrinks below reading size, and the marquee tracks keep drifting at the same measured duration with the smaller word size. Small-screen behaviour follows these measured breakpoint rules; the rendered mobile capture at 390x844 confirmed the same four infinite tracks at the same durations and the same footer colour transition as desktop, but narrow-layout details beyond those breakpoint rules were not separately rendered-verified. Where a narrower layout detail was not separately verified, prefer stacking and wrapping over hiding content, and never drop a section, a card or a marquee word to fit.

## What does not exist

- No second page, case-study page, blog, careers page or press page; every menu entry is an in-page anchor.
- No contact form, newsletter field, search box, sign-in or any other input; the email link is the only conversion path.
- No pricing, packages, rates or availability calendar.
- No testimonial quotes, star ratings, client logos wall or awards strip; partners appear only as the seven collaboration cards.
- No statistics counters, team grid beyond the founder portraits, or office photography beyond labelled placeholders.
- No video, iframe, audio, canvas scene or WebGL element; the hero film frame is a static placeholder panel.
- No cookie or consent banner, popup, chat widget, cursor follower or preloader.
- No filter, sort or pagination control on the work cards, and no slider dots or arrows are required beyond drag or scroll.

## Build

Build one self-contained page with inline styles and the smallest script needed for the menu overlay, the service-row expansion and the collaboration slider. Load nothing external: no webfonts, no libraries, no images, no analytics. Use a generic grotesque-leaning sans-serif stack for the bold voice and a generic high-contrast serif stack for the light display words. Construct both marquee tracks and both photo tracks with duplicated content so the measured linear drifts loop without a visible jump, and honour reduced-motion by stilling every track. Keep heading order semantic — one headline statement in the hero, section headings after it — and make the menu icon, overlay links, service rows and slider keyboard reachable with a visible focus state drawn from the measured palette.

## Verify

- The header shows wordmark, centred two-line menu icon and contact link, and the overlay lists exactly five numbered anchors with thumbnail placeholders.
- The hero shows four white uppercase lines on near-black, a positioning paragraph and one labelled film-frame placeholder, with no button.
- Services show five rows in the given order, each with paragraph and capability tags; work shows five cards with names, tags and labelled placeholders.
- People shows the founder name and role, the founding premise, the three-line manifesto and two counter-drifting photo tracks.
- Clients show exactly seven collaboration cards with the given partner names and summaries.
- The values marquee shows six words in the given mixed-case order on two tracks drifting in opposite directions at 20000 ms linear, and the photo tracks drift at 40000 ms linear.
- The footer shows the contact heading, invitation line, .example email, two location lines, four social links and the copyright line, with the 200 ms ease tan-to-antique-white hover shift.
- Only the seven measured hex values appear anywhere in the build, every address ends in .example or is an in-page anchor, and no banner, form, video or external request exists.
