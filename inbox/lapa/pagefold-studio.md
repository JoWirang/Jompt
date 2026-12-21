---
title: Pagefold Studio
sourceUrl: https://onepageflip.com/
siteType: Landing Page
author: tole
tags: landing-page-service, pricing-selector, client-logos, work-grid, testimonial-wall
---

# Pagefold Studio

## Role

You are a front-end developer building a one-page marketing site for Pagefold Studio, a fictional small studio that designs single landing pages and one-page websites for other businesses and hands them over either as a finished built page or as a design file only. The page is a single long scroll on a white ground: a quiet header carrying only the studio wordmark, one large pale cream hero card tilted very slightly, a row of five client avatars with a short line about steady results, a strip of ten client logos, a work section showing ten project panels with a link to more recent work, a pricing section built around a playful three-way choice between quality, speed, and price with a single package card, a testimonial wall section, and a closing section pointing to a related subscription design service. Every person, client, project, tool label, price, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no navigation menu, no footer, no blog, no contact form, no newsletter field, no chat widget, and no banner of any kind.

## Goal

One self-contained page that feels like a friendly printed flyer pinned at a slight angle: white ground, a warm cream hero card with generously rounded corners resting at a one-degree tilt, dark near-black headings, mid-grey supporting text, and a single saturated orange reserved for the call-to-action buttons. The layout is centred, airy, and deliberately simple, because the page itself is the sales pitch for a simple service. Motion is limited to a short, staggered entrance sequence on load — header dropping in, hero card fading and tilting into place, headline words and subline letters rising, two small tool badges popping in at playful angles, and the pricing button following — plus two testimonial rows that drift sideways on their own. Motion timings in this specification come first from rendered capture at desktop and mobile sizes, then from measured stylesheet and page-data values, then from script literals; anything not observed or measured is marked not recorded and must stay still or change state plainly. All avatars, logos, project images, and badges are labelled placeholder panels. Nothing external is loaded, no audio plays, and no real person, client, product, or place is referenced anywhere.

## Rules

- Use only the fictional studio name, people, clients, projects, tool labels, prices, and copy written in this prompt. Never substitute a real studio, client, company, tool, or social profile.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including gradients, shadows, borders, placeholder fills, hover fills, or inline styles. Tones outside that list — including the deeper end of the orange button gradient and the pale orange wash behind the work section — are described in words only and mixed from the measured colours at partial opacity, or omitted.
- Motion must follow the motion table exactly. Rendered timings take priority, then measured page-data values, then script literals. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing. In particular, never invent a hover lift, scale, or colour timing for the project panels, client logos, or pricing chips; none is recorded.
- Respect reduced-motion preferences: when reduced motion is requested, remove every entrance animation and the testimonial drift so the page is simply present in its final state, hero card included at its resting tilt, with all content readable.
- All links point to in-page anchors or to addresses ending in .example. The booking link points to a .example scheduling address, the recent-work link to a .example profile address, and the closing link to a .example subscription address. The only email address anywhere is hello@pagefold.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project panel, bakery landing page".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page: no contact form, no email input, no search field, and no submit button. The pricing chips are a visual choice device, not a form control that submits anything.
- The testimonial wall carries invented short quotes written for this build, attributed to the fictional clients named in this prompt; never present them as real endorsements.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground, the package card surface, and text on the orange buttons.
- Pale cream #f9f5f1: the hero card surface, the warm field the whole opening sits on.
- Near-black ink #2e3138: headings, the headline, prices, and the wordmark.
- Dark grey #44474d: strong secondary text, chip labels, and package benefit lines.
- Slate grey #707a8f: body text, captions, client names, and quiet supporting lines.
- Saturated orange #fe521a: the call-to-action buttons, the selected pricing chips, and small accents such as the package badge.
- Black #000: the darkest shadow tone at low opacity and the deepest text on cream where extra contrast is needed.

The pricing button is an orange gradient whose deeper end is described in words only — a burnt, red-leaning orange — mixed from the measured orange darkened toward black, never as a further hex value. The work section sits on a pale orange wash, likewise described in words and mixed from the measured orange at very low opacity over white, fading back to white at the section edges. Shadows are soft, wide, and neutral, mixed from black at low opacity. Corners are generously rounded throughout: the hero card carries a large radius of about twenty-four pixels, project panels and the package card a slightly smaller radius of about twenty pixels, and the buttons are full pills. Borders, where used at all, are hairlines in slate grey at low opacity.

Typography by character only, never by name. Headings and body share a clean geometric sans-serif: a very large bold headline on desktop that steps down sharply on small screens, large bold section headings, comfortable medium subheadings, and small body text around fourteen pixels as the most common size. One deliberate exception gives the hero its character: the second hero line, naming the one-page service, is set in an elegant serif italic at a modest size, like a handwritten aside under the bold headline. Section eyebrows — the small labels above headings — are tiny uppercase sans-serif with wide letter spacing. Prices are set large and bold in the same sans-serif. Letter spacing stays close to normal everywhere else; nothing shouts except the small eyebrows, and they do so politely.

