---
title: Second Signal Studio
sourceUrl: https://reflekt.agency/
siteType: Agency & Studio
author: tole
tags: agency, broadcast, dark, motion, portfolio
---

# Second Signal Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional marketing, web, and app studio. The page should feel like a late-night broadcast control room crossed with a design studio portfolio: dark graphite surfaces, pale silver type, a deep oxblood-red accent, small monospace on-screen-display labels, television frames, channel guides, timecodes, live dots, film grain, and very large condensed grotesque headlines. Build it as one self-contained page with semantic sections, accessible controls, and no external media dependencies. Every image, portrait, project screenshot, and video area is a labelled placeholder box with its intended aspect ratio and subject written inside it.

## Goal

Recreate the structure, pacing, visual system, and measured motion character of a long studio homepage. The visitor journey is: a fixed header over a broadcast-style hero with a channel guide and a huge repeating wordmark; an intro manifesto; a showreel panel; selected work; an interactive services index; a four-stage process; frequently asked questions; a founder and numbers story; journal teasers; and a contact footer. The fictional studio is called Second Signal Studio. Its promise is that good brands earn a second glance. All people, clients, projects, places, statistics, and copy in this specification are invented for the build and must be used as written or kept equally fictional. Contact details must use the reserved placeholder domain style shown here, such as hello@secondsignal.example and https://secondsignal.example/work, never a real address.

## Rules

- Use only the seven measured colours listed in the palette section. Do not introduce additional hex colours anywhere, including shadows, gradients, borders, placeholder boxes, focus rings, and hover states. Opacity variations of those same colours are allowed.
- Typography is described by character only: a variable grotesque display sans with slightly condensed proportions for headlines, and a neutral monospace for labels, timecodes, kickers, and metadata. Do not name or load a proprietary typeface.
- No consent banner, cookie notice, privacy pop-up, or similar overlay exists in this build. Do not add one.
- No real brand, client, person, city, platform, or product names may appear. Keep every name fictional.
- Media are labelled placeholder boxes only. Do not hotlink images, embed a real video, or invent a streaming identifier. The showreel is a poster placeholder with a play affordance and a sound toggle that only changes its own label state.
- Motion must respect a reduced-motion preference: ambient loops stop, reveals become instant or fade-free, and no content depends on animation to become visible.
- Every interactive element is keyboard reachable with a visible focus state. Accordions expose expanded state. The mobile menu traps no focus incorrectly and closes with Escape.
- The page must remain fully readable with scripts disabled: all copy, project rows, services, process stages, questions, and journal entries are present in the initial document.
- Do not add pricing tables, testimonials, client logo walls, newsletter forms, chat widgets, or a blog article body. Those do not belong to this page.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Near-black ink: #0b0b0c — page background in dark sections, primary text on pale sections, header text when over light surfaces.
- Studio paper: #f3f3f1 — pale section backgrounds, cards, and the receipt-like panels.
- Silver: #e8e8ea — primary text on dark, hairlines at low opacity, television bezel highlights.
- Graphite grey: #46464b — secondary text on pale surfaces and muted metadata.
- Oxblood red: #6b0c15 — deep accent fields, active service washes, and the dark end of glint gradients.
- Pale rose: #ecd5d6 — soft accent text on dark, hover tint for service names, and light glint stops.
- Signal red: #ff3b30 — used sparingly for the live dot, recording indicator, and tiny on-air markers only.

Type system: display headlines use a variable grotesque sans, weight roughly 500 to 750, tight line-height between 0.9 and 1.02, letter-spacing slightly negative at large sizes, and fluid sizing. The hero wordmark reaches roughly 170px at a 1440px-wide viewport and scales down fluidly; section headlines sit roughly between 56px and 120px; service and process names roughly between 34px and 64px; body copy is 15px to 19px with line-height near 1.5; monospace labels are 10px to 12px, uppercase, letter-spacing around 0.06em to 0.12em. A fluid unit based on viewport width divided by 1440, clamped so it never collapses on phones, drives spacing, radii, and label sizes, giving the whole page a scaled-poster feel on desktop and a fixed, readable scale at or below 899px.

