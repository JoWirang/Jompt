---
title: Facet & Field Studio — Dark Green Website Sprint Studio for B2B Software Teams
sourceUrl: https://wegems.co/
siteType: Agency & Studio
author: tole
tags: agency, dark green, pricing, testimonials, marquee
---

# Facet & Field Studio — Dark Green Website Sprint Studio for B2B Software Teams

## Role

You are a senior front-end engineer and visual designer rebuilding a single marketing homepage for a fictional website design studio called Facet & Field Studio, which sells a three-week homepage sprint and full website redesigns to business-to-business software and technology companies. Work from this specification alone. Do not fetch, copy, or imitate any real studio, client, product, person, logo, photograph, quotation, price list, or legal text. Every name on the page — the studio, its ten clients, its four case studies, its six concept redesigns, and its seven reviewers — is invented here. Where a value is given as measured, use it exactly. Where motion or layout is marked not recorded, do not invent a precise-looking substitute and present it as measured.

## Goal

Build one self-contained, very dark green-black homepage that feels like a polished sales page for a small, confident studio: a sticky header, a huge friendly headline with one circled highlighted word, a row of ten client logos, a before-and-after comparison, four case studies with headline statistics, a slowly scrolling strip of concept redesign cards, a three-week process, seven testimonials, two pricing cards, eight frequently asked questions, a booking call to action, and a footer. The mood is warm despite the darkness — rounded type, pill buttons, bright light-green accents, one soft pink highlight, and generous spacing. Nothing books, buys, signs anyone in, or leaves the page.

## Rules

- Fictionalise everything: the studio is Facet & Field Studio. Client, project, concept, and reviewer names below are invented and must stay invented. Generic words such as "homepage sprint", "redesign", "strategy call", and "frequently asked questions" are fine. Do not name any real design tool, site builder, booking service, analytics service, or social network; describe them generically if needed.
- One homepage only. Do not build case-study pages, a blog, a booking flow, a checkout, a contact form, or a privacy page. Every link and button is an inert placeholder; clicking must not navigate away, open a calendar, submit anything, or start a purchase.
- No cookie, consent, or privacy banner or dialog of any kind, in any language. No announcement bar, intro loader, splash screen, percentage counter, age gate, or enter gate.
- No real photography, logos, screenshots, or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: project screenshot" or the invented client name as plain text for logo slots. Never hotlink an image and never embed a video, audio player, map, or booking widget.
- Links point at `.example` destinations or `#` anchors within the page. Any contact address uses a `.example` domain only, for example `hello@facet-and-field.example`.
- Use only the measured hex values in §1. The coral-red warning accent and the near-black text on green buttons are described in words; do not invent extra hex values for them. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a rounded, friendly geometric display sans for headings and buttons, and a plain neutral sans for body text.
- Motion timings come only from the §8A Motion Table. Anything marked not recorded stays static or changes instantly.
- The reference stylesheet has no reduced-motion rule, but the build must still respect `prefers-reduced-motion`: stop the marquee, remove hover fades and icon rotation, and show all content still and complete.
- Keep it accessible: semantic landmarks, one top-level heading, logical heading order, visible focus states in the light-green accent, sufficient contrast, captions on placeholder boxes, and real buttons where a control is a button.
- A single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the FAQ accordion and mobile menu. No frameworks, external requests, analytics, tracking, or web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other hexes:

- Green-black `#00140f` — the page background, edge to edge, and the sticky header ground.
- Deep green `#001a13` — deep panel surfaces: cards and section bands sitting slightly above the background.
- Subtle green `#002e22` — the lightest of the dark surfaces, for raised panels, tag chips, and hover-free emphasis areas.
- Warm off-white `#f8f4f1` — headings and primary text, and the pale panels used for light surfaces.
- Soft grey-green `#c6c7c4` — body text and secondary copy on the dark ground.
- Bright light green `#9fe870` — the primary accent: main buttons, highlights, checkmarks, statistics, and focus rings. Text on it is near-black, described in words only.
- Soft pink `#ffd4cd` — the secondary accent: the circled hero word's highlight, pale tag text, and small warm details.

