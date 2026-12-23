---
title: Northbeam Studio
sourceUrl: https://www.hk-build.de/en/
siteType: Agency & Studio
author: tole
tags: agency, web-design, software, 3d-visualization, automation
---

# Northbeam Studio — Digital Agency for Web, Software and 3D

## Role

You are a senior front-end developer and visual designer recreating a long, conversion-led agency homepage. The fictional studio is Northbeam Studio, a small personally managed team that combines three offers under one roof: websites and online shops with search visibility, custom software and controlled automation, and photorealistic 3D architectural visualisation. Everything on the page — brand, people, clients, projects, figures, prices and copy — is invented for this replica. Do not import real company names, real client names, real addresses, real phone numbers or real testimonials. Where the layout calls for photography or renderings, use clearly labelled placeholder boxes with descriptive captions instead of external images.

## Goal

Produce a single-page marketing site that feels like a serious, engineering-minded agency rather than a playful creative boutique. The visitor should understand within the first viewport that the studio sells outcomes — more enquiries, less manual admin, or a property project made visible before it exists — and should repeatedly meet a calm, low-pressure next step: describe a goal, receive a written recommendation, then decide. The page is long and argumentative: it moves from promise, to service finder, to three core services, to proof, to a worked pricing example, to industry-specific systems, to risk-reduction principles, and finally to a contact call to action and a dense footer. Preserve that argument order; do not compress it into a short landing page.

## Rules

- Fictional content only. Invented brand, invented clients, invented statistics, invented prices. Contact details use a `.example` address such as `hello@northbeam.example` and links point to `#` anchors or `.example` destinations.
- No cookie banner, consent bar, privacy pop-up or tracking notice anywhere in the replica.
- No external images, fonts or scripts. Media is represented by labelled placeholder boxes with a thin border, a soft background and a caption naming what would appear there.
- Colours come only from the measured palette in §1. Do not introduce additional hues; tints are made with opacity of palette colours over white or navy.
- Typography is described by character only. Use a condensed, uppercase, slightly industrial display face for headings and a clean humanist sans for body text, both from system-available stacks.
- Motion follows §8A exactly. Durations and easings listed there are measured; anything marked "not recorded" must stay subtle and must not be given an invented millisecond value in code comments or documentation.
- Respect `prefers-reduced-motion`: disable card lifts, marquee drift and reveal transforms, leaving opacity-only or instant state changes.
- Every interactive element needs a visible focus state, and the skip link must be the first focusable element.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Paper white `#fff` — page background, cards, text on navy and red.
- Soft warm off-white `#f8f8fa` — alternating section bands and placeholder fills.
- Deep navy `#1f3347` — dark section bands, footer, secondary buttons, headings on light.
- Signal red `#e00821` — primary calls to action, eyebrows, progress bar, hover accents.
- Near-black ink `#1d1d1f` — body text on light backgrounds.
- Mid grey `#6e6e73` — secondary text, captions, meta labels.
- Hairline blue-grey `#dce1e6` — card borders, dividers, table rules.

Red is used sparingly: one primary button per viewport, small eyebrow labels, the scroll-progress bar and hover states. Navy carries the large dark bands so the page alternates light, off-white and navy in a steady rhythm. A red-to-darker-red diagonal gradient is permitted on the primary button and on one word of the hero headline; a navy diagonal gradient is permitted on dark bands. Shadows are soft and low: small cards use a barely visible lift, hovered cards a deeper soft shadow with a faint red tint on primary buttons.

Type character: headings use a tall, condensed, uppercase display sans with tight letter spacing and line height near 1.0–1.1, giving an architectural, signage-like voice. Body copy uses a neutral humanist sans at 16–18px with line height around 1.6. Eyebrow labels are 12px, uppercase, letter-spaced, semibold, usually red on light and white at reduced opacity on navy. Hero headline scales fluidly, roughly 40px on small phones up to about 64–112px on wide screens using a clamp; section headings clamp roughly 29–40px; card titles sit near 20–24px in the display face. Numbers in stat blocks use the display face at large sizes so figures read like signage.

Layout constants: content container about 1200px maximum, 92% width on smaller screens and 94% on very small phones. Section vertical padding is generous, clamping from about 80px to 128px on desktop and shrinking to roughly 32–48px on phones. Corner radius is friendly but not bubbly: small controls about 10px, cards about 16px, large panels about 22–28px, pills fully rounded. Icon chips are rounded squares of about 8px radius rather than circles.

