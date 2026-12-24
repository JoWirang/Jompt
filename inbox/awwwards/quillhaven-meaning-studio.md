---
title: Quillhaven Meaning Studio
sourceUrl: https://www.clou.ch/
siteType: Agency & Studio
author: tole
tags: branding, agency, portfolio, journal, playful
---
# Quillhaven Meaning Studio

## Role
You are a senior front-end builder recreating, as a single self-contained page, the homepage of a small meaning-led branding and web studio. Build only what this specification describes. Every brand, person, client, project, place, price and sentence below is fictional and must be used as written; do not substitute real-world names, logos, photographs or copy.

## Goal
A visitor should grasp within one viewport that this is a playful, purpose-driven studio, then be pulled down a very long page through selected cases, a browsable project rail, a team marquee, a short invitation to prospective clients, an unusually deep journal archive, and a closing call to action with a newsletter footer. The tone is warm, witty and confident, never corporate. The page must feel hand-made and a little mischievous while staying ruthlessly legible.

## Rules
- One page only. Navigation items are in-page anchors or inert links to fictional `.example` destinations; no other pages are built.
- All imagery is a labelled placeholder box (a flat colour field with a short caption such as "Placeholder: coffee roaster packaging, warm cream"). Never hot-link, generate or imply real photography.
- No cookie or consent banner, no tracking notice, no chat widget, no pop-up of any kind.
- No lorem ipsum. Use the fictional copy supplied here, or write in the same voice where a slot is described rather than quoted.
- Motion must respect `prefers-reduced-motion`: when it is set, disable the seasonal particle layer, the smooth-scroll easing, the marquee drift and all entrance staggers, leaving content fully visible.
- Every interactive element is keyboard reachable with a visible focus outline; hover-only reveals must also appear on focus.
- Keep the giant hero wordmark as real text, not an image, so it can be split into characters for the entrance animation and read by assistive technology as one word.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used exactly as listed:
- Ink near-black `#101114` — primary text on light grounds and the main dark section ground.
- Paper white `#fff` — light ground and text on dark grounds.
- Soft lilac `#beb1ff` — the signature accent: pills, hover fills, cursor disc, tag chips.
- Pale grey-green `#f5f7f6` — quiet panel and card ground on light sections.
- Lifted charcoal `#1f2126` — secondary dark panels, cards sitting on the ink ground.
- Acid lime `#d4ff79` — one case-card field and small highlights; use sparingly.
- Mint wash `#a8dcc8` — one case-card field and journal category chips.
Warm cream and blush fields for the remaining case cards are described in words only, with no additional hex values introduced.

Type is a single humanist-grotesque sans family throughout, described by character only: open apertures, a slightly condensed feel at display sizes, tabular-feeling numerals, and a friendly, unhurried rhythm. Weights in play are regular for body, medium for display and buttons, and semibold only for small labels. Body copy sits around 1rem with roughly 160% line height. Display headings are oversized, tightly tracked (about -0.5vw letter-spacing on the hero wordmark), with line height near 90%. Small labels, tag chips and footer headings are uppercase, letter-spaced, and never below a readable size. Arrows are a recurring glyph: a simple rightward arrow precedes contact lines and follows "read more" links.

Layout language: full-bleed sections alternating paper white and ink near-black, generous side margins that shrink on small screens, rounded corners on cards and images (roughly 0.5rem to 1rem), pill-shaped buttons and navigation chips, and thin hairline dividers on the pale grey-green. Nothing is boxed in a narrow centred column except the journal list and the newsletter block, which keep a comfortable reading measure.

## §2 Header and overlay navigation
A fixed header overlays the hero. Left: a compact wordmark lockup whose small circular badge slowly spins on hover (see §8A). Centre-right on desktop: four pill navigation chips labelled "Projects", "Studio", "Journal" and "Contact", each prefixed in the open menu by a two-digit index (02, 03, 04 style numbering, with the current page unnumbered). Each chip contains a small dot that is hidden at rest; on hover or focus the chip gains left padding, its ground shifts, and the dot slides and fades in — a signature micro-interaction repeated on every button on the page. A separate menu button opens a full-screen overlay in ink near-black containing, in order: a long playful list of short verb phrases about the studio ("stays in your memory.", "asks the awkward question.", "takes humour seriously.", "listens first.", "thinks one step further.", roughly thirty such lines, set large and stacked, each a quiet line rather than a link), the four numbered destinations, and a contact block with the fictional studio name "Quillhaven Studio", the fictional address "14 Lantern Lane, 4021 Bramblewick", an email link `hello@quillhaven.example`, a phone link `+00 00 000 00 00`, and social links labelled "Instagram" and "LinkedIn" pointing at `.example` addresses, each preceded by a rightward arrow. The overlay closes with the same button, returns focus to it, and traps focus while open.

