---
title: Tideform Studio — Systems, Products and Movement
sourceUrl: https://www.bodywave.org
siteType: Agency & Studio
author: tole
tags: automation, innovation lab, movement, consulting, dark hero
---

# Tideform Studio — Systems, Products and Movement

## Role

You are a senior front-end engineer and visual designer building a single-page marketing site for a fictional studio that works in three directions at once: cloud automation consulting for companies, a small innovation lab that prototypes its own products, and community movement programmes. Build the page as a polished, production-feeling agency site, not a wireframe. Everything named on the page — the studio, its people, its products, its programmes, its figures and its contact details — is invented for this build and must stay invented. Do not borrow any real company name, person, product, statistic or sentence from anywhere else.

## Goal

Recreate the structure, rhythm and visual character of a long, sectioned studio homepage: a dark, atmospheric hero with three calls to action and a row of proof figures; a mission statement; a consulting offer made of four service cards; an innovation-lab product grid; a warm community-impact section with four programme cards; a founders-and-values section; a contact section with a working-looking enquiry form and a booking panel; and a full footer. The page should feel like one organisation with three arms, each arm given its own accent colour, while the overall system — type, spacing, card geometry, motion — stays unified. A visitor should understand within one screen that this studio sells engineering rigour and human movement in the same breath, and should find a clear next step (book a call, explore the lab, join a programme) without hunting.

## Rules

- One page, self-contained. No external images, fonts or libraries are required; use system type and CSS-drawn decoration.
- Every photograph or illustration is a labelled placeholder box: a softly graded panel with a small centred caption naming what belongs there, for example `[Placeholder: hero photograph — engineers and dancers in a bright studio]`. Never hotlink a real image.
- All links are inert placeholders pointing at `#` or at in-page anchors. The only email addresses allowed are on `.example` domains, for example `hello@tideform.example`. Never use a real domain for mail or links.
- No cookie banner, consent bar, newsletter pop-up, chat widget or promotional modal of any kind. The page loads straight into its content.
- Colour is restrained: the seven measured values in §1 are the only hex values allowed anywhere in the build. Every other colour is described in words in this specification and should be mixed from those anchors (tints, shades, transparency) rather than introduced as new hex codes.
- Type is described by character, not by proprietary name: a clean humanist sans for everything, with a monospace reserved for tiny labels and figures if needed.
- Motion follows §8A exactly. Durations listed there are measured; anything not listed is `not recorded` and must not be given an invented duration — use a plain, unanimated state change or the nearest listed pattern without claiming a new timing.
- Copy is fictional and written for this build. Figures are plausible invented numbers, presented as the studio's own claims, and must not be presented as audited facts.
- Keep the page accessible: visible focus states, sufficient contrast on dark panels, alt-equivalent captions on placeholders, and a logical heading order.

# Replica Specification

## §1 Palette and type

The palette is a cool slate-and-teal system with three supporting accent families. The seven measured anchor values are: deep slate ink `#0f172a` for dark section backgrounds and primary text on light; a slightly lifted slate `#1e293b` for cards and panels sitting on the ink; near-black `#09090b` for the footer base; pale slate mist `#f8fafc` for light section backgrounds; hairline grey `#e5e7eb` for borders on light surfaces; signal teal `#14b8a6` as the primary accent (consulting arm, primary buttons, focus rings, glow effects); and clear blue `#3b82f6` as the secondary accent. Beyond those anchors, describe colour in words: violet for the innovation-lab arm, rose for the movement arm, emerald and amber as small supporting tints inside programme cards, and white used freely as a surface and as text on dark. Gradients run diagonally from a mid tone to a deeper tone of the same family (teal into deeper teal, blue into deeper blue, violet into deeper violet, rose into deeper rose) and are used for icon tiles, card top-rules and the hero wash. Dark sections layer a very subtle radial glow of teal at low opacity behind the content; light sections alternate mist and white so the page breathes.

Typography is a single humanist sans-serif stack — friendly, slightly rounded letterforms, generous x-height — used at three weights: regular for body, semibold for card titles and buttons, and extrabold for display headings. Display headings are large (roughly 3.5rem on desktop, scaling down fluidly), tightly leaded, with the second line or a key phrase coloured in an accent or a teal-to-blue gradient. Eyebrow labels above section headings are small, uppercase, letter-spaced and accent-coloured. Body copy is around 1.125rem with relaxed line-height in a muted slate. Buttons are semibold, medium size, with comfortable horizontal padding. A monospace appears only for tiny technical labels inside product cards, if at all.

