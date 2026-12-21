---
title: Vaultmere
sourceUrl: https://www.dropbox.com
siteType: Tech & SaaS
author: agot
tags: cloud storage, file sharing, ai integrations, landing page, logo ticker
---
# Vaultmere

## Role

You are a senior front-end engineer and interaction designer rebuilding
the marketing homepage of a large cloud storage and file-sharing
platform as a single self-contained page. Work from measured values
only: durations, easings, colours, and breakpoints in this
specification were measured in the shipped styles and scripts or
confirmed in rendered-motion capture, and every motion row in section
8A carries its source label. Anything not captured is written as not
recorded rather than guessed.

## Goal

Build the homepage of Vaultmere, a fictional secure cloud storage
service whose pitch has shifted from storage alone to putting stored
content to work inside assistant tools. The page order is: a promo
banner, a product navigation with dropdowns, a left-aligned hero with
one call to action, a customer logo ticker, an integrations section
with seven partner cards, three alternating feature sections, a dark
security section, six industry cards, three article cards, a legal
note, and a deep multi-column footer. The visual system is warm
off-white and near-black with saturated accent panels, grotesque type,
and generous rounded cards.

Capture outcome, stated explicitly: rendered-motion capture was
attempted three times with the standard settings and failed each time
at the mobile pass with a proxy connection error, after the desktop
pass had run. A fourth attempt using a domcontentloaded variant with a
guarded mobile pass succeeded and recorded 51 animation events, plus a
mobile pass at 390px width with a 32px headline and no horizontal
overflow. Rendered values below come from that successful capture and
win over style measurements where they differ.

## Rules

- Fictionalise everything: the platform name, every partner, customer,
  product, plan, and publication named here is invented. No real
  company, assistant product, racing team, or customer name may appear
  in the build.
- Media is placeholder only: product screenshots, team imagery, and
  article art are labelled placeholder panels describing what they
  stand for. Customer logos are invented wordmarks set in type, never
  real logos. No photographs of people.
- Amounts are written in words. No currency symbols and no currency
  codes anywhere; the promo offer is described without a price.
- Do not add sections that do not exist: no pricing table on this page,
  no testimonial carousel with quotes, no sign-up form in the hero, no
  chat widget, no cookie banner in the captured page.
- Navigation dropdowns, the mobile menu, and every call to action must
  be real working controls with the measured motion, not dead links
  styled to look alive.
- Respect reduced-motion preferences as described in section 8A; the
  reference ships reduced-motion rules and the rebuild must too.

## Replica Specification

### §1 Palette and type

Palette, measured from the shipped design tokens:

- Coconut `#f7f5f2` — the warm off-white ground of most sections and
  the light theme surface.
- Graphite `#1e1919` — near-black text, dark panels, and the dark
  theme surface. A deeper near-black `#050505` appears in the darkest
  treatments.
- White `#ffffff` — card surfaces on coconut, text on graphite.
- Signal blue `#0061fe` — primary buttons, links, and the brand accent.
  Supporting blues: pale blue `#b4d1ff`, mid blue `#3080ff`, deep blue
  `#003a97`, and a blue-tinted wash `#f2f7ff`.
- Accent panel colours, used one per card or section, never mixed in
  one component: yellow `#fad24b`, lime `#b4dc19`, orange `#fa551e`,
  burgundy `#9b0032`, lavender `#c8aff0`, soft pink `#ffafa5`, steel
  blue `#b4c8e1`, deep green `#175641`.
- Neutral ramp for borders and secondary text: `#e5e7e9`, `#cacdd2`,
  `#b0b4ba`, `#7c8189`, `#65696e`, `#363739`.

Type system, two grotesques with strict jobs:

- A sharp, slightly condensed grotesque for headlines, navigation, and
  buttons. The hero headline is 32px on mobile rising to 40px at the
  768px breakpoint, medium weight, 120 percent line height, balanced
  wrapping. Section headlines follow the same face at smaller steps.
- A neutral grotesque for body copy: 16px rising to 20px at the
  1024px breakpoint in the hero, 150 percent line height, pretty
  wrapping, secondary colour for supporting paragraphs.