## Header

A quiet top bar spans the content width and carries only the studio wordmark on the left: a small labelled placeholder panel reading "Placeholder: Pagefold Studio wordmark", standing in for a drawn logotype. There are no navigation links, no menu button, no call to action, and no language switcher in the header at either captured size. The bar is not sticky; it scrolls away with the page. On load it drops in from above and fades in, as listed in the motion table, then rests still. Do not add a shadow, border, or background fill to separate it from the white ground; the wordmark simply sits on the page.

## Hero card

Below the header sits the centrepiece: one large pale cream card, wide — up to roughly eleven hundred and fifty pixels across — with generous internal padding, rounded corners, and a resting tilt of one degree clockwise, as if placed by hand. Inside, centred, the headline reads, in invented words, "Landing pages that turn visits into enquiries", set very large and bold in near-black ink across two or three lines. Beneath it, the serif italic second line reads, in invented words, "one-page websites, designed and built for you", naming the service in a quieter voice. Beneath that, a short subline in slate grey explains, in invented words, that pricing and scope flex around what each visitor actually needs, so nobody pays for pages they will never use. Below the subline sits the primary button, a full orange pill with white text reading "See pricing", linking down the page to the pricing section. Flanking the lower part of the card are two small tool badges — labelled placeholder panels reading "Placeholder: design-canvas tool badge" and "Placeholder: site-builder tool badge" — each resting at a slight playful angle, one tipped clockwise and the other anticlockwise, suggesting the two ways the work can be delivered. On load the whole card fades in and rotates from level to its one-degree resting tilt, the headline words fade and rise one after another in reading order, the subline letters fade and rise in sequence, the two tool badges pop in from smaller and lower with their angles settling, and the pricing button pops in last; exact timings are in the motion table. The card contains no photograph, illustration, statistics, or secondary button.

## Client avatar row

Directly under the hero card, a centred row shows five circular avatar placeholder panels, each labelled with a fictional client name beneath or beside it: "Maren Holt", "Tomas Reyes", "Priya Nair", "Jonas Feld", and "Alba Costa". A short line in slate grey beside or beneath the row says, in invented words, that founders and marketing leads keep coming back because the pages keep performing month after month. The avatars are plain labelled panels — no real faces, no initials artwork beyond the label text — and the row is static: no hover lift, tooltip, or link is recorded or built. On narrow screens the five avatars wrap or shrink while keeping every name readable.

## Client logo strip

Below the avatar row, a strip of ten client logo placeholder panels sits in one or two quiet rows, each a small labelled panel carrying one fictional client name in a plain wordmark style: "Northbeam Legal", "Kettle & Co", "Fernway Fitness", "Pagecraft", "Bramley Books", "Signal Garden", "Ostara Skin", "Ledgerly", "Harbour Hosts", and "Vela Optics". The logos are rendered in muted grey tones so the strip reads as social proof without competing with the hero. They are not links, carry no hover effect, and never scroll or marquee. On narrow screens the strip wraps into more rows rather than shrinking the names into illegibility.

## Work section

The work section sits on the pale orange wash described in the palette section, with wide spacing between items. It shows ten project panels in a grid — two columns on desktop, one column on small screens — each panel a large rounded labelled placeholder naming a fictional project: "Bakery pre-order page", "Dental clinic bookings", "Trail shoe launch", "Accounting software trial", "Podcast season page", "Plant subscription offer", "Boutique hotel direct bookings", "Language course enrolment", "Furniture maker collection", and "Solar quote calculator". Each panel is a screenshot-shaped rectangle with its project name as the placeholder label; no real screenshot, browser chrome, or device frame is drawn. The panels are inert: they do not navigate anywhere, open a case study, or lift on hover, because no such behaviour is recorded. Beneath the grid, a centred text link reading "See recent work" points to a .example profile address. The section carries no heading, filter row, category tags, or results figures; the panels and the single link are the whole section.

## Pricing section

