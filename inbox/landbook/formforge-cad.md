---
title: Formforge
sourceUrl: https://www.plasticity.xyz/
siteType: SaaS & Dashboard
author: tole
tags: cad-software, dark-landing, perpetual-license, pricing, feature-tabs
---

# Formforge — Solid and Surface Modelling, No Subscription

## Role

You are a senior front-end engineer rebuilding a single-page marketing
site for a fictional desktop 3D modelling application. Work from this
specification alone. Every brand, person, product name, price, platform
name, and sentence of copy below is fictional and must be used as written,
or kept at the same length and tone if a line must wrap differently. Do
not research or reproduce any real company, logo, person, testimonial,
geometry kernel, file format vendor, chat community, or social network.

## Goal

Build one long, dark, narrow-column product page for **Formforge**, a
solid and surface modelling program sold with a perpetual licence instead
of a subscription. The page must sell that offer in this order: a slim
top navigation, a centred hero headline with two download actions over a
wide product film, a five-tab feature switcher whose panels pair short
copy with looping viewport clips, a platform download strip, a five-row
capability list with alternating clips, a "why" statement followed by
three side cards (enterprise, community, no-subscription), a three-card
pricing block under an enterprise banner, a three-tool icon trio, a
twelve-card testimonial grid, a five-question FAQ accordion, a final
get-started band, and a footer. The mood is a precision instrument at
night: pure black ground, white type, one signal-cyan accent with small
doses of orange, amber, and acid green on tab markers and the footer,
uppercase mono micro-labels everywhere, nearly square corners, hairline
borders, and motion that is almost entirely fast 150ms state changes —
the page itself is quiet so the product clips do the moving.

## Rules

- One page only. No routing, no real forms, no network calls, no
  analytics, no checkout, no actual downloads. Every control either
  scrolls, switches a tab, toggles an accordion or menu, or shows a
  fictional confirmation.
- All links are placeholders pointing at `https://formforge.example/…`
  paths or in-page `#` anchors. The only email shown anywhere is
  `hello@formforge.example`.
- Media is never fetched from outside. Product films, viewport clips,
  portraits, badges, and icons are labelled placeholder boxes or inline
  SVG you draw yourself: dark panels with simple wireframe-solid line
  drawings for viewport imagery, initials in a disc for portraits.
  Label placeholders in small mono type, e.g.
  `[placeholder: viewport clip, filleted housing]`.
- No cookie banner, consent dialog, or privacy pop-up of any kind.
- Respect `prefers-reduced-motion`: the download-button reveal, hover
  transitions, dropdown fades, and smooth scrolling become instant, and
  clip placeholders stay static, exactly as §8A specifies.
- Keyboard focus must be visible everywhere: a 2px cyan ring with a 2px
  offset on the black ground. Tabs follow the tablist pattern with arrow
  keys; accordions are real buttons with `aria-expanded`; the mobile
  menu closes on Escape.
- Motion timings come only from the §8A table. Where the table says
  "not recorded", use a plain instant state change instead of inventing
  a duration.

# Replica Specification

## §1 Palette and type

Measured colours (use only these seven; every other tone is one of them
at reduced opacity — white at 5–20% for hairlines and card fills, black
at 10–80% for scrims — never a new hue):

- Void `#000000` — page ground, text on accent fills.
- Paper `#FFFFFF` — primary text, headings, icon strokes.
- Signal cyan `#3FD2FB` — the single working accent: primary buttons,
  active tab marker, links on hover, focus rings, price highlights,
  section eyebrow squares.
- Deep petrol `#061519` — recessed panel ground behind clips and pricing
  cards, a barely-blue black.
- Ember orange `#FF7121` — second tab marker and small status dots only.
- Amber `#FFB801` — third tab marker and the trial badge only.
- Acid green `#68FF21` — footer accent rule, fourth tab marker, and
  "included" ticks in pricing.