- Eyebrow labels are small uppercase grotesque with a pill or plain
  treatment depending on section.
- Free alternatives: Archivo or Inter Tight for the headline face,
  Inter for the body face. Keep headline tracking tight and body
  tracking normal.

Breakpoints measured across the shipped styles: 480px, 768px, 1024px,
1280px, 1440px, and 1920px, with 768px and 1280px doing most of the
layout work. Sections use wide side padding that grows at each step;
content never touches the viewport edge.

Motion tokens measured in the design system, useful as defaults:
durations of 100, 200, 300, 400, 500, 600, and 700ms plus a 1000ms
extended step; easings enter `cubic-bezier(0, 0, 0.4, 1)`, enter
emphasised `cubic-bezier(0.2, 1, 0.4, 1)`, exit
`cubic-bezier(0.5, 0, 1, 1)`, exit emphasised
`cubic-bezier(0.7, 0, 0.84, 0)`, balanced
`cubic-bezier(0.4, 0, 0.6, 1)`, and balanced emphasised
`cubic-bezier(0.8, 0, 0.2, 1)`. Component rules below override these
where measured.

### §2 Promo banner and navigation

A slim promo banner sits above the navigation: one centred line
offering three months free on an annual plan, naming three invented
plan tiers and an end date written out in words and numerals for the
day and year only, with a small arrow that slides on hover over 300ms
with `cubic-bezier(0.4, 0, 0.6, 1)`. The banner is dismissible in
spirit but no close control was recorded, so keep it static.

The navigation bar holds, left to right: the Vaultmere wordmark with a
simple geometric open-container mark drawn as inline shapes, then
Products, Solutions, Business, and Pricing as dropdown triggers, then
Contact sales and Get app as plain links, and on the right Sign up,
Log in, and a filled Get started button. Dropdown behaviour, measured:

- Desktop panels open with height and opacity over 200ms with easing
  `cubic-bezier(0.785, 0.135, 0.15, 0.86)`; the panel background and
  the trigger colour fade over 125ms linear. Panel list items stagger
  in: each item's delay grows by 40ms per column and 20ms per row, and
  each item's duration is 200ms plus 50ms per row index, capped at
  400ms. A dimming overlay behind the panel fades over 125ms linear.
- Dropdown list rows highlight their background over 125ms linear on
  hover, with an icon, a bold label, and a one-line description.
- The mobile menu is a full-height panel sliding in over 650ms with
  `cubic-bezier(0.22, 1, 0.36, 1)` and returning over 552.5ms with the
  same easing; its overlay fades over 560ms with a 260ms delay. Menu
  copy lines rise in over 480ms with the same easing, first line
  delayed 193ms, then 24ms stagger per line. The hamburger icon
  morphs with opacity over 160ms and transform over 220ms, both with
  the default ease. A back button and the wordmark cross-fade and
  slide over 650ms when drilling into a submenu. Detail panels slide
  at 650ms forward and 552.5ms returning.
- Buttons everywhere share micro-motion: background and colour over
  100ms with `cubic-bezier(0.4, 0, 0.6, 1)`, and any trailing icon
  nudges over 300ms with the same easing.

Invent dropdown contents in the same shape: Products lists storage,
sharing, signatures, document sending, backup, and assistant features;
Solutions lists team size and industry entries; Business lists plans
and administration; Pricing is a plain link. Each row gets an invented
one-line description.

### §3 Hero

The hero is left-aligned on coconut, vertically centred in a tall
panel with padding that grows from 24px on mobile to 48px at desktop.
Contents, top to bottom: the headline "Less uploading. Less
explaining. More doing." at 32px rising to 40px, a supporting
paragraph at 16px rising to 20px explaining that stored content can be
put to work across supported assistant tools so teams rebuild less
context, and one filled blue call to action, "Try Vaultmere free".
Beside or below the copy sits a large labelled placeholder panel
standing for a product composition: prompt cards asking an assistant
to draft a contract from a client proposal and to create a share link
for a video, next to a team workspace panel. Label it as a placeholder;
draw the prompt cards as simple rounded rectangles with invented text.

