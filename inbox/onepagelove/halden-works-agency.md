---
title: Halden Works — Web Design Agency for B2B Tech
sourceUrl: https://www.shrink.studio/
siteType: Agency & Studio
author: tole
tags: agency, b2b, dark, marquee, mega-menu
---

# Halden Works — Web Design Agency for B2B Tech

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional web design agency. Work from this
specification alone: every name, client, person, price, metric, and quote in
it is invented for the rebuild, and every image is a labelled placeholder box
rather than a real asset. Match the layout, hierarchy, palette, typography
character, and measured motion described below as closely as a clean,
hand-written implementation allows.

## Goal

Produce one long, dark, confident agency homepage that sells three things in
order: a clear positioning line for B2B technology buyers, proof in the form
of client cards, metrics, and testimonials, and a priced three-step service
ladder (discovery, development, optimisation) that ends in a personal call to
action. A visitor should be able to skim the whole page in under a minute and
still come away knowing who the agency serves, what it charges from, and what
to click next. The page must feel engineered rather than decorative: restrained
colour, generous spacing, small uppercase eyebrow labels, and motion that is
mostly short ease-out transitions plus one slow ambient marquee.

## Rules

- Fictional content only. Use the invented brand, clients, people, prices,
  and metrics given in this spec; do not substitute real companies or copy.
- Media are labelled placeholder boxes: a flat tinted rectangle with a short
  centred label naming what belongs there (for example
  `[Placeholder: client dashboard screenshot]`). No external images, no stock
  photography, no embedded video.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or
  age gate of any kind.
- All links are inert placeholders pointing at `#` or at
  `hello@haldenworks.example`. Never link to a real domain.
- Colour comes only from the seven measured hex values in §1. Every other
  tint must be described and derived as a translucent overlay of one of those
  values or of pure black/white in words, never as a new hex code.
- Type is specified by character, not by proprietary font name: use a neutral
  grotesque sans for everything, with weight and size doing the hierarchy.
- Motion timings come only from the measured values in §8A. Where this spec
  says "not recorded", use a plain instant state change or the nearest
  measured house transition; never invent a new duration.
- Respect `prefers-reduced-motion`: the marquee and entrance animations stop,
  transitions collapse to opacity-only or instant.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), visible
  focus rings, and alt text on every placeholder box are required.

# Replica Specification

## §1 Palette and type

The page is a dark theme end to end. The base background is near-black
`#0a0a0a`; raised surfaces (cards, nav panels, inputs) sit one step lighter
at `#171717`; primary text is off-white `#f4f4f5`. Secondary text is a muted
blue-grey `#8b9199`. The single saturated accent is a clear product blue
`#4469fc`, used sparingly for links, active states, focus, and small fills.
Two supporting tints appear inside card artwork and mesh-gradient placeholder
panels: a soft butter yellow `#f8d47a` and a deep petrol teal `#144c5e`.
Hairline borders are white at low opacity over the dark surfaces; hover
surfaces lift from the raised tone toward a mid grey described in words only.
Light "mesh" panels inside the principle cards (§4) use very pale washes —
frost, linen, foam, mist, sage — rendered as soft multi-stop gradients built
from translucent overlays of the accent, the yellow, and the teal over
off-white; do not introduce new hex values for them.

Typography is one neutral grotesque sans family throughout, tight letter
spacing on display sizes, normal spacing on body text. Fluid sizing: the
hero headline scales between about 2.8rem and 5.5rem; section headings
between about 2rem and 3.8rem; body copy between about 0.9rem and 1rem with
a relaxed line height near 1.5. Small text is 0.875rem; eyebrows, tags, and
captions sit at 0.75–0.8125rem, often uppercase with wide tracking for
eyebrows. Buttons are 0.9375–1rem medium weight. Corner radii are measured:
buttons and inputs 0.5rem, cards 0.75rem, large cards 0.875rem, tags
0.375rem, pills and dots fully round. Layout uses a centred container with
comfortable side gutters (about 1.5rem on mobile, more on desktop) and
vertical section padding that grows with viewport width; sections are
separated by space and surface change, not by rules.

## §2 Announcement banner and navigation

