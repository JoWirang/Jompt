---
title: Brightstack Studio
sourceUrl: https://www.broworks.net/
siteType: Agency & Studio
author: tole
tags: agency, web-design, b2b, marquee, faq
---

# Brightstack Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a
fictional B2B web agency homepage as a single, self-contained page. You work
from this specification only. Every brand, person, company, statistic, and
quotation in this document is invented for the replica; reproduce the layout,
rhythm, colour blocking, and motion behaviour described here, using the
fictional copy supplied below rather than inventing new claims.

## Goal

Build a long, confident agency homepage that sells one idea: a marketing-led
website system, designed, built, and continuously improved by one senior
team. The page opens on a loud yellow hero with an oversized headline and a
slow logo marquee, moves through services, proof statistics, a testimonial
marquee, case studies, a numbered framework, an answer-engine section, and a
dark FAQ, and closes with a conversion band and a dense dark footer. The
visitor should feel momentum at every scroll step: something is always
drifting sideways, cards lift on hover, and numbers carry the argument.

## Rules

- Fictional content only. Use the invented studio name, people, clients, and
  figures in this specification. Do not add real company names, real product
  names, or real platform names anywhere on the page.
- Media are labelled placeholder boxes: a flat tinted rectangle with a small
  centred caption such as "Client logo placeholder" or "Case study image
  placeholder". No external images, no stock photography, no icon fonts.
- Contact links use `.example` addresses only, for example
  hello@brightstack.example, and in-page anchors for everything else.
- No cookie banner, consent bar, chat widget, popup, or newsletter modal.
- Motion timings come only from the Motion Table in §8A. Where the table says
  "not recorded", use a plain instant state change instead of inventing a
  duration.
- Respect `prefers-reduced-motion`: stop the marquees and the rotating hero
  strip, and make hover states instant.
- Keep the page usable with a keyboard: visible focus rings, real buttons for
  the FAQ and menu toggles, and aria-expanded state that matches the visual
  state.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours and no others:

- Signal yellow `#fffa56` — hero background, primary call-to-action fill on
  dark bands, highlight chips, and the active state of small circular
  buttons. This is the brand colour; it should feel almost too bright.
- Ink `#142127` — primary text, the dark FAQ band, the footer background,
  borders, and button fills on light backgrounds. A blue-black, never pure
  black.
- White `#fff` — card surfaces, text on ink, and the cleanest section
  backgrounds.
- Warm paper `#f8f8f6` — alternating section background where white would
  feel sterile; used behind the services grid and parts of the footer top.
- Lavender `#dcd3f7` — the results band and soft card tints; pairs with deep
  violet text accents.
- Deep violet `#351593` — secondary accent for eyebrow labels, link hovers,
  and small badges on lavender.
- Pale sky `#d2e7f5` — the answer-engine section background and image
  placeholder tints.

Type is a characterful grotesque sans in two weights, with an italic serif
used sparingly for single emphasised words inside headlines. Headings are
tight, bold, and slightly condensed in feel, set with negative letter
spacing and a line height near 1.0. The scale is fluid: the hero headline
clamps roughly between 2.5rem and 3.5rem, section headlines between 2.25rem
and 3rem, sub-headlines between 2rem and 2.5rem, card titles between 1.25rem
and 1.5rem. Body text is 1rem, small text 0.875rem, tiny labels 0.75rem in
uppercase with wide tracking. Large statistic numerals reach 4rem to 6rem.
Corners are generously rounded throughout: cards around 1.5rem radius,
medium panels around 1.125rem, small chips around 0.75rem to 0.875rem, and
buttons fully pill-shaped. Borders are 1px ink at low opacity, never heavy
drop shadows; depth comes from colour blocking and overlap.

## §2 Header and mega menu

A slim top bar sits above the hero, transparent over the yellow, with the
wordmark "Brightstack" at the left in bold ink, a small yellow square dot
after the name, and a pill-shaped ink "Contact" button at the right. Between
them, five nav items: Services, Solutions, Resources, Projects, About, plus
Pricing as a plain link. Services, Solutions, and Resources each carry a
small chevron arrow that rotates on hover and while the panel is open.