Geometry: page gutter is at least 16px and about 2.2vw on desktop. Pills and chips use a fully rounded radius. Television and card frames use radii around 12px to 18px, small controls around 6px to 10px, and circular indicators use a 50 percent radius. Hairline rules separate rows. Panels are mostly flat colour with subtle inner highlights rather than heavy shadows; a soft glass highlight may sweep across the logo mark and television screens.

## §2 Header and navigation

A fixed header, about 64px tall in the fluid scale, sits above all sections. Left: a compact wordmark for Second Signal with a small glassy square or disc that shifts on hover. Centre or right: monospace navigation links labelled Work, Services, Process, About, and Journal, separated by thin slashes or dots, followed by a pill call to action reading Start a project. The header colour transitions over 800ms as the page scrolls between dark and pale sections, so its text always contrasts with the surface beneath. Link underlines grow from one side using a transform transition of 600ms. On narrow screens the inline links disappear, leaving the wordmark, a small status label, and a Menu button. The menu opens a full-height dark panel with large stacked links — Home, Work, Services, About, Journal, Contact — plus the studio placeholder domain and a fictional city line such as Northport, fictional. Menu links are large display type with monospace index numbers. A skip-to-content link is the first focusable element, styled as a dark pill with pale uppercase mono text.

## §3 Hero broadcast stage

The hero fills at least the first viewport on a near-black background with a fine animated grain overlay at very low opacity. At the top, small monospace on-screen-display rows show a fictional location, a live indicator with a pulsing signal-red dot, and a Now showing label naming the first fictional project. The centrepiece is a television-like stage: a rounded bezel frame containing a labelled placeholder box for a project homepage screenshot, with scanline or roll-bar shading, a subtle glass highlight, and corner metadata. Beside or below it, a channel guide lists six numbered fictional projects, each row showing a play triangle, a two-digit number, and a project name; the active row is brighter, its number key fades in, and selecting a row swaps the stage placeholder label and the Now showing text. Across the lower hero, a giant repeating marquee line alternates the phrase Notice it twice with the studio name, separated by small glinting bead or mirror discs that slowly rotate and catch light. The marquee type is the largest on the page, cropped by the viewport edges. A short line under the stage states the studio offer in plain words: strategy, copy, design, motion, websites, and apps from one senior in-house team. A scroll cue sits at the bottom edge. On mobile the guide becomes a vertical list under the stage, the marquee remains oversized and cropped, and nothing overlaps the fixed header.

## §4 Intro manifesto

A pale studio-paper section opens with a monospace kicker such as (Second Signal) What we do, followed by a three-line display headline: We build websites people notice twice, with the middle word emphasised by colour or outline treatment. Two short columns of body copy explain that visitors judge a brand in seconds and rarely return, so the studio designs for the second glance, and that strategy, words, design, motion, development, and quality assurance sit in one senior team. Two actions follow: Start a project with a right arrow, and See the work with a diagonal arrow, both using the growing underline treatment. A small theme or surface toggle labelled Graphite and Silver may switch this section between dark and pale treatments, transitioning background and text colour over 600ms. Generous vertical padding separates the manifesto from the hero and the reel.

## §5 Showreel panel

A dark section holds a wide rounded video frame, roughly sixteen by nine, containing a labelled placeholder box for a motion showreel poster. Monospace overlays read Showreel, On air, and a running timecode beginning at 00:00:00:00. A large circular play button sits in the centre. A Sound off toggle button in a corner flips its label to Sound on and back; it controls nothing else. A recording dot pulses beside the timecode. The frame has a television bezel, inner highlight, and slight roll-bar shading. Below the frame, a row of monospace capability words — Marketing, Design, Motion, Development, Apps — is set very large as a display heading, one word per line or wrapping as a stacked list, with a supporting line One team, start to launch and a View services link. The capability words reveal in sequence on scroll.

## §6 Selected work

A section headed Selected work and explorations, with a View all projects link, presents six fictional projects. Each project is a large panel or row with a number and sector label in mono, such as Nº01 / Finance, a display-size project name, a one-line description, a plus marker, and an Open case link with an arrow. A labelled placeholder box shows the intended homepage screenshot for each project. Invented examples: Harborline Capital, a mortgage investment firm; Framehouse, modular homes built in its own workshops; Lantern Films, a documentary and commercials studio; Northbeam Advisory, a boutique strategy consultancy; Pulseform, a sports nutrition brand with a loud voice; and Tillpoint, payments software for merchants. On desktop, hovering a row shifts its title sideways over 700ms, fades sibling rows back over 500ms, and may reveal a floating preview placeholder that follows the list. On mobile the panels stack full width with the placeholder above the text. The section ends with an archive row: a short line about seven years of sites, brands, and products, plus a View all projects action. Project links point to placeholder addresses under https://secondsignal.example/work and must not navigate to real sites.

