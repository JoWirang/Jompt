---
title: Kestrel Grid Services
sourceUrl: https://www.primes.com.au/
siteType: Business & Services
author: tole
tags: critical-infrastructure, monochrome, mega-menu, marquee, case-study
---

# Kestrel Grid Services

## Role

You are a front-end developer building a one-page marketing site for Kestrel Grid Services, a fictional integrated building-services contractor. The company designs, installs, and maintains the invisible systems inside demanding buildings: electrical distribution, data and communications cabling, hydraulics, connected technology and audiovisual systems, electronic security, and round-the-clock maintenance. Its customers are builders, data-centre operators, hospitals, energy providers, and commercial and residential developers who cannot afford downtime. The tone is calm, exact, and quietly confident — an engineering firm that lets scale and delivery record do the persuading.

The page is long, monochrome, and grid-driven. In live order it contains: a skip-to-content link; a fixed header with a wordmark on the left and five top-level items (Divisions, Sectors, Projects, About, News) plus a Contact button on the right, where Divisions and Sectors open full-width mega menus on hover; a hero with the oversized headline "Precision at hyperscale.", a supporting sentence about critical data-centre and complex construction delivery across two fictional countries, and a large media panel with a smaller overlapping device panel; a statistics band of four figures (2 countries, 5 integrated divisions, 550+ experts, 3,500+ projects delivered) each with a short caption; a divisions section headed "Five divisions. One delivery team." with five service rows or cards (Electrical & Communications, Hydraulics, Technology, Security, Maintenance), each with a description and a read-more link; a trusted-partners logo marquee of bordered logo cards scrolling horizontally in a loop; a featured project block about electrical and communications work, with a large project panel, a deliverables list (main switchboards, power distribution units, automatic transfer switches, uninterruptible power supplies, cable containment and copper submains), and a link to all case studies; a sectors grid of six cards (Data centres, Health, Energy, Robotics & automation, Commercial, Residential), each with a one-line promise and a read-more link, some cards repeated in a sliding arrangement; an internationally certified strip with three certification badges scrolling as a marquee; a careers block inviting people to build their career with the company; a latest-news block with two article cards and a media-centre link; a contact section headed "Ready to build what's next?" with a form (Name, Company, Email, Phone, Message with a 600-character counter, and a Submit button, required fields marked); and a footer repeating the headline, a copyright line, columns of company, division, and sector links, a connect column, and legal links. That is the whole page.

Everything is fictional: the company, every project, client, partner, certification body reference, statistic, article, and person named below is invented for this build, and the numbers are illustrative rather than claims about any real firm. Media — hero footage, project photography, partner logos, certification badges, article images — is represented by labelled placeholder panels in the palette tones, never by embedded images, video files, or external assets. The contact form is presentational: submitting it goes nowhere and sends nothing. Navigation, mega-menu, marquee, and hover behaviours work in-page; outbound links point to .example addresses or in-page anchors.

Add nothing beyond this specification: no blog index, no pricing, no team grid, no shop, no newsletter field, no search, no account area, no chat widget, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

Build a single self-contained page that feels like critical infrastructure rendered as a website: near-black and white planes, hairline borders, very large grotesque headlines set tight, small monospace-flavoured labels, generous vertical rhythm, and motion that is restrained and mechanical — panels fade and settle, menus unfold with staggered columns, and two marquees drift at a constant linear pace. A visitor should understand within one screen that this is one accountable team for five technical divisions, and within one scroll that it operates at hyperscale. The page must remain fully readable with JavaScript disabled except for the mega menus, marquees, and reveal animations, which degrade to static, visible content.

## Rules