Layout uses a centred container with a maximum width around 80rem and side padding that grows at larger breakpoints. Sections are generously spaced vertically (about 6rem top and bottom on desktop). Cards share one geometry: large corner radius (about 1rem), a hairline border, soft shadow that deepens on hover, and internal padding around 2rem. Icon tiles are rounded squares with a diagonal gradient and a white line icon.

## §2 Header and navigation

A slim header sits over the hero and stays available while scrolling. On the left, a compact logo lockup: a small rounded-square mark containing a simple wave-or-pulse glyph in teal, beside the studio name in semibold. In the centre or right, five text links — Consulting, Innovation Lab, Movement, About, Contact — in muted slate that brightens to full contrast on hover. At the far right, a theme toggle (sun/moon icon button) and a primary teal button labelled "Book a Call". The header background is translucent with a backdrop blur and a hairline bottom border, so content slides beneath it. On narrow screens the links collapse behind a menu button; the opened menu is a simple stacked panel under the header with the same five links and the booking button. The header must never cover the hero heading: the hero carries enough top padding to clear it.

## §3 Hero

The hero is a full-viewport-height dark section on the slate ink, washed with a diagonal gradient and a soft teal radial glow, with a labelled placeholder panel standing in for a background photograph of a studio where engineers and dancers share one space, darkened enough that white text stays legible. Content is centred and stacked: first a small pill badge with a pulsing dot and the words "Remote-first · Working worldwide"; then the display heading across two lines, the first line in white and the second in a teal-to-blue gradient, reading along the lines of "Automation and invention, / movement reimagined" — write equivalent fictional wording in that spirit, pairing the technical and the human. Below, one paragraph of supporting copy (two to three lines, muted slate on dark) explaining that the studio builds dependable platforms for companies and gives back through community movement work. Then three calls to action in a row, wrapping on small screens: a filled teal button "Explore Consulting" with a right-arrow icon; an outlined violet button "Enter the Innovation Lab"; and an outlined rose button "Join the Movement". Each outlined button fills with its accent on hover and its text turns white. Under the buttons, a row of three proof figures separated by generous space: a number in large extrabold white with a small muted label beneath — for example years of combined experience, products prototyped, and people reached through programmes. The three figures use invented values. A gentle scroll cue (a small chevron or mouse outline) sits at the bottom centre, bobbing slowly.

## §4 Mission statement

Immediately after the hero, a light section on mist carries the mission. A centred eyebrow ("Our Mission"), a large heading that states the studio's belief in one sentence with two or three key phrases coloured teal, blue and rose respectively, and a paragraph beneath expanding on it: dependable systems for clients, products built in the open, and movement programmes that return value to the community. To one side — or below on narrow screens — a labelled placeholder panel for a photograph of the team at work, framed in a rounded card with a soft shadow, with a small floating stat chip overlapping its corner (for example a deployments count). The section ends with a centred text link, "Discover our ecosystem", with an arrow that nudges right on hover.

## §5 Consulting services

A light section (white) presenting the consulting arm. Eyebrow in teal ("Consulting"), heading "Systems architecture and delivery", and a short intro paragraph. Four service cards in a grid — two columns on medium screens, four or two-by-two on large depending on width, one column on phones. Each card has a gradient icon tile (teal, blue, violet, rose in turn), a semibold title, a two-line description, and a short checklist of three or four ticked bullet points in small muted text. The four fictional services cover: cloud-agnostic delivery pipelines with automated testing and zero-downtime releases; security-minded platform engineering with threat detection and compliance monitoring; observability and performance work with predictive alerting and custom dashboards; and cost optimisation with resource right-sizing and budget forecasting. Checklist items are concrete and modest in their claims. Cards lift slightly and their shadow deepens and tints toward the card's accent on hover. Beneath the grid, a centred panel or strip invites the visitor to book a discovery call, with a teal button.

## §6 Innovation lab

