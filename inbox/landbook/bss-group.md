---
title: Veldmar Survey — Independent Cargo Inspection
sourceUrl: https://www.group-bss.com/
siteType: Agency & Studio
author: tole
tags: inspection, surveying, agriculture, laboratory, certification
---

# Veldmar Survey — Independent Cargo Inspection

## Role

You are a senior front-end engineer and brand designer rebuilding a single marketing homepage for a fictional independent surveying and inspection group serving agricultural trade. Work from this specification alone. The result must read, at a glance, as a serious European commodity-inspection company: a photographic hero over grain and port imagery, a restrained deep-petrol and brass palette, a trust strip, an about section with counting statistics, a company-history timeline carousel, four large service cards, a callback call to action, a quality-control detail list, an international office network, and a compact footer. Every brand, person, office, accreditation, figure, and sentence in the build is invented for this replica; nothing is copied from any real company, and no real trade body, standard, port, or city address is named as belonging to the fictional firm.

## Goal

Produce one self-contained, responsive homepage that a grain trader, exporter, or logistics manager can scan in under a minute and understand three things: this group independently verifies the quality, quantity, and condition of agricultural cargo; it combines inspection, laboratory analysis, fumigation, and certification under one roof; and the next step is a single repeated "Contact us" or "Request a call" action. The page must feel calm, precise, and institutional rather than flashy: generous white space, very large tight headlines, small uppercase eyebrow labels, rounded photographic cards, brass used sparingly as the accent of authority, and restrained spring-based motion that is mostly staggered fade-and-settle entrances. Success is a page that looks finished at desktop and mobile widths, has working navigation, timeline, and accordion-style interactions as front-end behaviour, and never implies that real inspections, certificates, or laboratory results exist behind it.

## Rules

- Build only the homepage described here. Do not add service sub-pages, a client portal, certificate lookup, sample tracking, pricing, or a booking system.
- Use the fictional brand name Veldmar Survey everywhere. Invent all copy, statistics, years, office cities, accreditation descriptions, and legal notes in the same spirit and approximate shape as the sections below, with different wording and different numbers from any real provider.
- Use only the measured palette in §1. Do not introduce additional brand colours; describe any other colour need in words and map it to the nearest palette colour, using opacity rather than new hex values.
- All imagery is labelled placeholder boxes with descriptive captions, for example "[Placeholder: freshly harvested corn field with a combine harvester under a blue sky]". Do not hotlink photographs, logos, seals, flags, or icons from elsewhere, and do not draw a real company's logo. Simple inline geometric icons you draw yourself (shield, flask, leaf, certificate, phone, arrow) are allowed.
- Every link points to a fictional example address such as https://veldmar.example/services or to an in-page anchor. Email addresses, if shown, use the example domain, for example desk@veldmar.example. Telephone numbers, if shown, are clearly fictional example numbers.
- Do not replicate any cookie or consent banner, privacy-preferences dialog, chat widget, messaging-app float, or tracking notice. The footer may contain ordinary legal links as text, nothing more.
- Motion must follow §8A exactly where a duration is given. Where §8A says "not recorded", either omit the animation or use a plain instant state change; do not invent a timing and present it as measured.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable staggered entrances, counting statistics, and carousel sliding, and show final states immediately.
- Keep the page accessible: one top-level heading, logical heading order, visible focus states, sufficient contrast for body text on its background, buttons that are real buttons, the timeline and any expandable list operable by keyboard, and alt-style captions for every placeholder.
- The contact action opens a simple modal dialog explaining that this is a demonstration and offering a fictional next step; it must not collect cargo documents, identity details, passwords, or payment information. A plain name-and-phone callback form inside that modal, submitting to an inline confirmation without sending anything, is the only form on the page.

## Replica Specification

