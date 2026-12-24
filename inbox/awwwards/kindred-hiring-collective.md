---
title: Kindred Hiring Collective
sourceUrl: https://www.purposetalent.xyz/
siteType: Agency & Studio
author: tole
tags: hiring, consultancy, editorial, warm, carousel
---

# Kindred Hiring Collective

## Role

You are a senior front-end developer and interaction designer rebuilding a single warm, editorial homepage for a fictional executive-search and people-strategy consultancy. Build one self-contained page that feels hand-made and optimistic rather than corporate: cream paper background, enormous condensed uppercase headlines, rounded cards, small pill buttons with a coloured fill that sweeps in on hover, playful abstract sticker-like shapes, and long, generous vertical rhythm. Every name, quotation, company, article, and contact detail in your build must be invented for this fictional brand. Use labelled placeholder boxes for every photograph, logo, portrait, and decorative animated graphic; never hotlink or recreate real imagery.

## Goal

Convince two audiences at once — growing companies that need senior operators, and experienced candidates looking for meaningful work — that this small consultancy has personally built companies before and therefore hires differently. The page should read as a confident manifesto first and a services brochure second: a giant hero claim, a short proof statement with two testimonial cards, four numbered services, six values cards, a stories carousel, a founder note, a wall of client logos, and a huge contact call to action above a compact footer. A visitor should understand the offer within the first viewport and be able to reach the contact email from the navigation, the hero, and the closing section.

## Rules

- One homepage only. Do not build company, candidate, article, or contact sub-pages; navigation items may be inert anchors or point to sections on this page.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, borders, and placeholder fills; derive tints with opacity of those colours instead.
- Describe type by character only. Do not name or load a proprietary typeface; pick a freely available condensed grotesque for display and a humanist sans for body text.
- All copy, people, quotations, client names, and article titles are fictional. The only email address allowed is hello@kindred.example and the only external-style links allowed use the .example domain.
- Media are labelled placeholder boxes with visible captions such as "Placeholder: smiling team portrait" or "Placeholder: client logo 07". Keep the aspect ratios specified per section so layout does not shift.
- Never add a cookie banner, consent dialog, newsletter popup, chat widget, or marketing modal. None of those belong in this build.
- Motion must follow §8A exactly: use the measured millisecond values where given, and where a duration is marked "not recorded", choose a tasteful value without claiming it was measured.
- Respect prefers-reduced-motion by disabling entrance movement, carousel auto-advance, and the counting number while keeping all content visible.
- Keep every interactive element keyboard reachable with a visible focus outline, and give carousel arrows and dots real button semantics with aria-labels.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as CSS custom properties:

- Paper cream `#f9f2e9` — page background and light card surfaces.
- Near-black ink `#1e1e1e` — body text, dark sections, footer, and primary button fills.
- Warm taupe `#a79785` — secondary text, hairlines, muted labels, and placeholder borders.
- Marigold `#f0b420` — primary button fill, hero sticker accents, and highlight shapes.
- Soft violet `#b0a5f4` — secondary sticker accents and one values-card tint.
- Coral red `#f36c5a` — tertiary sticker accents and small emphasis marks.
- Pale sand `#f2e8dc` — card backgrounds, hover fills, and alternating section washes.

White may appear only as text or placeholder fill achieved with the paper cream at full strength; do not add an eighth hex. Shadows are soft and warm: a barely-there offset blur using the ink colour at roughly six percent opacity, so cards lift gently off the cream without a hard edge.

Typography has two voices. Display type is a tight condensed grotesque, always uppercase, with line-height between 80% and 90% and fluid viewport-based sizing: hero lines around 10vw, section headlines around 7vw, card headlines around 4vw, so words nearly touch the page edges. Letters sit close together; allow deliberate tight tracking but never let descenders clip. Body type is a friendly humanist sans at medium weight, line-height about 120%, sized 12–20px in a clear scale: 12px micro-labels, 14px captions and navigation, 16px standard paragraphs, 20px lead-ins. Eyebrow labels are small, uppercase, letter-spaced, and often paired with a tiny circular icon or arrow glyph. Numbers for the service list and the preloader counter use the display face so even digits feel like headlines.

Layout uses a wide container with side padding of roughly 3vw, twelve stacked sections, and fluid vw-based spacing throughout: card corner radius near 2.7vw on large cards and 1.6vw on small logo tiles, grid gaps near 2.9vw. Nothing is a sharp rectangle except hairline dividers; buttons are full pills, cards are generously rounded, and sticker shapes are irregular blobs, stars, and squiggles drawn as inline SVG or labelled placeholders.