Type: three voices. Display headings use a tight grotesque sans,
weight 500–600, letter-spacing slightly negative, line-height 1.0–1.15,
sentence case. Body copy uses a neutral humanist sans at 14–16px,
line-height about 1.5, secondary copy in white at roughly 55% opacity.
Labels, buttons, nav links, tab names, prices' units, and footer links
use a mono face at 12px, uppercase, with wide letter-spacing (about
0.08em). The hero title is 30px on mobile and 60px from the tablet
breakpoint up, centred on wider screens, capped near 42rem wide.
Section headings are 24px rising to 36px, left-aligned, capped near
20rem so they wrap to two or three short lines. Card titles are 24px.
Body ledes are 16px; card body 14px; micro-labels 12px mono uppercase;
one 10px mono size appears for fine print. Corners are nearly square:
2px on tab markers and chips, 4px on buttons and cards, full-round only
on portrait discs and status dots. The content column is narrow and
centred: hero block about 37.5rem wide, most sections about 56rem,
page shell about 80rem, side padding 24px on mobile and 16px above it.
Sections are separated by roughly 64–80px of vertical space. Breakpoints
are 640px, 768px, and 1024px.

## §2 Header and navigation

A slim header sits at the top inside the 56rem column, about 64–88px
tall, transparent over the black ground with no visible bottom border
at rest. Left: a compact wordmark placeholder
`[placeholder: formforge wordmark]` beside the name "Formforge" in
display type. Centre and right on desktop (1024px and up): five mono
uppercase links — Product Tour / Buy / Renew / Upgrade / Resources —
followed by a solid cyan button "Try for free" with black mono text,
4px radius, about 32px tall. One nav item may open a small dropdown
panel (deep petrol ground, hairline white border, 4px radius, mono
links stacked) using the enter/exit fade in §8A. Below 1024px the links
collapse behind a mono "＝ Menu" button at the right; tapping it opens a
full-width stacked link list under the header with the same five links
plus "Try for free". The header is not sticky; it scrolls away.

## §3 Hero

Centred on desktop, left-aligned on mobile. Eyebrow row of three short
mono labels separated by dots: "Solid modelling · Surface modelling ·
Perpetual licence". Headline, display type, two to three lines:
"Powerful solid and surface modelling, no subscription". Lede in
secondary white, capped near 36rem: "A workflow tuned for creativity —
unmatched fillets, sophisticated surfacing, and direct-editing tools
that answer at the speed of thought." Two actions in a row (stacked
full-width on small screens): a solid cyan mono button "Download for
your system" with a small download glyph, and an outlined button "Try
for free" (cyan hairline border, cyan text, cyan at 5% fill, deepening
to 20% on hover). The download button starts collapsed to zero width
with no horizontal padding and expands to its full width shortly after
load once the visitor's platform is known — the 150ms reveal measured
in §8A. Below the actions, a wide 16/9 clip placeholder with a hairline
border and 4px radius: `[placeholder: hero film, sculpted solid rotating
in viewport]`, deep petrol ground, a wireframe solid drawn in cyan and
white lines, a small mono caption chip bottom-left reading "Viewport —
live". If the platform cannot be detected, the download button instead
smooth-scrolls to the platform strip in §5.

## §4 Feature tab switcher

Directly under the hero film, a tablist of five mono uppercase tabs in
a wrapping row: Direct Editing / Dimensioning / Surfacing / Materials /
Export. Each tab carries a 16px square marker with 2px radius filled in
one palette accent (cyan, orange, amber, green, white in that order);
the active tab's text is white, inactive tabs are white at 55%, and a
hairline underline or filled chip marks the active tab. Each panel
pairs a 4/3 clip placeholder (`[placeholder: viewport clip, direct
editing]`, and so on per tab) with two or three sentences of 14px copy
and a short mono feature list of three items with acid-green ticks.
Only one panel is visible at a time; switching is instant (see §8A).
Panels must be reachable by arrow keys and announced as tab panels.

## §5 Platform download strip