## §3 Hero: giant wordmark and scattered canvas cards
The hero is exactly one viewport tall (100svh). Its centrepiece is the single word "QUILLHAVEN" set as real text at about 20vw on desktop, growing to roughly 25vw and then 30vw at narrower widths so the word always nearly touches both edges; medium weight, ink near-black, line height about 90%, tight negative tracking. A small "Scroll" cue sits low in the hero. Around and slightly behind the wordmark, a loose collage of about seven small "canvas cards" is scattered at varied offsets and slight rotations: each is a rounded placeholder tile (a case thumbnail, a team snapshot, a sketch, a colour swatch) linking to the cases section, with a tiny caption. The cards are not in a grid; they feel pinned to a studio wall. On load, the wordmark characters rise and un-rotate in a stagger (see §8A) and the canvas cards pop in from half scale with a springy ease, in random order. In the winter season only (early December to early January), a decorative particle layer may fall over the hero and settle as a pale cap along the top edges of the letters, over a soft grey wash that fades in behind the word; it is pointer-transparent, aria-hidden, absent outside the season, and removed entirely under reduced motion. Treat this as an optional seasonal flourish, not core content.

## §4 Intro statement on ink
Directly under the hero, a full-bleed ink near-black section carries one large statement in paper white, set as a single heading across most of the width: "Hello! We are Quillhaven, your studio in Bramblewick for branding, purpose and websites that actually move people." A second, smaller paragraph follows: "For your sake, for your customers, and not least for ourselves, we do everything we can to make sure our work means something." A pill button labelled "our purpose" with the signature dot hover sits beneath. Words of the statement reveal in a quick staggered rise as the section enters (see §8A). Keep the section airy: large vertical padding, no imagery, no stats, no logos.

## §5 Selected cases
A light section headed by a two-line statement: "Generous projects we are especially proud of — shaped and communicated around a clear sense of purpose:" Six large case cards follow in a two-column rhythm on desktop (alternating offsets so the columns feel staggered rather than gridded), each card containing: a large rounded placeholder image field in one of the measured accent fields (lilac, acid lime, mint wash, warm cream described in words, blush described in words, pale grey-green), a project title in medium display type, and a row of small tag chips naming the disciplines. The six fictional cases are: "Ember & Oak Roasters" (Branding, Purpose, Strategy, Graphic Design); "tidepool by marlin" (Branding, Web Build, Strategy, Illustration); "Harbourlight Awards" (Branding, Strategy, Web Build, Editorial); "Fernhollow Foods" (Purpose, Branding, Digital, Illustration); "Wanderlost" (Purpose, Graphic Design, Strategy, Web Build); and "Alpenrose Chalet" (Purpose, Strategy, Branding, Web Build). Hovering a card rounds its image corners further and swaps the custom cursor into a labelled disc reading "View case"; the card itself scales only very slightly, if at all. Each card is one link to a `.example` destination.

## §6 Project rail
Still on the light ground, a section headed "Projects" with the sub-line "Discover more work" holds a horizontally draggable rail of smaller project tiles (placeholder image, title, one tag). The rail shows one tile on small phones, two from small-tablet width, and four on desktop, with a 16px gap; it supports drag, keyboard arrows, mouse-wheel horizontal intent, clickable pagination bullets, previous/next round buttons (the previous button starts disabled at the left end), and a draggable scrollbar thumb. Movement between positions is a smooth 700ms slide (see §8A). Under the rail, a pill button "show all projects" with the dot hover. Tiles beyond the first screen must not cause horizontal page overflow.