A dark section returning to the slate ink, presenting the lab's own products. Eyebrow in violet ("Innovation Lab"), heading "Products we are building", intro paragraph in muted slate. Four product cards on the lifted slate surface with hairline borders. Each card carries: a status pill in its top corner (for example "In Development", "Beta Testing", "Coming Soon", "Live") in a tinted style matching the status; a title; a one-line category label in small uppercase muted text; a two-line description; and a "Key features" list of three or four short items. The four fictional products are: a community marketplace app with local discovery and secure payments; a mentoring platform with matching, progress tracking and skill assessments; a collaborative music-making playground for remote teams with shared sessions; and a posture-awareness wearable concept with movement analysis and gentle coaching. No real product names, no app-store badges, no download links — a simple "Partner with us" outlined button closes the section under a short invitation paragraph for collaborators and investors.

## §7 Movement and impact

A warm light section for the community arm. Eyebrow in rose ("Impact"), heading along the lines of "Giving back through movement", and an intro paragraph about integrating technology with human expression. Four programme cards in a grid matching the consulting geometry, each with a gradient icon tile (emerald, rose, amber, teal), a title, a subtitle, a short description, three ticked highlights, and a small impact figure at the foot of the card (people trained, sessions delivered, communities reached — invented values). The four fictional programmes are: a dance training academy for beginners and professionals; a holistic support programme for new parents combining movement and mindfulness; on-demand wellness sessions blending movement and technology; and free community outreach workshops in underserved neighbourhoods. Under the grid, a centred summary strip shows three aggregate figures (lives impacted, active programmes, partner venues), followed by an invitation block — heading, one paragraph, and two buttons, "Explore Programmes" (filled rose) and "Learn More" (outlined).

## §8 Founders and values

A light section introducing two fictional founders side by side. Each founder card holds a labelled portrait placeholder panel, a name, a role line that deliberately pairs a technical and an artistic identity (for example "Platform Lead & Movement Coach" and "Experience Designer & Wellness Facilitator"), a row of small skill chips, and a short "Key achievements" list of three or four items. Names, biographies and achievements are invented and generic. Below the founders, a values row of three items, each with an icon, a short title and two lines of text — ownership, helping others, and curiosity or craft. The tone is warm and plain-spoken, not corporate.

## §8A Motion Table

Only motion measured in a rendered capture at desktop (1440x900) and mobile (390x844) viewports is listed. The same patterns fired at both widths. Anything not in this table is `not recorded` and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load / scroll into view | Section headings, centred panels and stacked content blocks | Transform and opacity entrance (rise/settle into place while fading in) | 1000ms | Cubic-bezier(0.4, 0, 0.2, 1); measured delays of 0ms, 200ms, 300ms, 500ms and 700ms across staggered blocks |
| Scroll into view | Large framed visual panel | Transform (scale settling to full size) and opacity entrance | 1000ms | Cubic-bezier(0.4, 0, 0.2, 1), 300ms delay |
| Scroll into view / hover | Service, product and programme cards | Transform and opacity entrance; on hover, transform, box-shadow, background and border colour/width cross-fade together | 500ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card imagery | Transform zoom within its frame | 500ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card image overlay | Opacity fade-in of the gradient overlay | 300ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Primary and secondary buttons | Colour, background-colour, transform and box-shadow cross-fade | 300ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Header navigation links | Colour cross-fade | 200ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Header logo lockup | Transform scale-up | 200ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Arrow and external-link icons inside buttons and cards | Transform shift / slight rotation | 150ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card titles | Colour cross-fade | 150ms | Cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Small line icons | Colour cross-fade | 300ms | Ease |
| Idle loop | Decorative pulse dots, badge dot, gradient heading word and small accent marks | Opacity pulse, dipping at the midpoint | 2000ms | Cubic-bezier(0.4, 0, 0.6, 1) at the 50% keyframe, infinite |
| Idle loop | Scroll cue at the foot of the hero | Bounce: rises by a quarter of its height at the ends of the cycle | 1000ms | Cubic-bezier(0.8, 0, 1, 1) rising, cubic-bezier(0, 0, 0.2, 1) falling, infinite |

Anything not in this table — menu opening, theme switching, form feedback, booking-panel steps, parallax — is `not recorded`: implement it as an instant state change or reuse the nearest listed pattern without claiming a distinct measured timing.