Described in words only, with no measured hex used in the build: a coral-red for the warning icons in the "before" list, and near-black for text sitting on the light-green buttons.

Typography by character and measured size: headings and buttons use a rounded, friendly display sans, semibold to bold, tight line height around 1.1 and very slight negative letter spacing. The hero headline is about 64px on desktop; section headings about 48px; card and project titles step down through roughly 40px, 36px, 28px, and 20px. Body copy uses a plain neutral sans at 16–20px with line height around 1.4–1.6. Buttons are large, about 22px for primary and 18px for small buttons, semibold. Tags are about 16px. Layout tokens: content container about 1294px wide, large container about 1440px, section padding about 120px vertically, title gaps about 64px, grid gaps about 32px. Corners are generously rounded — roughly 8px, 10px, 12px, and 20px radii on cards and panels, fully pill-shaped buttons, and circular testimonial portraits.

## §2 Header and hero

A sticky dark header holds the studio wordmark as plain text on one side, four anchor links in the middle — "Our work", "Our process", "Pricing", "FAQ" — and a secondary pill button, "Book a call", on the other side. A three-line hamburger button exists for tablet widths and below, with a dropdown repeating the four links plus the booking button; in the build the dropdown may be shown as a static list or toggled with the measured line animation in §8A, but its links stay inert.

The hero is centred or left-aligned within the container with very large type: a headline in the spirit of "Websites that turn curious visitors into customers", with one word — "websites" — highlighted in soft pink and circled by a small hand-drawn-style ellipse outline. Beneath it, a supporting paragraph presenting the studio as a design-and-build shop for business software teams that turns weak homepages into ones that win customers, ready in three weeks. One primary light-green pill button follows, labelled in the spirit of "Let's fix your website", with a small side note that three places remain this month. Three trust bullets with light-green checkmarks sit under or beside the button: the sprint name with its starting price, readiness in three weeks rather than months, and everything handled for the client; the second and third bullets render at progressively reduced opacity. Below, a thin client logo bar shows ten invented client names as plain text in placeholder slots: Northbeam Ledger, Cinder API, Payroll Harbor, Mentor Loop, Language Foundry, Kite Metrics, Harbor Legal, Fieldstone Health, Bright Cartel, and Signal Pantry.

## §3 Before and after comparison

Two stacked or side-by-side blocks. The first heading reads in the spirit of "Before working with us", with a short introduction about software teams feeling stuck, then five problem statements, each with a small coral-red warning mark: the site launched quickly and already looks old; visitors arrive, scroll past, and never act; an AI-built site that looks identical to every rival; the team sees the problem but lacks the hours; past freelancers each handled a fragment with no clear outcome. The second heading reads in the spirit of "After working with us", introducing how it feels when one team runs the whole job, then five outcome statements with light-green lightning marks: a tight three-week sprint with a defined beginning, end, and output; a homepage that converts visitors into enquiries; a bespoke site with real character; a site that reflects how good the product is; one team covering strategy, design, and build. A primary pill button repeating the hero call to action closes the section.

## §4 Works gallery

A section heading in the spirit of "Real client work, measurable outcomes", a short introduction, and three headline statistics in large light-green type: 171% lead growth, 3x conversion events, and +36% organic search growth. Four project entries follow, each with a category tag chip, a title, a short description, a list of work done, a services line, a large rounded placeholder panel captioned "Placeholder: project screenshot", and a one-line client summary with an invented reviewer name and role:

1. Cinder API — technology, API platform. Imagery APIs sold worldwide; the old site failed to convert despite demand. Work: 100+ pages, seven language versions, a conversion-led layout, full search optimisation.
2. Payroll Harbor — software, HR and payroll. A payroll platform struggling to stand apart from long-established rivals. Work: 10+ pages of tidy interface design and 60+ bespoke illustrations.
3. Mentor Loop — education technology. A developer-education platform reaching over a million learners across three products needing one shared experience. Work: interfaces for all three platforms, thirteen coding-challenge designs, bespoke illustrations, an ongoing collaboration of over eighteen months.
4. Language Foundry — education platform. Teaching engineers across Europe for over fifteen years, with a site that hid its standing. Work: complete homepage overhaul, custom build, conversion and search work, layouts for every screen.