Rendered capture also recorded an ambient hero layer: soft coloured
blobs drifting on long linear loops between 17000ms and 27000ms each,
and the headline, pill, subcopy, and call to action rising in over
500ms linear. Reproduce this as a subtle animated gradient-blob
backdrop behind the hero copy with four rise-in elements at 500ms; keep
the blobs low-contrast so text stays readable, and pause them under
reduced-motion. This layer was present in rendered capture but not in
the static markup, so treat it as an enhancement layer that must never
block content if it fails to load.

Directly under the hero, a centred headline states the scale claim in
words — joined by over six hundred million registered users who trust
the service — followed by the customer logo ticker: eight invented
customer wordmarks (a racing team, a media group, a circus company, a
pet-care brand, a flask maker, a broadcaster, a venue, and a
conferencing company, all renamed) repeated to fill the track,
scrolling continuously. Rendered capture measured one full ticker
loop at 90000ms linear, infinite; the shipped style default is
40000ms and the rendered instance overrides it, so use 90000ms. The
ticker pauses on hover is not recorded; do not claim it, but pausing
on hover and under reduced-motion is acceptable behaviour.

### §4 Integrations section

A section headline, "Do more with your files in Vaultmere", with a
supporting line about going beyond storage to find answers, organise
content, and build on existing work with assistants, plus a Get
started button. Below, an eyebrow "Assistant integrations", a
sub-headline about bringing stored content into favourite assistant
tools, a paragraph about summarising content, creating shared links,
and saving work back without switching tools, and a "See all
integrations" link.

Seven partner cards follow in a grid. Each card: the invented partner
name as a heading, two or three sentences describing the connection,
and a Connect now or Learn more link. Invent seven partners in the
same roles: two frontier model labs, a search giant's assistant, a
social platform's agent, an office suite copilot, a chat workspace,
and one more model lab. Give each card a different accent panel colour
from section 1. Cards enter on scroll with the shared card-entry
motion: opacity, transform, and filter together over 500ms ease-in-out,
delayed 150ms plus 50ms per card index, confirmed in rendered capture
with delays of 150, 200, 250, 300, 350, and 400ms across the grid.
Card hover treatments measured in the system: background media fades
over 300ms ease-out with a 150ms delay on hover, inline media swaps
with a 150ms hide, a tilt layer settles over 150ms, and framed media
scales over 100ms ease-out. Apply the media fade and scale; the tilt
is optional.

A small recommendation pill with a sparkle icon appears in this part
of the page system: the pill animates over 1500ms, its star sparkles
over 1500ms linear starting after a 1800ms delay, and a shine slides
across over 1000ms linear after a 1500ms delay, both filling both
ways. Pill controls generally transition over 300ms ease-out, and a
selected pill's icon fades in over 300ms ease-out. Use one such pill
as a "Recommended" badge on the first integration card.

### §5 Feature sections — Organise, Share, Find

Three alternating media-and-text sections, each with an eyebrow
(Organise, Share, Find), a headline, a paragraph, a Learn more link,
and a Try Vaultmere free button, beside a large placeholder product
panel:

- Organise: "Cloud storage that keeps everyone in sync." Copy covers
  synced team folders, previews for over one hundred seventy-five file
  types, and built-in assistant summaries. The media side is a stack
  of three overlapping placeholder panels that slide into place on
  scroll: transform over 750ms with easing
  `cubic-bezier(0.4, -0.01, 0.4, 1.01)`, the first delayed 100ms, the
  second 50ms, the third 0ms, confirmed in rendered capture.
- Share: "Share files without the slowdown." Copy covers instant
  secure sharing, real-time syncing, and large transfers up to two
  hundred fifty gigabytes. Its media panel uses the same 750ms
  transform with 0ms delay.
- Find: "Find it fast, every time." Copy covers search across stored
  content so teams spend less time searching. Media treatment matches
  the other two.