A bordered deep-petrol panel, 4px radius, inside the 56rem column.
Left: mono eyebrow "Try it free for 30 days", then "Available on"
followed by three platform lines in 14px — "NorthOS (Intel / M-series
class)", "Windowline", "Linport (Debian class)" — each with a small
inline SVG platform glyph. Right: a two-by-two grid of outlined mono
download buttons: "Download for Windowline", "Download for NorthOS
(Apple-silicon class)", "Download for Linport", "Download for NorthOS
(Intel class)". Buttons use the standard cyan outline treatment and
show a fictional "Your download would start here" confirmation on
activation. This strip is the scroll target for the hero download
button when no platform is detected.

## §6 Capability list

Section heading "The case for Formforge" with a lede: "No other
modelling tool gives you this much power at this price. From vehicle
bodies to industrial design to game art, Formforge builds perfect
solids and surfaces." Then five stacked rows separated by hairlines.
Each row: a 4/3 clip placeholder on one side (alternating sides on
desktop, stacked above the copy on mobile) and, on the other, a 24px
card title, an optional mono chip, and two sentences of 14px secondary
copy. The five rows, in order:

1. "Boolean Precision" — "Run complex Boolean operations with watertight
   results, even on dense or sculptural geometry."
2. "Surface Blending" with a cyan mono chip "Studio only" — "Create
   ultra-smooth, curvature-continuous surfaces between even the most
   irregular shapes, with minimal setup."
3. "Fillets and Edge Control" — "Apply curvature-perfect fillets that
   adapt intelligently to edge conditions."
4. "Dimensions and Precision" — "Add live dimensions that update the
   geometry instantly, with engineering-grade accuracy."
5. "Direct Editing" — "Push, pull, and adjust existing geometry without
   starting over. No history tree required."

Clip placeholders are labelled per row, e.g.
`[placeholder: viewport clip, boolean cutaway]`.

## §7 Why, enterprise, community, licence cards

A "Why Formforge" block: 24–36px heading and one paragraph of 16px
secondary copy explaining that history-based parametric tools disable
their strongest surfacing features to keep feature trees robust, while
Formforge exposes the full geometry kernel directly, so precise
surfaces and complex solids that would be blocked by history workflows
take minutes instead of hours. Below it, three stacked-or-three-column
cards (deep petrol, hairline border, 4px radius, 24px padding):

- "For Enterprise" — "Priority support, tailored training, and flexible
  offline deployment for your organisation." Outlined button "Explore
  Enterprise", plus a small badge placeholder
  `[placeholder: security audit badge]` with mono caption "Audited —
  Type II".
- "Check out the community" — "Join the community to get help, share
  your creations, and hear the latest news." Outlined button "Join the
  community".
- "No subscription model" — "Formforge comes with a perpetual licence:
  pay once, use it forever. No subscription, no connection required."
  Outlined button "Explore Pricing" scrolling to §8.

## §8 Pricing

Heading "Pricing" with lede "Whether you are a one-person studio or a
large team, there is a plan for you." Above the cards, a wide
enterprise banner row: mono label "Enterprise", line "Support,
security & deployment", outlined button "Explore Enterprise". Then
three cards in a row on desktop (stacked on mobile), deep petrol with
hairline borders; the middle card carries a cyan border and a cyan mono
chip "Most popular". Each card: mono plan name, large display price,
mono unit line, one-sentence pitch, full-width button, mono "What you
get" label, and a tick list in 14px with acid-green ticks.

- **Trial** — "Free", unit "30-day trial", amber chip "Trial". Pitch:
  "Learn the benefits of the Formforge workflow and its geometry
  kernel." Button "Try for free". Includes: all essential modelling
  tools; solid-exchange import and low-resolution mesh export only; no
  commercial use.
- **Indie** — "$149", unit "USD, plus local taxes". Pitch: "Dive into
  hard-surface modelling. New to CAD, or on a budget? This plan is for
  you." Button "Get Indie". Includes: individual licence, commercial
  use allowed; node-locked on up to 2 machines; all essential modelling
  tools; solid and mesh import/export; 12 months of updates including
  major releases; bridge add-on for a popular mesh editor.