## §7 Services index

A dark services section opens with a short paragraph: one senior in-house team for websites and apps, where strategy, words, design, motion, code, and quality assurance share one room from day one. Below, six expandable acts are listed: Marketing, Copy, Design, Motion, Development, and Apps. Each act row shows a two-digit number, a large display name, a small icon placeholder that widens and fades in when the act is active, and a description. Marketing covers positioning, audience, and a launch plan, promising a brief, a sitemap, and readable numbers, tagged Positioning, Sitemap, Analytics, Launch plan. Copy covers headlines and pages written for a busy person on a phone, promising final words in the design, tagged Voice and tone, Page copy, Search basics. Design covers art direction, identity refreshes, and page design, promising a design system built to move, tagged Art direction, Design system, Mobile layouts. Motion covers scroll stories, page transitions, and real-time graphics, promising clickable motion prototypes, tagged Scroll stories, Transitions, Real-time graphics. Development covers choosing between an editable site builder and a headless framework, promising a fast site and a recorded handover, tagged Site builder, Headless framework, Web app framework, Campaign pages. Apps covers web and mobile apps from prototype to release, promising a tested app and a direct line to the builders, tagged Web apps, Mobile apps, Interfaces, Support. Only one act is fully open at a time; the open act shifts right by about 1.2vw, its name turns pale rose, and its picture placeholder and tags become visible. Each act also carries a small labelled placeholder box for a supporting image, such as a strategy map on a tablet or an app beside code on a laptop. A live indicator with a blinking recording dot marks the active act.

## §8 Process

A pale process section is headed Process, with a monospace note: Four stages, one team, no hand-offs between strangers. A sticky side rail lists the four stages with a signal list whose active item brightens and shows a marker as the reader scrolls. The stages are: 01 Listen — a call, a short brief, and a look at the numbers, agreeing the one thing the site must do before any design begins, tagged Goals, Audience, Sitemap. 02 Write and design — copy first, then layouts, reviewing real words on real screens from the first round, tagged Copy, Art direction, Design system. 03 Stage and build — motion planned like a show, then build and test on real devices, tagged Motion prototype, Build, Device testing. 04 Launch and grow — ship, measure, and keep improving, with a handover walkthrough and a direct line to the team, tagged Launch, Analytics, Support. Each stage block shows a Stage 01/04 style counter, a large stage name, a paragraph, and mono tags. A Book a 30 minute call action with an external-link arrow sits in the rail. On mobile the rail collapses to a two-column index above the stage blocks and the sticky behaviour is removed.

## §8A Motion Table

