---
title: Veldtloop Studio
sourceUrl: https://www.ctrlr.studio
siteType: Agency & Studio
author: tole
tags: design-studio, portfolio, services, partners, enquiry-form
---

# Veldtloop Studio

## Role

You are a front-end developer building the homepage (plus a simple Work index view) for Veldtloop Studio, a fictional digital product design studio. The page is a calm, spacious studio site: a slim top bar with a logo, three navigation links, a menu trigger, and a contact route; a hero with a small studio descriptor and a very large multi-line headline over soft abstract imagery; an introductory statement block; three featured-work cards with a view-all link; a two-part services list; eight partner entries; one client testimonial with a progress indicator; a contact call to action; and a detailed footer. A full-screen menu overlay and a hidden enquiry overlay form sit behind the menu trigger and the contact route. The Work view repeats the top bar and footer around a large page title with a project count and five project cards. Add nothing beyond this specification: no blog, no pricing table, no team grid, no newsletter block, and no awards strip.

## Goal

One self-contained page that feels like a confident, quiet design studio: white and very light grey grounds, black text, muted grey secondary text, one strong blue accent reserved for curtains, tags, and hover fills, and soft blue-violet and peach gradient imagery with occasional dark panels. Type does the heavy lifting — a very large geometric sans-serif headline with tight letter-spacing, clean smaller body text, and monospaced uppercase micro-labels. Project imagery sits in tall clipped frames; cards are flat with hairline dividers rather than heavy shadows. Motion is exact where it was measured in rendered capture or in the stylesheet: work-card images zoom slowly on hover, header links fade and underline, and the menu overlay panel and its links enter with a measured stagger. Where a duration was not recorded — the hero background drift and the scroll reveals — the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, project names, partner names, people, address, and copy written in this prompt. No real studio, client, partner, or person name appears anywhere.
- All links point to in-page anchors or to addresses ending in .example. The general email is hello@veldtloop.example and the careers email is careers@veldtloop.example. The footer address is fictional: 14 Meridian Yard, Northbridge Quarter.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project cover — Harbourline".
- Keep the palette to the colours in the palette section. Only one measured hex value is carried into this prompt (black, #000000); every other colour is a named-colour stand-in approximating the observed palette and must not be presented as a measured value.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final state or change state plainly with no invented timing — in particular, never invent a timing for the hero background drift, the scroll reveals, the partners carousel, or the testimonial rotation.
- Respect reduced-motion preferences: show all content settled at once, open the menu and enquiry overlays instantly, and remove the card-image zoom.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Colours, named stand-ins except where a measured value is given:

- Black (#000000, the one measured value carried into this prompt): primary text, the top bar text, and dark panels.
- White: the main page ground and card grounds.
- White smoke: very light grey section grounds and resting surfaces.
- Dim grey: secondary and muted text, captions, and footer small print.
- Gainsboro: hairline dividers between cards, service rows, and footer columns.
- Royal blue: the strong blue accent, used sparingly for section-title curtains, project tags, and hover fills. Read it as a saturated studio blue; the named colour is the stand-in.
- Lavender and thistle: the soft blue-violet tones of the hero's abstract gradient imagery.
- Peach puff and misty rose: the warm peach tones that balance the hero gradient and occasional project panels.

The saturated colour on the page comes mostly from the abstract gradient imagery and the project placeholder panels; the interface chrome itself stays white, black, grey, and the one blue accent.

Typography by character only, never by name. Display lettering — the hero headline, section titles, and the Work page title — is a large geometric sans-serif at regular to medium weight with tight letter-spacing, set very large and fluid with the viewport, wrapping across several lines in the hero. Body text is a smaller clean grotesque sans-serif at regular weight with comfortable line-height. Micro-labels — the studio descriptor, service numbers, project tags, footer headings, and the local-time line — are a monospaced sans-serif in uppercase with wide letter-spacing at small sizes. Nothing is set in a serif or a script face. Corners are mostly square or barely rounded; imagery frames clip their contents with sharp edges, and buttons and tags are flat rectangles or simple pills with no heavy shadow anywhere.

## Top bar and menu overlay

A slim top bar spans the page width on the white ground: the wordmark "Veldtloop" at the left as a text logo, three navigation links — "Work", "Insights", "Contact" — a "Menu" trigger, and a contact route that opens the enquiry overlay. Header links fade slightly and grow an underline on hover at the measured three-hundred-millisecond timing. The bar stays quiet and flat, separated from the hero by space rather than a heavy border.

Activating "Menu" opens a full-screen overlay panel carrying large navigation links in the display sans, stacked with generous spacing, plus a close control. The panel fades and slides in at the measured four-hundred-and-twenty-millisecond timing, and its links rise in one after another at four hundred and eighty milliseconds each, delayed by eighty milliseconds plus fifty milliseconds per link. These entry values were measured in the stylesheet for runtime-only open-state classes and the overlay itself was observed; build the entry exactly at those timings. Closing returns the visitor to the page plainly; no separate exit timing is built. The overlay links point to in-page anchors or .example addresses and navigate nowhere real.

## Hero

The hero opens with a small monospaced uppercase descriptor, "Digital product design studio", above a very large multi-line headline in the geometric display sans. The headline is a strategic-design statement for the fictional studio, in the spirit of: "We help ambitious teams turn tangled problems into clear, lovable digital products." Set it across three to four lines at fluid viewport-scaled size with tight letter-spacing, split into word spans so it could reveal word by word — but the reveal timing was not recorded, so the headline rests fully visible in its final state. A shorter supporting line sits beneath, inviting visitors to see the work or start a conversation. Behind and around the type lies soft abstract imagery: a slow blue-violet and peach gradient field with gentle shapes, rendered here as a labelled placeholder panel, "Placeholder: soft abstract gradient artwork". A slow drift in that background was observed, but no timing value exists for it, so the background is static in this build. No button row, logo strip, or statistic band sits in the hero.

## Introductory statement

Below the hero, a wide statement block carries two paragraphs of studio positioning in large body text: the first describing Veldtloop as a small senior team that partners with product organisations from first sketch to shipped interface, the second describing how strategy, design, and prototyping stay in one room so decisions stay fast and honest. Keep the copy fictional and generic; name no real client, award, or figure. The block sits on white with generous vertical padding and a hairline divider at its foot.

## Featured work

A section titled "Featured work" presents three project cards, followed by a "View all work" link that leads to the Work view. Each card is a tall clipped image frame above the project title and a row of small monospaced service tags. The imagery is a coloured placeholder panel labelled with the project name; hovering or pressing a card zooms the image slightly inside its frame at the measured eight-hundred-millisecond timing, and the card itself does not lift or cast a shadow. The three fictional projects, in order:

1. "Harbourline" — a booking platform for small ferry operators. Tags: Product Design, Web App.
2. "Fernbank Health" — a patient companion app for a fictional clinic group. Tags: Mobile App, Design System.
3. "Atlas & Ore" — a brand and site for a fictional materials consultancy. Tags: Branding, Website.

Cards link to in-page anchors; no case-study pages are built.

## Services

A section titled "What we do" lists two numbered offers, each with a heading, a short description paragraph, and a capability list in two quiet columns separated by hairlines:

1. "01 — Digital Product Design": research-led product design for web and mobile, from discovery through delivery. Ten capability items: Product Strategy, User Research, UX Design, UI Design, Design Systems, Prototyping, Interaction Design, Usability Testing, Accessibility Audits, Design Operations.
2. "02 — Digital Branding": identity systems built to live comfortably inside digital products. Nine capability items: Brand Strategy, Visual Identity, Logo Design, Typography, Art Direction, Brand Guidelines, Naming, Motion Identity, Campaign Toolkits.

Capability names are generic craft labels; keep them exactly as listed and add no prices, timelines, or package tiers.

## Partners

A section titled "Our partners" lists eight fictional organisations, each with its name in the display sans and a one-paragraph summary of the engagement. On the reference page the list is duplicated in the markup for a carousel treatment; in this build it renders as a static list or a simple grid, and no carousel movement or timing is invented. The eight fictional partners, each with a short invented summary in the same spirit:

1. "Northwind Transit" — redesigned rider information across web and station screens.
2. "Copperfield Bank" — a multi-year product design partnership for everyday banking.
3. "Lumen Learning" — course discovery and classroom tools for adult learners.
4. "Verdant Foods" — ordering and loyalty experiences for a grocery group.
5. "Halcyon Hotels" — booking flows and a refreshed digital identity.
6. "Orbital Freight" — shipment tracking dashboards for logistics teams.
7. "Moss & Marble" — an e-commerce experience for a homeware maker.
8. "Civic Works Lab" — service design for public-facing digital tools.

## Testimonial

A section titled "What our clients say" carries one named client quote in large text with a small progress indicator beneath it. The fictional quote, in the spirit of: "Veldtloop took a knot of competing priorities and turned it into a product our customers describe as obvious. They are the calmest room in any hard week." Attribute it to "Mara Ellison, Head of Product, Northwind Transit" — a fictional person at a fictional partner. The reference testimonial behaves as a carousel; here the single quote rests statically with its progress indicator shown as a quiet track with a filled portion, and no rotation timing is invented.

## Contact call to action and enquiry overlay

A contact section invites new projects with a large line in the spirit of "Have a product to build?" and a "Get in touch" route that opens the enquiry overlay. The overlay is a full-screen or large-panel form headed with an invitation to start a project, carrying fields for name, email, company, project type, budget band, and timeline, plus a send button labelled in the spirit of "Send enquiry". Budget bands and timeline choices are fictional select options such as "Under 50k", "50k–100k", "100k–250k", "250k+" and "As soon as possible", "Next quarter", "Later this year". The form is presentational in this build: submitting sends nothing, shows no success state, and no validation timing is invented. A close control dismisses the overlay plainly. The same overlay is reachable from the top bar's contact route.

## Work view

The Work view repeats the top bar, menu overlay, enquiry overlay, and footer. Its body is a large page title, "Work", with a project count beside it reading "5 projects", then five project cards in a grid: the three featured projects above plus two more fictional ones — "Paperplane Post", a subscription stationery shop (Tags: E-commerce, Branding), and "Quietfield Energy", a home-energy dashboard (Tags: Product Design, Data Visualisation). Cards behave exactly like the featured cards, including the measured image zoom on hover. No filtering, sorting, or pagination is built.

## Footer

A detailed footer on white or very light grey, divided by hairlines into quiet columns: a "Visit" column with the fictional address "14 Meridian Yard, Northbridge Quarter"; a "Contact" column with hello@veldtloop.example for general enquiries and careers@veldtloop.example for careers; social links as plain text labels pointing to .example addresses; a credentials link labelled in the spirit of "Studio credentials" pointing to an .example address; and a local date/time line in monospaced uppercase, rendered as a static line such as "Northbridge — 09:41" rather than a live clock. A three-part motto line in the display sans closes the footer, in the spirit of "Curious by default. Precise by habit. Kind by choice.", above a copyright line reading "© 2026 Veldtloop Studio". Footer links shift colour and underline on hover plainly; no separate footer timing is built beyond the header-link behaviour already specified.

## §8A Motion Table

Rendered capture timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 18 animation events (13 started transitions) on a page 7,213 pixels tall; the mobile capture at 390 by 844 recorded 0 events on a page 8,712 pixels tall. Both captures hit a navigation load timeout while still rendering the page, and the final desktop snapshot was interrupted by a navigation, so the capture is partial evidence: it confirms the work-card image zoom and a three-hundred-millisecond underline-width transition in the rendered page, and it does not confirm the menu entry, hero drift, or scroll reveals, whose values below rest on the measured stylesheet or on observation with timing not recorded. Consent controls were never clicked in either capture and no consent element is built. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / press | Work card image | Image zooms slightly inside its clipped frame; confirmed repeatedly in the desktop rendered capture | 800 ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Header navigation link | Link fades and its underline grows; underline-width transition confirmed in the desktop capture, full behaviour measured in the stylesheet | 300 ms | ease |
| Click (Menu) | Menu overlay panel | Full-screen panel fades and slides in; stylesheet-measured for a runtime-only open state, overlay itself observed | 420 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Click (Menu) | Menu overlay links | Large links rise in one after another, delay 80 ms plus 50 ms per link; stylesheet-measured, runtime-only class | 480 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Automatic | Hero background | Soft abstract background drifts slowly; observed, no timing value exists | not recorded | not recorded |
| Scroll | Headlines and sections | Split headline words and section blocks reveal on scroll; observed, no timing in the fetched files or capture | not recorded | not recorded |
| Automatic / swipe | Partners list | Carousel treatment with duplicated markup; movement not timed | not recorded | not recorded |
| Automatic | Testimonial | Carousel with progress indicator; rotation not timed | not recorded | not recorded |
| Click | Enquiry overlay | Overlay form opens from the contact route; opening not timed in capture | not recorded | not recorded |

Other stylesheet-measured values exist for runtime-only states — menu and backdrop fade-outs, a compact menu panel, an enquiry submit spinner, a dropdown fade, and similar — but none is built as motion in this prompt; the overlays open with the two measured entry timings above and close plainly.

## Responsive

The fetched stylesheets use max-width breakpoints at 834 pixels and 480 pixels with fluid viewport-scaled type, and hover treatments are gated behind hover-capable media queries. The desktop capture rendered at 1440 by 900 and the mobile capture at 390 by 844, with the page growing from about 7,213 to about 8,712 pixels tall; exact breakpoint behaviour beyond the fetched rules was not verified in the browser, so treat the steps below as a faithful stacking arrangement rather than measured layout values. At desktop width the hero headline spans several very large lines, the three featured cards sit in a row or staggered grid, services and partners use two columns, and the footer columns stand side by side. Below roughly tablet width the cards, service offers, partner entries, and footer columns stack into one column, the hero type steps down while staying fluid, card frames keep their tall proportion, and the menu overlay panel narrows to the viewport. On narrow screens the top bar keeps the wordmark, menu trigger, and contact route reachable, the enquiry overlay fields stack full-width, and nothing may scroll horizontally at 390 pixels wide. Touch devices get no hover zoom dependency: every card and link stays tappable and readable without hover, and all controls remain keyboard reachable with a visible focus outline.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real studio, client, partner, project, or person name; fictional names and .example addresses only.
- No case-study pages, blog, insights articles, pricing, team grid, or careers listings behind the navigation labels.
- No working form submission, validation state, success message, or email sending; the enquiry overlay is presentational.
- No partners or testimonial carousel movement, autoplay, or invented rotation timing.
- No hero background drift animation and no scroll-reveal animation; both rest in their final state.
- No live clock; the footer local-time line is static text.
- No external imagery, video, audio, or embedded media; labelled placeholder panels only.

## Build

One self-contained page with semantic landmarks: a header for the top bar, a main region holding hero, statement, featured work, services, partners, testimonial, and contact sections, a footer with the visit, contact, social, credentials, time, motto, and copyright lines, and two overlay layers for the menu and the enquiry form. The Work view is a second simple view or page section reusing the same header, overlays, and footer with its title, count, and five cards. Custom properties for the named palette colours, transform and opacity for movement, and the measured durations from the motion table applied exactly: card images zoom at 800 ms, header links fade and underline at 300 ms, the menu panel enters at 420 ms, and its links rise at 480 ms with the 80 ms plus 50 ms-per-link delay. The hero background and all scroll-reveal content rest in their final state, the partners list and testimonial render statically, and the enquiry form submits nothing. Every placeholder panel carries a text alternative naming its project or artwork, every control is keyboard reachable, overlays trap focus while open and return it on close, and the page remains fully readable with scripting disabled because all copy, cards, and footer content are present in their final state.

## Verify

Check the finished page against this prompt: a slim top bar with the Veldtloop wordmark, Work / Insights / Contact links fading and underlining at 300 ms, a Menu trigger, and a contact route; a hero with the monospaced studio descriptor, a very large multi-line fictional headline resting fully visible, a supporting line, and a labelled soft-gradient placeholder with no drift animation; a two-paragraph statement block; three featured project cards — Harbourline, Fernbank Health, Atlas & Ore — with tall clipped placeholder frames, monospaced tags, an 800 ms image zoom on hover, and a view-all link; two numbered services with ten and nine capability items exactly as listed; eight fictional partner entries rendered statically; one fictional testimonial with a static progress indicator; a contact call to action opening a presentational enquiry overlay with name, email, company, project type, budget band, and timeline fields that submits nothing; a menu overlay whose panel enters at 420 ms and whose links rise at 480 ms with delays of 80 ms plus 50 ms per link; a Work view titled with a five-project count and five cards including Paperplane Post and Quietfield Energy; a footer with the fictional Meridian Yard address, hello@veldtloop.example and careers@veldtloop.example, social and credentials links to .example addresses, a static local-time line, a three-part motto, and the 2026 copyright line; no real name anywhere, no address other than .example, no consent banner, no carousel movement, no live clock, nothing scrolling horizontally at 390 pixels wide, and reduced-motion mode showing everything settled with instant overlays and no card zoom.