A slim banner strip sits above the header, centred small text on the raised
surface: "Need a figure to share with your team? Try the project calculator"
followed by a right-arrow glyph, the whole strip acting as one link. Its
shadow deepens on hover (measured in §8A).

Below it, a sticky header on the near-black background: at left, a compact
logo mark (placeholder box, roughly square) beside the wordmark "Halden
Works"; centre-right, the primary nav — Case Studies, Services (with a
chevron), Resources (with a chevron), Pricing, About; at far right a solid
off-white pill button "Start a conversation" with dark text and a small
arrow icon, plus the contact address `hello@haldenworks.example` shown as a
quiet text link on wide screens. Services and Resources open mega-menu
panels on hover/focus: a wide raised-surface panel with rounded corners
containing three columns. The Services panel lists, under three group
headings (Discovery, Development, Optimisation), five sub-links each —
Positioning & Messaging, ICP & Audience Research, Information Architecture,
Content Strategy, Website Audits & Teardowns; then Marketing Websites,
Design Systems, UX & UI Design, Web Development, Platform Migrations; then
Conversion Rate Optimisation, Answer Engine Optimisation, A/B Testing &
Experimentation, Analytics & Conversion Tracking, Performance Reporting —
each group paired with a small package card (name, from-price, one-line
summary): "Clarity Sprint — £3,200 — Two weeks, one brief your team can build
from", "Launch Site — £14,500 — Live in six weeks", "Compound — £6,400 a
month — CRO and AEO every month, on one cycle". A footer row inside the
panel offers "All services" and a calculator prompt card ("Need a figure?
What would your site cost? … Try the calculator"). The Resources panel lists
Articles, FAQs, Readiness quiz, and Project calculator with one-line
descriptions, plus a featured free-guide card with a download button. On
mobile the nav collapses to logo, CTA pill, and a menu button opening a
full-height panel with the same groups stacked as accordions. Mega-menu
open/close timing was not recorded; use the house 300ms ease-out fade/slide
from §8A and keep panels keyboard reachable.

## §3 Hero

The hero opens with a small eyebrow, "Web design agency, Leeds", above a
large two-line headline: "Websites your buyers understand and your team can
run." A single supporting sentence follows: "We plan, build and improve
marketing sites for scaling B2B teams." Under it, a row of three client
proof chips — logo placeholder, client name, sector, and funding line:
"Formcast — AI manufacturing — $24m Series B", "Vantico — Business payments —
$16m Series A", "Loopride — Shared e-bikes — £38m Series B" — introduced by
the small word "including". A text link with arrow, "Explore our work",
closes the text block.

Beneath, a full-bleed horizontal marquee of tall cards drifts slowly left in
an infinite loop (the measured 60-second linear cycle in §8A). Cards
alternate between client artwork placeholders with captions ("Loopride:
merger of two business streams", "Vantico: a new foundation after its Series
A", "Formcast: one form, 540+ routing combinations across 48 countries"),
a quote card ("Halden delivered above and beyond our expectations, and built
a system we actually use every day." — Maya Ellison, Head of Growth at
Formcast, with a round avatar placeholder), a metric card ("18% conversion
rate uplift — measured after the switch"), and team-photo placeholder cards.
The marquee pauses on hover and under reduced motion; cards are duplicated
once so the loop is seamless. A short positioning paragraph follows the
marquee: "Wherever the business is heading next, the website should help it
get there. Since 2021 we've worked on 60+ sites for marketing teams,
including Formcast, Vantico and Loopride."

## §4 What the next site needs to get right

Section heading "What the next site needs to get right" with four numbered
principle rows (01–04), each pairing text with a light mesh-gradient
placeholder panel that contains a small mock UI sketch drawn with boxes and
lines. 01 "A story one buyer can follow" — "Most sites say everything and
land nothing. The next one needs a position, a reader, and an order that
leads to a decision, settled before any design." — tagged Discovery; its
panel sketches a sitemap/brief document with a "Signed off" stamp. 02 "A
site the team runs" — "Marketing ships pages, campaigns and content without
a developer in the queue. A component-first build and a CMS modelled on the
content make that the everyday case." — tagged Development; panel sketches a
page list (Live site, Pricing update, Series A page, Case study). 03
"Legible to search and AI" — "Buyers ask search engines and AI assistants
before they ask anyone. Structure, schema and plain answers make the site
one of the sources those answers draw on." — tagged Answer engine
optimisation; panel sketches an AI answer box with a reply field. 04 "Better
every month" — "Launch is the starting line. Analytics, testing and monthly
optimisation turn small measured gains into compounding results." — tagged
Optimisation; panel sketches an experiment list (Hero headline, Demo form
fields, Pricing CTA test — "B leading"). Each row's tag is a small pill;
rows reveal on scroll with the measured entrance treatment in §8A, and the
step indicator animates with the recorded 450ms step-in animation when a row
becomes active.

## §5 Recent work

Eyebrow "Featured work", heading "Recent work with growing companies", and
an "All case studies" arrow link aligned opposite the heading. Three large
case-study cards in a row on desktop, stacked on mobile. Each card: a mesh
artwork placeholder panel, service tags as pills, client name as the card
heading, and a one-line result summary, with the whole card acting as a
link and an arrow icon that shifts on hover. The three fictional entries:
Vantico (Discovery, Development) — "$16m Series A, new brand, live in eight
weeks"; Loopride (Discovery, Optimisation) — "Two sites merged onto one
framework, 94 desktop performance score"; Formcast (Discovery, Development,
Optimisation) — "540+ routing combinations across 48 countries and an 18%
conversion rate uplift". Card hover lift timing was not recorded; use the
house 300ms ease-out transform/shadow transition.

## §6 Services and pricing ladder

Eyebrow "Our services", heading "Start where you are, then keep going.",
with an "All services" arrow link. Three service columns (stacked on
mobile), each with: the service name as heading, a one-sentence promise, an
"Explore" arrow link, a five-item capability list with hairline dividers, a
from-price block, and a repeated service-name footer label. Discovery —
"Align the team and sharpen the brief, so you start certain you are building
the right thing." — Positioning & Messaging, ICP & Audience Research,
Information Architecture, Content Strategy, Website Audits & Teardowns —
"From £3,200 · One-off". Development — "A site that fits the business today,
ready for your team to run without us." — Marketing Websites, Design
Systems, UX & UI Design, Web Development, Platform Migrations — "From
£14,500 · Fixed scope". Optimisation — "Find what is converting and compound
it, month on month, with CRO and AEO." — Conversion Rate Optimisation
(CRO), Answer Engine Optimisation (AEO), A/B Testing & Experimentation,
Analytics & Conversion Tracking, Performance Reporting — "From £1,400/mo ·
Monthly retainer". Prices are set in a larger weight than surrounding text;
the billing cadence sits beside the price in muted small text.

## §7 Testimonials

Eyebrow "In their words", heading "What it's like working with Halden". A
segmented tab control switches between three client testimonials (Formcast,
Brightpath Motion, Vantico); the active segment is filled and its label
colour transitions over the measured 300ms. Each panel shows a large quote,
the speaker's name and role, and a row of three stat blocks (big value,
muted label). Fictional content: Formcast — "We needed a partner who could
move fast and help us make the right calls on important technical
decisions. Halden delivered above and beyond our expectations, and built a
system we actually use every day." — Maya Ellison, Head of Growth —
18% conversion rate uplift, 55+ new markets, 540+ routing combinations.
Brightpath Motion — "We partnered with Halden on the development of our own
site and they were excellent from start to finish. Their attention to detail
and diligence throughout was exceptional; it really felt like they cared as
much as we did about the final outcome." — Daniel Osei, Co-founder — stats:
6 weeks to launch, 24 unique page designs, 3x faster page loads. Vantico —
"We'd taken our old site as far as it could go. We needed a site that
matched our Series A and our new brand, and Halden rebuilt it on a
foundation built for where we're going; within weeks we were appearing in
four times as many AI answers." — Petra Lindqvist, Growth Marketing Manager
— 8 weeks to launch, ~30 unique page designs, 4x AI search visibility.
Progress dots under the panel indicate and select the active testimonial;
the active dot's fill bar animates its width over the measured 600ms. Dot
clicks switch panels; auto-advance timing was not recorded, so do not
auto-advance.

## §8 Latest updates

Heading "Latest updates" with a "Read more" arrow link. Three article cards
in a row (stacked on mobile), each with a category tag, a date, a title, a
two-line summary, and a "Read article" arrow link; a small artwork
placeholder tops each card. Fictional entries: Visibility — 12 November 2026
— "How to check your AI visibility in 30 minutes" — "A first look at where
you stand in AI answers, with five checks you can run today using nothing
more than a browser and half an hour." Field Notes — 10 November 2026 —
"Web design agencies in Leeds for B2B tech (2026)" — "Seven local agencies
that work with B2B tech companies, and what each is known for. Written by
one of them, so read the disclosure." Visibility — 9 November 2026 — "The 5
files AI reads before your website" — "Before an AI tool quotes your
website, it checks five files: robots.txt, your sitemap, structured data,
llms.txt and your headings. Here's what each does and how to check yours."

## §9 Closing call to action and footer

A large closing block: heading "Site not keeping up with the business?",
supporting line "Tell us what's changed.", a portrait placeholder with the
caption "Tom Ashworth — Founder & Strategy Director", and a prominent pill
button "Talk to Tom" whose hover fill sweeps in with the measured clip-path
transition (§8A). Beside it, an "Ask about Halden on" row of four small
buttons naming AI assistants generically (Assistant A–D placeholder labels
are fine; do not use real product names or logos).

The footer is a multi-column link index on the near-black background:
Services (Discovery, Development, Optimisation), Packages (Clarity Sprint,
Launch Site, Compound), Company (Case Studies, Pricing, About, Contact),
Find Halden on (LinkedIn-style placeholder labels: Professional network,
Portfolio platform, Freelance marketplace, Search profile — text only, no
real brand names), Resources (Articles, FAQs, Readiness quiz, Project
calculator), and Case Studies (Vantico, Loopride, Brightpath Motion,
Formcast). A bottom row carries a live local-time readout for the fictional
office ("Leeds 09:00:24 GMT · 14 Mill Yard, Leeds LS1 4DY" — the clock ticks
every second; tick timing is inherent, no easing), a copyright line "© 2026
Halden Works Limited (00000000)", and policy links: Privacy policy, Terms of
use, Cookies, All policies. Footer links are muted small text brightening
on hover over the house 300ms colour transition.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured
stylesheet values, then script literals. Anything not observed is marked
"not recorded" and must not be given an invented duration. Consent-related
controls were present on the source page but were never clicked and are
excluded from this table and from the build.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, continuous | Hero marquee card track (two duplicated groups) | Infinite leftward scroll loop | 60000ms per cycle | linear |
| Hover | Announcement banner link | Box-shadow deepens | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Tab switch | Testimonial segmented control, active segment | Label colour change | 300ms | ease |
| Scroll into view / step activation | Principle-row step element | Step-in entrance animation | 450ms | cubic-bezier(0.65, 0.05, 0, 1) per keyframe |
| Hover | Primary pill button hover fill | Clip-path sweep reveal of fill layer | 550ms, 50ms delay | cubic-bezier(0.32, 0.72, 0, 1) |
| Testimonial change | Progress dot fill bar | Width grows to full | 600ms | cubic-bezier(0.65, 0.05, 0, 1) |
| Hover (mobile capture) | Arrow icon colour layer | Transform shift | 300ms | cubic-bezier(0.65, 0.05, 0, 1) |
| Hover, stylesheet | Links, tags, footer links | Colour / background / border colour change | 200–300ms | cubic-bezier(0.165, 0.84, 0.44, 1) or cubic-bezier(0.65, 0.05, 0, 1) |
| Hover, stylesheet | Underline link text and rule | Opacity + margin / width change | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1); width variant 300ms cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Scroll into view, stylesheet | Entrance utilities (rise, slide-left, fade, pop, grow-x, grow-y) | Opacity/transform entrance, backwards fill | 700ms | cubic-bezier(0.65, 0.05, 0, 1) |
| Scroll into view, stylesheet | Staggered entrance children | Same entrance with per-item delay | 900ms duration; delays 50ms, 80ms, 300ms observed | cubic-bezier(0.625, 0.05, 0, 1) family |
| Hover, stylesheet | Card / panel transform | Transform shift | 400ms | cubic-bezier(0.65, 0.05, 0, 1) |
| Interaction, stylesheet | Checkbox tick | Pop scale-in | 400ms | cubic-bezier(0.35, 1.5, 0.6, 1) |
| Script-driven tweens | Menu, accordion, segmented indicator, testimonial highlight | Position/opacity tweens | 200ms, 250ms, 300ms, 350ms, 400ms, 500ms, 600ms literals observed; stagger 30ms and 50ms | power2.out, power3.out, power2.inOut, power1.inOut family |
| Mega-menu open/close | Nav panels | Fade/slide | not recorded — use house 300ms | not recorded |
| Testimonial auto-advance | Testimonial panel | Panel rotation | not recorded — do not auto-advance | not recorded |
| Page-load hero intro | Headline and chips | Entrance | not recorded | not recorded |

