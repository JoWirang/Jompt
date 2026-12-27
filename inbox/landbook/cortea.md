---
title: Ledgerline Assurance — AI Audit Workspace
sourceUrl: https://www.cortea.ai
siteType: SaaS
author: tole
tags: saas, audit, ai-agents, landing-page, enterprise
---

# Ledgerline Assurance — AI Audit Workspace

## Role

You are a senior front-end engineer and interaction designer rebuilding a single marketing homepage for a fictional enterprise software company. Work from this specification alone. Every name, person, quotation, statistic, and organisation in the finished page is invented for this exercise; do not substitute any real company, product, client, or person. Where this brief describes imagery, build labelled placeholder boxes with the exact label text given, sized and proportioned as specified, instead of sourcing photographs or logos.

## Goal

Produce one long, calm, editorial homepage for "Ledgerline Assurance", a fictional platform that gives professional audit teams purpose-built AI agents for planning, evidence testing, disclosure checks, and file requests. The page must feel trustworthy and restrained rather than flashy: a warm off-white ground, near-black ink, deep green and deep petrol-blue accents, generous white space, hairline rules, large tight headlines, and product-interface placeholder panels layered over a soft circular line motif. A visitor should understand within one screen what the product does, who it is for, why it is defensible, and how to book a demonstration. The single primary conversion action, repeated at measured intervals, is "Book a demo". Secondary actions are quiet text links with small arrows. Nothing on the page sells a price, opens a checkout, or asks for payment details.

## Rules

- Build one homepage only. Navigation items may point to in-page anchors or to clearly fictional placeholder routes ending in `.example`; never link to a real external site.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, charts, badges, or placeholder art; derive tints by transparency over those colours.
- Describe type by character, not by proprietary name: a neutral grotesque sans for interface and headlines, an old-style serif for occasional editorial emphasis, and a mono for tiny labels if needed.
- All copy is fictional. Invented people get invented names and roles; invented firms get invented names. Contact details use `.example` addresses only, for example `hello@ledgerline.example`.
- Media are labelled placeholder boxes: a soft neutral panel, a thin border, a centred small-caps label naming what belongs there, and the stated aspect ratio. Do not hotlink images, do not draw fake client logos as real wordmarks, and do not embed video.
- Do not build any cookie banner, consent dialog, newsletter popup, chat bubble, exit-intent overlay, or announcement modal. The only top strip is the slim announcement bar specified below, which is part of the page layout.
- Motion must follow §8A exactly. Anything marked "not recorded" stays static or uses an instant state change; do not invent durations for it.
- Keep the page fully usable with keyboard only: visible focus rings, logical tab order, buttons that are real buttons, and a skip-to-content link as the first focusable element.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable the drifting dot grid, the marquee, the canvas line field, and all non-essential transitions.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as the complete colour system:

- Warm paper ground: `#fdfcf8` — the dominant page background and the light text colour on dark bands.
- Near-black ink: `#151514` — headlines, body text, primary buttons, footer ground accents.
- Deep audit green: `#193c24` — dark feature band, selected states, small solid badges.
- Deep petrol blue: `#163449` — the closing call-to-action band and secondary dark panels.
- Pale aqua wash: `#aee4e6` — soft highlight panels, chart fills, hover washes.
- Mint signal: `#b9f7b9` — tiny status dots, check marks, "passed" pills; never large areas.
- Warm beige tint: `#f6f1e0` — alternating section wash and testimonial card ground.

Borders are the ink colour at roughly ten percent opacity. Muted text is the ink colour at roughly sixty percent opacity. Placeholder panels sit on the beige tint or the aqua wash at low opacity over the paper ground. Shadows, where used at all, are very soft, large-radius, and derived from the ink colour at low opacity; most separation comes from hairline borders and background shifts, not elevation.

Typography: a neutral grotesque sans carries almost everything — headlines, navigation, buttons, body copy — with regular, medium, and bold weights only. Headlines are large, tight, and slightly negative in letter-spacing, set in sentence case with short line lengths; the hero headline wraps to two lines on desktop. An old-style serif appears sparingly for an editorial italic word inside a headline or a pull-quote, never for interface text. Eyebrow labels are small, uppercase, letter-spaced sans at roughly twelve to thirteen pixels. Body copy sits near sixteen to eighteen pixels with a line-height around one and a half. Captions and footer text drop to roughly fourteen pixels. Numbers in statistics use tabular figures so columns align. Corner radius is consistent: about sixteen pixels on cards and panels, about eight pixels on small controls, and fully round on pills and the primary button.

