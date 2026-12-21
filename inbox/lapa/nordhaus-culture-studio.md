---
title: Nordhaus Culture Studio
sourceUrl: https://www.studioherrstrom.com/
siteType: Agency
author: tole
tags: design studio, branding, culture, portfolio, motion
---

# Nordhaus Culture Studio

## Role

You are a front-end developer building a single-page marketing site for Nordhaus, a fictional culture-first design studio. The page is dark, editorial and confident: a black ground, white type, warm off-white panels, muted pink-red accents and soft blue-grey details, with full-colour photography represented by labelled placeholder boxes. Very large bold condensed sans-serif headlines carry the page, balanced by an elegant serif studio wordmark, small uppercase labels and small regular sans-serif body text. Build exactly the sections specified below, in the order given, and add nothing that is not specified.

## Goal

Recreate the structure, rhythm and motion character of a culture-led branding studio homepage: a serif wordmark header, a hero with a studio image, a ticker and a sideways-scrolling strip of recent work, a six-project selected-work grid, a manifesto, an about block with statistics, a services list, a three-step process, a client list, a journal row, a press list, a large footer call to action and a footer. Every brand, person, project, client and line of copy in the build is fictional. Media are placeholder boxes with descriptive labels, never real photographs, logos or video files.

## Rules

- Fictionalise everything visible: the studio name, project names, client names, people, statistics, headlines and body copy below are invented for this build and must be used as written. Do not substitute real companies, real publications or real people.
- All links point to in-page anchors or to addresses ending in .example. Contact addresses are hello@nordhaus.example, newbiz@nordhaus.example and press@nordhaus.example. No other external address appears anywhere in the build.
- No cookie banner, consent bar, privacy notice, pop-up, modal, newsletter form or any other form exists on the page. The newsletter entry is a plain link, not an input.
- No video element is built. Where the reference character suggests moving thumbnails or showreel loops, render a still labelled placeholder panel instead.
- No loader or intro gate is built. The hero renders directly on load; do not add a monogram splash screen, progress counter or enter button.
- Motion timings come only from the motion table in §8A. Where a row says "not recorded", do not invent a duration, delay or easing: either leave that element static or use a plain instant state change, and keep the honest label in code comments if you note it at all.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable the fade entrances and the sideways strip movement and show every element in its final state.
- Keep the page fully usable with JavaScript disabled: all copy, project cards, lists and links must be present in the static markup, and no content may depend on a script to become visible.
- Accessibility: one h1 only, headings in logical order, visible focus states on every link and button, alt-equivalent labels on placeholder panels via role and aria-label, and text contrast that stays readable on the black ground.

# Replica Specification

## §1 Palette and type

Measured colours, taken from the reference stylesheet inspection, are limited to the following values; use these exact values where a measured colour is called for and describe every other colour in words without inventing a code:

- `#000` — the page ground and the darkest panels; the dominant background of the whole page.
- `#000000ec` — a near-opaque black used for overlays that sit above imagery, letting a whisper of the panel beneath show through.
- `#5a5a5a` — a mid grey for secondary labels, hairlines on dark, captions and de-emphasised metadata.
- `#fff` — primary text, the wordmark, headlines and rules on the black ground.

Colours described in words only, with no measured code available, so choose tasteful equivalents and do not present them as measured: warm off-white for the light panels that break up the black sections; a muted pink-red for accents, the ticker and small highlights; a soft blue-grey for quiet details, secondary panels and placeholder fills; and full-colour photography areas, represented here by placeholder boxes in varied muted tones so the grid still reads as a wall of imagery.

Typography is specified by character, not by named typeface. Headlines use a very large, bold, condensed sans-serif, set tight, mostly in uppercase, spanning close to the full content width; the biggest lines should feel architectural, cropped by the grid rather than floating in whitespace. The studio wordmark and any monogram moment use a large elegant serif with high stroke contrast, giving the page its one classical note against the condensed headlines. Labels, kickers, categories and metadata use a small uppercase sans-serif with generous letter-spacing. Body copy uses a small regular sans-serif at a comfortable line height, never large, so the contrast between headline scale and paragraph scale stays dramatic. Numbers in the statistics block use the condensed headline sans at large size. Links inherit body size; the footer call to action returns to headline scale.