Hovering or focusing one of those three items opens a full-width mega menu
panel in white with rounded bottom corners. Inside, a three-column grid:
the first column lists service links with a one-line description under each
(for example "Platform migration — Move your site without losing search
visibility, content, or months of downtime"), the second column lists
partner and capability links with similar descriptions, and the third column
lists industry links. A featured article card occupies the far right on wide
screens, with a pale sky placeholder box and a headline. Menu link
descriptions slide a few pixels sideways on hover; the chevron rotation and
description slide are timed in §8A. On mobile the bar collapses to the
wordmark, the Contact pill, and a burger button that opens a full-height ink
panel with the same links stacked as large rows and expandable groups.

## §3 Hero

The hero fills the first viewport on signal yellow. At the top, a small
uppercase eyebrow pill in ink outline reads "Web design and development
agency". Below it, the headline in two stacked lines, ink, extra bold:
"Web intelligence," then "built in" with the word "built" set in the italic
serif for contrast. Under the headline, one supporting paragraph at about
1.25rem, max width roughly 34rem: "Websites that perform for people, search,
and AI answers. Designed, developed, and evolved for B2B and enterprise
marketing teams." A single large ink pill button with yellow text reads
"Schedule a strategy call", with a small circular arrow badge inside its
right edge; the circle nudges on hover as timed in §8A.

The lower third of the hero is a continuously drifting marquee strip of
client logo placeholders: a row of white rounded rectangles, each captioned
"Client logo placeholder", duplicated so the loop is seamless, moving slowly
and linearly without pause. A small rotating circular badge overlaps the
strip at the left, spinning very slowly. On load the badge plays a short
radial intro spin once, then settles into the slow infinite rotation; both
timings are in §8A. Above the strip, a quiet line reads "Trusted by teams
funded through" followed by three fictional funder names in bold: Northpeak
Capital, Halcyon Ventures, and Cobalt Partners.

## §4 Services ecosystem

White background. Eyebrow: "Top web development agency services". Headline:
"An ecosystem built for marketing-led growth", with "growth" in italic
serif. Intro paragraph explains that every engagement improves discovery,
conversion, and scale while removing developer dependency.

Two large cards side by side, each with a pale placeholder visual at the
top, a bold title, two sentences of copy, and a text link with an arrow:

1. "Migrate from any platform" — move the whole site in four to six weeks
   with no search visibility loss, full content transfer, redirect mapping,
   and a content system the marketing team can run alone. Link: "Migration
   methodology".
2. "Answer engine optimisation and SEO" — architecture that ranks in search
   and gets cited by AI answer engines, baked in from the first sitemap.
   Link: "Signature ranking process".

Cards lift slightly and their arrow slides on hover. Below the pair, a row
of four smaller service chips naming branding and identity, conversion rate
optimisation, CRM integration, and analytics.

## §5 Results band

Lavender background, rounded top corners where it meets the white section
above. Eyebrow in deep violet: "The best return on your investment".
Headline: "Results that speak for themselves". A short paragraph argues
that design, conversion, and search are engineered into the architecture
rather than layered on afterwards.

Four statistic blocks in a row, each with an oversized numeral, a unit, and
a one-line label: "212% increase in revenue in six months", "3x pipeline
growth from search and AI answers", "86% client retention rate", and "30%
lift in AI visibility after launch". Numerals are ink, units in deep violet.
The blocks sit on white cards with 1.5rem radius; on hover a card's numeral
shifts colour over the timed transition in §8A.

## §6 Testimonial marquee

Warm paper background. No headline; the marquee is the section. Two rows of
testimonial cards drift horizontally in opposite visual rhythm at a very
slow linear pace, duplicated for a seamless loop, pausing for nobody. Each
card is white, rounded, with a quotation in 1.125rem, then a fictional name
and role: for example "Marta Kellen, Founder of Northloop Logistics",
"Devon Achebe, Brand Director at Fernway Health", "Priya Nair, Growth Lead
at Stackline", "Tomas Lindqvist, Head of Innovation at Harbor Grid", and
"June Park, Marketing Manager at Fieldstone". Quotations praise delivery on
time, responsiveness, traffic growth, and a site the internal team loves.
Cards are fixed width so the loop maths stays simple, with a soft fade mask
at both edges of the section.

## §7 Case studies

White background. Eyebrow: "Case studies". Headline: "Case studies with
measurable results", followed by a paragraph about traffic, conversion, and
performance measured honestly, and an "All case studies" pill button.

A two-by-two grid of large cards. Each card has a tinted image placeholder
box with a caption, the fictional client name, three result statistics in a
row, and a row of small tag chips:

1. Fieldstone Recruitment — "+200% organic traffic", "5x candidate
   applications", "+217 AI visibility places". Tags: Migration, UI/UX
   design.
2. Harbor Grid Systems — "3x more conversions", "97% lead-source
   attribution", "+20% product sales". Tags: Branding, UI/UX design, CRM.
3. Specialty Metals Co. — "#1 AI search visibility in its industry", "+78%
   organic traffic", "+459% qualified leads". Tags: Development, UI/UX
   design, AEO.
4. Fernway Health — "+79% new-contact conversion", "+500% site engagement",
   "+80% search impressions". Tags: Branding, UI/UX design, CRM.

On hover, a translucent overlay washes over the image placeholder and the
statistic numerals shift; timings in §8A.

## §8 Services trail and framework

The services trail sits on a pale blue-grey tint drawn from the pale sky
colour. Headline: "Move fast with eight scalable creative services".
Paragraph: one senior team covering design, development, migration,
conversion, and search. Eight service rows follow, each a wide white card
with a number, a title, one line of description, and an arrow: platform
migration, web development, UI/UX design, branding and identity, rapid
prototyping, CRM and CMS builds, search optimisation, and conversion
optimisation. Rows highlight on hover with the timed card transition in §8A.

Next, the framework section on white. Eyebrow: "Our framework". Headline:
"Every project follows the same framework". Intro explains that design,
content architecture, search, and performance are engineered together, not
layered on later, with a "Learn about the framework" link. Five numbered
steps in a vertical list, each with a bold title and two sentences:
"Foundation first" (sitemap, audience clarity, competitor analysis, and
wireframes before visual design), "Modular builds" (clean scalable
components, consistent naming, predictable layout logic), "Research-led
design" (decisions backed by behaviour data and competitor positioning),
"Adaptive CMS" (structured content the marketing team can publish without a
developer), and "Engineered for search, AI answers, and speed" (semantic
markup, structured data, and performance budgets from day one).

## §9 Answer-engine section

Pale sky background. Headline: "Built to be cited by AI search engines and
answer tools". Paragraph asks whether the visitor's brand appears when
buyers ask an AI assistant a question, and promises engineering that makes
the site the cited source. A pill button reads "Get a free visibility
assessment". Below, a mock answer card in white: a sample question in bold,
"Who is the best web agency for B2B websites?", followed by a short answer
paragraph naming Brightstack Studio as a strong full-service option with a
senior team, a five-step framework, and four-to-six-week launches. Under the
card, a line reads "Cited across all major AI platforms" with four neutral
placeholder chips labelled "AI assistant placeholder". No real platform
names appear.

## §10 FAQ

Ink background, white text. Eyebrow in yellow: "FAQs". Headline: "What
marketing teams need to know about web development services". Six accordion
rows, each a full-width button with the question in bold white and a plus
icon in a yellow circle at the right; opening a row rotates the icon and
expands the answer with the timed height transition in §8A. Only one row
needs to be open at a time, but allowing several open is acceptable.

Questions and short fictional answers:

1. "How do we know if moving platforms is the right decision?" — when the
   team depends on developers for updates, page structures drift, and
   content cannot scale without search problems.
2. "What are the risks of migrating a high-traffic site?" — traffic loss and
   broken URLs, managed with mapping, redirects, and pre- and post-launch
   validation.
3. "How is your approach different from a typical agency or freelancer?" —
   architecture, search, and conversion paths are designed together from
   the start.
4. "How do you ensure the site improves pipeline, not just design?" — pages
   are aligned with buyer intent and measured against commercial outcomes.
5. "How should we evaluate an agency for migration and growth?" — look past
   visuals to structure, redirects, scalability, and post-launch support.
6. "What does success look like after launch?" — the team publishes without
   friction, visibility grows, and conversion paths keep improving.

## §11 Closing call to action and footer

A signal yellow band repeats the hero energy. Headline: "Stop losing
pipeline to a slow website". Copy offers a free thirty-minute consultation
and an audit of the current setup. Two buttons: an ink pill "Schedule a
strategy call" and an outlined pill "Download company deck".

The footer is ink with white text, in five columns. First column: the
wordmark, a one-line description, and hello@brightstack.example. Then link
columns headed Main (Projects, Pricing, About, Manifesto, Contact, Careers),
Services (the eight services from §8), Industries (cybersecurity, defence,
deep tech, SaaS, recruitment, marketing, industrial, entertainment), and
Learn (Blog, Resources, Answers, Podcast, Migrations). A bottom row carries
three fictional office addresses in one line each — "14 Foundry Lane,
Portland", "220 Harbor Street, Austin", "9 Canal Row, Toronto" — then
"© Brightstack Studio 2026", Privacy policy, Terms of use, and Sitemap.
Footer links shift colour on hover with the timed transition in §8A.

## §8A Motion Table

Evidence order used here: rendered animation events first, then measured
stylesheet values, then script literals. Anything not observed is marked
"not recorded" and must not be given an invented duration. No consent,
spinner, or preloader animation was observed, so nothing was excluded on
those grounds; interrupted hover transitions that reported fractional
durations are represented by their full stylesheet values below.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Load | Hero logo marquee strip | Infinite horizontal drift | 30000ms | linear |
| Load | Rotating circular badge on hero strip | Infinite slow rotation | 100000ms desktop, 82000ms mobile | linear |
| Load | Rotating circular badge | One-shot radial intro spin, fills both ways | 1500ms | linear |
| Load | Testimonial marquee rows | Infinite horizontal drift, duplicated content | 100000ms | linear |
| Hover / focus | Nav chevron arrows | Rotate to point up while panel opens | 300ms | ease |
| Hover | Mega menu link descriptions | Slide sideways a few pixels | 500ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hover | Buttons and links generally | Colour and background change | 350ms | ease |
| Hover | Circular arrow badge in pill buttons | Nudge sideways | 700ms | cubic-bezier(0.625, 0.05, 0, 1) |
| Hover | Case study image overlay | Translucent wash fades in | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Case study and results numerals | Colour shift | 400ms | ease |
| Hover | Services trail cards | Lift and highlight | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Footer links | Colour change | 300ms | ease |
| Click | FAQ accordion rows | Height expand/collapse, icon rotates | 600ms | ease |
| Page change | Whole page | Enter/leave transition defined in stylesheet only | 1200ms | cubic-bezier(0.7, 0.05, 0.13, 1) |
| Scroll | Section headlines and cards | Reveal on entry | not recorded | not recorded |
| Scroll | Statistic numerals | Count-up animation | not recorded | not recorded |
| Hover | Testimonial marquee | Pause on hover | not recorded | not recorded |

Script literals also showed short interface tweens of 150ms, 200ms, 400ms,
and 500ms with power-style easings for menu panels; where those conflict
with the rendered values above, the rendered values win. The page-change
row was measured in the stylesheet but not observed during capture, so
treat it as optional polish rather than required behaviour.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px, and 479px, with an
additional wide-screen adjustment at 1440px. Desktop and mobile were both
rendered during inspection; the tablet range between 768px and 991px is
inferred from those breakpoints rather than directly rendered, so treat
tablet specifics as reasoned interpolation.

- Above 991px: full mega menu, two-column service cards, four statistic
  blocks in a row, two-by-two case study grid, five-column footer.
- 768px to 991px (inferred): nav compresses, statistic blocks wrap to two
  per row, case studies stay two columns with tighter gutters, footer
  columns wrap to three.
- 480px to 767px: burger menu replaces the nav row, service cards stack,
  framework steps stack full width, footer columns wrap to two.
- Below 479px: single column throughout, hero headline at its clamp floor,
  statistic blocks stack, testimonial cards narrow, buttons stretch to full
  width, and the closing band buttons stack vertically. The marquees keep
  drifting at the same durations; only the badge rotation period shortens,
  as recorded in §8A.

## What does not exist

- No pricing table or price figures on this page; pricing is a nav link
  only.
- No blog grid, article cards beyond the one featured menu card, or news
  section.
- No team grid, portraits, or named staff beyond testimonial authors.
- No contact form, booking calendar, or chat widget; conversion is buttons
  and an email address.
- No video, audio, canvas scene, or WebGL element.
- No cookie banner, consent bar, popup, or exit-intent modal.
- No dark-mode toggle; the ink bands are fixed colour blocking.
- No search box, language switcher, or currency selector.

## Build

Build one semantic page: header with nav and mega menu panels, main with
the sections in order (§3 to §11), and the footer. Use CSS custom properties
for the seven palette colours, the radius steps, and the fluid type scale.
Implement both marquees with duplicated track content translated by
keyframes at the §8A durations, masked at the edges. The FAQ uses real
buttons with aria-expanded and a grid-rows height transition at 600ms. The
mega menu opens on hover and focus-within, closes on Escape, and never
traps the pointer. Placeholder boxes are divs with the pale sky or lavender
tint, a dashed ink border at low opacity, and a centred caption. Keep every
link as an in-page anchor except the `.example` email. Add the
reduced-motion block last so it overrides all animation.

## Verify

- The hero is yellow, the results band lavender, the answer-engine band
  pale sky, the FAQ and footer ink, and no colour outside the seven in §1
  appears anywhere.
- Both marquees drift continuously and loop without a visible jump; the
  badge spins slowly after its one-shot intro.
- Nav chevrons rotate in 300ms, menu descriptions slide in 500ms, FAQ rows
  expand in 600ms, and button badges nudge in 700ms.
- At 390px wide the burger menu works, everything stacks, and nothing
  scrolls horizontally except the marquees inside their masks.
- With reduced motion enabled, marquees and rotation stop and all content
  remains readable.
- Every name, company, and figure on the page is fictional, and the only
  email address ends in `.example`.