## Header and navigation

A fixed top bar, about 80px tall on desktop, white at near-full opacity with a hairline bottom border that gains a soft shadow and shrinks slightly once the page is scrolled. Left: a square logo placeholder box, about 48px, navy with a red left edge, beside the wordmark "Northbeam Studio" in the display face and a small grey subtitle "Software & Digital". Centre-right: navigation links in 15px grey that darken on hover, each with a red underline that grows from zero to full width. One featured link, naming the studio's joint marketplace venture, is red and permanently underlined. Three items open dropdown panels grouping services: automation and software, web and marketing, and media; the panels are white cards with hairline borders, soft shadow and a short list of plain links. Right: a three-way language switcher rendered as small pill buttons with the active language filled navy, then a red primary button "Request a tailored quote". A thin red scroll-progress bar, a few pixels tall, sits at the very top edge and fills with page scroll. On mobile the links collapse behind a hamburger button; the opened menu is a full-width white panel under the bar listing grouped links, the language pills and a full-width red quote button. A skip-to-content link appears on focus.

## Hero

The hero sits on white with a faint blueprint grid — hairline lines at low opacity, masked so they fade toward one corner — and generous top padding clearing the fixed header. An eyebrow line reads "Websites & visibility · software & automation · 3D visualisation" in red uppercase. The headline is two display-face lines: "Digital agency for websites, software" in navy, then "and 3D visualisation." with a red gradient clipped into the text. Below, a paragraph of about three lines explains that the studio builds websites and shops, improves visibility in agreed markets, digitises workflows with software and automation, and turns building plans into photorealistic images, personally managed from one city. Two buttons follow: red primary "Discuss your project" and navy-outline secondary "View solutions". Under the buttons, a proof strip in small grey text lists three short claims separated by dots, such as a count of client projects across two countries, the joint marketplace, and a named visualisation project. To the right or below on smaller screens, a large placeholder box labelled "Placeholder: 3D street view of a semi-detached housing project" with a smaller overlapping card labelled "Placeholder: client website on a phone". The hero content column is capped near 1000px so the headline wraps into strong, short lines.

## Service finder

An off-white band titled "Find the right service" with three columns. Each column has a small red eyebrow, a display-face heading and a plain list of links with hairline separators: "Websites & shops" listing web design, online shops, restaurant ordering and maintenance; "Visibility & media" listing search optimisation, paid search, video ads, brand films and 3D visualisation; "Software & AI" listing AI consulting, automation, local AI, apps and a construction app, plus pricing. Links darken and nudge on hover. This section is deliberately utilitarian — a directory, not a sales pitch — and it collapses to a single stacked column on mobile.

## Three core services

A white section with eyebrow "Three core services" and heading "Win enquiries, reduce admin or make a building project visible", followed by a short instruction to name the concrete outcome so the studio can recommend a service and define scope in writing. Three large cards in a row, each with a rounded-square icon chip, a display-face title, two or three sentences and a text link with an arrow: "Websites, online shops & visibility", "Software, apps & automation" and "3D visualisation & project marketing". Cards have hairline borders, white fill and a hover lift. Below the cards, a wide navy strip asks whether a standard tool, automation, local AI or custom software fits, and offers an "Assess your opportunity" link. A second wide card introduces the joint marketplace venture — an online marketplace for wheels and tyres with mobile apps planned — with a placeholder box labelled "Placeholder: marketplace product grid" and an explore link.

## Client marquee and outcome proof

A logo marquee of nine fictional client names in the display face, muted grey, duplicated once so the track can loop seamlessly, drifting slowly and pausing under reduced motion. Under it, a proof section with eyebrow "Customer outcomes" and heading "A client project, a concrete insight". One large card presents a single clearly labelled customer statement — for example an invented retailer reporting roughly a third more revenue after a shop relaunch — with an explicit caveat that the comparison period and underlying data are not published and that this is not an outcome guarantee. A link leads to the fictional case study. The honesty caveat is part of the design: small grey text, never hidden.

## Website, shop and visibility detail

A navy band with heading "Individually developed and aligned with your target market" and an intro paragraph arguing that a digital presence should explain the offer, provide a sound search foundation and guide prospects to the right next step. Three feature rows or cards follow: "Custom website" (structure, design and enquiry path shaped around the business, not a template), "Custom online shop" (product logic, ordering, payment, shipping and integrations built around operations) and "Visibility for each target market" (organic search, multilingual landing pages and paid search planned around market, language and real demand). Each ends with a text link such as "Plan your website". On navy, body text is white at reduced opacity, headings are white, and icon chips use translucent white fills with a red left border appearing on hover.