House transition summary for anything unlisted: 300ms with
cubic-bezier(0.165, 0.84, 0.44, 1) for colour/shadow/opacity, and 300–400ms
with cubic-bezier(0.65, 0.05, 0, 1) for transforms. The marquee is the only
ambient loop; there is no spinner, loader, or parallax recorded. Under
`prefers-reduced-motion`, stop the marquee and entrances and make state
changes instant.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px, and 479px max-width
steps, with hover-only effects gated behind hover-capable, fine-pointer
media queries. Desktop (above 991px): three-column grids for work, services,
and articles; mega-menus on hover; hero headline near its 5.5rem ceiling;
marquee cards tall with captions visible. Tablet (768–991px): grids drop to
two columns where content allows, nav compresses, headline mid-scale.
Mobile (767px and below): single column everywhere; header becomes logo,
CTA pill, and menu button with accordion groups; proof chips stack; marquee
cards narrow but keep drifting; testimonial stats wrap to a column of three
rows; footer columns stack two-up then one-up at 479px. Fluid type via
clamp keeps the headline between 2.8rem and 5.5rem and section headings
between 2rem and 3.8rem at every width; body text never drops below about
0.9rem. Touch targets (dots, tabs, menu rows) stay at least 40px tall.
Nothing is hidden on mobile except the wide-screen email link and the
mega-menu hover behaviour, which becomes tap-to-expand accordions.