The page is a single long scrolling document in this order: header with navigation and language selector; full-width photographic hero with a character-staggered headline, two supporting lines, and a contact button; a four-item trust strip; an about section with three counting statistics; a company-development timeline carousel with year markers; a services section with four large cards; a callback call-to-action band; a quality-control section detailing vessel and barge inspection tasks; an international-network section with three office cards; and a footer with social links, legal links, a back-to-top control, and a copyright line. The overall rhythm alternates white and very pale blue-grey sections with deep-petrol bands, each major section opening with a small uppercase eyebrow or a large tight headline and closing with a single text link or button. Headings are sentence-style, semibold, and tightly tracked. Body copy is near-black ink at reduced emphasis. Primary buttons are brass or deep-petrol pills with white text; secondary actions are ink text links with a small arrow that nudges on hover. Cards use large radii, roughly forty pixels on the biggest photographic cards, and hairline pale borders rather than heavy shadows. The container is wide, with comfortable side padding that collapses gracefully on mobile, where the header becomes a hamburger, the trust strip wraps two-by-two, statistics stack, service cards go single-column, and the office cards stack.

## §1 Palette and type

Measured palette, six colours, used for everything:

- Ink `#111418` — body text, headlines on light backgrounds, darkest accents.
- Deep petrol `#0b2d40` — header and footer family, dark bands, headline colour on pale sections, primary button fill.
- Brass `#c9a461` — the single warm accent: eyebrow rules, active year marker, small highlights, call-to-action emphasis.
- Sky `#81c3d7` — secondary accent washes, icon circles, timeline track, soft highlights inside placeholders.
- Pale mist `#ebf4f6` — alternating section background, quiet card fill, hairline borders.
- White `#fff` — page background, cards, text on petrol and on photography.

No other hex values may appear. Tints needed inside placeholder artwork or over photography should be described in words ("a lighter wash of the sky colour", "petrol at reduced opacity") and implemented with opacity over these colours rather than new hex values. A bright default link blue present in the measured stylesheet as an unused framework default is deliberately excluded from this palette and must not be used.

Typography character: one clean humanist-geometric sans-serif family for everything, neutral and corporate, with no serif anywhere. Headlines are semibold, tight line-height near 1.0 to 1.2, letter-spacing around negative two to negative four percent, ink or petrol on light ground and white on photography or petrol. The hero headline is very large, stepping through measured sizes in the eighty to one-hundred-and-sixty pixel range at wide desktop widths and scaling down through roughly sixty pixels on smaller screens; treat it as fluid display type that fills most of the hero width across two or three lines. Section headings sit around forty-two to sixty pixels desktop and twenty-eight to thirty-six on mobile. Statistics numerals are large, roughly forty-six to seventy-two pixels. Body text is sixteen to eighteen pixels with a relaxed line-height near 1.4. Card titles are twenty-two to thirty-two pixels. Eyebrows, nav items, and trust-strip labels are twelve to fourteen pixels, frequently uppercase with letter-spacing around positive six percent. Buttons are fifteen to sixteen pixels, medium weight, often uppercase. Footer legal text is thirteen to fourteen pixels at reduced opacity. Measured breakpoints cluster at 768, 1024, 1440, 1920, and 2560 pixels, with max-width companions just below each; use 1024 as the main header and two-column collapse point and 768 as the stacking point for cards, statistics, and offices. Corner radii: small controls about six pixels, medium cards eighteen to twenty-four pixels, large photographic cards and bands about forty pixels, pill buttons fully rounded at fifty pixels.

## §2 Header and navigation

The header sits over the hero photography at the top of the page, transparent at first, holding the fictional wordmark on the left — the words Veldmar Survey in semibold white with a simple geometric wheat-ear or shield mark drawn inline — followed by five navigation links: Home, About us, Services, Careers, Network, and Contacts. Wait: that is six labels; the measured navigation carries six entries, and the replica keeps all six. On the right sits a language selector labelled with a short fictional language code and a small caret, opening a tiny dropdown with two invented language options that switch nothing but the label. As the visitor scrolls past the hero, the header gains a white or pale-mist background, ink text, and a hairline bottom border; the exact scroll threshold behaviour beyond that state change is not recorded, so keep the switch simple and instant apart from the colour transition in §8A. The current page link, Home, is marked with a brass underline or dot. On mobile the six links and the language selector move into a full-height drawer opened by a hamburger whose bars animate into a close icon, with a Contact us button pinned at the drawer's foot. Navigation links point to example addresses; only Home and the in-page anchors resolve within the build.