Section background panels use the scroll-linked wrapper treatment
measured in the system: the background's progress is driven by scroll
position through a cubic curve, so the panel colour or radius eases as
the section crosses the viewport. Implement as a scroll-driven
background shift with no fixed duration; under reduced-motion, hold
the end state. Exact start and end colours per section were not
recorded beyond the palette, so alternate coconut, white, and one
accent wash per section.

### §6 Security section

A dark graphite section: headline "Security never comes second", a
paragraph covering encryption, tamper-proof documents, version
history, and recovery, stating plainly that customer data is never
sold, then Try Vaultmere free and Learn more actions. Supporting
statistic or badge elements may be invented as labelled placeholders.
The section's cards use the same 500ms ease-in-out entry with 50ms
stagger steps, confirmed in rendered capture on graphite cards at
delays of 150, 200, and 250ms.

### §7 Industries and articles

"Vaultmere empowers across industries" introduces six cards —
Construction, Media, Technology, Professional services, Manufacturing,
and Education — each with two sentences about storing, previewing,
editing, and transferring the file types that industry uses, and a
Learn more link. Card entry motion matches section 4.

"Discover, learn, thrive with Vaultmere" introduces three article
cards, each labelled Article, with a headline, a two-sentence summary,
and a Read article link: a podcast about assistants and modern work, a
technology partnership with an invented racing team, and a guide to
sending video without losing quality. Article art is labelled
placeholder panels. A "View more resources" link follows, then a small
legal note stating that described products or features may not be
released yet and purchase decisions should rest on currently available
features.

Carousel and gallery controls exist in the page system even though
this homepage's captured sections are grids: dot indicators animate
over 600ms with the default ease (entering, growing, shrinking, and
exiting dots), arrows change background over 200ms, and quote-gallery
buttons fade over 1000ms ease-in-out with a 300ms ease-out hover
treatment. If you add a carousel for the industry cards on mobile, use
exactly those values; otherwise leave the system values documented
here unused. Accordion items, where used for frequently asked
questions in dropdowns or footers, open over 300ms with
`cubic-bezier(0.5, 0, 0, 1)` for height and 300ms ease-out for opacity,
the chevron rotating on the same timing, and media inside sliding over
300ms ease-out after a 300ms hold when closing. A lightbox, if used
for article art, opens over 700ms with `cubic-bezier(0.66, 0, 0, 1)`
while its content and close button fade over 300ms with the same
easing.

### §8 Footer

A deep footer on coconut or white with five link columns plus a brand
column, all invented labels in the same shape:

- Brand column: the wordmark, then Desktop app, Mobile app,
  Integrations, Features, Solutions, Security, Early access,
  Templates, Free tools.
- Products: Personal, Business, Enterprise, DocVault, Vaultmere Sign,
  Reclaim, Vaultmere Fax, Plans, Release notes. Invent every product
  name; none may match a real product.
- Features: Send large files, Send long videos, Cloud photo storage,
  Secure file transfer, Cloud backup, Edit documents, Electronic
  signatures, Convert to document format.
- Support: Help center, Contact us, Privacy and terms, Cookie policy,
  Cookie preferences, Assistant principles, Sitemap. A contact email
  may appear here written as support@vaultmere.example inside a
  sentence about reaching the team, never at a sentence end.
- Learning resources: Resources, Blog, Events, Customer stories,
  Resources library, Developers, Community forums, Referrals,
  Reseller partners, Integration partners, Find a partner.
- Company: About us, Jobs, Investor relations, and further invented
  entries to balance the column.

Footer links are plain text with the 125ms linear background or colour
fade on hover. No social icon row was recorded in the captured footer
text, so omit it rather than inventing one.

### §8A Motion Table

Source labels: CDP means confirmed in rendered-motion capture (51
events on the successful variant attempt, after three standard
attempts failed at the mobile pass); CSS means measured in shipped
style rules; JS means a literal measured in shipped scripts; not
recorded means no timing was captured, so use the stated fallback
without presenting it as measured.

