---
title: Northloop Hiring Partners
sourceUrl: https://allhero.co.jp/consulting-lp/
siteType: Business & Services
author: tole
tags: hiring, branding, dark, red, landing
---

# Northloop Hiring Partners

## Role

You are a front-end builder recreating a single long-form landing page for a fictional hiring-advisory and recruitment-creative practice. Build one self-contained page that feels like a poster campaign stretched into a scrollable argument: black fields, signal-red blocks, white label strips, oversized condensed English display words, and calm explanatory copy set against them. Every name, person, company, figure, price, and sentence in this specification is invented for the build; use the fictional copy direction given here rather than lifting wording from any real site.

## Goal

Persuade a hiring leader who feels their recruitment is fragmented — strategy in one place, brand in another, day-to-day operations somewhere else — that one integrated team can connect those pieces. The page moves in a deliberate funnel: a cinematic opening statement, a manifesto, proof numbers, three reasons, a twelve-card service catalogue, two engagement cases with indicative pricing, client voices, grouped questions, and a contact form. The visitor should finish able to name the three service pillars and ready to either book a free first conversation or request an information pack.

## Rules

- One page only. Anchor navigation scrolls within the page; there are no separate routes to build.
- Fictional content throughout: brand "Northloop Hiring Partners", invented clients, invented people, invented figures and prices. Contact addresses use the .example suffix only, for example hello@northloop.example.
- Media are labelled placeholder boxes, never real photography or video files. Each placeholder carries a short caption describing what would sit there, such as "[Placeholder: looping film still of a workshop wall covered in sticky notes]".
- No cookie banner, no consent dialog, no pop-up newsletter box.
- Keep the palette to the measured colours in §1. Do not introduce extra hues for decoration; grey steps come only from the listed greys and from white at reduced opacity over black.
- Display type is condensed, heavy, uppercase, and tightly tracked. Body type is a clean humanist sans. A refined serif italic appears only for short accent phrases.
- Respect reduced-motion preferences: when set, reveals become simple fades or instant states and looping glitch effects stop.
- The form is front-end only. Validate required fields inline, show a sending state, then a success or retry message; never actually transmit anything.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Near-black field and ink: #000
- Soft black panel: #0a0a0a
- Paper white and label strips: #fff
- Signal red, the dominant accent block colour: #f80000
- Deep red for pressed and shadow states: #900
- Mid grey for secondary text, hairlines, and disabled states: #999
- Dark grey for borders on light inputs and muted panels: #333

Red is structural, not decorative: entire sections sit on red, cards flip to red, the sticky call-to-action pill is red, and hover states flood red. Black sections alternate with red and with the softer #0a0a0a so the scroll rhythm reads black, red, black, charcoal, black. White appears mainly as label strips behind headline lines, as card faces, and as form fields, which makes white feel like paper pasted onto the poster.

Type by character, three voices:

- Display: a condensed heavy grotesque, uppercase, line-height near 1, letter-spacing slightly tight. Used at poster scale for section words such as ABOUT, SERVICE, VOICE, FAQ, CONTACT and for the giant rotating pillar words in the opening. Sizes step from about 58px on small screens to well past 170px, with the largest opening words reaching roughly 207px to 220px on wide screens.
- Body and interface: a clean humanist sans with even colour, regular weight for paragraphs at 15px to 17px, medium and semibold for labels, bold for emphasis. Navigation and eyebrow labels are 11px to 13px, uppercase, tracked out.
- Accent serif: an elegant transitional serif, italic, used sparingly for one-line English asides such as "the reason within" style phrases — here, "the story inside the work" — set at 18px to 28px.

The measured type scale is a dense ladder rather than a few steps: 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 26, 28, 32, 34, 36, 39, 40, 43, 45, 50, 58, 60, 66, 72, 80, 86, 92, 95, 120, 133, 171, 190, 207 and 220px equivalents. Use the ladder; do not invent intermediate sizes for major headings. Corner radius is restrained: about 2px on small chips, 5px on inputs and label strips, 6px to 10px on cards and the sticky pill, fully round only for radio dots, avatar circles, and the pill ends. Most poster blocks are square-cornered.