## §3 Hero

The hero is a full-viewport-width photographic panel, roughly one screen tall on desktop, filled with a labelled placeholder: "[Placeholder: golden grain field and port silos at dawn, deep petrol shadows, brass highlights]". A petrol overlay at reduced opacity, darker at the bottom, keeps white text legible. Left-aligned within the container, the single top-level heading appears in the same cadence as a reliability promise, for example "Reliable surveying solutions for a secure supply chain", set across two or three lines in very large white semibold type. The headline enters character by character or word by word with the staggered spring motion in §8A; the build must keep the full heading readable by assistive technology as one string, with the visual splitting hidden from it. Beneath the headline, two short supporting lines in eighteen-to-twenty-two-pixel white text at reduced opacity, for example "We provide professional control of product quality and quantity." and "We ensure precise control across agricultural inspection." A brass or white pill button labelled "Contact us" with a small arrow follows, opening the demonstration modal. The hero entrance sequence is choreographed: supporting lines, button, and trust items settle in with increasing delays per §8A, ending roughly two seconds after load. No search box, no form, and no statistics sit inside the hero itself.

## §4 Trust strip

Directly beneath or overlapping the hero's lower edge, a strip of four trust items in a row, each a small inline icon in a sky or pale-mist circle beside a two-line label. Invented examples in the same spirit: "Information available 24/7", "Coverage across the region and neighbouring markets", "Guaranteed safety and certified services", and "Reliable protection of your information". The strip sits on white or pale mist with hairline dividers between items on desktop. Each item enters with the staggered spring motion in §8A. On mobile the four items wrap two-by-two, then stack on the narrowest widths, keeping icons left of their labels. The strip contains no links and no numbers; it is a reassurance row, not a statistics band.

## §5 About and counting statistics

The about section opens with a small uppercase eyebrow, for example "About the company", followed by a large petrol heading such as "Safety, quality, and compliance on the global agricultural market." Two or three paragraphs of body copy follow in a narrower measure: the first presenting the group as an international team united by one goal, excluding or reducing risk through a wide range of services across the continent; the second citing invented international accreditations as proof of reliability, described generically as "international trade-association accreditations" without naming any real body; the third listing the surveying, laboratory, fumigation, and certification services delivered by a highly qualified team with precision at every stage. A text link "More about us" with an arrow closes the copy column. Beside or beneath the copy, a large rounded placeholder visual: "[Placeholder: inspector in a high-visibility vest sampling grain beside a vessel hold]".

Below the copy, three statistics in a row, each a very large petrol or brass numeral over a small uppercase label: international and local clients, tonnes of cargo inspected, and inspections performed, all with invented values in a plausible range, for example "420+", "18M+", and "26,000+". Numerals count up from zero when the band first scrolls into view and settle on their final values; the counting duration itself is not recorded, so either use the reveal motion in §8A for the whole statistic block and set final values immediately, or count without presenting any invented timing as measured. Labels fade in with their numerals. On mobile the three statistics stack with hairline dividers between them.

## §6 Company timeline carousel

A company-development section, headed by an eyebrow such as "Company development", presents a horizontal timeline carousel. A counter in the corner reads, for example, "1 / 7". The visible slide shows one milestone: a large year, a one-sentence description, and a rounded placeholder image, for example "[Placeholder: first head office building in a port city]". Beneath the slide, a row of year markers spanning the fictional founding year to the present, for example 2018, 2019, 2020, 2021, 2023, 2024, 2025, 2026, with the active year in brass and the rest in ink at reduced opacity, connected by a hairline track in sky or pale mist. Previous and next arrow buttons flank the slide or sit beside the counter. Clicking a year or an arrow moves to that milestone and updates the counter; the slide-change animation timing is not recorded, so keep it a simple fade or instant swap apart from the colour transition on the year markers in §8A. Invent seven milestones in the same spirit: founding and first head office, first laboratory, first international office, accreditation milestone, fumigation division launch, certification scope expansion, and a present-day network milestone. On mobile the slide stacks image over text, the year row becomes horizontally scrollable, and the arrows remain reachable by thumb. The carousel must be keyboard operable, with the active year exposed as the current item.