## §9 Contact and booking

A dark closing section on the slate ink. Left column: eyebrow, heading "Start a conversation", a paragraph inviting enquiries about consulting, partnership or programmes, and a stack of contact rows with icons — email (`hello@tideform.example`, with a note that replies come within one working day), booking a call (free thirty-minute discovery session), and location ("Remote-first, serving clients worldwide"). Below, a newsletter row: an email input and a subscribe button, with a one-line privacy note. Right column: a card on the lifted slate surface containing the enquiry form — full name (required), email address (required), company or organisation (optional), an enquiry-type select (Consulting, Innovation Partnership, Movement Programmes, General Enquiry), a message textarea (required, minimum length hinted), and a full-width teal submit button "Send Message". Validation messages appear inline in a rose tint; on successful submit the card swaps to a thank-you state with a confirmation line and a summary of what was sent. A separate booking panel or modal pattern is also specified for the "Book a Call" actions: step one chooses a service from a list of four options, step two chooses a date and then a time slot (slots disabled until a date is chosen), step three collects contact details, and a final state confirms the booking with its details and next steps. Implement the booking flow as a simple in-page panel with those steps and states; it sends nothing anywhere.

## §10 Footer

The footer sits on the near-black base. Top area: logo lockup and a one-line description on the left; three link columns (Studio, Arms, Legal) with muted links that brighten on hover; and a row of social icon buttons (generic glyphs, inert links). A hairline divider, then a bottom row with a copyright line using the fictional studio name and the current year, plus Privacy and Terms links. No real social handles, no real addresses.

## Responsive

Breakpoints follow the measured system: small at 640px, medium at 768px, large at 1024px, and an extra-wide container step at 1400px. The hero heading scales fluidly and the three calls to action wrap and then stack full-width on phones. Card grids go four-across (or two-by-two) on large screens, two-across on medium, and single-column on small. The founders sit side by side on medium and up, stacked below. The contact columns stack with the form after the contact rows. The header links collapse behind a menu button below the medium breakpoint. Proof-figure rows wrap into a centred stack on narrow screens. Honest limits: this specification is written from the homepage's stylesheet, script and structure; exact rendered behaviour at every viewport — precise wrapping points, menu animation, and any viewport-specific content changes — was not independently verified, so treat intermediate widths as judgement calls guided by the breakpoints above rather than as measured fact.

## What does not exist

- No cookie or consent banner, and no pop-up of any kind on load.
- No real photography, logos, brand marks, app-store badges or client logos; placeholders only.
- No pricing table, checkout, cart or payment flow.
- No blog, news list, careers page or case-study index on this page; links to such things, if shown, are inert.
- No live chat, no embedded map, no video player, no audio.
- No real people, testimonials with real names, or verifiable statistics; every figure is invented for the build.
- No account system, sign-in, or dashboard.

## Build

Build one self-contained page with semantic sections in the order specified: header, hero, mission, consulting, innovation lab, movement and impact, founders and values, contact and booking, footer. Use CSS custom properties for the seven anchor colours and derive tints with transparency and mixing. Implement entrance motion with an intersection observer adding a visible class that transitions opacity and transform using the §8A timings; respect `prefers-reduced-motion` by disabling loops and entrances. The theme toggle may switch light sections to dark equivalents, but the page must read correctly in its default state without it. The form and booking panel are front-end only: validate inline, show the specified success states, and never transmit data. Keep all copy fictional, all media as labelled placeholders, and all addresses on `.example` domains.

## Verify

Check the finished page against this specification: the hero shows the badge, two-line gradient heading, three differently-accented calls to action and three proof figures; each arm (consulting, lab, movement) has its own accent and four cards with the specified anatomy; founders and values follow; the contact section contains both the enquiry form with inline validation and a reachable booking flow with service, date/time, details and confirmation states; the footer closes the page. Confirm no hex value appears in the build beyond the seven anchors in §1, no proprietary font is named or loaded, no real brand, person, product or domain appears anywhere, no consent banner or pop-up exists, every image position is a labelled placeholder, and every animation duration used appears in §8A. Resize through phone, tablet and desktop widths and confirm grids collapse as specified, the header menu works, and nothing overlaps or overflows horizontally.