## Loading screen

The page opens behind a loading overlay split into two black halves meeting at the vertical centre. A row of seven numbered markers, 01 to 07, sits near the top, and the word "Loading" appears with a three-digit counter whose digits roll like a mechanical odometer from 000 upward. The halves then slide apart, the counter fades, and the opening section is revealed. Keep this brief and skippable in spirit: it is a curtain, not a gate, and content beneath must already be laid out so nothing jumps when the curtain lifts. If assets are slow, the counter pauses rather than lying; if the visitor prefers reduced motion, the overlay simply fades out.

## Header and navigation

A fixed header rides above the page. Left: the wordmark "NORTHLOOP" in condensed display type with a small red square bullet. Centre or right on desktop: five anchor links — ABOUT, SERVICE, PLAN & SIMULATION, VOICE, FAQ — in 12px uppercase tracked type. Far right: two actions, a quiet text link "Download the pack" and a red pill button "Book a free call". The header hides while scrolling down and returns on scroll up. On mobile the links collapse behind a menu button; opening it drops a full-screen black menu whose items rise in staggered, each row pairing a number, a large display word, and a small description, with the two actions repeated at the bottom and small privacy and company links beneath. The menu close control is a simple cross. Focus stays trapped inside the open menu and returns to the menu button on close.

## Opening sequence

The first viewport is a rotating showcase of seven capabilities. A huge condensed word or stacked phrase dominates — for example "BRAND FILMS", "WEB & PAGES", "SCOUTING & CARE", "HIRING BRAND", "AUDIENCE DESIGN", "STRATEGY & ROADMAP", "DATA & IMPROVEMENT" — each numbered 01 to 07, with a labelled placeholder film panel behind or beside the type, muted and looping in spirit. A progress row of seven segments shows which item is active; the active segment fills while inactive ones sit at low opacity. Items advance automatically and can also be stepped by clicking the segments or swiping. Overlaid near the bottom, the main headline reads "Every company has a reason to be chosen." with a sub-line "Hiring strategy × recruitment creative" and a small serif italic aside. The headline lines sit on white label strips with black text, slightly overlapping, like stickers. A scroll hint sits at the lower edge.

## Red manifesto strip

Immediately after the opening, a full-bleed red section carries one statement on white label strips: "Fragmented hiring / hides what a company is." Beneath, two short paragraphs in white explain that reputation and perks alone do not describe a company's value, that founding intent, people's energy, and accumulated culture matter, and that when strategy, brand, creative, and operations run separately the message thins into generic words. The problem is framed as structure, not a lack of worth. Vertical padding is generous, roughly 120px on mobile and 160px on desktop, and the label strips wipe open line by line as the section enters.

## Sticky story chapters

Next, a tall sticky sequence, about seven viewport heights of scroll, pins a stage while four chapters crossfade and slide through it. Chapter one, CONTENT: a giant word and a short line about joining strategy to creative. Chapter two, ABOUT: the statement "Hiring, connected by one intent." on white strips, followed by copy describing Northloop as a partner carrying work from strategy through creative into daily operations, crossing management, organisation, hiring, and frontline teams. Chapter three repeats the manifesto contrast in miniature. Chapter four lands on the promise "Turn hiring into the force that changes people and companies." A chapter counter and thin progress bar track position. On mobile the same chapters stack as normal sections with reveal-on-scroll instead of pinning, so no content depends on the sticky effect.

## Proof numbers

A black section presents four result cards in a row on desktop, two by two on tablet, stacked on mobile. Each card names a metric, a timeframe, a before figure struck through or muted, and an after figure in large display type. Invented examples: "Applications, first three months: 1,240 → 3,200 people"; "Hires, first year: 1 → 800 people" is too extreme, so use believable fictional steps such as "Offer acceptance, first year: 20% → 70%" and "Target match, science to humanities ratio, six months: 0:10 → 7:3". A fifth wide card celebrates award recognition in general terms — "International design and advertising awards, multiple titles" — without naming real award bodies as endorsements. Numbers count or roll into place when the section enters; the final values must be readable without animation.