## §7 Services

The services section opens with a heading such as "Our services" and one sentence explaining that the group provides a comprehensive range of services to reduce or eliminate risk, ensure quality, and improve efficiency. Four large service cards follow, in a two-by-two grid on desktop or a single column of wide rows; each card pairs a rounded photographic placeholder with a title, a paragraph, and a "Learn more" text link with an arrow. The four fictionalised services are:

- Inspection services — independent control of cargo quality, quantity, and condition at every stage of the logistics process, including vessel and barge inspections, loading supervision, stock checks in grain stores, pre-shipment inspection, and arbitration support at ports and terminals. Placeholder: "[Placeholder: surveyor checking a vessel hold during loading]".
- Laboratory services — a full range of product analysis against domestic and international requirements, described generically without naming real standards bodies, covering grains, oilseeds, and vegetable oils in a modern accredited laboratory. Placeholder: "[Placeholder: laboratory technician analysing grain samples]".
- Fumigation and disinsection — comprehensive cargo fumigation and premises treatment guaranteeing effective protection from pests during transport and storage, using modern methods and certified preparations. Placeholder: "[Placeholder: sealed cargo hold prepared for treatment]".
- Certification services — accredited product certification and preparation for sustainability certification, opening new opportunities for producers and meeting the environmental-responsibility requirements of demanding markets, again described generically. Placeholder: "[Placeholder: auditor reviewing certification documents in a warehouse]".

Cards have pale-mist or white fills, large radii, and a gentle hover state in which the title or arrow changes colour using the colour transition in §8A; any image zoom timing is not recorded, so omit zoom or keep it instant. Cards reveal with the staggered spring motion in §8A when scrolled into view. On mobile the cards stack, image first, with generous padding.

## §8 Callback band and quality-control detail

A deep-petrol call-to-action band follows, headed for example "Independent inspections of your cargo", with one sentence offering personal, highly effective solutions tailored to individual requirements, and a brass pill button labelled "Request a call" that opens the demonstration modal with its callback form. The band may carry a faint oversized geometric wheat-ear shape in a lighter wash of petrol behind the copy. Text is white, centred or left-aligned in the same measure as other sections, with generous vertical padding.

Beneath it, a quality-control section headed for example "Quality control", with one sentence about a wide range of inspection services aimed at minimising any risk to the product. The detail content is a list headed "Vessel and barge inspections" with seven task items, each a short line with a small brass marker: draft survey; checking hold cleanliness and tightness before loading; loading supervision; sampling; weight control at port scales, covering wagon or truck weighing; determining cargo quality indicators; and sealing of holds. Present the list either as a two-column checklist on desktop or as an expandable accordion group in which this is the open panel and two or three further invented panels — for example "Warehouse and silo inspections", "Rail and road transport control", and "Pre-shipment inspection" — sit closed beneath it, each containing three or four invented task lines in the same style. Accordion expand and collapse timing is not recorded; keep it simple and instant apart from the colour transition on panel headers. On mobile the checklist becomes one column and accordion headers stay full-width touch targets.

## §9 International network and footer

The network section is headed for example "International network" and presents three office cards in a row. Each card shows a city name as its title, a fictional street address, an example-domain email, and a clearly fictional telephone number, with a small placeholder map or skyline image above, for example "[Placeholder: port skyline at dusk]". Invent three offices in the same spirit — a head office in a port city, a regional office inland, and a neighbouring-country office — without copying any real address, email, or phone number. Cards are white or pale mist with large radii and hairline borders; email and phone are example links. On mobile the cards stack.