## 3D visualisation feature

A light section split into text and media. Eyebrow "3D architectural visualisation", heading "Show what has not been built yet." Copy explains that floor plans, sections and elevations become a consistent photorealistic image series for a house, property or development, with exterior and interior views from one coordinated model. A pricing note in a bordered box states an invented starting price per exterior view excluding tax and two consolidated revision rounds. Links offer the project gallery and architectural films for off-plan sales. The media side is a tall placeholder box labelled "Placeholder: aerial 3D view of a housing project" with a smaller overlapping placeholder labelled "Placeholder: interior visualisation, living space".

## Worked pricing example

An off-white band with eyebrow "Search visibility · local calculation example" and heading "When can local visibility make commercial sense?" A paragraph sets out an invented monthly package price, the twelve-month total and that initial analysis is included within the written scope. Three stat cards follow: contribution per order, additional orders needed within a year, and the resulting example total, each with a large display-face figure and a one-line explanation. Below, careful small print states this is a simplified calculation, not a performance guarantee, defines contribution margin, and lists the conditions the package covers: one website, one city or region, one language, with extra markets only when quoted in writing. A red button invites the visitor to check their own potential. The tone is arithmetic and transparent rather than hype-driven.

## Studies and context

Two side-by-side cards citing invented-but-plausible industry studies: one about click-through rates by search position, one about reviews influencing choice, each with a source line and a closing note that the studies describe average behaviour, not client results or ranking guarantees. Figures are large display-face numbers; body text stays small and grey. These cards sit on white with hairline borders and no imagery.

## References grid

Eyebrow "References", heading "Real projects, not interchangeable promises", and a line noting every reference is publicly linked so visitors can review the work before making contact. A grid of nine project cards, three across on desktop. Each card has a placeholder box labelled with the fictional project type, a display-face project name, one sentence describing the work — multilingual corporate site with product catalogue, boutique hotel website, shop for delicatessen products, property-management site, restaurant site, packaging site, martial-arts gym site and similar — and a "Visit website" link to a `.example` address. On hover the placeholder image area scales slightly and a navy overlay fades in with the link. A closing link offers all client work.

## Industry systems

A navy, angled-top band with faint blueprint grid, eyebrow "Digital systems for your industry" and heading "Win more enquiries. Spend less time on admin." Three industry cards: trades and building services (structured quote requests, variations, site documentation, reminders), tax firms and professional practices (onboarding, document requests, inbox triage, deadline reminders without automating professional judgement), and property management (tenant enquiries, damage reports, contractor coordination, traceable reporting). Each card has an icon chip whose colours invert on hover — background, border and glyph colour transition together — plus a short paragraph and a link. Below, a feature panel presents the studio's construction management app: three sub-features covering time tracking with location stamps, electronic invoicing with export, and team chat with scheduling and photo documentation, with invented screen and module counts and links to all features and pricing.

## Principles and final call to action

A white section, eyebrow "Why Northbeam", heading "Less risk in every decision", with three principle cards: "Clear scope" (services, exclusions and third-party costs documented before work begins), "Direct contact" (personal support without anonymous handoffs) and "You stay in control" (critical steps, budgets and paid services only proceed with approval). Then the closing band: a red, angled-top panel with white text, eyebrow "Check first, then decide", heading "Which next step will genuinely help your business?", a sentence promising a clear recommendation usually within two working days, and two buttons — white primary "Request a free potential check" and outlined secondary with a fictional phone number. A floating chat launcher pill sits at the bottom corner labelled "AI project assistant", and a circular back-to-top button appears after scrolling.

## Footer

A navy footer continuing the closing band without a visible seam. Top area: logo placeholder and wordmark, a one-line summary of the three offers, then link columns — Services, Web & Marketing, Contact, Company — with small white-at-reduced-opacity links that turn red and shift slightly on hover and press. Contact column shows `hello@northbeam.example`, a fictional phone number and a contact-form link. Bottom row: copyright line with the fictional company name, "All rights reserved", the fictional city and country, and legal links. Footer text must remain legible against navy at all sizes.

## §8A Motion Table