## Preloader

On first load a full-screen cream overlay shows a large counting number climbing from 0 to 100 in the lower corner, set in the display face, with a small animated abstract mark near the centre. The counter is decorative and must never block content for more than a moment: content underneath is already rendered, and if scripting fails the overlay is absent. Once the count completes the overlay lifts away to reveal the hero. The count itself runs over 1500ms when its trigger element is in view (see §8A); the overlay exit duration is not recorded, so keep it brisk and fade the number out as the panel slides up. Do not show the preloader again on in-page navigation.

## Navigation

A slim fixed header sits over the cream background. Left: two pill links, "For Companies" and "For Candidates", each with a small circular icon that fills on hover. Centre: the wordmark "Kindred" in a compact custom-feeling logotype, drawn as text in the display face with one letter replaced by a marigold blob placeholder. Right: a live local-time readout in the form "Harbor City | 9:41am" that refreshes every 1000ms, beside a dark "Contact" pill button. On smaller screens the two audience pills collapse into a "Menu" pill; opening it reveals a full-height cream panel with oversized display links for Companies, Candidates, and Contact, the time readout, and a "Close" pill. The menu panel entrance duration is not recorded. Header links fade slightly on hover over 300ms ease-in-out, matching the measured link transition.

## Hero

The hero is a tall cream section dominated by three stacked display lines at roughly 10vw: "Work with" / "heart," / "hire with care" — set so the lines nearly span the container, with one word in outlined stroke-only type for contrast. Between and around the lines sit small sticker placeholders: a marigold starburst, a violet squiggle, and a coral blob, each slightly rotated, labelled as decorative placeholders. Under the headline, a two-column row: left, a short descriptor line "Executive Search + People Consultancy" repeated as a quiet marquee-like pair; right, a 20px paragraph: "We connect ambitious companies with exceptional operators who want their work to mean something." Below that, two pill buttons: a marigold-filled "Learn more" scrolling to the services section, and an outlined "Get in touch" scrolling to the contact section. Button fills sweep upward on hover; the sweep duration is not recorded, but the accompanying opacity change is 300ms ease-in-out. Headline lines start translated down by 105% inside overflow-hidden wrappers and rise into place on load; that entrance duration is not recorded.

## Proof statement and testimonials

A dark ink section inverts the page: cream display headline "People make businesses" at about 7vw, followed by a lead paragraph explaining that the team has sat inside growing companies rather than only advising them, so they understand what a thriving team actually needs. Two large rounded testimonial cards sit side by side on the dark ground, each in pale sand with ink text: a big quotation mark, a two-to-three-line invented quote, then a fictional name and role such as "Mara Ellison, Head of People, Northwind Labs" and "Jonas Feld, Chief Operating Officer, Brightpath". A small circular arrow button on each card suggests a longer story but stays inert. Cards fade and rise on scroll into view; entrance duration is not recorded. Keep quotes warm and specific, never generic praise.

## Audience split

Two oversized side-by-side cards, one marigold-tinted and one violet-tinted, address each audience directly. Left card: display headline "Complete your team", one sentence for hiring managers, a labelled placeholder image of a workshop scene, and a dark pill "For companies". Right card: "Find your rhythm", one sentence for candidates, a placeholder portrait collage, and a dark pill "For candidates". Each card is a single large link with a hover state that deepens the tint and nudges the arrow icon; hover opacity and background changes run 300ms ease-in-out. On mobile the cards stack full-width.

## Services

Section eyebrow "Services" with a small icon, then a 7vw headline "Flexible, integrated people partners". Four service cards in a row on desktop, each cream-on-sand, centre-aligned, roughly a quarter of the container wide, with generous padding and 2.7vw radius. Every card contains: a display-face number (01–04), a 4vw uppercase title, a two-line description, and a small sticker placeholder at the base. The four fictional services are: 01 Executive Search — finding experienced operators who can raise a company's ceiling; 02 Next-Generation Search — spotting emerging leaders and builders for startups and scale-ups; 03 Coaching — seasoned advisors who accelerate early-stage leadership growth; 04 People Strategy — shaping hiring plans that match a company's culture. Cards reveal with a staggered fade-rise on scroll; stagger timing is not recorded. On tablet they become two-by-two; on mobile a single column.

## Values