The footer is deep petrol with white and reduced-opacity white text. Top area: the fictional wordmark and a short line about independent inspection, beside a "Social networks" group with two or three invented social links as simple inline icons pointing to example addresses. Beneath, a row with "Terms and conditions" and "Privacy policy" text links, a "Back to top" control with an upward arrow that scrolls to the hero, and a copyright line with an invented year and company name, for example "© 2026, VELDMAR SURVEY". A small "Website by" credit may close the footer, naming an invented studio. Footer links brighten on hover using the colour transition in §8A. No newsletter form, no legal footnote block, and no consent controls appear in the footer.

## §8A Motion Table

Trust order: rendered capture first, then measured stylesheet values, then script literals, each row labelled with its source. Anything not listed here, or marked "not recorded", must not be given an invented timing. Rendered capture at desktop and mobile widths recorded genuine started animations on both viewports; a single ten-second handoff animation and a single zero-duration animation on each viewport were excluded as loading artifacts, and no consent, cookie, popup, or spinner animations were present in the genuine counts or are replicated here.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline characters or words | Staggered fade-and-settle entrance, delays stepping through 200ms, 275ms, 350ms, 400ms, and 475ms | 400ms each | spring, slight overshoot, rendered as a sampled linear curve | rendered capture |
| Page load | Hero supporting lines, button, trust items | Fade-and-settle entrance, delays stepping 400ms, 600ms, 800ms, 900ms, 1000ms, 1100ms, 1200ms | 600ms each | spring with bounce 0.2 | rendered capture, script literal |
| Page load | One hero accent element | Longer fade-and-settle at 500ms delay | 800ms | spring with bounce 0.2 | rendered capture, script literal |
| Scroll into view | Section blocks, cards, list items | Fade-and-settle reveal, no delay | 600ms | spring with bounce 0.2 | rendered capture |
| Hover / focus | Links, nav items, year markers, card titles | Colour change | 400ms | cubic-bezier(0.44, 0, 0.56, 1) | rendered capture, measured CSS |
| Hover | Small controls | Colour change, faster variant in stylesheet | 150ms | not recorded | measured CSS |
| Scroll into view | Statistics numerals counting up | Count from zero to final value | not recorded | not recorded | — |
| Click | Timeline slide change | Slide or fade to next milestone | not recorded | not recorded | — |
| Click | Accordion panel open and close | Expand and collapse | not recorded | not recorded | — |
| Menu open (mobile) | Drawer and hamburger icon | Slide and morph to close icon | not recorded | not recorded | — |
| Modal open | Contact and callback dialog | Entrance | not recorded | not recorded | — |
| Ambient | Any looping or marquee motion | None observed | not recorded | not recorded | — |

Rendered capture evidence: at desktop width the capture recorded one hundred and thirty-nine genuine started animations after excluding the two loading artifacts — one hundred and fifteen 400ms staggered hero entrances, twenty-one 600ms spring entrances at the stepped delays above, and three 800ms entrances at 500ms delay, the triplication reflecting responsive variants of the same elements. At mobile width it recorded one hundred and ninety-nine genuine started animations: the same hero sequence, thirty-two additional 600ms scroll-into-view reveals at zero delay, and twenty-four 400ms colour transitions with the cubic-bezier easing above during interaction. Script literals corroborate the spring parameters: duration 0.6 seconds with bounce 0.2 and delays from 0.4 to 1.2 seconds for entrances, one 0.8-second variant at 0.5 seconds delay, and a 0.4-second spring for smaller interactive elements. No keyframe animations exist in the measured stylesheet; all motion is spring-driven entrance and reveal work plus colour transitions.

Reduced motion: honour the reduced-motion preference globally — no staggered entrances, no counting, no carousel sliding; final states shown at once, with colour transitions also removed.

## Responsive

