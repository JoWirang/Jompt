---
title: Northlight Studio — Impact Agency Homepage
sourceUrl: https://driftime.com
siteType: Agency & Studio
author: tole
tags: agency, impact, portfolio, editorial, cards
---

# Northlight Studio — Impact Agency Homepage

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page agency homepage as a faithful, self-contained replica. Work from
this specification only; invent no extra sections, routes, or features.

## Goal

Build the homepage of "Northlight Studio", a fictional impact-first strategic
and creative partner for organisations working on social and environmental
progress. The page should feel calm, editorial, and confident: a warm
off-white ground, near-black ink, very large extra-bold display headlines,
rounded image cards with small glass tag pills, and repeated service blocks
that pair a short pitch with three pieces of client work. All brand names,
client names, people, and copy below are fictional placeholders — use them
as written and do not substitute real organisations.

## Rules

- One page only: header, hero, intro statement, five service blocks, about
  statement, news list, footer. No extra pages, modals, or forms.
- No cookie or consent banner of any kind.
- Colours: use only the measured palette in §1. Do not add new hues;
  client-card artwork may use muted photographic placeholder tones inside
  the labelled placeholder boxes only.
- Type: describe and implement by character only — an extra-bold,
  tight-tracked display sans for headlines and a clean neutral grotesque
  sans for body and UI. No proprietary font names.
- Every image or video is a labelled placeholder box (for example
  "[Placeholder: laptop mockup of a health-diplomacy website]") with the
  stated aspect ratio, rounded corners, and object-cover behaviour.
- Links are inert placeholders pointing at "#"; the only email-style
  address allowed is hello@northlight.example.
- Respect `prefers-reduced-motion`: entrance movement is removed and only
  a short opacity fade remains.
- Keyboard focus must be visible on every link and button, with a green
  focus ring.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours maximum, use exactly these):

- Warm paper background: `#f5f3ee`
- Primary ink / dark surface: `#212123`
- Deepest near-black (dark panels, footer text): `#151517`
- Muted grey text and captions: `#7b7a78`
- Hairline borders and light panel fill: `#dcdad3`
- Accent green (focus ring, small highlights only): `#40b873`
- Pure white (card surfaces, text on dark): `#ffffff`

The design also supports a dark theme in which the paper and ink roles
swap (near-black ground, warm off-white text, same muted grey and green
accent); implement the light theme as the default and the dark theme via
a `data-theme` attribute if time permits, keeping the same seven colours.

Type character:

- Display: extra-bold (800) grotesque sans, very tight letter-spacing
  (about -0.04em), line-height near 1.0–1.1, used for the hero headline,
  service names, and footer call to action. Sizes are fluid and huge —
  the hero headline spans most of the viewport width.
- Body/UI: neutral grotesque sans, weights 400–600, line-height about
  1.5 for paragraphs and 1.25 for captions and buttons. Small caption
  text (about 12–14px) is used for tag pills, dates, and footer links.
- Layout container caps at about 1600px with generous side padding;
  cards and panels use a consistent small radius (about 6px) and soft,
  barely-there shadows.

## §2 Header

A slim floating header bar sits over the top of the page with a
translucent, blurred background in the paper colour. Left: the wordmark
"Northlight®" as a text logo. Right: a single round icon button (the
menu / theme control) with an accessible label "Open menu". The header
stays visually quiet; there is no long inline nav list on the homepage
itself — navigation links live in the footer. Header height is roughly
64–80px including its offset from the viewport top.

## §3 Hero

The hero opens with an enormous two-line display headline, "The Guide /
to your Hero™" replaced by fictional copy of the same shape:
"Your Story, / Told Boldly™" — set extra-bold, tight, left-aligned,
wrapping exactly across two lines. Beneath it, a row of three large
rounded work cards (each a link) fills the width on desktop; on smaller
screens the row becomes a horizontally scrollable strip of slides. Each
card is a full-bleed image placeholder (aspect roughly 3:2 to video)
with, pinned to its bottom-left inside a small inset, a stack of glass
tag pills: the client name on one pill and one or two sector labels
(for example "Public & Government", "Healthcare & Wellness") on pills
below. Fictional hero cards: "Harbourlight Impact Report 2025 —
Professional Services", "Global Health Dialogue Centre — Public &
Government / Healthcare & Wellness", and "Nordic Culture Institute —
Arts & Heritage". A small "(opens in a new window)" note may appear on
the external-report card.