Eyebrow "Who we love partnering with", headline "Businesses that are…" and six values cards in a three-by-two grid. Each card pairs a short display headline with a one-line gloss and a small abstract placeholder graphic in marigold, violet, or coral: "Driven by impact — making a meaningful difference"; "Breaking new ground — doing something new and ambitious"; "Putting people first — leading with empathy and a positive culture"; "Building great teams — thinking long-term about who joins"; "Growing ethically — nothing shady, ever"; "Open by default — clear and transparent in their practice". Cards alternate pale sand and paper cream fills with the soft warm shadow. On narrow screens under 478px this grid becomes a swipeable carousel with previous/next arrows and dot indicators, one card visible at a time; slide duration is not recorded.

## Stories carousel

Eyebrow "Stories", headline "Updates, insights, and notes from the search", and a carousel showing two article cards at once on desktop. Each card: a 16:10 labelled cover placeholder, a small tag pill reading "Updates", a display-face title such as "Finding your rhythm: our new beat", a meta line "11.19.2024 | 3 min read", and a "Read" pill with an arrow. Provide at least three fictional articles so the carousel can advance. Round arrow buttons sit at the section's lower right; their background colour transitions over 300ms ease-in-out on hover, as measured. The carousel loops infinitely and advances two cards at a time on desktop, one at a time under 478px with dots. Slide animation duration is not recorded; keep it smooth and honour reduced-motion by jumping without sliding.

## Founder note

A two-column section on pale sand. Left: a tall portrait placeholder labelled "Placeholder: founder portrait, warm studio light", framed with 2.7vw radius and a coral sticker overlapping one corner. Right: eyebrow "Working with Kindred", a headline naming the fictional founder, "Founded by Elena Marchetti — people and hiring specialist", then two paragraphs: a decade spent building teams inside beloved consumer companies, then the decision to help the next generation of founders hire more thoughtfully, building a real understanding of mission, business, and culture before introducing a single candidate. A pill button "Connect with Elena" links to the contact section, with a small arrow that slides on hover. The portrait starts slightly scaled down and rotated a few degrees, settling upright on scroll into view; that settle duration is not recorded.

## Client wall

Eyebrow "We're trusted by", then a dense grid of small rounded logo tiles, each about 11.6vw square on desktop, pale sand fill, soft shadow, containing a centred labelled placeholder such as "Placeholder: client logo 07" in taupe micro-type. Show at least twenty-four tiles so the wall feels abundant; vary placeholder label lengths so tiles do not look cloned. Tiles fade in with a gentle stagger on scroll; stagger timing is not recorded. The grid reflows to four columns on tablet and three on mobile, tiles staying square via aspect-ratio.

## Contact call to action

A dark ink section with an enormous two-line display headline, "Ready to" / "connect?" at roughly 10vw, the question mark in marigold. Beneath it, the email address hello@kindred.example set large in the display face as a mailto link with an underline that grows on hover, plus the line "Harbor City" and a small availability note "Now booking searches for next quarter". Decorative sticker placeholders orbit the headline corners. This is the emotional peak of the page: keep everything else out of the section so the type carries it.

## Footer

A compact ink footer continuing the contact section's ground: left, the wordmark and "© 2020–2024 Kindred Hiring Collective"; centre, two pill links "For companies" and "For candidates" whose square icon chips transition background colour and outline width over 300ms ease-in-out on hover, exactly as measured; right, a "Back to top" pill that smooth-scrolls to the hero. A hairline in taupe at low opacity separates footer from the contact block. No social icons, no legal link farm, no newsletter form.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on / off | Navigation wordmark link | Opacity fade | 300ms | ease-in-out | Rendered capture, both viewports |
| Hover on / off | Section text links | Opacity fade | 300ms | ease-in-out | Rendered capture, both viewports |
| Hover on / off | Footer pill icon chip | Background colour change | 300ms | ease-in-out | Rendered capture, both viewports |
| Hover on / off | Footer pill link | Outline width change | 300ms | ease-in-out | Rendered capture, both viewports |
| Hover on / off | Stories carousel arrows | Background colour change | 300ms | ease-in-out | Rendered capture, mobile |
| Hover (general) | Buttons and cards | All-property transition | 300ms | ease-in-out | Measured stylesheet |
| Hover (general) | Small controls | Background and colour change | 100ms | not recorded | Measured stylesheet |
| Element enters view | Counting number (preloader/statistic) | Counts from 0 to its final value | 1500ms | linear progress | Script literal |
| Clock tick | Navigation time readout | Text refresh | every 1000ms | n/a | Script literal |
| Click on internal link | Page transition | Delay before navigation | 500ms | n/a | Script literal |
| Page load | Hero headline lines | Rise from translateY(105%) inside masks | not recorded | not recorded | Initial state measured; duration not recorded |
| Scroll into view | Cards, portraits, stickers | Fade from opacity 0, some from scale 0.9 with rotation between -27deg and 160deg settling upright | not recorded | not recorded | Initial states measured; duration not recorded |
| Carousel advance | Stories and values tracks | Horizontal slide, infinite loop | not recorded | not recorded | Behaviour observed in configuration; duration not recorded |
| Menu open / close | Mobile menu panel | Panel reveal | not recorded | not recorded | Not recorded |
| Smooth scrolling | Whole page | Eased scroll with exponential-out curve of the form 1 - 2^(-10t) | not recorded | exponential-out | Script literal for curve; duration not recorded |
| Preloader finish | Overlay panel | Slide/fade away | not recorded | not recorded | Not recorded |