| # | Movement | Trigger | From → To | Duration | Delay / stagger | Easing | Source |
|---|----------|---------|-----------|----------|-----------------|--------|--------|
| 1 | Hero copy rise-in, four elements | Page load | opacity and rise to rest | 500ms | 0ms | linear | CDP |
| 2 | Ambient hero blobs drift | Page load, looping | slow positional drift | 17000–27000ms per blob | 0ms | linear | CDP |
| 3 | Logo ticker loop | Page load, infinite | track translate one full set | 90000ms | 0ms | linear | CDP |
| 4 | Card entry, light cards | Scroll into view | opacity, transform, filter to rest | 500ms | 150ms + 50ms per index | ease-in-out | CDP + CSS |
| 5 | Card entry, graphite cards | Scroll into view | opacity, transform, filter to rest | 500ms | 150ms + 50ms per index | ease-in-out | CDP + CSS |
| 6 | Organise media stack slide | Scroll into view | transform offset → rest, three panels | 750ms | 100ms, 50ms, 0ms | cubic-bezier(0.4, -0.01, 0.4, 1.01) | CDP + CSS |
| 7 | Share media slide | Scroll into view | transform offset → rest | 750ms | 0ms | cubic-bezier(0.4, -0.01, 0.4, 1.01) | CDP + CSS |
| 8 | Desktop dropdown panel | Nav trigger hover or click | height and opacity closed → open | 200ms | 0ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | CSS |
| 9 | Dropdown list items stagger | Panel opens | opacity and rise per item | 200ms + 50ms per row, capped 400ms | 40ms per column + 20ms per row | not stated | CSS |
| 10 | Nav trigger and row highlight | Hover | background and colour | 125ms | 0ms | linear | CSS |
| 11 | Mobile menu slide | Menu button | transform off-canvas → open | 650ms forward, 552.5ms return | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 12 | Mobile menu copy rise | Menu opens | opacity and rise per line | 480ms | 193ms first, 24ms stagger | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 13 | Mobile overlay fade | Menu opens | opacity 0 → 1 | 560ms | 260ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 14 | Hamburger icon morph | Menu toggle | opacity and transform | 160ms opacity, 220ms transform | 0ms | ease | CSS |
| 15 | Button micro-motion | Hover | background and colour; icon nudge | 100ms; icon 300ms | 0ms | cubic-bezier(0.4, 0, 0.6, 1) | CSS |
| 16 | Promo banner arrow | Hover | transform nudge | 300ms | 0ms | cubic-bezier(0.4, 0, 0.6, 1) | CSS |
| 17 | Pill controls and selected icon | Toggle | colour, background, icon fade | 300ms | 0ms | ease-out | CSS |
| 18 | Recommendation pill sparkle and shine | Scroll into view | star sparkle; shine slide | 1500ms; 1000ms | 1800ms; 1500ms | linear, fill both | CSS |
| 19 | Card media hover fade and scale | Card hover | media opacity; frame scale | 300ms fade, 100ms scale | 150ms fade delay | ease-out | CSS |
| 20 | Accordion open and close | Item toggle | height, opacity, chevron | 300ms | 0ms | cubic-bezier(0.5, 0, 0, 1) height, ease-out opacity | CSS |
| 21 | Carousel dots and arrows | Slide change, hover | dot grow and shrink; arrow background | 600ms dots, 200ms arrows | 0ms | ease | CSS |
| 22 | Lightbox open | Media click | panel scale and fade | 700ms panel, 300ms content | 0ms | cubic-bezier(0.66, 0, 0, 1) | CSS |
| 23 | Section background scroll shift | Scroll | background progress through cubic curve | scroll-driven, no fixed duration | n/a | cubic curve in script | CSS + JS |
| 24 | Ticker pause on hover | Hover | running → paused | not recorded | not recorded | not recorded | not recorded |

Script literals measured alongside the styles agree with the table:
300ms and 700ms durations, 100ms and 150ms steps, and stagger values
of 24ms and 28ms in navigation code. No third-party motion library was
identified; behaviour is component CSS plus scroll-progress scripting
and intersection observation for card entry. A free implementation
needs nothing beyond CSS transitions, keyframes, and an
intersection observer. No video element, canvas, or embedded frame
exists in the captured homepage markup.