Desktop, 1440 pixels and wider: full navigation with language selector, hero headline at its largest fluid size, trust strip in one row of four, statistics in one row of three, services two-by-two, offices in one row of three. Between 1024 and 1439 pixels: the same structure with tighter padding and a smaller hero headline. Between 768 and 1023 pixels: the header switches to the hamburger drawer at the 1024 breakpoint, about copy and visual stack, services remain two-by-two or go single-column depending on card width, offices may go two-plus-one. Below 768 pixels: single column throughout, hero headline roughly forty-two to sixty pixels, trust strip two-by-two then stacked, statistics stacked, timeline image over text with a scrollable year row, service and office cards stacked, buttons full-width or generously padded. Touch targets stay at least forty-four pixels tall. No horizontal scrolling at any width; the timeline year row is the only element allowed to scroll internally on mobile.

Honest limits: the desktop and mobile behaviours above are specified from the measured breakpoints and the rendered captures described in §8A. Any behaviour not observed in capture — exact drawer choreography, timeline slide timing, accordion timing, modal animation, counting duration — is marked "not recorded" rather than guessed, and the build should keep those interactions simple and instant or near-instant.

## What does not exist

- No real inspection, surveying, laboratory, fumigation, or certification functionality; no certificates, reports, or results that belong to anyone.
- No client login, portal, certificate lookup, sample tracking, or document upload. Navigation links to such areas do not exist.
- No contact form collecting cargo documents, identity, or financial details. The contact and callback actions open only the demonstration modal.
- No cookie banner, consent dialog, privacy-preferences centre, chat widget, messaging-app float, or tracking prompt.
- No pricing table, fee schedule, quote calculator, or service-level checker.
- No blog, news index, careers listings, or service sub-pages — menu and footer links to them are example addresses only.
- No real logos, accreditation seals, trade-body names, standard numbers presented as held, flags, or testimonials with real people. Accreditations are described generically and invented.
- No dark-mode toggle, search box, or working language versions. The language selector changes only its own label.
- No video, audio, autoplaying media, parallax scrolling, scroll-jacking, marquee, or pinned scroll sequences.
- No second page of any kind. The homepage is the whole build.

## Build

Build a single page with semantic landmarks: header, nav, main with one section per §3 to §9 block, and footer. Use one stylesheet built on the §1 palette as custom properties and the measured breakpoints. Implement the mobile drawer, language dropdown, timeline carousel, accordion group, and demonstration modal with buttons, aria-expanded, and Escape handling; implement entrance and reveal motion with an intersection observer that fires once per element, applying the §8A spring timings as CSS transitions or web animations with a slight overshoot curve, and settling immediately under reduced motion. The hero headline's visual character splitting must be aria-hidden, with the full heading text available to assistive technology. Placeholder visuals are styled boxes with captions and simple inline geometric shapes in palette colours, labelled with their descriptive text. The modal is a native dialog element or an equivalent focus-trapped overlay with a close button, containing only demonstration copy and the callback form that confirms inline. Keep JavaScript small and dependency-free; the page must render its full content with JavaScript disabled, with statistics showing final values, the first timeline milestone visible, and all accordion content reachable.

## Verify

- Palette audit: search the finished files for hex values; only the six §1 colours appear, and no colour is introduced by an image, icon, or shadow.
- Brand audit: search for any real company, trade body, standard, port authority, or publication name; none appears. Every link is an example address or in-page anchor; every email uses the example domain; every phone number is clearly fictional.
- Structure audit: exactly one top-level heading; sections appear in the §2 to §9 order; six navigation entries, four trust items, three statistics, seven timeline milestones, four service cards, seven quality-control tasks, and three office cards are present.
- Motion audit: every duration in the code matches a §8A row with its source; rows marked "not recorded" have no invented timing; entrances and reveals fire once; reduced motion disables movement.
- Responsive audit: check roughly 1440, 1024, 768, and 390 pixel widths for stacking order, drawer behaviour, two-by-two trust strip, scrollable year row, and no horizontal scroll.
- Interaction audit: drawer, dropdown, carousel, accordion, and modal are keyboard operable, close on Escape where appropriate, and return focus; the callback form confirms inline without sending; focus states are visible everywhere.
- Honesty audit: no cookie banner, no sensitive-data fields, no claim that real regulated or accredited services exist, and all figures, accreditations, offices, and milestones are clearly invented.