Layout system: a twelve-column grid inside a wide container with fluid side margins that grow from about sixteen pixels on a phone to about thirty-six pixels on desktop. Section spacing is fluid and generous, roughly sixty-four to one hundred and twelve pixels vertically for main sections, less for compact bands. Content columns for prose stay narrow, around fifty rem at most, even inside the wide container.

## §2 Announcement bar and header

At the very top sits a slim announcement strip, about thirty-eight pixels tall, on the deep green ground with paper-coloured text centred in one line: a short fictional funding or launch sentence such as "Ledgerline raises a fictional Series A to strengthen audit quality with AI." A small close button with an accessible "Close announcement" label sits at the right edge; closing it removes the strip and the header moves up. This strip is ordinary page layout, not an overlay.

Below it, a sticky header about sixty-four pixels tall on the paper ground with a hairline bottom border. Left: a simple wordmark placeholder reading "Ledgerline" in medium-weight sans with a small geometric mark, a square rotated forty-five degrees in deep green. Centre-left navigation: "Product" and "Solutions" as dropdown triggers, then "Security", "Careers", and "Company" as a dropdown trigger. Each dropdown opens a wide panel under the header containing two or three entries, each with a title, a one-line description, and — for the solutions panel — a labelled image placeholder box on the right reading "Placeholder: team reviewing audit files, 4:3". Right side: a language selector showing "English" with a chevron and a "German" alternative in its menu, a quiet "Login" text link, and the primary pill button "Book a demo" in ink with paper text. On mobile the navigation collapses behind a hamburger button of two thin lines; the language selector, login, and demo button remain reachable inside the opened menu.

## §3 Hero

The hero occupies most of the first viewport on the paper ground. Behind the content, offset to one side, sits a large circular motif: concentric horizontal line segments forming a disc, rendered as a labelled placeholder box reading "Placeholder: duotone circle of horizontal lines" with a near-square aspect ratio, at low contrast so text stays dominant. Centred or left-aligned within the container, an eyebrow label reads "AI agents for professional audit firms". The headline, two lines, very large: "Transform the way you audit". Beneath it a two-line supporting paragraph: "Use purpose-built AI agents grounded in auditing standards to increase audit quality, consistency, and reviewability." Then the primary pill button "Book a demo", optionally paired with a quiet secondary link "See how it works" with a down arrow.

Below the copy, a wide product-interface placeholder panel with rounded corners and a hairline border, labelled "Placeholder: audit workspace document review panel, 16:9", slightly overlapping a second smaller panel labelled "Placeholder: checklist summary card, 4:3" at its lower corner, suggesting layered documents. A faint dotted grid texture drifts very slowly behind this composition (see §8A). The hero bottom edge transitions into the next section with a hairline rule, not a wave or diagonal.

## §4 Partner marquee and quality statement

Directly under the hero, a centred small-caps line: "Partnering with the most innovative audit firms". Below it, a single-row marquee of eight fictional firm name placeholders — plain text wordmarks in muted ink, invented names such as "Hartwell & Co", "Northgate Audit", "Brenner Partners", "Aldergrove", "Vantage Assurance", "Kestrel Audit", "Marrow & Lane", and "Ostwind Prüfung" — evenly spaced, monochrome, no logos. The row scrolls continuously and pauses on hover; duplicated content makes the loop seamless. Under reduced motion it is a static centred row that wraps.

Next, a statement section: a large headline reads "Use purpose-built AI agents to improve audit quality", followed by a paragraph explaining that the agents verify work, surface inconsistencies, and keep every step aligned with firm methodology and auditing standards. A "Book a demo" pill button repeats. To one side, a labelled placeholder box reading "Placeholder: auditors collaborating around a table, 3:2". The arrangement is two columns on desktop, text first, image second, collapsing to one column on mobile.

## §5 Capability grid

A section on the beige tint wash. Eyebrow: "Built for audit quality". Headline: "Everything your team needs to deliver consistent, defensible audits". A quiet link at the right of the headline row reads "View product details" with an arrow. Below, a grid of six capability cards, three across on desktop, two on tablet, one on mobile. Each card is paper-ground, hairline-bordered, sixteen-pixel radius, with a small geometric icon placeholder (a simple line glyph in deep green inside a pale aqua rounded square), a title, two lines of copy, and a "Learn more" text link with an arrow. The six fictionalised capabilities:

1. "Risk analysis and audit planning" — identify risk areas earlier and build defensible audit plans aligned with recognised risk-assessment standards.
2. "Disclosure and compliance checklists" — automated completeness checks against common reporting frameworks and company-law disclosure requirements.
3. "Financial data validation" — validate figures against source documents with a full audit trail ready for sign-off.
4. "Evidence testing" — agents review documents and test samples against your criteria while you control every conclusion.
5. "File requests" — track requests, submissions, and engagement files so nothing falls through the cracks.
6. "Audit team collaboration" — assign tasks, track progress, and keep milestones on schedule in one platform.

Cards lift very slightly and their border darkens on hover, per §8A; the whole card is not a link, only the "Learn more" text is. After the grid, a centred pull-quote in large type with a serif italic accent: "Ledgerline integrates AI into the audit process in a way that is controlled, traceable, and practical." Attribution beneath, invented: "Maren Ellison, former head of audit at a fictional global firm", with a round avatar placeholder labelled "Placeholder: portrait, 1:1". Then a compact centred band: headline "See Ledgerline in action" and a "Book a demo" button.

## §6 Solutions

Eyebrow: "Solutions". Headline: "Built for audit and advisory". Four large rows or a two-by-two grid of solution panels, each with a labelled image placeholder, a title, two lines of copy, and a "Learn more" link:

- "Financial audits" — automate manual testing, evidence review, and disclosure checks while maintaining quality and repeatability. Placeholder: "Placeholder: financial statements on a desk, 16:10".
- "IT audits" — review system documentation, controls, and supporting evidence efficiently, with fully traceable results. Placeholder: "Placeholder: server room corridor, 16:10".
- "Advisory" — accelerate research, analysis, and client deliverables while keeping expert judgement at the centre. Placeholder: "Placeholder: advisory workshop whiteboard, 16:10".
- "Internal audit" — automate recurring procedures and monitor risk areas continuously, with documentation that withstands scrutiny. Placeholder: "Placeholder: internal audit dashboard, 16:10".

Panels alternate image left and right on desktop for rhythm; on mobile each stacks image above text. A small mint status pill on one panel reads "Traceable by design" to show the signal colour in use.

## §7 Standards, principles, and security

A dark section on the deep green ground with paper text. Headline: "Built for the standards you are held to". Intro paragraph: the team brings together chartered accountants, accredited IT auditors, and experienced AI specialists building technology that meets the reliability and rigour of professional audit work. Three principle columns, each with a small numbered eyebrow (01, 02, 03), a title, and two lines of copy:

1. "AI built on audit standards. No hallucinations." — the platform relies on established methodologies, so results are professionally defensible, not merely plausible.
2. "Transparent and traceable by design. No black-box AI." — every output links back to its source evidence and the standard it was checked against.
3. "AI supports. Auditors decide." — agents flag, draft, and analyse; the auditor reviews, approves, and signs.

Beneath, two team-member cards with portrait placeholders labelled "Placeholder: portrait, 4:5", invented names and roles such as "Jonas Feld, Chief Product Officer and former auditor" and "Clara Lindqvist, Chief Executive and former developer". Keep the cards quiet: name in medium sans, role in muted paper text.

Back on the paper ground, a security section. Eyebrow: "Security". Headline: "Enterprise-grade security for audit environments". A quiet link: "Visit our trust centre". Four items in a two-by-two grid, each with a small shield or lock line icon, a title, and two to three lines:

- "Security standards and assurance" — built to meet enterprise expectations, including recognised information-security certification and independent assurance reporting.
- "Privacy and data protection" — designed around strict data-protection requirements; client data is stored securely, processed lawfully, and never used for training.
- "Professional secrecy" — strict need-to-know access controls; client data never crosses engagement boundaries.
- "No AI training" — client and engagement data is never used to train models, protecting confidentiality and control.

## §8 Testimonials and closing call to action

Eyebrow: "From our partners". Headline: "Used by the most innovative audit firms". A testimonial slider showing one large quote at a time on desktop with previous and next round arrow buttons at the sides, and small progress indicators beneath. Four fictional quotes, each with an invented person, role, and firm:

- "With these AI agents we significantly increased the speed of our audits and created an even better audit experience." — invented director at a fictional mid-size firm.
- "We automated important review steps, which expands our capabilities in data-driven analysis." — invented partner at a fictional regional firm.
- "Consistency and review quality across engagements improved, giving our team more time with clients." — invented partner at a fictional network firm.
- "Faster, more consistent, and high quality, even in time-critical reviews." — invented team lead at a fictional practice.

Quotes are large, set in the sans at headline-adjacent size with a serif italic accent word. The slider advances only by button, keyboard arrow, or swipe; it does not auto-play. Slide change behaviour and timing follow §8A.

The closing band sits on the deep petrol blue ground. Behind the text, a canvas-style field of short horizontal line segments in pale blue at varying opacity drifts gently, denser at the edges, calm in the middle; build it as a decorative canvas or layered placeholder labelled for assistive technology as decorative. Centred paper text: headline "AI built for innovative audit teams", one supporting line "Discover how Ledgerline helps your team complete audit work faster while improving consistency and audit quality.", and a paper-ground pill button with ink text reading "Book a demo". A small line beneath gives the fictional contact `hello@ledgerline.example`.

## §8A Motion Table

Evidence priority used for every row: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is written as "not recorded" and must not be given an invented duration. Durations below are the only timings the build may use.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Dotted grid texture behind hero | Slow continuous vertical drift of the dot pattern by one grid step, looping | 6000ms | linear | Measured stylesheet keyframes |
| 2 | Hover | Primary pill button | Slight scale-up of the button | 200ms | cubic-bezier(0.7, 0, 0.3, 1) | Measured stylesheet transition |
| 3 | Hover | Navigation link text | Colour and underline border-colour shift toward full ink | 200ms | ease | Rendered capture, repeated across nav items |
| 4 | Hover / focus | Header dropdown panel | Panel expands by grid rows while its backdrop fades in; closes with the reverse | 400ms | ease | Rendered capture plus measured stylesheet duration variable |
| 5 | Click | Mobile menu button | Menu panel reveals with a top-to-bottom clip-path wipe | 400ms | ease-in-out | Measured stylesheet keyframes |
| 6 | Click | Mobile menu button (closing) | Menu panel hides with a bottom-to-top clip-path wipe | 400ms | ease-in-out | Measured stylesheet keyframes |
| 7 | Hover | Capability and solution cards | Border darkens and card shifts up slightly | 200ms | not recorded | Measured stylesheet transition |
| 8 | Continuous | Partner name marquee | Steady horizontal scroll, seamless loop, pauses on hover | not recorded | linear | Script-driven; no measured duration |
| 9 | Click / swipe | Testimonial slider | Slides translate horizontally to the next quote | not recorded | not recorded | Script-driven slider; no measured duration |
| 10 | In view | Closing band line field | Short horizontal segments oscillate vertically and fade in and out at individual phases | continuous, per-segment | sine-based | Script literals: amplitude and speed vary per segment |
| 11 | Scroll into view | Section headlines and cards | Entrance fade or rise | not recorded | not recorded | Not observed; keep static |
| 12 | Click | Announcement close button | Strip removed, header moves up | not recorded | not recorded | Not observed; instant removal is acceptable |
| 13 | Loading | Slider preloader spinner | Rotating spinner while the slider initialises | 1000ms | linear | Measured stylesheet keyframes; loading artifact, optional |
| 14 | Hover | Dropdown chevron and item icon | Chevron rotates and the dropdown item icon fades to indicate open state | 200ms | ease | Rendered capture |
| 15 | Focus | All interactive elements | Visible focus ring appears | not recorded | not recorded | Instant state change |

Rendered capture confirmed the navigation motion family above at desktop size: dropdown expansion and backdrop fade at 400ms, and nav colour, underline, chevron, and icon transitions at 200ms, all with an ease curve. No scroll-triggered entrance motion was confirmed in the rendered capture, so row 11 stays not recorded and sections must not gain invented reveal animations. The marquee, slider, dot-grid drift, and closing line field remain specified from measured stylesheet and script evidence as tabled.

## §9 Footer