Layout rhythm: a wide content column with narrow side margins on desktop, sections separated by generous vertical space and occasional hairline rules in mid grey. The work grid is the visual centre of gravity; text sections are comparatively spare, often a label, one large statement and a short paragraph. Alignment is left-led throughout, with right-aligned metadata used sparingly in list rows.

## §2 Header

The header sits at the top of the black ground, above the hero. On the left, the wordmark "Nordhaus" in the large elegant serif, white on black, sized clearly larger than any navigation text. On the right, four navigation links in small uppercase sans-serif: Process, Work, About and Contact, each pointing to its in-page anchor. The header is not sticky in any specified way; it simply opens the page. Navigation links carry the rendered link hover fade from §8A row 6, an opacity transition with no colour shift; keyboard focus shows a clear outline. On narrow screens the wordmark and links stack or shrink gracefully within the same row if space allows; no burger menu, overlay menu or slide-in panel is specified or built.

## §3 Hero

The hero opens with a large studio image area: a full-width labelled placeholder box reading "Placeholder: studio interior photograph", tall enough to dominate the first viewport below the header. Beneath or overlaid at its lower edge runs a ticker labelled "Nordhaus Beats" in small uppercase type with the muted pink-red accent, suggesting a studio playlist feature; it is a static label row in the build, not an audio player, and nothing autoplays. Next comes a strip of recent work: a row of project cards introduced by the small uppercase label "Recent Work". In the reference character this strip scrolls sideways; its timing was not recorded, so in the build the strip is a horizontally scrollable row the visitor can move themselves, with no auto-scroll animation and no invented duration. Each card in the strip is a placeholder panel with a project name and category beneath it, reusing the six projects from the selected-work grid.

Below the strip, the page's single h1 in very large bold condensed uppercase: "A DESIGN STUDIO FOR BRANDS THAT SHAPE CULTURE". Under it, a short supporting line in small body text, for example: "We build identities, campaigns and digital worlds for the brands people actually talk about." Then the hero closes with the call-to-action block that also returns in the footer: the large condensed heading "IS YOUR BRAND READY TO SHAPE CULTURE?" with the contact address hello@nordhaus.example set beneath it as a mail link in small uppercase type. Hero imagery fades in on entry using the measured media fade from §8A, and headings and text arrive with the rendered text entrance in §8A row 3: a 1000ms ease-in-out fade that also settles down from above.

## §4 Selected work

A section label "Selected Work" in small uppercase, followed by a grid of six projects, two columns on desktop and one column on narrow screens, with generous gutters. Each project is a still placeholder panel — no video element, no animated thumbnail — with a category label in small uppercase mid grey above or below the panel, the project name in condensed sans at medium-large size, and one sentence of description in small body text. The six fictional projects, in order:

1. "Waveform Weekly" — Editorial — a fresh visual identity marking ten years of personalised music discovery for a flagship weekly playlist. Placeholder label: "Placeholder: playlist identity artwork".
2. "Soda Club Records" — Media and Entertainment — a new identity for a music label bringing refreshing sounds to listeners on the move. Placeholder label: "Placeholder: record label identity artwork".
3. "Loop Market" — Marketplace — a visual world built around circular technology and second-life devices. Placeholder label: "Placeholder: marketplace campaign artwork".
4. "Aurora Investor Day" — Events and Culture — visual and motion identity for an investor day in its twentieth anniversary year. Placeholder label: "Placeholder: event identity artwork".
5. "The Pixel Awards" — Events and Culture — a brand design system for a games celebration marking its tenth anniversary, noble and flexible. Placeholder label: "Placeholder: awards identity artwork".
6. "Common Room" — Platform — a community platform recast as a boundless home for every kind of group. Placeholder label: "Placeholder: platform identity artwork".

Work cards fade in as they enter view using the measured media fade in §8A. A scale component was glimpsed in the reference but has no measured duration, so no scaling is built. Beneath the grid, a single link "View All Case Studies" in small uppercase, pointing to an in-page anchor; it opens nothing and loads nothing. Cards are not links to case-study pages in this build; no detail page, overlay or modal exists.

## §5 Manifesto

A quiet text section on the black ground: a small uppercase label "Manifesto", then one large condensed statement across several lines, for example: "WE ARE A GLOBAL STUDIO SHAPING BRANDS ACROSS MUSIC, TECHNOLOGY AND CULTURE." Beneath it, one short paragraph in small body text expanding the thought, for example: "Culture moves first and brands follow. We work where the two meet — in the playlists, platforms, stages and streets where people decide what matters next." No image, no button and no list accompany the manifesto; its power is scale and whitespace. The statement uses the headline sans at a size slightly below the hero h1.