Motion is restrained and functional. Measured values below come from rendered capture and the homepage's own stylesheets; unobserved behaviour is marked "not recorded" and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page scroll | Scroll-progress bar | Width fills with scroll position | 100ms | linear |
| Page scroll | Fixed header | Height shrinks, shadow appears | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Primary button | Lift, shadow deepens | 350ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Secondary button | Background, border and text colour swap | 350ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Navigation link underline | Width grows to full | 300ms | ease |
| Hover | Language pill | Background and text colour swap | 200ms | ease |
| Hover | Reference card overlay | Navy overlay opacity fades in | 400ms | ease |
| Hover | Reference card image | Slight scale up | 600ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Industry icon chip | Background, border and glyph colour invert | 400ms | ease |
| Scroll into view | Back-to-top button | Fades and rises into place, visibility toggles | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Tap | Mobile menu panel | Visibility and opacity toggle | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Press | Buttons | Slight scale down to about 0.98 | not recorded | not recorded |
| Idle loop | Client name marquee | Track translates to −50% and loops | 30000ms | linear |
| Idle loop | Hero phone placeholder | Gentle vertical float with slight rotation | 6000ms | ease-in-out |
| Load | Hero headline lines | Reveal rise with a short stagger delay | not recorded | not recorded |
| Scroll into view | Section content | Fade and rise reveal, staggered delays up to about 600ms | not recorded | not recorded |

Reveal delays observed in styles step through roughly 100ms, 150ms, 200ms, 250ms, 300ms, 350ms, 400ms, 450ms, 500ms and 600ms; use these as stagger steps only, without inventing a base reveal duration. Card hover lifts use a 400ms ease transition on transform and shadow. The marquee and float loops stop entirely under `prefers-reduced-motion`, and reveal transforms are removed so content is never hidden waiting for animation.

## Responsive

Breakpoints cluster around 1279px, 1100px, 1024px, 900px, 768px, 700px, 600px, 480px, 390px and 360px. Below about 1280px the desktop navigation gives way to the hamburger and mobile panel, the header drops to about 60px tall and to about 56px when scrolled, and the hero phone placeholder is hidden so the headline owns the first screen. Three-column grids become one column at phone widths; the references grid steps from three columns to two, then one. Section padding and heading sizes clamp down as described in §1, the container widens to 92% and then 94%, and button groups stack vertically with full-width buttons on narrow screens. The language pills remain reachable inside the mobile menu. Both a desktop viewport around 1440×900 and a mobile viewport around 390×844 were observed for this specification; intermediate widths follow the breakpoint rules above but were not individually verified, so treat tablet behaviour as interpolated rather than confirmed. The page is long — roughly ten thousand pixels on desktop and considerably more on mobile — and the scroll-progress bar plus back-to-top button exist precisely because of that length.

## What does not exist

There is no cookie or consent banner, no newsletter pop-up, no exit-intent modal, no autoplay video, no testimonial carousel, no pricing toggle, no dark-mode switch, no account login, no shopping cart and no checkout. There are no real client logos, no real photography and no embedded maps or social feeds. The chat launcher is a visual element only in this replica; it does not open a working assistant. Dropdown menus contain plain links only — no mega-menu imagery. Nothing on the page requires JavaScript to be readable: with scripting disabled, all sections, links and the footer remain fully present.

## Build

Build a single static page with semantic landmarks: header, nav, main with one section per block above in the stated order, and footer. Use CSS custom properties for the seven palette colours, container width, radii and section padding. Implement the blueprint grid with layered linear gradients at low opacity and a radial mask. Implement the marquee by duplicating the client list once and translating the track. Implement scroll progress and the scrolled-header state with a small scroll listener, reveals with an intersection observer adding a visible class, and the mobile menu with a button toggling a class and `aria-expanded`. Keep all copy fictional, all media as labelled placeholder boxes, and all contact points on `.example` addresses. No external requests of any kind.

## Verify

Check that the header shrinks and gains shadow on scroll, the progress bar fills smoothly, dropdowns open on hover and focus, the mobile menu opens and closes with correct ARIA state, and the language pills show one active state. Hover every card type and confirm the lift, overlay and icon inversion match §8A timings. Confirm the marquee loops without a visible jump and stops under reduced motion. Resize through 1440px, 1024px, 768px and 390px widths and confirm no horizontal scrolling, no overlapping placeholder cards and full-width stacked buttons on phones. Search the finished page for any real brand names, real domains, non-`.example` email addresses and any consent or cookie UI; all must be absent. Finally, disable JavaScript and confirm the entire page remains readable and navigable.