The pricing section opens with a short centred intro line in slate grey, then the heading, in invented words, "Good, fast, affordable — choose two", set large and bold, followed by a subheading explaining, in invented words, that the price adapts to what the visitor values most. Below, a small prompt invites the visitor to pick their two priorities, with a quiet note that only two of the three can be chosen at once. Three option chips sit in a row, each a rounded panel with a bold label and a one-line invented description: "Good" — polished design and careful copy, built to convert; "Fast" — live within days, not weeks; and "Affordable" — the leanest scope that still does the job. Two chips are shown in the selected state, filled with the measured orange and white text; the third rests unselected in white with grey text. The chips are a visual device: selecting and deselecting them may swap which two appear chosen, but no price recalculation, form submission, or page change is recorded, so any state change happens plainly with no invented timing. Beneath the chips sits a single package card on white with rounded corners and a soft shadow: a small orange badge reading "Most popular", the package title "Good and Fast", a large bold price of "$3,800", and a short invented benefit list — one landing page designed and built end to end; delivery inside two weeks; up to four rounds of revisions; copy polish included; handover notes and a short recorded walkthrough. A full-width orange pill button reading "Book a call" links to a .example scheduling address, and a quiet line beneath it says, in invented words, that the call costs nothing and commits the visitor to nothing. Only this one package card exists; do not invent further tiers, a comparison table, or a monthly toggle.

## Testimonial wall

The testimonial section opens with a small uppercase eyebrow reading "Kind words", a large bold heading reading, in invented words, "Pages that keep delivering", and a subheading reading, in invented words, "Here is what clients say afterwards". Beneath the headings, two rows of testimonial cards drift slowly sideways on their own in continuous linear loops, pausing for nothing and asking for no interaction; rendered capture measured one row completing a cycle in 81050 ms at the desktop size and 40525 ms at the mobile size, and the other in 100800 ms at both sizes, so the movement is slow, constant, and linear with exactly those cycle lengths. Each card is a white rounded panel with a short invented quote of one or two sentences, the fictional client's name, and their fictional role, drawn from the five avatar-row clients and the ten logo-strip clients. Quotes stay modest and specific — a booking page that filled a diary, a launch page shipped before a trade fair — and never cite invented percentages or revenue figures. The rows have no arrows, dots, drag handle, or pause button. Under reduced motion the rows rest still and every card remains reachable by ordinary horizontal scrolling or wraps into a static grid.

## Closing section

The closing section is centred and spare: a large bold heading reading, in invented words, "Need more than one page?", a short line explaining, in invented words, that a sister subscription service covers ongoing product and website design for teams who need a designer every week, and a single text link reading "Learn more" pointing to a .example subscription address. Nothing else follows: no footer, no copyright line, no social icons, no back-to-top control, and no second call to action. The page simply ends after this section, on the white ground.

## §8A Motion Table

Rendered capture at 1440 by 900 recorded 103 started animations and transitions; at 390 by 844 it recorded 104. The dominant rendered events at both sizes were the 400 ms entrance effects — headline words, subline letters, and the staggered hero elements — together with two endless linear sideways drifts on list rows in the testimonial wall, one completing a cycle in 81050 ms at the desktop size and 40525 ms at the mobile size, the other in 100800 ms at both sizes. A small set of 550 ms effects on a repeated element was also recorded but could not be tied to a named section, so no element below borrows that value. The entrance sequence below is anchored in measured page-data values: every entrance effect shares a 400 ms duration with a spring character and a slight bounce, differing only in delay and in what moves. Anything beyond that sequence is marked not recorded and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Load | Header wordmark bar | Fades in while dropping from above into place | 400 ms | 0 ms | Spring with slight bounce | Starts transparent and offset upward by a large amount, settles at rest | Measured page data |
| Load | Hero card | Fades in and rotates from level to its one-degree resting tilt | 400 ms | 0 ms | Spring with slight bounce | Final state keeps the one-degree tilt permanently | Measured page data |
| Load | Hero headline words | Each word fades in and rises a short distance, in reading order | 400 ms | 0 ms | Spring with slight bounce | Words begin transparent and slightly low, animated with the hero card entrance | Measured page data |
| Load | Hero subline letters | Each letter fades in and rises a short distance, in sequence | 400 ms | 0 ms | Spring with slight bounce | Letters begin transparent and slightly low, animated with the hero card entrance | Measured page data |
| Load | Design-canvas tool badge | Pops in from half size and lower, settling tipped clockwise | 400 ms | 400 ms | Spring with slight bounce | Resting angle about seven degrees clockwise | Measured page data |
| Load | Site-builder tool badge | Pops in from half size and lower, settling tipped anticlockwise | 400 ms | 500 ms | Spring with slight bounce | Resting angle about six degrees anticlockwise | Measured page data |
| Load | Pricing button | Pops in from half size and lower to full size in place | 400 ms | 700 ms | Spring with slight bounce | Last element of the entrance sequence | Measured page data |
| Load | Small tooltip element | Fades in | 400 ms | 800 ms | Spring with slight bounce | A minor label element; keep it subtle or omit its text | Measured page data |
| Continuous | Testimonial card rows (two) | Drift sideways on their own in endless linear loops | 81050 ms desktop / 40525 ms mobile for one row; 100800 ms at both sizes for the other | 0 ms | linear | Endless iterations recorded in rendered capture at both sizes | Rendered |
| Click | Pricing option chips | Selected and unselected states swap; only two chosen at once | not recorded | not recorded | not recorded | State change only; no price change or submission follows | Observed state, timing not recorded |
| Hover | Project panels, client logos, chips, links | No recorded visual change | not recorded | not recorded | not recorded | Keep still on hover; invent no lift, scale, or colour timing | Not recorded |
| Scroll | All sections below the hero | No recorded scroll-triggered reveal | not recorded | not recorded | not recorded | Sections are simply present when scrolled to | Not recorded |