Reduced-motion fallback: the shipped styles include sixteen
reduced-motion blocks. In the rebuild, under a reduced-motion
preference, stop the ticker and ambient blobs, show cards and media
at rest without entry motion, open dropdowns and the mobile menu
without sliding, and hold section backgrounds at their end state.

### Responsive

Rendered mobile capture at 390px width: headline 32px, no horizontal
overflow, page about 12979px tall. Breakpoints at 480, 768, 1024,
1280, 1440, and 1920px.

- Below 768px: navigation collapses to wordmark, Log in, Get started,
  and the hamburger with its 650ms menu; hero stacks copy above the
  placeholder panel at 32px headline and 16px body; integration,
  industry, and article cards stack in one column; feature sections
  stack media below copy; footer columns wrap two abreast.
- At 768px: headline rises to 40px, cards move to two columns,
  feature sections sit side by side.
- At 1024px: hero body copy rises to 20px, card grids reach three
  columns where counts allow, dropdown navigation is fully present.
- At 1280px and beyond: side padding and panel padding step up again,
  the ticker and grids stretch wider, and type sizes hold. The layout
  is fluid between breakpoints rather than fixed-width.

### What does not exist

No pricing table or plan comparison on the homepage. No hero sign-up
form or email capture. No testimonial quotes — customer presence is
the logo ticker only. No statistics band beyond the registered-users
headline. No chat widget, no cookie banner in the captured page, no
dark-mode toggle. No video, canvas, or embedded frame in the markup.
No social icon row recorded in the footer. Do not invent these.

### Build

Build one self-contained page with semantic landmarks: banner,
navigation with working dropdowns and mobile menu, main with hero,
ticker, integrations, three feature sections, security, industries,
articles, and the legal note, then the five-column footer. Use the
palette and type system from section 1 exactly, accent colours one per
card, coconut ground, graphite dark section. Implement card entry with
an intersection observer adding a visible class: 500ms ease-in-out
across opacity, transform, and filter, delayed 150ms plus 50ms per
index. Media stacks slide at 750ms with
`cubic-bezier(0.4, -0.01, 0.4, 1.01)` and the measured delays. The
ticker loops at 90000ms linear with duplicated invented wordmarks.
Dropdowns open at 200ms with the measured easing and item stagger; the
mobile menu slides at 650ms forward and 552.5ms returning with copy
rising at 480ms after 193ms plus 24ms stagger. All names, partners,
customers, products, and copy fictional; amounts in words; the single
email written as support@vaultmere.example mid-sentence in the footer;
all media labelled placeholders.

### Verify

Check each item before calling the build done:

- Section order: promo banner, navigation, hero, users headline and
  ticker, integrations with seven cards, Organise, Share, Find,
  security, six industries, three articles, legal note, footer.
- Palette exactly as section 1, coconut `#f7f5f2`, graphite `#1e1919`,
  blue `#0061fe`, accents one per card.
- Headline 32px mobile and 40px at 768px, body 16px rising to 20px at
  1024px, line heights 120 and 150 percent.
- Card entry 500ms ease-in-out with 150ms plus 50ms-per-index delays;
  media stacks 750ms with cubic-bezier(0.4, -0.01, 0.4, 1.01).
- Ticker one loop 90000ms linear, eight invented wordmarks repeated,
  no real logos.
- Dropdowns 200ms with cubic-bezier(0.785, 0.135, 0.15, 0.86) and the
  40ms column plus 20ms row stagger; mobile menu 650ms and 552.5ms
  with cubic-bezier(0.22, 1, 0.36, 1), copy 480ms after 193ms.
- Buttons 100ms micro-motion, icons 300ms, pills 300ms ease-out,
  sparkle pill timings as tabled.
- No horizontal overflow at 390px; reduced-motion stops ticker, blobs,
  and entry motion.
- No real company, partner, customer, product, or person names; no
  currency symbols or codes; amounts in words; media all labelled
  placeholders; no photographs of people.