## §4 Intro statement

Directly under the hero cards, a large statement paragraph (display
weight, roughly 28–40px, max width about 50ch) reads, in fictional
copy: "Northlight® is an impact-first strategic and creative partner
with a policy-adjacent focus, working with organisations to build
credibility, trust and leverage that drives social and environmental
progress." It sits on the paper background with wide vertical breathing
room.

## §5 What we do — five service blocks

A section label "What We Do" introduces five repeated blocks. Each block
has the same anatomy: a very large display heading (the service name),
a short paragraph (2–3 sentences, max width about 75ch), two pill
buttons ("View … Work" filled dark, "Contact Us" outlined), then a row
of three client work cards built exactly like the hero cards (image
placeholder, glass name pill, sector pills; one card may carry a
"Coming Soon" pill). The five blocks, with fictional copy in the same
spirit:

1. **Strategy** — creative, digital and communications strategy for
   impact organisations with big ambitions; finding the story in the
   work and turning it into a clear plan. Cards: a health-diplomacy
   centre, an investors network, a climate-finance facility.
2. **Brand** — brand strategy and visual identity, from a full rebrand
   to a campaign identity; every brand starts with the client's story
   and carries it through positioning, voice and design. Cards: a
   nature-rights campaign (Coming Soon), a food cooperative, an ocean
   charity.
3. **Digital** — website design and development that holds up under
   scrutiny from funders and policymakers; story-led content on a
   sustainable build. Cards: an ocean-action nonprofit, a design-
   declaration movement, a climate-investors coalition.
4. **Reporting** — impact report and annual review design that turns
   evidence into a story funders and communities want to read, with
   data visualisation. Cards: an asset-management group, the studio's
   own 2025 impact report, a trends publication.
5. **Foundations** — fixed-price brand, website and reporting packages
   for organisations with limited budgets, delivered in one month by
   the same senior team. This block adds a price line "Fixed Fee —
   £15K + VAT" and buttons "Learn About Foundations" and "Check
   Eligibility". Cards: an arts-evidence campaign, an energy-security
   project, a rapid-aid charity.

Between blocks there is generous vertical spacing; headings may
hyphenate on narrow screens rather than overflow.

## §6 Client logo strip and about statement

A grid of small client logo placeholders (labelled boxes with fictional
organisation names as text) appears in a multi-column grid: six across
on wide screens, fewer as width shrinks, each cell a light panel with
rounded corners. Below it, a second large statement paragraph:
"Northlight® partners with those doing vital work. Through strategic
design, storytelling and digital transformation, we help you move the
needle on your mission." — followed by an "About Us" pill button.

## §7 Latest news