## What does not exist

No cookie or consent banner, no newsletter pop-up, no chat widget, no video
background, no parallax scrolling, no scroll-jacking, no custom cursor, no
preloader, no pricing toggle, no search box, no blog pagination, no contact
form on this page (contact is a button and an email link), no map, no
social feed embeds, and no light-mode toggle. The only ambient motion is
the hero marquee; everything else is a short state transition or a
scroll-triggered entrance.

## Build

Build a single static page (one HTML file with embedded CSS and a small
amount of vanilla JavaScript for the mega-menu accordions on mobile, the
testimonial tabs/dots, the marquee pause, and the footer clock). Use CSS
custom properties for the seven palette values and the measured radii.
Placeholder boxes are divs with a tinted background, a dashed or hairline
border, and a centred label. The marquee track contains the card list twice
and translates from 0 to -50% over the measured 60-second linear cycle.
Entrance animations use an IntersectionObserver adding a class that runs the
700ms/900ms entrances from §8A once. Keep total JavaScript small; no
framework, no external requests, no webfonts (system grotesque stack).

## Verify

Check at 1440×900 and 390×844: banner, sticky header, and CTA visible
without overlap; mega-menus open on hover and keyboard focus on desktop and
as accordions on mobile; hero headline wraps to two lines on desktop;
marquee loops seamlessly, pauses on hover, and stops under reduced motion;
principle rows, work cards, service columns, and article cards align in
their grids and stack cleanly on mobile; testimonial tabs and dots switch
panels with the 300ms colour and 600ms dot-fill timings; the Talk to Tom
button fill sweeps with the 550ms clip-path timing; footer clock ticks;
no horizontal scrollbar at either width; every link is inert or points to
the `.example` address; no consent UI, pop-up, or external asset appears
anywhere; and a text search of the built file finds none of the source
site's brand, client, or people names.