A generic 800ms linear infinite spin keyframe exists in the measured stylesheet for loading indicators; it is a loader artifact, excluded from the genuine motion count, and should not be reproduced as decorative motion. No consent-related motion exists in this build because no consent UI is built.

## Responsive

Breakpoints at 991px, 767px, and 479px, with the carousels switching behaviour at 478px. Desktop (1440×900 reference): full navigation, four service cards in a row, two story cards visible, values as a static grid, logo tiles near 11.6vw. Tablet (768–991px): navigation pills shrink, services two-by-two, values two columns, headline sizes scale down fluidly with vw units so no separate type scale is needed. Mobile (390×844 reference): menu pill replaces audience links, hero lines stack at larger relative size, audience cards and services single-column, values become a one-card carousel with dots, stories show one card with dots, logo wall three columns, footer stacks with pills full-width. Both desktop and mobile viewports were captured successfully for this specification, so these behaviours are verified rather than assumed; intermediate widths between the named breakpoints rely on the fluid vw sizing and were not individually verified. Touch targets stay at least 44px tall even where visual pills are smaller, by adding transparent padding.

## What does not exist

No sub-pages, no candidate application form, no job board or listings, no search field, no blog index beyond the stories carousel, no pricing table, no team directory beyond the founder note, no video, no audio, no map, no social feed, no chat widget, no newsletter signup, no cookie or consent banner, and no analytics-driven personalisation. Links that appear to lead elsewhere either scroll within the page or are inert placeholders using the .example domain. If a section is not described above, do not invent it.

## Build

Build a single HTML page with embedded CSS and a small amount of vanilla JavaScript. Structure it semantically: header with nav, main containing the twelve sections in order (hero, proof, audience split, services, values, stories, founder, client wall, contact), and footer. Define the seven colours as custom properties and reference them everywhere; audit the final file so no eighth hex value appears. Use fluid vw sizing for display type, spacing, and radius, clamped where necessary for very wide screens. Implement entrance reveals with IntersectionObserver adding a class that transitions from the measured initial states (translateY(105%) for masked lines, opacity 0 with optional scale 0.9 and rotation for cards and stickers) to rest. Implement the counting number with requestAnimationFrame over 1500ms, the clock with a 1000ms interval formatting local time as h:mm am/pm, and the internal-link delay of 500ms only if it does not harm usability — otherwise omit the delay and keep instant anchor scrolling. Carousels may be built with scroll-snap plus arrow buttons rather than a library, provided looping, two-up desktop layout, one-up mobile layout, arrows, and dots all behave as specified. Placeholder boxes are divs with dashed taupe borders, pale sand fill, and centred micro-labels.

## Verify

Before finishing, check: the page loads with the preloader count completing and revealing the hero; navigation time updates every second; every hover state transitions in 300ms ease-in-out (100ms for small controls); the counter runs 1500ms; headline lines rise from their masks; services, values, stories, founder, and logo sections reveal on scroll; stories carousel advances two cards on desktop and one with dots under 478px; values grid becomes a carousel under 478px; mobile menu opens and closes; footer pills show the background and outline transitions; exactly seven distinct hex colours appear in the file; no real brand, person, or company names appear anywhere; the only email is hello@kindred.example; all media are labelled placeholders; no cookie banner or popup exists; keyboard focus is visible on every link and button; and with prefers-reduced-motion enabled, all content is visible without movement. Test at 1440×900 and 390×844 and confirm no horizontal scrolling at either size.