- Fictionalise everything. The company name is Kestrel Grid Services throughout. Invent project names, partner names, article titles, and place references; never copy real names, addresses, phone numbers, or registration details from anywhere.
- Use only the seven palette values in §1. Do not introduce accent colours, gradients with hue, or coloured status indicators; emphasis comes from inversion (white on near-black), scale, and weight.
- Type is described by character only. Do not name or load any specific commercial typeface; use system grotesque and monospace stacks that match the described character.
- All media are placeholder boxes: flat palette-tone panels with a small centred label describing the intended asset, for example "Hero media — data hall aisle" or "Partner logo". No external images, no stock photography, no embedded video, no icon fonts. Simple inline SVG line icons drawn by hand are allowed for arrows and menu markers.
- Links that would leave the page point to .example addresses (for example https://kestrel-grid.example/divisions) or to in-page anchors. No real domains anywhere in the build.
- The contact form never transmits data. On submit, prevent the default action and show a quiet inline confirmation line; do not store, log, or send field values.
- Motion must respect prefers-reduced-motion: marquees stop, reveals become instant, and staggered menu columns appear together.
- Interactive elements are keyboard reachable with a visible focus outline offset from the element; mega menus open on focus-within as well as hover, and the mobile menu button exposes aria-expanded.
- Do not add a consent banner, cookie notice, age gate, newsletter pop-up, or chat widget, even as a decorative element.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for every surface, border, and text colour:

- Ink near-black `#212123` — primary text on light ground, dark section backgrounds, header text, footer ground.
- Deep graphite `#2e2e2e` — secondary dark panels, hover states on dark buttons, division card grounds where inverted.
- Mid grey text `#4b4b4b` — body copy on white, captions, form labels.
- Tertiary grey `#7b7b7b` — small metadata, counters, placeholder labels, disabled-looking text.
- Pale border grey `#cfcfcf` — hairline rules, card borders, table-like dividers between statistics and divisions.
- Light panel grey `#d5d5d5` — placeholder media panels, logo-card grounds on light sections, skeleton-like blocks.
- White `#ffffff` — page ground, text on dark, form fields, logo cards.

No other hex values. Translucent overlays are made by applying opacity to these colours, never by introducing new tints. The overall impression is a strict black-white-grey system: white sections alternate with near-black sections, hairlines do the structural work, and placeholder panels sit in light grey so the layout reads even without photography.

Typography by character: headlines use a tight, neutral grotesque sans with slightly condensed proportions, medium weight, negative letter-spacing, and line-height close to 1.0, set at fluid sizes that clamp between roughly 2.5rem on small screens and about 7rem on wide screens for the hero, with section headlines in the 2rem to 4.5rem range. Body copy uses the same grotesque family at a fluid 0.875rem to 0.9375rem, line-height around 1.5, in mid grey. Eyebrow labels, statistic captions, form counters, and footer microcopy use a monospace-flavoured voice at small sizes with modest letter-spacing, giving the page its technical, drawing-office character. Buttons and navigation links are grotesque, small, medium weight, sentence case. Numbers in the statistics band are set large in the grotesque, tabular in feel, with the unit or plus sign kept at the same size.

Shape language: corners are mostly square or barely rounded. Buttons and chips use a small radius around 4px to 6px; large media and content panels use a variable radius around 14px to 16px; logo and certification cards use about 12px; pill-shaped elements, where they appear, are fully rounded. Borders are 1px hairlines in pale grey on light ground and in translucent white on dark ground. Shadows are essentially absent; separation comes from borders and tonal contrast.

Layout: a centred container with fluid side gutters, content capped at a wide maximum (around 1440px of usable width), a twelve-column feel on desktop collapsing to a single column on mobile. Vertical spacing between sections is large and fluid, scaling with viewport width. Breakpoints that matter are 480px, 768px, and 1024px, with a further widening step at 1280px; the header switches between desktop and mobile forms at 1024px.

## §2 Header and mega menus

The header is fixed to the top, full width, white or translucent white over the hero, with a hairline bottom border appearing once the page scrolls. Left: the Kestrel Grid Services wordmark in near-black grotesque, compact, roughly 129px wide on mobile. Right on desktop: five text items — Divisions, Sectors, Projects, About, News — followed by a solid near-black Contact button with white text and a small radius. Nav link colour transitions over 200ms on hover, darkening or lightening against a subtle overlay panel behind the menu.

Divisions and Sectors each open a mega menu on hover or focus: a full-width white panel drops below the header, its height animating over 400ms, while an overlay behind it fades in opacity over 400ms. Inside, columns of links fade in with a 250ms reveal, staggered by 40ms per column (delays of 0ms, 40ms, 80ms, 120ms, 160ms, and 200ms across six columns). Each column has a small monospace heading and a stack of grotesque links; hovering a link transitions its colour over 200ms. The panel closes when the pointer leaves both the item and the panel, or when focus leaves. Only one mega menu is open at a time.

Below 1024px the header becomes a mobile bar: wordmark left, a solid Menu button right. Tapping Menu slides and fades a full-height panel in over 300ms with a 100ms delay, over a dimming overlay that fades over 400ms. Menu items reveal one after another, each fading in while rising 20px over 300ms, staggered in 50ms steps starting at a 200ms delay (200ms, 250ms, 300ms, 350ms, 400ms, 450ms for six items). The button label toggles between Menu and Close, and aria-expanded tracks the state. A region-switcher style dropdown, if included in the header utilities, reveals with a 200ms fade and a 4px upward settle; keep it fictional with two invented region labels.

## §3 Hero

The hero occupies most of the first viewport on a white ground. A small monospace eyebrow sits above the headline. The headline "Precision at hyperscale." is set at the largest fluid step, near-black, tight leading, breaking across two lines on desktop and stacking naturally on mobile. Beneath or beside it, a supporting paragraph in mid grey explains that the team is trusted to deliver critical data-centre projects and technically complex construction across two countries, kept to two or three lines at reading width.

Below the text sits the hero media composition: a large wide placeholder panel labelled "Hero media — data hall aisle, placeholder" with the large panel radius, and a smaller overlapping device panel offset toward one corner, labelled "Hero device — monitoring dashboard, placeholder". On load, the media panel animates in with a long, slow web-animation reveal of 1400ms beginning after a 1400ms delay, filling both ways so it starts hidden and settles visible; the device panel follows with a 900ms reveal after a 500ms delay. Both use a smooth ease-out character. A simpler fade for the media box (250ms, 100ms delay) is the fallback if the long reveal is reduced. Nothing in the hero loops, pulses, or autoplays; after the entrance the hero is still. A scroll hint is not required.

## §4 Statistics band

Directly under the hero, a four-column band separated by hairlines presents: "2" with the caption "Countries" and a line about delivering complex infrastructure across two countries; "5" with "Integrated divisions" and a line about one accountable team across electrical, security, technology, hydraulics, and maintenance; "550+" with "Experts" and a line about a skilled, long-tenured workforce; and "3,500+" with "Projects delivered" and a line about a portfolio completed with leading builders, operators, and institutions. Figures are large grotesque numerals; captions are monospace small caps in feel; supporting lines are mid-grey body text. Columns are divided by vertical hairlines on desktop and stack with horizontal hairlines on mobile. No count-up animation is specified; figures are present as text from the start, because an unobserved count-up must not be invented.

## §5 Divisions

A section headed "Five divisions. One delivery team." with an introductory paragraph explaining that electrical, security, technology, hydraulics, and maintenance sit under one team, giving a connected approach from construction through ongoing support. Below, five division entries, each with a small animated-icon placeholder (a bordered square with a simple line glyph and the label "Division icon"), a title, a one-to-two sentence description, and a "Read more about …" link with an arrow:

- Electrical & Communications — critical power, data, and communications infrastructure designed for reliability and scale.
- Hydraulics — cooling water, fire hydraulics, sanitary, stormwater, leak detection, and commercial plumbing.
- Technology — connected technology and audiovisual systems that improve control, collaboration, and performance.
- Security — integrated systems that protect people, assets, and critical operations.
- Maintenance — divisions working together from 24/7 maintenance callouts to preventative maintenance.

On desktop the five entries form a grid or a set of full-width rows divided by hairlines; on mobile they stack. Hovering an entry transitions border colour and the icon poster opacity over 200ms to 300ms; the arrow nudges horizontally with a 300ms transform transition. Keep the interaction quiet — no card lift, no shadow bloom.

## §6 Trusted partners marquee

A section headed "Trusted partners" with a supporting line about leading builders, operators, and technology companies. Below it, a horizontally scrolling marquee of bordered logo cards, each card a white or light-grey rounded rectangle (about 222px wide on desktop, 190px at tablet, 150px on mobile, aspect ratio roughly 222 by 139) containing a centred placeholder label such as "Partner logo — fictional". The track contains the card set twice so the loop is seamless, translating to -100% of one set width, linear, infinite. The rendered loop duration is 28,875ms on desktop and 19,625ms on mobile, because the duration scales with track width; implement it so one full set passes in roughly that time at those widths, linear with no easing, and pause on hover. Cards never scale or shadow on hover; at most their border darkens over 200ms.

## §7 Featured project and sectors

The featured project block is headed "Electrical and communications projects in action" with a line inviting the visitor to see the capability across complex environments. A large placeholder panel labelled "Project media — data hall fit-out, placeholder" sits beside or above a details column: project title "Data Hall Fit-Out, Halls 4 & 5" (fictional), a "Key deliverables" label, and a hairline-divided list — main switchboards, power distribution units, automatic transfer switches, uninterruptible power supplies, cable containment and copper submains. A "View project" link and a "See all case studies" button follow. A second project entry, "Northgate Data Centre" (fictional), appears as a smaller card with a view-project link.

The sectors section presents six cards in a grid (three across on desktop, stacking on mobile), each with a placeholder media panel, a sector title, a one-line promise, and a read-more link: Data centres — integrated delivery for environments where failure is not an option; Health — infrastructure delivered around safety, compliance, and continuity of care; Energy — high-voltage, critical power, and substation infrastructure for demanding sites; Robotics & automation — data-centre-grade power, data, and controls for automated facilities; Commercial — offices wired to perform; Residential — apartments and build-to-rent. Card borders transition colour over 300ms on hover and media panels fade slightly over 400ms; nothing else moves. Where the layout slides sector cards horizontally, the slide uses a 600ms ease-out transform; if a simple grid is used instead, that is acceptable and the slide timing is then not applicable.

## §8 Certification strip, careers, and news

An "Internationally certified" strip explains that quality, safety, and environmental management are independently certified, followed by a marquee of three certification badge placeholders (labelled "Certification badge — quality", "Certification badge — environment", "Certification badge — safety"), repeated to fill the track. This strip scrolls like the partner marquee, translating to -100% linear and infinite, rendered at 8,337.5ms per loop on desktop and 6,650ms on mobile, pausing on hover. Badge cards are smaller than logo cards, roughly 200px by 68px on desktop, 175px by 62px at tablet, 150px by 56px on mobile.

A careers block headed "Build your career with Kestrel" invites visitors to view open positions, with a single button linking to a .example careers address. A news block headed "Latest from Kestrel" shows two article cards with placeholder media, a category label "Company news", fictional headlines (for example a new operations director appointment and a construction quality award), and read-more links, plus a "Media centre" link. Article cards use the same quiet hover treatment as sector cards: border colour over 300ms, media opacity over 400ms.

## §8A Motion Table

Motion is reconciled with rendered behaviour first, measured style values second, script literals third. Excluded from the genuine counts below: cancelled animation events, a zero-duration unnamed web animation on each viewport, and any loader, spinner, skeleton-pulse, or consent-related artifact — none of which are part of this build and none of which were observed as page content. Durations are given in milliseconds; anything not observed or measured is written as not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero media panel | Fade/settle reveal, fill both | 1400ms | Smooth ease-out; 1400ms delay |
| Page load | Hero device panel | Fade/settle reveal, fill both | 900ms | Smooth ease-out; 500ms delay |
| Page load (fallback) | Hero media box | Opacity reveal | 250ms | Measured ease curve; 100ms delay |
| Hover / focus | Desktop nav link | Colour transition | 200ms | Ease; no delay |
| Hover / focus | Mega menu panel | Height unfold | 400ms | Ease-out character; no delay |
| Hover / focus | Mega menu overlay | Opacity fade | 400ms | Ease; no delay |
| Menu open | Mega menu columns | Opacity reveal, staggered | 250ms each | Ease-in character; 40ms stagger, delays 0–200ms |
| Tap Menu (mobile) | Mobile menu panel | Slide/fade in | 300ms | Ease-out; 100ms delay |
| Tap Menu (mobile) | Mobile menu overlay | Opacity fade | 400ms | Ease; no delay |
| Menu open (mobile) | Mobile menu items | Fade in, rise 20px, staggered | 300ms each | Ease-out; delays 200–450ms in 50ms steps |
| Continuous | Partner logo marquee | Translate to -100%, loop | 28,875ms desktop / 19,625ms mobile | Linear, infinite; pause on hover |
| Continuous | Certification marquee | Translate to -100%, loop | 8,337.5ms desktop / 6,650ms mobile | Linear, infinite; pause on hover |
| Hover | Division icon poster | Opacity transition | 200ms | Ease; no delay |
| Hover | Cards and links generally | Border-colour / colour transition | 200–300ms | Ease or ease-in-out; no delay |
| Hover | Card media panels | Opacity transition | 400ms | Ease-out; no delay |
| Hover | Button background / border | Colour transition | 200–300ms | Ease; no delay |
| Expand / collapse | Accordion-style rows (grid-template-rows) | Height and opacity | 600ms | Ease; no delay |
| Scroll into view | Section content reveals | Not recorded | Not recorded | Not recorded |
| Submit | Contact form confirmation | Not recorded | Not recorded | Not recorded |

Supporting measured values behind the table: the general transition token is 350ms ease-out, the quick token is 200ms ease, the slow token is 700ms ease, the outgoing token is 700ms on a measured ease-out curve, and the button token is 300ms ease. Measured easing curves include a general ease, an ease-in, an ease-out, an ease-in-out, and a slight overshoot curve used sparingly for small elements; in the build, express these as standard CSS easing keywords or equivalent cubic-bezier curves of the same character, without claiming greater precision than the table states. Script-side duration literals of 250ms, 300ms, 350ms, 450ms, 500ms, 700ms, 800ms, 900ms, 1400ms, and 1500ms with ease-out and ease-in-out characters corroborate the table but do not add new effects. Skeleton pulse (1500ms) and any preloader spin are loading artifacts and are excluded from the build.

## §9 Contact and footer

The contact section is headed "Ready to build what's next? Talk to Kestrel." with a short line promising a reply shortly and a note that required fields are marked. The form fields, in order: Name (required), Company, Email (required), Phone, and Message (required) as a textarea with a live counter reading "0 of 600 max characters" that updates as the visitor types and caps input at 600 characters. Labels sit above fields in small grotesque; fields are white with hairline borders, small radius, and a darker border on focus transitioning over 300ms. The Submit button is solid near-black with white text; its background and border transition over 200ms to 300ms on hover. Submitting shows an inline confirmation such as "Thanks — your message has been noted." and clears nothing destructively; no data leaves the page. Form layout is two columns on desktop (Name/Company, Email/Phone, Message full width) and one column on mobile.

The footer is near-black with white text. It repeats the headline "Precision at hyperscale." at large grotesque size, then a copyright line for the fictional company with the current year, then link columns: Company (Divisions, Sectors, Projects, About, Careers), Sectors (Data Centres, Robotics & Automation, Health, Energy, Commercial, Residential), and Connect (Contact, News, Media Enquiries, and a social link labelled LinkedIn pointing to a .example address), finishing with Terms & Conditions and Privacy Policy links to .example addresses. Footer links transition colour over 200ms on hover. A small credit line for the fictional web studio may close the footer.

## Responsive

Breakpoints at 480px, 768px, 1024px, and 1280px structure the layout; the header form changes at 1024px, marquee card sizes step at 768px and 1024px, and type scales fluidly between clamps at every width rather than jumping. Statistics go from four columns to two to one; divisions, sectors, and news stack; the form collapses to one column; the hero device panel moves below the media panel instead of overlapping on narrow screens. Honest limits: behaviour was verified at desktop 1440×900 and mobile 390×844 viewports and through measured breakpoint rules; intermediate widths, landscape phones, and very wide monitors beyond the container cap are interpolated from those rules, not separately verified. The mega menu exists only at desktop widths; the mobile panel menu exists only below 1024px. Marquee loop durations scale with track width, so exact timings at unmeasured widths will differ from the table while the linear, constant-speed character stays the same.

## What does not exist

No consent or cookie banner, no cookie-settings control, no age gate, no newsletter pop-up, no chat widget, no search, no account or login area, no shop or pricing, no blog index beyond the two news cards, no team grid, no testimonial carousel, no video player with real footage, no map, no live chat, no count-up statistics, no skeleton loading screens, and no second page. Partner logos, certification badges, project photography, and article images do not exist as assets; they are labelled placeholder panels only. The contact form has no backend, no email delivery, and no storage.

## Build

Build one self-contained HTML file with inline CSS and a small inline script; no frameworks, no external fonts, no external images, and no network requests. Structure the document semantically: header with nav, main with one section per block in the order specified, footer. Implement the mega menus with CSS hover and focus-within plus a small script to close on Escape and to manage aria-expanded; implement the mobile menu with a button toggling a class and aria-expanded; implement marquees by duplicating the card list in markup (aria-hidden on the duplicate) and animating the track transform linearly, pausing on hover and under prefers-reduced-motion; implement the character counter and the presentational submit handler in the same script. Hero entrance animations run once on load with fill both, and content remains visible if animations are disabled. Placeholder panels are divs with palette-tone backgrounds, hairline borders, the panel radius, and a centred monospace label. Keep the whole file readable and commented by section.

## Verify

Check at 1440×900 and 390×844: header form switches at 1024px; mega menu columns stagger at 40ms intervals and the panel unfolds over 400ms; mobile menu items rise and fade with 200–450ms delays; hero media and device panels complete their 1400ms and 900ms reveals and then stay still; both marquees loop seamlessly, pause on hover, and stop under prefers-reduced-motion; statistics, divisions, sectors, news, and form stack cleanly on mobile with no horizontal scroll; the message counter reaches "600 of 600 max characters" and blocks further input; submitting the form shows the inline confirmation and sends no network request; every outbound link points to a .example address or an in-page anchor; only the seven palette values appear; no consent banner or cookie control exists anywhere; and the page is fully readable with JavaScript disabled.