- **Studio** — "$259", unit "USD, plus local taxes". Pitch: "Get new
  features while they are still in development, plus tools for advanced
  workflows." Button "Get Studio". Includes: everything in Indie;
  node-locked on up to 4 machines; professional and expert solid and
  surfacing tools; extended format import/export; 12 months of beta
  access; curvature-continuous mesh-to-surface conversion; advanced
  surface blending.

Fine print under the cards in 12px secondary mono: "Companies with more
than ten employees require Studio or Enterprise."

## §9 Tool trio

Heading "Unleash your creativity with Formforge" and a two-sentence
lede about classic modelling features plus dozens of tools normally
found in software at ten times the price, all designed to work together
in one intuitive workflow. Below, three columns (stacked on mobile),
each with a square line-icon placeholder in cyan strokes, a 24px
title, and one sentence: "Angle Dimensions" — "Measure and define exact
angles with intuitive dimension tools."; "Bridge Curves" — "Create
smooth, controlled transitions between curves or surfaces.";
"Construction Planes" — "Set up custom construction planes to model at
any angle or orientation."

## §10 Testimonials

Heading "What the people think" with lede "Makers, game artists,
industrial designers, and mechanical engineers use Formforge to reach
their most ambitious ideas." A grid of twelve quote cards (three
columns on desktop, two on tablet, one on mobile), deep petrol,
hairline border, 4px radius. Each card: the quote in 14px white, then a
footer row with a round initials disc, a fictional name in 14px, and a
mono handle in secondary white. Twelve fictional quotes, each one to
three sentences, in the voice of working modellers praising speed,
intuitiveness, the perpetual licence, and fillet quality; names and
handles are invented, e.g. "Mara Voss / @maravoss3d", "Theo Lindqvist /
@theolind", "June Okafor / @junebuilds". No star ratings, no logos.

## §11 FAQ

Heading "Frequently Asked Questions", lede "Anything else you want to
ask? Reach out to us." with an outlined "See all FAQs" button. Five
accordion rows separated by hairlines, each a full-width button with
the question in 16px white and a mono plus/minus marker at the right;
one row open at a time, answers in 14px secondary copy:

1. "What are the system requirements?" — modern multi-core CPU,
   dedicated graphics card, 16 GB RAM minimum, 32 GB for large
   projects; laptops and desktops both fine.
2. "How does a node-locked, individual-use licence work?" — Indie on up
   to two machines, Studio on up to four, ten activations per year,
   strictly one person per licence.
3. "What is a perpetual licence?" — pay once, own it forever, twelve
   months of upgrades included, two to three major releases a year.
4. "Which operating systems are supported?" — the three fictional
   platforms from §5, one licence usable across all of them.
5. "Do you offer academic licences or discounts?" — free academic Indie
   licence for non-commercial use; write to `hello@formforge.example`.

A closing line under the accordion: "More questions? Email
`hello@formforge.example`."

## §12 Final call to action and footer

A centred closing band: display heading "Get started with Formforge",
one line of secondary copy, and the hero's two actions repeated
(solid cyan "Download for your system", outlined "Try for free"),
flanked by two small decorative wireframe-solid placeholders. The
footer follows on black with an acid-green top rule: left, the wordmark
placeholder and mono line "formforge.example"; then mono link columns —
Product (Product Tour / Buy / Old versions), Company (Privacy Policy /
Refund Policy / Terms of Service / Licence Agreement), Connect
(Microblog / Community / `hello@formforge.example`), and Try It Free
(the four platform downloads from §5). A final 10px mono fine-print row
reads "© 2026 Formforge Studio. A fictional product." All footer links
are placeholders.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load, platform detected | Hero download button | Expands from zero max-width and zero horizontal padding to full width (max-width, padding-left, padding-right transition together) | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus-visible | Buttons, nav links, tab labels, footer links | Background fill deepens (accent at 5% to 20%) and/or text colour shifts to accent or white | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Nav dropdown open/close | Dropdown panel | Fades in from transparent with a small translate; fades out on close (enter/exit keyframes) | 150ms | ease |
| Hero download click, platform unknown | Page scroll | Smooth-scrolls to the platform strip, centred in the viewport | not recorded | not recorded |
| Tab click / arrow keys | Feature tab panels | Panel swap; no transition observed | not recorded | not recorded |
| FAQ row click | Accordion answer | Expand/collapse; no transition observed | not recorded | not recorded |
| Mobile menu button | Mobile link list | Open/close; no transition observed | not recorded | not recorded |
| Always | Clip placeholders | Static labelled boxes; no pan, zoom, or loop invented | not recorded | not recorded |
| Scroll | Sections, cards, headings | No reveal, parallax, or scrub effect observed | not recorded | not recorded |