## §5 Concept redesigns marquee

A small subheading and a heading in the spirit of "Our concept redesigns", then a horizontally scrolling track of six rounded cards, each a placeholder panel captioned with an invented concept name — Mica Ledger, Camel Metrics, Laudable Health, Wego Freight, Centralize Ops, Crew Ledger — described as before-and-after redesign concepts. The six cards are duplicated in the markup so the loop is seamless, and the track scrolls continuously with the measured timing in §8A, pausing while hovered. A primary pill button, "Show me pricing", sits below the track.

## §6 Three-week process and testimonials

A process heading in the spirit of "How the sprint works" with a short subline, then three week blocks, each a rounded deep-green card: Week 1, planning and wireframes — studying the product, users, and goals, agreeing direction before design; deliverables are a style board, an agreed page structure, and a settled wording direction. Week 2, design — the homepage designed and reviewed with two revision rounds included, nothing built until the client is happy; deliverables are the complete mockup, desktop and phone layouts, and the two rounds. Week 3, build — the approved design built responsively and easy to manage; deliverables are the launched homepage, search optimisation with a 90+ speed score, an editable content system, and two weeks of aftercare.

Testimonials follow under a heading in the spirit of "Don't take our word for it": seven entries, each with a circular placeholder portrait panel, an invented name and role, and one short invented summary line — for example a marketing manager whose rebuilt site lifted leads sharply, a founder given a character they never expected, a platform founder praising collaboration, an education founder praising polish, a creative-studio founder praising a flawless process, an agency founder praising quick delivery, and a product founder praising migration help. Small star marks may accompany each entry. No real person, company, or quotation is reproduced.

## §7 Pricing, FAQ, booking, and footer

Pricing sits under a heading in the spirit of "Simple, transparent pricing" with a subline about paying once, with no hourly rates or surprise bills. Two rounded cards: "Homepage Sprint", flagged as the recommended option, described as turning a weak homepage into one that converts in three weeks with strategy, design, and build included, priced "From $2,499 one-time payment", with a primary button, a ready-in-three-weeks note, and included features grouped under Strategy, Design, Development, and Quality and Launch, three to four short items each. "Full Website Redesign", for teams needing more than one page, priced "From $4,999 one-time payment", with a primary button and a list covering everything in the first package plus extra pages, an editable blog, bespoke motion, wording help, deeper search optimisation, fast loading, sitemap and redirects, analytics setup, and price and timing agreed in advance. Buttons are inert.

Eight frequently asked questions follow as an accordion, all closed at rest, covering what the sprint includes, why this builder over a traditional content system, why the studio over a cheaper freelancer, what the client must supply, revision limits, post-launch care, delays past three weeks, and the free strategy call. Questions and answers are short invented paraphrases. Opening one closes the others; the chevron icon rotates with the measured timing in §8A.

The final call to action has a heading in the spirit of "Book your free strategy session", a paragraph describing a half-hour review of the current site and a rebuild map without sales pressure, an availability note that a few places remain this month, and a tall inert placeholder panel captioned "Placeholder: booking calendar" where an embed would sit. A closing two-line tagline in large type ends the section, invented for this fictional studio in the spirit of: the product is the jewel, and the homepage is its setting.

The footer repeats the wordmark and tagline, a navigation column (work, process, pricing, book a call), a services column (website development, interface design, homepage sprint, full redesign), two inert social buttons shown as labelled squares without naming real networks, and a copyright line with the fictional studio name.

## §8A Motion Table