Evidence order used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded. Ambient loops, hover transitions, and scroll reveals below were genuinely observed; no consent, loader, or spinner motion is included, and zero-duration artefacts are excluded from every count. Interrupted fractional-duration transitions seen during fast scrolling are treated as the same named transitions cut short, not as separate effects.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Ambient loop | Grain overlay | Small stepped translate jitter through five offsets | 1000ms, infinite | steps(6, end) | Rendered and measured |
| Ambient loop | Television roll bar | Translates downward through the screen frame | 9000ms, infinite | linear | Rendered and measured |
| Ambient loop | Live dot and hero cursor | Opacity dips to about 0.35 at midpoint | 1600ms, infinite | ease-in-out | Rendered and measured |
| Ambient loop | Bead glints in kickers and marquee separators | Highlight position sweeps from 30 percent to 68 percent and back | 5500ms, infinite | ease-in-out | Rendered and measured |
| Ambient loop | Mirror discs | Full 360 degree turn of a gradient angle | 7000ms, infinite | linear | Measured stylesheet |
| Ambient loop | Recording dot in services | Opacity blinks to zero at midpoint | 1200ms, infinite | steps(2, end) | Measured stylesheet |
| Scroll between sections | Fixed header | Text colour cross-fades for dark and pale surfaces | 800ms | cubic-bezier(0.45, 0, 0.2, 1) | Rendered and measured |
| Hover | Logo glass mark | Transform shift | 600ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Rendered and measured |
| Hover | Text links with underline | Underline scale transform | 600ms | cubic-bezier(0.65, 0, 0.15, 1) | Measured stylesheet |
| Hover | Channel guide rows | Colour change; number key opacity | 300ms colour, 500ms transform, 300ms key opacity | cubic-bezier(0.65, 0, 0.15, 1) for transform | Rendered and measured |
| Scroll into services | Active act row | Row translates right about 1.2vw | 700ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Rendered and measured |
| Scroll into services | Act name | Colour change to pale rose | 500ms | ease | Rendered and measured |
| Scroll into services | Act icon | Width and margin grow; transform; opacity | 550ms width and margin, 600ms transform, 350ms opacity | ease | Rendered |
| Hover | Work rows | Title translates; siblings fade | 700ms title, 500ms opacity | cubic-bezier(0.65, 0, 0.15, 1) | Measured stylesheet |
| Hover | Journal cards | Image transform; heading transform | 1000ms image, 600ms heading | cubic-bezier(0.65, 0, 0.15, 1) | Measured stylesheet |
| Click | Question rows | Answer grid rows expand; plus marker rotates; row padding shifts | 600ms answer, 500ms marker, 450ms padding | cubic-bezier(0.65, 0, 0.15, 1) and cubic-bezier(0.2, 0.8, 0.2, 1) | Measured stylesheet |
| Scroll | Process signal list | Item colour and marker opacity | 400ms | ease | Rendered and measured |
| Scroll | Timeline and list items | Opacity reveal | 600ms | cubic-bezier(0.65, 0, 0.15, 1) | Measured stylesheet |
| Scroll | Drawn stroke ornaments | Stroke dash offset drawing | 900ms | not recorded | Rendered |
| Scroll reveal, general | Headlines, rows, and panels | Fade and rise with stagger | 500ms to 1100ms, stagger about 50ms | not recorded | Script literals |
| Hover | Custom cursor ring | Transform scale; opacity fade | 350ms transform, 300ms opacity | cubic-bezier(0.2, 0.8, 0.2, 1) | Measured stylesheet |
| Theme toggle | Intro surface | Background colour change | 600ms | ease | Measured stylesheet |
| Menu open and close | Mobile menu panel | not recorded | not recorded | not recorded | Not observed in capture |
| Page transition | Whole page | not recorded | not recorded | not recorded | Not observed |

Reduced motion: ambient loops for kickers, service numbers, process heading ornaments, and marquee separators are disabled under a reduced-motion preference in the measured stylesheet; extend the same courtesy to grain, roll bar, live dots, and reveals in the build.

## §9 Questions

A questions section headed Good questions lists six expandable rows, each with a mono number, the question in display type, and a plus marker that rotates when open. The questions and answers, kept fictional and generic: How long does a website take? — the timeline is agreed on the first call and written into the brief; landing pages move fastest and multi-page sites with custom motion take longer. How much does it cost? — a fixed quote follows the first call, based on pages, motion, and content, and strategy, copy, or motion can be booked alone. Which platform do you build on? — an editable builder when the marketing team wants full control, a headless setup for speed and bigger content models, a web app framework when the site is part of a product, and a campaign builder for quick pages. Do you build apps too? — yes, web and mobile apps with their interfaces, payments, and integrations, supported by the same in-house team. Can my team edit the site after launch? — yes, with clean class systems, structured content collections, and a recorded walkthrough. Do you work with agencies? — yes, white-label builds for design and marketing agencies. Only one answer needs to be open at a time, answers animate by expanding their grid rows over 600ms, and a soft clip-path wash sweeps the row background on hover over 600ms. Below the list, a small row invites the visitor to ask an assistant about the studio, with three placeholder links labelled Assistant one, Assistant two, and Assistant three, pointing under https://secondsignal.example.

## §10 Founder, numbers, and journal