## Three reasons

Three numbered rows, REASON 01 ADVISORY, REASON 02 CREATIVE, REASON 03 OPERATIONS, each with a bold claim line and a paragraph. Advisory: "Design the winning line." Extract the value inside the company, name the real hiring problem, and draw one roadmap from business strategy to hiring activity. Creative: "Build the employer brand." Turn the defined strategy into messages that stay consistent at every touchpoint. Operations: "Commit to outcomes." Carry strategy and brand into daily activity, from channel operation and candidate care to progress management and improvement. Rows separate with hairlines, the number sits in red, and hovering a row floods its background red while text turns white. On touch devices the flood simply does not apply.

## Service catalogue of flip cards

The SERVICE section opens with the giant word SERVICE repeated as a background marquee of small lines reading "Hiring strategy × recruitment creative, by Northloop." Then twelve cards in three groups of four. Group 01 ADVISORY: Market & Position Analysis; Audience & Persona Design; Strategy & Roadmap; Hiring Plan & KPI Design. Group 02 CREATIVE: Employer Brand Design; Web & Landing Pages; Recruitment Content; Brand Films & Production. Group 03 OPERATIONS: Reach & Media; Scouting & Candidate Care; Screening & Interview Support; Data & Improvement. Each card front shows the group number, group name, card title in display type, and a small footer line. Activating a card flips it in three dimensions to a back face with a local-language-style subtitle rendered in English, a two-sentence description, and a placeholder image strip. A "FLIP EVERY CARD" control flips the whole set at once, and a quiet link offers "See past work". Cards keep equal height within a row; flipped state is toggleable by keyboard with Enter or Space and announced with pressed state.

## Plan and simulation cases

The PLAN & SIMULATION section explains that scope and cost depend on the hiring problem and internal capacity, then shows two case cards. CASE 01, "Rebuild the hiring axis from zero": the problem is a company whose essence is not landing, producing mismatches; support spans analysis, persona design, roadmap, KPI design, brand building, website, content, film, media, scouting, screening support, and data improvement; indicative fee "from $4,800 per month for strategy and operations partnership, six months or longer, creative production and media spend quoted separately". CASE 02, "Strategy exists, operations are stuck": the audience and message are clear but daily application handling and improvement have no owner; support covers content, media, scouting, screening support, and data; indicative fee "from $3,400 per month for operations partnership, three months or longer, extras quoted separately". Each card lists problem, support scope, and fee in labelled rows, with a red case number and a placeholder visual header.

## Client voices

The VOICE section states that Northloop has supported more than five hundred companies from large groups to start-ups — presented as fictional marketing copy — then a carousel of seven testimonial cards. Each card shows industry, company scale, main challenge, a one-line summary, and the speaker's role with an initial, for example "Head of Organisation, large IT group, 1,500 people — main challenge: internal branding — satisfaction above 95%, team became the most requested placement". Invent seven varied clients across software services, telecom, retail reuse, systems integration, and marketing services, with scales from 30 to 1,500 people. Selecting a card opens a modal with the full invented story in three paragraphs, a placeholder portrait, and a "See the work" link. The modal opens with horizontal band wipes, can be closed by button, backdrop, or Escape, and returns focus to the card. Carousel controls are previous and next arrows plus drag or swipe; it does not auto-advance while the visitor is interacting.

## Frequently asked questions

The FAQ section groups nine questions under four headings. Scope: how this differs from a standard recruitment agency; whether it can run alongside or replace an existing provider. Fit: whether small or regional start-ups can engage. Process: how a project proceeds after enquiry, in three steps from hearing to proposal to kickoff; how long from contract to execution; whether a team with no spare capacity can hand everything over. Fees: whether scope can flex to budget; whether creative production is included in the base fee. Each question is a disclosure row with Q. and A. markers; opening one closes others in the same group. Answers stay short, two to four sentences, honest about separate creative budgets and about needing some interview time from leadership.

## Contact form