Rendered capture at desktop 1440x900 and mobile 390x844 (scroll and hover passes, no consent control touched) started 256 desktop and 73 mobile animations, confirming the measured stylesheet timings below: the 40000ms linear marquee, 150ms ease hover opacity fades, 200ms footer fades, and the 250ms hamburger line transform on mobile all fired as rendered. A 2000ms linear pulse on small status dots also rendered in both viewports. Third-party booking-widget loader and overlay animations seen in capture are excluded and never built. Anything not listed is not recorded and stays static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Concept redesigns marquee scroll | Continuous, automatic | Marquee track of six duplicated cards | 40000ms | Not recorded | linear, infinite iterations | Rendered-confirmed (measured stylesheet agrees): track translates from no offset to half its width; hovering the wrapper pauses it. |
| 2 | Header nav link hover fade | Hover | Four header anchor links | 150ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): opacity eases to 0.88 on hover. |
| 3 | Secondary button hover fade | Hover | "Book a call" buttons | 150ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): opacity eases to 0.88 on hover. |
| 4 | Primary button hover fade | Hover | Light-green pill buttons | 150ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): opacity eases to 0.88 on hover. |
| 5 | Dropdown link hover fade | Hover | Mobile dropdown links | 150ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): opacity eases to 0.88 on hover. |
| 6 | Works external-link hover fade | Hover | Small external-link icons on projects | 150ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): opacity eases to full on hover. |
| 7 | FAQ chevron rotation | Click question header | FAQ item icon | 300ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): icon rotates 180 degrees when open; the more specific rule wins over a 250ms base rule. |
| 8 | Footer link hover fade | Hover | Footer navigation and services links | 200ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): opacity eases to full on hover. |
| 9 | Footer social button hover | Hover | Two social squares | 200ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): background lightens on hover. |
| 10 | Hamburger line animation | Click hamburger | Three menu lines | 250ms | Not recorded | ease | Rendered-confirmed (measured stylesheet agrees): transform and opacity ease as lines form a close icon. |
| 11 | Section reveal on scroll | Scroll into view | Page sections | Not recorded | Not recorded | Not recorded | No reveal mechanism exists in the measured stylesheet or script; sections render at their final state. Do not add fade-ins. |
| 12 | Status dot pulse | Continuous, automatic | Small availability dots | 2000ms | 0ms | linear, infinite | Rendered in both viewports. |
| 13 | Page load entrance | Load | Whole page | Not recorded — none | Not recorded | Not recorded | No loader, gate, or entrance sequence. Content is simply there. |

## Responsive

Measured breakpoints are at most 991px, 767px, and 479px wide. Honest limits: no mobile layout was visually verified beyond those measured breakpoints, so the narrow layout is a structural choice, not a claimed reproduction. The container narrows with generous side padding; below tablet width the header links give way to the hamburger and dropdown; hero type scales down from its desktop size while staying the largest text on the page; before-and-after blocks, project entries, process cards, testimonials, and pricing cards stack in a single column; the logo bar wraps; the marquee keeps scrolling with smaller cards; statistics stack or wrap without shrinking below legibility. Nothing visible on desktop is hidden on mobile except the header link row, which moves into the dropdown.

## What does not exist

No booking calendar or embed, no contact or newsletter form, no search box, no checkout or payment flow, no sign-in, no blog or case-study detail pages, no privacy or terms page, no cookie or consent dialog, no announcement bar, no loader or enter gate, no video or audio, no real photography, logos, or screenshots, no external fonts or requests, no analytics or tracking, and no scroll-triggered reveal animation. Social buttons are unlabelled-by-network inert squares. The only continuous motion is the marquee.

## Build

Single self-contained HTML file, embedded CSS, minimal vanilla JavaScript only for the FAQ accordion and mobile menu toggle; the page must read completely with JavaScript disabled, FAQ answers present in the markup. Placeholder panels are flat colour with captions. The marquee duplicates its six cards once for the seamless loop and pauses on hover. Hover fades use exactly the §8A values. Under `prefers-reduced-motion`, the marquee is static with all six cards visible, fades and rotations are instant, and nothing loops.

## Verify

Check: exactly one top-level heading; ten logo slots, five problems, five outcomes, four projects, three statistics, six marquee cards duplicated once, three process weeks, seven testimonials, two pricing cards with the stated prices, eight closed FAQ items; only the seven §1 hex values appear; no real brand, client, person, tool, or network name anywhere; every link is an example destination or anchor and every button inert; no form, input, iframe, video, or external request; marquee timing, hover fades, chevron rotation, and hamburger timing match §8A exactly; reduced-motion stops all looping; keyboard focus is visible throughout; and the page holds together at desktop, tablet, and phone widths without horizontal scrolling.