An about section pairs a large statement — Now they remember you — with the line Sites your customers notice, then come back to. A founder card holds a labelled portrait placeholder box, the quote Ten years on stage taught me how attention works. Seven years on the web taught me how to keep it, and the attribution Mara Ellison, founder, an invented person. A short story follows: before websites, the founder spent more than a decade performing stage illusions; when live shows stopped, she taught herself to build for the web and never went back; the stage habits stayed — decide where people look, time every reveal, never let the trick show. A The full story link follows. A numbers row shows two count-up statistics: 124 plus sites launched, and 10 plus years on stage, counting up when scrolled into view with the final values present in the document for no-script readers. The journal section, headed Notes from the studio with an All posts link, shows three teaser cards with mono date and category lines and display headlines: Platforms — Editable builder or headless setup: how we choose; Craft — Gradients that finally animate; Workflow — From design file to live site with an assistant. Each card has a labelled placeholder screen box whose image area scales on hover over 1000ms while the headline shifts over 600ms. Dates are fictional month and year labels.

## §11 Contact footer

The footer opens with the display headline Worth a second look? and a paragraph: Tell us what you are launching. We reply within one business day with a first idea, not a sales deck. Two actions follow: Fill in a two minute brief with a right arrow, and Book a 30 minute call with an external arrow, both pointing to placeholder addresses under https://secondsignal.example, and a mail link to hello@secondsignal.example. A link list offers three fictional profile links labelled Professional profile, Builder profile, and Founder portfolio, each with an external arrow and a padding-shift hover over 500ms. The bottom bar repeats the studio name, the placeholder domain secondsignal.example, the fictional city line, and a copyright line with the current year. A receipt-like pale panel may peek from the footer edge on hover, translating and fading over 600ms and 400ms respectively, printed with mono uppercase lines summarising the offer. The footer background is near-black with silver text, closing the page in the same broadcast register it opened with.

## Responsive

The single measured breakpoint is 899px: at or below it, the fluid unit locks to a fixed readable scale, inline header links hide behind the Menu button, the hero guide stacks under the television stage, work panels and service acts become single column, the process rail becomes a two-column index without sticky behaviour, journal cards stack, and display headlines use their minimum clamp sizes while still cropping at the edges where designed. Above 899px the full desktop layout applies, with hover-only treatments guarded so they only run on devices with a fine pointer and true hover. Coarse-pointer devices get larger tap targets for guide rows, act rows, and question rows, and no information is available by hover alone. The page height is long — roughly twenty-eight thousand pixels at desktop width in capture and roughly twenty-two thousand on a phone — so sections need strong vertical rhythm, sticky rails where specified, and reveals that trigger once without replaying on every scroll pass. Test at 1440 by 900 and 390 by 844, and confirm no horizontal scrolling from the marquee, the shifted active act row, or the receipt panel.

## What does not exist

There is no consent or cookie banner, no pricing table, no testimonial carousel, no client logo wall, no newsletter signup, no chat widget, no search overlay, no language switcher, no shopping cart, no account login, and no blog article body on this page. There is no real video stream, no real project imagery, and no real portrait; every media area is a labelled placeholder box. There are no additional colours beyond the seven measured ones, no named proprietary typefaces, and no real brand, client, person, city, or platform names anywhere in the build.

## Build

Build one semantic page: header with navigation and menu, main containing hero, intro, showreel, work, services, process, questions, about, and journal sections in that order, then the contact footer. Use fluid clamp-based type and spacing driven by a viewport-derived unit with the 899px breakpoint locking the scale on small screens. Implement the grain, roll bar, live dot, bead glint, mirror disc, and recording dot as pure stylesheet loops with the durations and easings in the motion table. Implement scroll reveals, the channel guide swap, the services act activation, the process signal highlighting, the count-up numbers, and the question accordion with small scripts that enhance, never gate, the content. Keep all copy fictional, all links under the placeholder domain, and all media as labelled placeholder boxes with aspect ratios. Honour reduced-motion preferences across every loop and reveal.

## Verify

Check the finished page against this list: exactly seven hex colours appear in the styles; no real names, no consent banner, and no external media requests exist; the header changes colour between dark and pale sections over 800ms; the grain loops at 1000ms in six steps, the roll bar at 9000ms, the live dot at 1600ms, and the bead glints at 5500ms; service acts shift over 700ms with names recolouring over 500ms; question answers expand over 600ms with correct expanded state; the mobile menu opens, closes with Escape, and returns focus; the layout holds at 1440 by 900 and 390 by 844 with no horizontal scroll; reduced-motion stops the ambient loops; and the page reads completely with scripts disabled.