## §6 About and statistics

An "About" section pairing a short paragraph with three statistics. The label reads "About" in small uppercase. The paragraph, in small body text, reads for example: "Founded by designers who came up through music and editorial work, Nordhaus partners with ambitious teams to turn cultural insight into identities, campaigns and products that people remember." The three statistics sit in a row beneath or beside the paragraph, each with a large condensed number and a small uppercase caption: "2014" with caption "Founded", "45+" with caption "International awards", and "130+" with caption "Projects shipped". A warm off-white panel may sit behind this section to break the black rhythm, with black text on it; if used, keep the same type scale and left alignment. No team photographs, portraits or staff list are built.

## §7 Services — what we do

A "What We Do" section: small uppercase label, then a list of four services, each row separated by a hairline rule in mid grey, the service name in large condensed sans and a one-line description in small body text aligned to the right or beneath on narrow screens. The four services: "Strategy" — positioning, research and cultural insight that give a brand a point of view. "Branding" — identities and design systems built to flex across every touchpoint. "Digital Design" — websites, products and platforms with editorial soul. "Motion" — film, animation and moving identity for screens of every size. Rows are static text; no accordion or expansion is specified or built.

## §8 Process

The process section opens with the large condensed heading "OUR PROCESS THAT BEGINS AND ENDS WITH CULTURE", then three steps in a row on desktop, stacked on narrow screens. Each step has a large numeral, a name in condensed sans and a short paragraph in small body text:

1. "Dive In" — we dig deep into the culture around your audience and into your business goals, needs and constraints, until the opportunity is obvious.
2. "Make" — we bring the brand to life in visuals and words, prototyping early and refining with your team in the room.
3. "Land" — we set the brand up for success with systems, guidelines and measurable results long after launch day.

Each step may carry a still placeholder panel above its text, labelled for example "Placeholder: process workshop photograph", fading in with the measured media fade. Beneath the steps, a link "Our Process" in small uppercase pointing to an in-page anchor. No timeline animation, progress line or scroll-jacking is specified.

## §9 Clients

A "Clients" section: small uppercase label, then a plain list of fictional client names in large condensed sans, set as flowing lines separated by hairlines or generous spacing: Waveform, Loop Market, Common Room, Aurora, Soda Club, Pixel Awards, Northwind Air and Halden Eyewear. Names are text only — no logos, no logo wall, no placeholder logo boxes. The list is static; hovering a name does nothing. A short line beneath may read: "And many more teams building what culture does next."

## §10 Journal

A "Journal" section: small uppercase label and a heading in condensed sans such as "NOTES FROM THE STUDIO". Below, a row of three still placeholder panels with no entry titles, dates or excerpts — the reference character shows journal panels without captured titles, so the build honestly renders panels only, each labelled "Placeholder: journal cover image". No article links, cards with copy or read-more buttons are built.

## §11 Press

A press section introduced by a condensed heading paraphrasing coverage and studio news, for example "PRESS, FEATURES AND STUDIO NEWS", with a small uppercase label "Press" above it. Eight items follow as list rows separated by hairlines, each row a paraphrased headline in medium sans with a small uppercase category or outlet-style tag in mid grey, all fictional:

1. What gaming understands about belonging that brands have overlooked — Essay.
2. A closer look at the Soda Club identity, from a design publication — Feature.
3. Motoring culture and packaging lettering behind the Soda Club rebrand — Interview.
4. Our founder's latest article for a business magazine — Opinion.
5. Speaking at a 2027 design festival — Event.
6. What makes brands matter, by our founder — Essay.
7. An open call to join the creative roster — Studio news.
8. A limited-edition studio T-shirt, while it lasts — Studio news.

Beneath the list, a "Load More" button in small uppercase. It is inert: clicking it loads nothing, expands nothing and shows no spinner. No confidently attributable button hover timing is specified, so the button has no hover transition; focus outline still applies.

## §12 Footer call to action