Footer on the paper ground with a hairline top border. Top row: the wordmark placeholder and a one-line fictional tagline, "AI agents for professional audit firms." Four link columns with small-caps headings: "Product" (Overview, FAQ), "Solutions" (Financial audit, IT audit), "Resources" (Security), and "Company" (About, Blog, Careers). A separate "Legal" column lists "Legal notice" and "Privacy policy". All links point to `.example` placeholder routes or in-page anchors. Bottom row: a hairline rule, then "© Ledgerline 2026. All rights reserved." on the left and the fictional contact `hello@ledgerline.example` on the right. No social icons row is required; if included, use plain text links labelled with the network name pointing to `.example` routes.

## Responsive

Desktop at 1440 by 900: twelve-column grid, hero headline on two lines, capability grid three across, solutions alternating two-column rows, principles three across, security two-by-two, testimonial slider with side arrows, full navigation visible. Tablet around 991 pixels and below: navigation collapses to the hamburger, capability grid drops to two across, principles stack or go two-plus-one, hero panels narrow but keep their overlap. Small screens around 767 pixels and below: single column throughout, solutions stack image above text, security items stack, footer columns wrap two across. Phone at 390 by 844: side margins about sixteen pixels, hero headline wraps to three lines at a fluid size, the announcement strip text truncates gracefully to one line with the close button still reachable, marquee names remain one row, testimonial arrows move below the quote beside the progress indicators, and every tap target is at least forty-four pixels tall. Fluid type and spacing use clamp-style scaling between a small-phone minimum and a desktop maximum rather than abrupt jumps, with the breakpoints above controlling structure only. Images and placeholder boxes keep their aspect ratios at every width and never cause horizontal scrolling; the marquee and dot grid are clipped by their containers.

## What does not exist

There is no pricing table, no plan comparison, no checkout, and no payment form anywhere on the page. There is no cookie banner, consent dialog, newsletter popup, chat widget, or exit-intent overlay, and none may be added. There is no blog index, article body, careers listing, or login form on this homepage; those are link labels only. There is no video player, no auto-playing media, and no sound. There are no real client logos, real testimonials, real statistics, or real certification badges; firm names are plain invented text and security claims are written as fictional copy without badge artwork. There is no dark-mode toggle, no search box, no language content beyond the selector label, and no account dashboard. The testimonial slider does not auto-advance. The announcement strip is the only dismissible element.

## Build

Build a single static homepage with semantic landmarks: skip link, header with navigation, main with one section per numbered part above, and footer. Use CSS custom properties for the seven colours, the radius scale, fluid spacing, and fluid type so the system stays consistent. Implement the dropdowns with buttons controlling panels, closing on Escape and on focus leaving the panel. Implement the mobile menu with the clip-path reveal from §8A. Implement the marquee as a duplicated list translated continuously, pausing on hover and stopping entirely under reduced motion. Implement the testimonial slider with previous and next buttons, arrow-key support, swipe support, and progress indicators that are also buttons with accessible labels. Implement the closing line field as a decorative canvas that animates only while in view and while the tab is visible, caps its segment count for performance, and renders a static frame under reduced motion. The dotted hero grid is a repeating radial-gradient background animated by the six-second drift. All placeholder boxes share one component style: tinted ground, hairline border, centred small-caps label, fixed aspect ratio. Keep JavaScript minimal and dependency-free; the page must read correctly with scripts disabled, with dropdown content reachable and all copy visible.

## Verify

Check the finished page against this list before calling it done. One: only the seven §1 colours appear as hex values anywhere in the output. Two: no real brand, firm, person, or product name appears; every name is invented and every contact uses `.example`. Three: the primary "Book a demo" action appears in the header, hero, quality statement, action band, and closing band, and nowhere asks for payment. Four: at 1440 by 900 and at 390 by 844 there is no horizontal scrolling, no overlapping text, and tap targets are at least forty-four pixels. Five: keyboard-only traversal reaches every link, button, dropdown, slider control, and the announcement close button with a visible focus ring. Six: with reduced motion enabled, the marquee, dot grid, and line field are still and transitions are effectively instant. Seven: every motion on the page matches a §8A row, and rows marked "not recorded" have no invented duration. Eight: no cookie banner, popup, chat bubble, pricing, or checkout exists. Nine: placeholder boxes carry their labels and aspect ratios, and the page remains coherent with images and scripts disabled. Ten: headings form a single logical outline with one top-level headline in the hero.