## §7 Why us, team marquee, why you
An ink near-black section opens with the heading "Why Quillhaven?" and a paragraph: "We are interested in your idea, your brand, your thing. We bring your company together with the people who identify with the values and attitude behind it." A pill button "meet the team" follows. Beneath it, a continuously drifting marquee rail of team portrait placeholder cards loops without a visible seam: each card is a rounded portrait tile with a first name only — "Mara", "Jonas", "Priya", "Tomas", "Elif", "Noah" — and hovering a portrait reveals a small circular mail button in its corner and slightly desaturates or scales the image. The marquee shows one card on phones, two from 480px, three from 768px and four from 992px, drifts at a constant slow speed, pauses on hover or focus within, and can be dragged. The section closes by flipping the question: heading "Why you?", paragraph "You do your thing. You love it and would happily tell the whole world about it. Wonderful — that passion is contagious. Tell us more about the project close to your heart.", and a pill button "get in touch".

## §8 Journal archive
A light section headed "Journal" with an intro paragraph: "We go out so we do not stand still. We report back to share experiences and ideas. We portray, narrate and show — letting you look deeper and come closer." Below it, a long, dense archive list of article rows — deliberately many, at least thirty rows, to reproduce the feeling of years of writing. Each row contains a category chip (one of "Studio", "People", "Time Away"), a headline, a one-line standfirst, and a "read more" link with a rightward arrow; a repeated quiet "show all" affordance appears between groups. Fictional headlines in the right voice include: "At night, when the crawlers come.", "A look at the stars and a new face.", "Lights on — camera rolling.", "Fresh wind, not only outside.", "Cheese, mountains and chaos.", "Home in the ghost village.", "Time for a leap of courage.", "An unforgettable trip to the design capital.", "Under strangers and nomads.", "Holiday printing, quietly snowing.", "Guess who's back.", "Focus eight: working less, pausing more.", "Ode to storytelling.", "Real pioneering work.", "A small summary of my internship.", "Who snapped their fingers?", "Tradition meets metropolis.", "Twenty questions for myself.", "No sleep till the harbour.", "Out of the studio and into the pool.", "Nothing more to say.", "First impressions from the big city.", "Time away, our way." Write the remaining rows in the same voice with invented standfirsts. Hovering a row reveals its category chip more strongly and nudges the headline; the custom cursor becomes an arrow disc over rows. A pill button "to the journal" ends the list. Rows are real links to `.example` destinations and the list must remain fully usable with keyboard alone.

## §9 Closing call to action
A pale grey-green section asks, in large type: "Scrolled all the way down? Then it is only just getting started. What would you like next?" Three large pill buttons follow in a row that wraps: "get in touch", "discover projects", "meet the studio", each with the signature dot hover and generous padding. This is the emotional full stop of the page; keep it uncluttered, with no imagery and no form.

## §10 Footer and newsletter
The footer returns to ink near-black. Top: the word "QUILLHAVEN" again at display size, with the line "Studio for meaning-based graphics and communication" beneath. Three columns follow: "Contact" with the fictional name, address, phone and email (each contact line preceded by a rightward arrow); "Links" with arrow-prefixed links "Instagram", "LinkedIn", "Newsletter", "Imprint and privacy", "Terms", all to `.example` destinations; and a badge placeholder labelled "Placeholder: partner badge". A newsletter block headed "New posts and projects, straight to your inbox." explains "About six times a year — and only when we truly have something to say and show — we send our newsletter." The form has first name, last name and email fields with visible labels, a pill submit button, an inline success message "Newsletter subscribed. You will hear from us." and an inline error message "Oops! Something went wrong while submitting the form." Submission is simulated client-side only; nothing is sent anywhere. A final hairline row carries a small copyright line with the fictional studio name and year.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed or measured is marked "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero wordmark characters | Rise from 100% below, fade in, un-rotate from -30deg, 25ms stagger per character, 500ms initial delay | 750ms | power4.out | script literal |
| Page load | Canvas cards in hero | Scale from 0.5 and fade in, random-order stagger totalling 1000ms, 750ms delay | 750ms | back.out | script literal |
| Page load | Team marquee items | Scale from 0.5 and fade in, left-to-right stagger totalling 2000ms, 750ms delay | 750ms | back.out | script literal |
| Section enter | Large statement words | Rise 10% and fade in, 100ms stagger per word, 600ms delay | 200ms | power4.out | script literal |
| Page load (winter season only) | Grey wash behind hero wordmark | Fade in | 2500ms | ease-in-out | rendered capture, both viewports |
| Pointer move | Custom cursor disc | Follows pointer with trailing transform; grows and recolours over case cards, rails and journal rows | 400ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered capture, desktop |
| Hover / focus | Navigation chip and pill buttons | Left padding grows; dot slides in and fades in | 400ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | rendered capture, both viewports |
| Hover / focus | Navigation chip ground | Background colour shift | 200ms | ease | rendered capture, desktop |
| Hover | Header badge | Spins with an overshooting rotation | 1500ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) | rendered capture, both viewports |
| Hover | Arrow links (contact, journal) | Left padding grows, arrow nudges | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | rendered capture, mobile |
| Hover | Canvas card link | Slight transform settle | 300ms | ease | rendered capture, desktop |
| Rail navigation | Project rail and reference rail | Slide to next position | 700ms | not recorded | script literal |
| Continuous | Team marquee rail | Constant slow drift, looping, autoplay delay 100ms between cycles | 15000ms per cycle | linear (free-mode) | script literal |
| Page transition | Internal link click | Overlay transition plays before navigation; intro on load | 1600ms exit, 750ms intro | not recorded | script literal |
| Scroll | Whole page | Smoothed scrolling, lerp 0.1, wheel multiplier 0.5, touch scrolling left native | continuous | not recorded | script literal |
| Hover | Case card image corners | Corner radius increases | not recorded | not recorded | script literal (class toggle only) |
| Hover | Team portrait and mail button | Image state change, mail button reveals | not recorded | not recorded | script literal (class toggle only) |
| Hover | Journal row image and category chip | Image and chip state change | not recorded | not recorded | script literal (class toggle only) |
| Load | Skeleton / spinner placeholders | Rotating spinner 800ms linear infinite; skeleton pulse 1000ms linear infinite alternate — utility states only, not part of the visible design | 800ms / 1000ms | linear | measured stylesheet |