Reduced motion: the download reveal, hover transitions, and dropdown
fades become instant state changes; smooth scrolling becomes an instant
jump; everything else is already static.

## Responsive

Breakpoints at 640px, 768px, and 1024px. Below 1024px the header links
collapse behind the "＝ Menu" button. Below 768px the hero headline
drops to 30px and left-aligns, hero actions stack full-width, capability
rows stack clip-over-copy, pricing and tool cards stack in one column,
and the testimonial grid is one column (two between 768px and 1024px,
three above). The five feature tabs wrap to two rows on narrow screens
with markers intact. Section side padding is 24px on mobile, 16px
above 768px, inside the centred 56rem column. Motion evidence is
desktop-led: the 150ms download reveal was rendered on desktop; on
mobile no animation events were rendered, so mobile motion follows the
same stylesheet values but is otherwise not recorded.

## What does not exist

- No light theme, theme toggle, or colour-mode switch; the page is
  black throughout.
- No account area, sign-in, cart, checkout, or real download; every
  purchase and download control is a placeholder.
- No blog, changelog, documentation, or second page; nav and footer
  links are placeholders.
- No search, filters, comparison table, or currency switcher in pricing.
- No star ratings, client logo wall, press quotes, or award badges
  beyond the one audit badge placeholder.
- No chat widget, newsletter form, or email capture anywhere.
- No scroll-triggered reveals, parallax, marquees, or custom cursor.
- No real platform, kernel, format-vendor, community, or social-network
  names; platforms and tools are fictional as written.

## Build

Single static page, semantic landmarks (header, nav, main, section,
footer), one stylesheet, one script. Implement in this order: tokens
and type scale; header with dropdown and mobile menu; hero with the
collapsed-to-expanded download button (150ms, platform detection faked
locally after a short delay, smooth-scroll fallback to §5); feature
tablist with arrow-key support; platform strip; capability rows; why
and side cards; pricing with enterprise banner; tool trio; testimonial
grid; FAQ accordion, one open at a time; closing band and footer. All
imagery is placeholder boxes or inline SVG line drawings. Honour
`prefers-reduced-motion` per §8A. Keep every duration from the §8A
table; where it says "not recorded", change state instantly.

## Verify

- Hero download button starts collapsed and expands to full width in
  150ms with cubic-bezier(0.4, 0, 0.2, 1) once the platform is known;
  with no platform it smooth-scrolls to the platform strip instead.
- Hover and focus states on buttons and links transition in 150ms;
  focus ring is a visible 2px cyan outline everywhere.
- Five feature tabs switch panels instantly, markers cycle cyan,
  orange, amber, green, white, and arrow keys move between tabs.
- Pricing shows Trial free, Indie $149, Studio $259, Studio highlighted
  with the cyan border and "Most popular" chip, fine print present.
- FAQ opens one answer at a time with correct `aria-expanded`; mobile
  menu opens, closes on Escape and on link activation.
- Only the seven §1 hex values appear in the stylesheet; no external
  fonts, images, scripts, or media are fetched; all links use
  `formforge.example` or `#` anchors; the only email is
  `hello@formforge.example`; no cookie banner exists.
- At 390px wide nothing overflows horizontally, actions stack, and the
  testimonial grid is a single column; at 1440px the column stays
  centred near 56rem with black margins either side.
- Keyboard-only pass: every control reachable, tabs and accordions
  operable, dropdown dismissible.