The CONTACT section repeats the giant word treatment, then a short invitation: there is no need to start everything at once; begin by identifying the one move that matters now. A large prompt asks "So, where shall we start?" The form fields, in order: company name (required), contact person (required), role (required select: owner or representative, executive, department head, manager, team member, other), email address (required), daytime phone number (required), preferred next step (required radio choice between "Talk through our current challenge first, free" and "Download the information pack first"), free-text message, and a required checkbox agreeing to the handling of personal information. Inputs are white with 5px radius, dark grey borders, black text; invalid fields gain a red border and an inline error message. The submit button is a wide red pill labelled "Send". While sending it shows "Sending…"; on failure, "Could not send. Please wait a moment and try again." A note states the form is protected by a spam check, without naming a real provider. A success state replaces the form with thanks and the fictional contact address hello@northloop.example.

## Footer and sticky call to action

The footer restates the headline "Every company has a reason to be chosen.", repeats the five anchor links plus privacy policy and operating company links, shows "Hiring strategy × recruitment creative" with the serif aside, and a copyright line "© Northloop Hiring Partners 2026". Two giant outlined words, HIRING STRATEGY and RECRUITMENT CREATIVE, run across the footer base at low opacity. A sticky follow banner appears after the opening section: a compact pill asking "So, where shall we start?" with a red button "Free call / download the pack". It hides while the contact section is on screen and while the menu or a modal is open. Its text splits into characters that rise in when it appears, and a subtle glitch flicker runs on the button at long intervals unless reduced motion is set.

## §8A Motion Table

Timings below come from measured style rules and from rendered capture evidence where available. Anything not observed is marked not recorded; do not invent durations for those rows.

| Element / trigger | Effect | Duration | Easing |
|---|---|---|---|
| Loading halves, on load complete | Two black halves slide apart vertically | 1100ms, delay 500ms | cubic-bezier(.87, 0, .13, 1) |
| Loading counter, on load | Digits roll upward, then fade | fade 400ms after halves | linear |
| Opening headline characters, on reveal | Characters rise from clipped masks, staggered | 1200ms, base delay 350ms plus per-character stagger | cubic-bezier(.16, 1, .3, 1) |
| Opening capability words, on reveal | Word blocks rise and fade | 1000ms transform, 600ms opacity | cubic-bezier(.16, 1, .3, 1), linear |
| Opening showcase advance, automatic | Active item crossfades in opacity while the next panel takes over | 800ms | cubic-bezier(.61, 1, .88, 1) |
| Header, scroll direction change | Slides out on scroll down, returns on scroll up | 600ms out, 450ms return | cubic-bezier(.16, 1, .3, 1) |
| Menu items, menu open | Items rise and fade, staggered 60ms per item | 800ms | cubic-bezier(.16, 1, .3, 1) |
| Label-strip headlines, section entry | White strip wipes open by clip, red or black bar sweeps | grow 380ms, bar total 820ms, stagger 110ms per line | cubic-bezier(.25, 1, .5, 1), linear bar |
| Tagline characters, section entry | Characters rise with 70ms stagger | 900ms | cubic-bezier(.16, 1, .3, 1) |
| Number dials, proof section entry | Digit reels roll to final value, 30ms stagger | 700ms | cubic-bezier(.16, 1, .3, 1) |
| Reason rows, hover | Background floods red, text turns white | 300ms | default ease |
| Service cards, activate | Three-dimensional flip to back face | 800ms | cubic-bezier(.16, 1, .3, 1) |
| Card glare, during flip | Highlight sweeps and fades | 400ms | cubic-bezier(.5, 1, .89, 1) |
| Voice modal, open | Eight horizontal bands wipe in steps, body shakes briefly, image wipes, text flickers | bands stepped, stagger 24ms; shake 240ms; image wipe 200ms in 5 steps; flicker 280ms | steps(4, end), steps(1, end), steps(5, end) |
| Voice modal, close | Bands wipe out in steps | stepped, stagger 24ms | steps(4, end) |
| Sticky follow banner, appears | Pill expands by clip, characters rise | clip 640ms delay 280ms, transform 600ms, opacity 240ms | cubic-bezier(.87, 0, .13, 1), cubic-bezier(.16, 1, .3, 1), linear |
| Sticky banner button, idle loop | Brief glitch shift and band flicker | 3000ms cycle, 2000ms initial delay, infinite | step-end |
| Link icon, hover | Arrow nudges up-right by 2px | 450ms | cubic-bezier(.16, 1, .3, 1) |
| Button fill, hover | Red fill sweeps across | 450ms to 1100ms depending on button size | cubic-bezier(.16, 1, .3, 1) |
| Image flicker reveal, section entry | Opacity flickers in seven steps | 300ms | steps(7) |
| FAQ disclosure, activate | Answer expands | not recorded | not recorded |
| Carousel slide change | Track translates | 800ms | cubic-bezier(.215, .61, .355, 1) |