Where a spring easing cannot be expressed exactly in the build technology, a gentle ease-out with a hint of overshoot is the disclosed stand-in; the durations and delays above are exact and must not drift. The entrance sequence runs once on load and never replays on scroll, resize, or return to the top of the page. No other animation exists: no parallax, no marquee besides the testimonial drift, no animated counters, no cursor effects, and no page-transition effects.

## Responsive

Two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Measured breakpoints divide the layout into a wide band at 1200 pixels and above, a middle band from 810 to 1199 pixels, and a small band at 809 pixels and below; claim nothing about intermediate sizes beyond fluid stacking between the two captured sizes. At the desktop size the hero headline is very large, the hero card is wide with deep padding, the work grid runs in two columns, the three pricing chips sit in one row, the logo strip fits in one or two rows, and the package card is a centred column of moderate width. At the mobile size the headline steps down to roughly half its desktop size, section headings and subheadings step down with it, the hero card padding tightens while keeping its cream surface and one-degree tilt, the avatar row and logo strip wrap, the work grid becomes a single column, the pricing chips stack or wrap so every label and description stays readable, and the package card spans the available width. The entrance sequence, testimonial drift, and chip behaviour run at both sizes with the same timings. No separate mobile menu exists at either size, because the header never carries navigation.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No navigation menu, hamburger button, search field, theme toggle, or language switcher.
- No footer, copyright line, social icons, or back-to-top control.
- No contact form, newsletter form, email input, or any form at all.
- No blog, case-study pages, pricing tiers beyond the single package card, comparison table, or monthly toggle.
- No video, audio, animated illustration, parallax, cursor effect, or chat widget.
- No real person, client, company, tool brand, project, price, or copy from any existing studio; everything is fictional and written for this build.
- No embedded third-party badge, widget, or frame of any kind; the page ends after the closing section.
- No statistics counters, award badges, star ratings, or results percentages anywhere.
- No hover lift or zoom on project panels, logos, or chips, and no scroll-triggered reveals.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a clean geometric sans-serif for headings and body, and an elegant serif italic for the second hero line only. Every avatar, logo, project panel, tool badge, and the wordmark is a labelled placeholder panel using only the seven measured colours at full or partial opacity; the orange gradient depth and the pale orange wash are mixed from the measured orange as described in the palette section, never as new hex values. Implement the entrance sequence with exactly the durations and delays in the motion table, a disclosed ease-out-with-overshoot stand-in for the spring character where needed, the testimonial rows as slow constant sideways loops at the measured cycle lengths in the motion table, and the pricing chips as a two-of-three visual choice with plain state changes. Under reduced motion, remove all entrance motion and the testimonial drift while keeping the hero card's resting tilt and all content readable, and make every testimonial card reachable without animation. Links point only to the in-page pricing anchor or to .example addresses, and the only email address is hello@pagefold.example. The page must read coherently with placeholders unfilled and scripting disabled: without scripting, all content is present in its final state and nothing is hidden waiting for an animation.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check the entrance sequence end to end: header and hero card over 400 ms with no delay, headline words and subline letters rising over 400 ms, tool badges at 400 ms and 500 ms delays settling at their opposing angles, pricing button at a 700 ms delay, and the hero card resting at a permanent one-degree tilt.
- Check that the two testimonial rows drift slowly and constantly at the measured cycle lengths, rest still under reduced motion, and that no other element animates on scroll, hover, or resize.
- Check that exactly two pricing chips appear selected at any time, that swapping the selection changes nothing else on the page, and that only one package card exists with its badge, price, benefit list, booking button, and no-commitment line.
- Check the counts: five avatars, ten client logos, ten project panels, three pricing chips, one package card, and no footer, form, banner, video, audio, chat widget, or embedded frame anywhere.
- Check that every name, client, project, tool label, price, and line of copy is the fictional one written in this prompt, that links end in .example or are the in-page pricing anchor, and that the only email address is hello@pagefold.example.
- Check the layout at 1440 by 900 and at 390 by 844, including the wrapped avatar row and logo strip, single-column work grid, and stacked pricing chips at the mobile size, and make no claim about any other size.
- Check that all placeholder panels carry descriptive labels and that the page reads coherently with placeholders unfilled, scripting disabled, and reduced motion requested.