A heading "Discover more about our initiatives, insights, and the
latest developments" with a "Latest News" pill button, then four
article rows/cards. Each has a category pill row (for example
"Leadership & Culture"), an article title in display weight, a one-line
summary, a date in muted caption text, and a wide image placeholder.
Fictional articles: a book announcement ("Announcing The Grounds for
Change, our first book", 15 December 2026), a summit reflection
("Raising the floor at the Blue Coast Summit", 18 November 2026), a
foundations explainer ("Opening the doors your work has already
earned", 3 November 2026), and an awards judging piece ("Judging the
Young Innovators Awards", 29 October 2026).

## §8 Footer

The footer is a large, quiet block on the paper background. Top: a big
display line "Want to learn more or interested in working together?
Let's start the conversation…" with a "Contact Us" pill button, beside
a featured-article card (book placeholder image, title, summary).
Middle: two link columns — site links (Home, Our Work, About Us,
Latest News, Contact Us, Policies, Newsletter) and external links
(Impact Report, Design Declaration, LinkedIn), each external link
marked "(opens in a new window)". A row of small certification badge
placeholders (labelled boxes: B-Corp-style badge, living-wage badge,
1%-for-the-planet-style badge, green-web badge). Bottom line, in muted
caption text: "This website has been built following low-carbon
principles of web development. Learn more about our approach." and
"Copyright © Northlight® — Your Story, Told Boldly™", plus the contact
address hello@northlight.example.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet
values, then script literals. Anything not observed is "not recorded";
do not invent timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / scroll into view | Headlines, statement text, cards, buttons (entrance class) | Fade in while rising 40px from below, fill both, staggered in 50ms steps via per-element delay | 800ms | cubic-bezier(0.5, 0, 0.1, 1) per keyframe; rendered effect reports linear | Rendered capture (62 desktop / 56 mobile entrance animations, delays 0–200ms observed) + measured stylesheet |
| Reduced motion preference | Same entrance elements | Opacity-only fade, no rise | 400ms | not recorded | Measured stylesheet |
| Load / reveal | Full-size inner wrappers of cards and media | Script-driven reveal animation | 600ms | cubic-bezier(0.5, 0, 0.1, 1) | Rendered capture |
| Load / reveal | Glass tag pills on cards | Script-driven reveal of name/sector pills | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture |
| Load / reveal | Inline text spans (masked line reveals) | Script-driven span reveal | 400ms | cubic-bezier(0.5, 0, 0.1, 1) | Rendered capture |
| Hover / focus within card | Card image or video layer | Scale up to 105–110% inside the clipped rounded card | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture + measured stylesheet |
| Hover / focus | Links and pill buttons | Colour / background-colour transition | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Media ready | Video layer over card image | Opacity fade-in over the still image | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture + measured stylesheet |
| Theme toggle | Whole page (view transition) | Circular clip-path reveal expanding from the toggle point | 1000ms | cubic-bezier(0.5, 0, 0.1, 1) | Measured stylesheet only; not separately verified in capture |
| Scroll | Page | Smooth scrolling for in-page jumps | not recorded | not recorded | Measured stylesheet (`scroll-behavior: smooth`) |
| Loading placeholder | Image panels before media loads | Pulsing skeleton panel | 2000ms loop | cubic-bezier(0.4, 0, 0.6, 1) | Rendered capture (loader artifact; replicate only as a loading state, not as content motion) |

No marquee, parallax, cursor follower, or scroll-jacking was observed;
those are not recorded and must not be added.

## Responsive

Verified by rendered capture at 1440×900 (desktop, page height about
12,408px) and 390×844 (mobile, page height about 11,716px). The
stylesheet defines breakpoints at roughly 640, 768, 1024, 1280 and
1536px, a 1600px content container, and wider container steps at 1400
and 2400px; intermediate widths between the two captured viewports were
not visually verified, so treat exact mid-range behaviour as inferred
from those breakpoints, not observed. Expected behaviour: hero and
service card rows are three-across on desktop and become a horizontal
slide strip below the extra-large breakpoint; the logo grid steps down
from six columns to three, then two; display type scales fluidly and
may hyphenate; tag pills wrap inside cards; the footer columns stack
on mobile. Nothing may overflow horizontally at 390px.

## What does not exist

- No cookie/consent banner, newsletter popup, or marketing modal.
- No pricing table beyond the single "Fixed Fee" line in Foundations.
- No contact form, search, filters, or client login on this page.
- No video hero, canvas background, WebGL, marquee, or custom cursor.
- No testimonials carousel, stats counters, or FAQ accordion.
- No real client names, logos, photography, or copy — everything is
  fictional placeholder content as specified above.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, and
a small script for entrance reveals and the menu/theme button). Use CSS
custom properties for the seven palette colours, fluid `clamp()` type
for display headings, CSS grid for the logo strip, and flex rows with
scroll-snap for the card strips on smaller screens. Entrance animation:
elements start at opacity 0 translated 40px down, animate to rest over
800ms with 50ms stagger steps when they enter the viewport, and remain
visible if scripting is unavailable. Card media scales on hover/focus
within an overflow-hidden rounded frame; glass pills use a translucent
paper background with backdrop blur. Keep total page weight modest in
keeping with the low-carbon note in the footer.

## Verify

- Page renders at 1440×900 and 390×844 with no horizontal overflow and
  no console errors.
- Hero headline wraps to two lines; three hero cards visible on
  desktop, swipeable strip on mobile; every card shows its glass name
  and sector pills.
- All five service blocks appear in order with heading, paragraph, two
  buttons, and three cards each; Foundations shows the fixed-fee line.
- Entrance animations run once per element at 800ms with 50ms stagger;
  with reduced motion enabled, only the 400ms fade remains.
- Hovering a card scales its media to 105–110% over 500ms; links shift
  colour over 150ms; focus rings are green and visible by keyboard.
- Only the seven palette colours are used; no real brand or client
  names appear anywhere; the only email address is
  hello@northlight.example; no consent banner exists.