The footer call to action repeats the hero's closing block at full scale: the large condensed heading "IS YOUR BRAND READY TO SHAPE CULTURE?" with the label "Let's Build" in small uppercase above or beside it. Beneath, three contact rows, each a small uppercase role label with its address as a mail link: "New business" — newbiz@nordhaus.example; "Media" — press@nordhaus.example; "General" — hello@nordhaus.example. The section may sit on a warm off-white panel with black text to close the page with a light beat, or stay on black with white text; either way the type scale matches the hero block. No form, input or submit button exists here.

## §13 Footer

The footer closes the page on black. A links group with "Press" and "Index" in small uppercase, pointing to in-page anchors. Two feature names as plain text rows: "THE ECHO Book" and "Nordhaus Beats", suggesting a studio publication and playlist without linking anywhere real. A socials group listing Instagram, LinkedIn, Threads and X as small uppercase text links pointing to .example addresses. A newsletter row: the link "Join Newsletter" with a short paraphrased line promising first looks, event invites and early access, for example "First looks, event invites and early access, a few times a year." It is a link only; no email input is built. The final line is the copyright in small type: "© NORDHAUS 2026". Footer text is mid grey and white on black, quiet against the call to action above it.

## §8A Motion Table

Motion is described from rendered capture evidence first, then measured stylesheet values, then observed impression. Anything not observed or not measured is marked not recorded and must not be given an invented timing.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence and build instruction |
|---|---|---|---|---|---|---|---|
| 1 | Media fade-in | Scroll into view | Images and media panels entering the viewport | 200ms | 280ms | ease-in-out | Measured stylesheet value mapped to observed behaviour: hero images fade and work cards fade in as they enter view. Build this exactly: opacity from 0 to 1, 200ms, 280ms delay, ease-in-out, fill forwards, applied to placeholder panels as they enter view. A scale component was glimpsed but has no measured duration, so no scaling is built. |
| 2 | Loader monogram | On load | Full-screen black loader with serif monogram | not recorded | not recorded | not recorded | Observed only in the reference character, lasting a few seconds by eye; timing is script-driven and unmeasured. Build no loader at all; the hero renders directly. |
| 3 | Headings and text load fade | On load | Headings, paragraphs and list items | 1000ms | 0ms | ease-in-out | Rendered capture evidence on both desktop and mobile viewports: text elements fade from transparent while settling down from above into place, fill forwards. Build exactly this entrance for headings, paragraphs and list items on load. |
| 4 | Recent-work strip sideways scroll | On load / scroll | Hero recent-work strip | not recorded | not recorded | not recorded | Observed sideways movement with no measured duration; script-driven. Build a visitor-scrollable row with no auto-scroll animation. |
| 5 | Grid-cell sweep | Scroll | Grid cell overlay in the work grid | 200ms | 100ms | cubic-bezier(0.55, 0, 1, 0.45) | Rendered on desktop capture: a cell overlay sweeps in height from nothing to full as grid cells enter view, at desktop widths. Build the sweep on work-grid cells at widths of 800px and above only. |
| 6 | Navigation link hover | Hover | Header navigation links | not recorded | not recorded | not recorded | Hovering the four nav links produced no visible change. Build no hover transition; focus outline only. |
| 7 | Button hover | Hover | Buttons such as Load More | not recorded | not recorded | not recorded | No button hover change was observed. Build no hover transition; focus outline only. |
| 8 | Mobile menu and burger | Click | Mobile overlay and burger icon | not recorded | not recorded | not recorded | The mobile menu was never opened in observation. Build no burger, overlay or slide-in menu. |
| 9 | Background showreel loops | On load | Autoplay muted looping video thumbnails | not recorded | not recorded | not recorded | Looping video elements exist in the reference character but none was seen playing. Build no video element; still placeholder panels only. |
| 10 | Case-study horizontal gallery | Scroll | Portrait photo gallery on a case-study page | not recorded | not recorded | not recorded | Observed only on a separate case-study page, which is not part of this build. Nothing built. |

General motion rules: the built animations are rows 1, 3, 5 and 6 — the media fade, the text entrance, the desktop grid-cell sweep and the link hover fade. A button background-and-colour transition of 100ms with ease timing also rendered during capture, but which buttons it belongs to could not be attributed with confidence, so no button hover timing is specified or built from it. Loader and consent-panel transitions likewise rendered in capture and are deliberately excluded, since neither element exists in this build. No parallax, marquee, cursor follower, magnetic button, page transition, scroll-jacking or text-splitting effect is specified or built. With reduced-motion preference, rows 1, 3, 5 and 6 are disabled and every element appears in its final state.