Reduced motion: loading, opening, tagline, modal, and banner effects collapse to short opacity fades around 160ms to 400ms or instant states, the glitch loop stops, and number dials settle almost immediately.

## Responsive

Measured breakpoints cluster at 375px, 640px, 768px, 1024px, 1280px, and 1440px equivalents. Below 768px: navigation collapses to the menu button; opening words drop to the 58px to 82px range; label strips use tighter padding; proof cards stack; service cards go one per row, then two; the sticky story becomes stacked chapters; the form is single column with full-width submit; the sticky banner stretches near full width with small margins. From 768px: two-column card grids, wider side padding around 90px on large sections, headline strips gain padding. From 1024px: three and four column grids, giant section words past 133px, side padding up to about 120px. From 1440px: content caps and centres while red and black fields keep bleeding to the edges. Touch targets stay at least 44px; hover-only floods and glare are enhancements, never the sole way to reach content. Test at 390px and 1440px widths at minimum, plus one tablet width.

## What does not exist

- No separate pages for services, cases, or company profile; everything lives on this one page.
- No blog, news list, or article index.
- No job listings, candidate search, or application portal for job seekers; the form is for companies only.
- No pricing calculator; the two cases give indicative monthly figures only.
- No chat widget, no cookie banner, no newsletter pop-up.
- No real photography, real logos, or real client names; every visual is a labelled placeholder and every client is invented.
- No account, login, or saved-progress feature.

## Build

Build a single static page with semantic landmarks: header, nav, main with labelled sections, footer. Use CSS custom properties for the seven palette values and the type ladder. Implement reveals with an intersection observer adding an active class; implement the sticky chapters with position sticky inside a tall wrapper; implement flip cards with transform-style preserve-3d and backface-visibility hidden; implement the modal and menu as dialogs with focus trapping; implement the carousel with a translating track, pointer drag, and arrow buttons. Placeholder media are divs with dashed hairline borders, a centred caption, and aspect ratios matching their slots: wide film panels at 16:9, card strips at 4:3, portraits at 3:4. Keep JavaScript dependency-light and progressive: with scripting off, every section, card back, answer, and form field must still be readable in document order. Validate the form on submit and on blur, move focus to the first error, and summarise errors politely for assistive technology.

## Verify

- Palette audit: only the seven listed hex values appear; red sections, black sections, and white strips match §1.
- Type audit: display words are condensed, uppercase, and poster-sized; body text stays in the 15px to 17px range; serif italic appears only as accent.
- Scroll the full page at desktop and mobile widths: loading curtain lifts, opening rotates through seven items, label strips wipe, sticky chapters advance, numbers settle, cards flip individually and together, modal opens and closes with Escape, FAQ disclosures toggle, sticky banner appears and hides near contact.
- Keyboard pass: menu, cards, carousel, modal, FAQ, and form are fully operable with visible focus.
- Reduced-motion pass: no glitch loop, no long slides, content still complete.
- Form pass: empty submit shows inline errors; valid submit shows sending then success with the .example contact address.
- Content pass: every name, figure, and price is fictional; placeholder captions are present wherever media would sit; no banner or pop-up interrupts the page.