General measured transition values in the stylesheet cluster at 200ms, 300ms and 400ms, most often with the overshooting cubic-bezier(0.175, 0.885, 0.32, 1.275); reuse those three durations for any small state change not listed above rather than inventing new ones. Entrance animations must end in the fully visible state even if scripting fails: content is never left at zero opacity.

## Responsive
Desktop capture at 1440x900 and mobile capture at 390x844 both completed with no errors; the page is very long at both sizes (roughly thirteen thousand pixels), so vertical rhythm and the journal list must scale without truncation. The hero wordmark grows from about 20vw to 25vw and then 30vw as width shrinks, always nearly edge to edge. Case cards collapse from two staggered columns to one column; the project rail shows one tile on phones, two from 480px and four from 992px; the team marquee shows one card on phones, two from 480px, three from 768px and four from 992px. Navigation chips give way to the menu button on small screens, and the overlay menu becomes the primary navigation. The custom cursor and its hover discs are desktop-only; on touch devices nothing may depend on hover, and the team mail buttons and journal chips must be visible or reachable by tap and focus. Footer columns stack, the three closing buttons wrap full-width, and tap targets stay at least 44px. Exact intermediate breakpoints beyond the rail values above were not recorded; choose sensible ones and state them in code comments.

## What does not exist
No shop, cart, pricing table, booking flow, search, login, account area, comment system, chat widget, cookie banner, pop-up, video player, audio, map embed, client logo wall, testimonial carousel, awards strip, statistics counter, FAQ accordion, or language switcher exists on this homepage. There is no dark-mode toggle; the alternation of light and ink sections is fixed. Do not add any of these.

## Build
Build one static page with semantic landmarks (header, nav, main, sections with labelled headings, footer), real text for the wordmark and statements, placeholder boxes with captions for every image slot, and the fictional copy above. Implement the dot-hover pill as one reusable component, the two rails with drag, keyboard, bullets, arrows and scrollbar as specified, the overlay menu with focus trap, the custom cursor as a desktop-only enhancement that never hides the native pointer for keyboard users, smooth scrolling that yields to reduced-motion and native touch, and the seasonal particle layer behind a date check. All links point to in-page anchors or `.example` destinations; the newsletter form validates and reports inline without sending data.

## Verify
Check: the hero word reads as one word to assistive technology and animates per character; every pill shows its dot on hover and on keyboard focus; both rails move by drag, arrows, bullets and keyboard and never overflow the page; the marquee loops seamlessly and pauses on hover, focus and reduced motion; the journal list contains at least thirty rows and is fully keyboard navigable; no real brand, person, place or photograph appears anywhere; no consent banner or pop-up exists; the page is usable at 390px wide with no horizontal scrolling; with scripting disabled all copy, cases, journal rows and the footer remain visible and readable.