## Responsive

Responsive behaviour is claimed only for the two checked viewports: desktop at 1440x900 and mobile at 390x844. At 1440x900 the layout is the wide left-led column described above: two-column work grid, three process steps in a row, statistics in a row, services as full-width hairline rows, and headline type at full architectural scale. At 390x844 everything stacks to a single column: wordmark and navigation compress, the work grid becomes one column, process steps and statistics stack, service descriptions move beneath their names, press rows wrap, and headline sizes reduce so lines wrap cleanly without horizontal scrolling. The recent-work strip remains a horizontally scrollable row at both sizes. One measured breakpoint exists in the reference stylesheet at a minimum width of 800px, gating a grid animation that is not built; treat 800px as a reasonable stacking threshold for the grid and steps, but do not claim any other breakpoint was verified. No tablet, landscape-phone or ultrawide layout is claimed. Touch targets for links and the Load More button stay comfortably tappable at the mobile size, and placeholder panels keep their aspect ratios at both viewports.

## What does not exist

- No cookie banner, consent bar, privacy notice or settings panel of any kind.
- No loader, splash screen, monogram intro, progress counter or enter gate.
- No video element, showreel, autoplay media or audio player; the ticker is a static label.
- No form of any kind: no newsletter input, contact form, search box or filter.
- No case-study detail page, project overlay, modal or lightbox; work cards do not open anything.
- No burger menu, mobile overlay menu or slide-in navigation.
- No client logos or logo wall; client names are text only.
- No team section, staff portraits or people list.
- No journal article titles, dates, excerpts or read-more links; journal panels are unlabelled covers.
- No hover transition on buttons, and no cursor effects, parallax or marquees; the only hover motion is the link opacity fade in §8A row 6.
- No real brand, client, publication, person or contact address; every name is fictional and every address ends in .example.
- No analytics, tracking, chat widget, back-to-top button or sticky call-to-action bar.

## Build

Build a single static page with semantic landmarks: header, main with one section per numbered part above in order, and footer. Use one h1 in the hero, h2 for section headings, and list markup for services, clients, press items and footer groups. Placeholder panels are divs with role="img" and an aria-label matching their visible placeholder label, sized with aspect-ratio so the grid holds its shape before any asset could load. Implement the media fade with an intersection observer adding an in-view class that runs the measured 200ms fade with 280ms delay and ease-in-out timing, fill forwards; elements already in view on load receive the class immediately. Apply the 1000ms ease-in-out text entrance to headings, paragraphs and list items on load, the 200ms grid-cell sweep with 100ms delay at widths of 800px and above, and the 200ms link opacity hover transition. Guard all of it behind a reduced-motion check and a no-JavaScript fallback that leaves panels fully visible. The recent-work strip uses native horizontal overflow scrolling with scroll snapping optional. Colours use the four measured values from §1 plus word-described equivalents for warm off-white, muted pink-red and soft blue-grey. Type uses system stacks chosen by character: a bold condensed sans for headlines, an elegant high-contrast serif for the wordmark, and a neutral sans for labels and body. No external fonts, images, scripts or stylesheets are loaded; everything is self-contained. All anchors resolve within the page and all mail links use the .example addresses specified.

## Verify

Check the finished page against this specification: header wordmark and four nav links present with no hover transition; hero placeholder, ticker label, scrollable recent-work strip, single h1 and call-to-action block in order; exactly six work projects with the specified names, categories and descriptions and a View All Case Studies link; manifesto, about with the three statistics, four services, three process steps, eight client names, three unlabelled journal panels, eight press rows and an inert Load More button; footer call to action with three .example contact rows; footer groups, newsletter link and copyright line. Confirm the animations are exactly the 200ms media fade with 280ms delay, the 1000ms text entrance, the 200ms desktop grid-cell sweep with 100ms delay and the 200ms link hover fade, that reduced-motion disables all of them, and that no loader, video, form, cookie banner, burger menu or modal exists anywhere in the markup. Confirm every address ends in .example, every name is fictional, and the layout holds at 1440x900 and 390x844 with no horizontal page scrolling. Finally, read the page with JavaScript disabled and confirm all content is visible and every link still resolves.
