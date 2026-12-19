---
title: Rurik Kett
sourceUrl: https://sokolovski.pro/
siteType: Portfolio
author: agot
tags: portfolio, product-design, ux-ui, dark-theme, gallery-modal
---

# Rurik Kett

## Role

You are a senior front-end engineer rebuilding the personal portfolio site
of a fictional product designer named Rurik Kett. Work from this
specification alone. Every name, project, client, place and sentence of
copy below is fictional and must be used exactly as written; do not
substitute real people, real products or real locations. Where a
photograph, portrait or project image would appear, build a labelled
placeholder block with the exact label given, a flat colour field and a
subtle diagonal hatch, never a stock image and never a generated face.
Class names in the motion table are the real structural class names of the
design system being replicated and must be used verbatim for those
components; do not rename them into generic paraphrases.

## Goal

Produce one long, quiet, typography-led portfolio page: white background,
black text, very large grey display type, a giant watermark monogram, an
awards slider in the hero, hundreds of small work fragments, case studies,
skills, community and geography sections, directions of work, and a contact
closing block. The page must include a light and dark theme switch, a
two-language switch that translates the whole interface, a full-screen
gallery modal for fragment images, a copy-email button and a custom
scrollbar indicator. Its signature interaction feel is unusual and must be
preserved: hover states snap on almost instantly, then fade out slowly over
one to two seconds when the pointer leaves.

## Rules

- Exactly two `h1` elements, matching the observed document: one
  visually hidden `h1` reading "Rurik Kett — designer and engineer of
  digital products", and one visible very large grey `h1` reading "Design
  and Engineering". The designer's name itself is an `h2`, not a heading
  level one. Do not add or remove heading level ones.
- No currency symbols, no currency codes and no spelled-out currency names
  anywhere. Service pages in the original carry a minimum fee figure; in
  this build that figure is replaced by the placeholder text "[minimum fee
  placeholder]" wherever it would appear. The minimum term of 30 calendar
  days may be shown as written.
- No telephone number and no street address; none exist. Contact is email
  only: hello@rurikkett.example written mid-sentence, plus the copy-email
  button.
- All external links point to placeholder addresses ending in `.example`
  written mid-sentence or as clearly labelled placeholder links; never
  write a bare placeholder address at the end of a sentence.
- Motion values in the motion table are measured stylesheet values with
  their real selectors. Implement the slow base durations and the 10ms
  hover snap exactly; do not "fix" them into conventional fast hovers.
- Anything marked "not recorded" must be implemented plainly without
  inventing a duration or easing.
- The theme switch and language switch must work without a page reload and
  must be operable by keyboard.

# Replica Specification

## §1 Palette and type

The palette is a system of label, fill, separator and background tokens in
light and dark variants. Use these measured values as CSS custom
properties and switch the whole set with the theme:

- Light background primary: `#FFFFFF`; light background secondary:
  `#F2F2F7`.
- Dark background primary: `#000000`; dark background secondary: `#1C1C1E`;
  dark background tertiary: `#2C2C2E`.
- Light label primary: `rgba(0, 0, 0, 1)`; secondary: `rgba(60, 60, 67,
  0.6)`; tertiary: `rgba(60, 60, 67, 0.3)`; quaternary: `rgba(60, 60, 67,
  0.18)`. The solid form of the secondary label colour is `#3C3C43`.
- Dark label primary: `rgba(255, 255, 255, 1)`; secondary: `rgba(235, 235,
  245, 0.6)`; tertiary: `rgba(235, 235, 245, 0.3)`. The solid form is
  `#EBEBF5`.
- Light fills: `rgba(120, 120, 128, 0.20)`, `rgba(120, 120, 128, 0.16)`,
  `rgba(118, 118, 128, 0.12)` and `rgba(116, 116, 128, 0.08)`, whose solid
  relatives are `#787880` and `#767680`.
- Dark fills: `rgba(120, 120, 128, 0.36)`, `rgba(120, 120, 128, 0.32)`,
  `rgba(118, 118, 128, 0.24)` and `rgba(116, 116, 128, 0.18)`.
- Separators: light opaque `#C6C6C8`, light transparent `rgba(60, 60, 67,
  0.36)`, dark opaque `#38383A`.
- Overlay blacks for the gallery modal: `rgba(0, 0, 0, 0.9)` down through
  `rgba(0, 0, 0, 0.1)` in steps of 0.1.
- One system blue accent: `#007AFF`, used sparingly for focus and links.

Type: a Helvetica-style grotesque sans for everything, with a wide extended
display face reserved for the giant watermark monogram and oversized
numerals. Display headlines are very large and bold, set in the tertiary
label grey rather than black, so the hero reads as pale grey type on white.
Body copy is 16px to 18px with line-height around 1.5. Small labels are
12px to 14px in secondary label colour. Section headings pair a large title
with a count or a short link at the right edge. Layout is a single centred
column with wide gutters; fragment and case imagery breaks into grids.
Buttons come in three heights, 24px, 32px and 64px, pill-shaped, with a soft
blurred glow layer behind them.

## §2 Header, theme switch and language switch

The header carries two navigation rows. The first row holds the section
links "Fragments", "Cases", "About", "Approach" and "Contacts", the
language switch with two options labelled "EN" and "ALT", the theme switch
with "Light theme" and "Dark theme" options, and a copy-email button using
the `.button-copy` class showing the address hello@rurikkett.example inside
a sentence in its accessible label. The second row holds service links:
"Website development", "Landing", "Online store", "Branding", "Identity",
"Corporate style", "Logo" and "Website audit". Navigation links use
`.menu-link`, whose bottom border transitions over 500ms `ease-out` at rest
and 140ms on hover. The mobile equivalents use `.mobile-menu-link` with the
same 500ms and 140ms values, opening over a `.mobile-menu-overlay` that
fades opacity and visibility over 300ms `ease`.

Choosing "Dark theme" inverts the page to black background and white text
immediately; choosing "Light theme" restores it. In live observation the
visual theme changed correctly while the accessibility tree still reported
the light option as checked; reproduce the visual behaviour and keep the
checked state honest in this build rather than copying that mismatch.
Choosing "ALT" translates the entire interface into the second language:
navigation, headings, buttons and section copy all change, while the
visually hidden `h1` text stays in the primary language. For this build,
provide a complete second-language string table of your own plain
translations and switch every visible string; choosing "EN" restores
English. Persist neither choice beyond the session unless you also provide
a visible reset.

## §3 Hero and awards slider

The first screen shows the designer's name "Rurik Kett" as an `h2`, the
visible `h1` "Design and Engineering" in very large pale grey type, an
uppercase line "I use a product-based approach in my work", and a services
line: "Product management, Product design, UX/UI design, Branding,
Frontend". Supporting lines read "Working with interfaces since 2018" and
"Since 2020, Senior UX/UI Designer". A giant pale grey watermark monogram
"RK" fills the background of the hero. A portrait placeholder labelled
"Designer portrait" sits to one side.

An awards slider occupies a card in the hero. It has three slides: the
first shows a large numeral "5" with the caption "portfolio-network
awards", the second shows "2" with two small category icons labelled "UI"
and "XD", and the third announces jury membership with the text "First and
so far only jury representative from his country in a major international
design competition". Slides use `.award-slide`; the active slide fades
opacity over 1300ms, `ease-out` when becoming active and `ease-in-out` at
rest, and a leaving slide uses `.award-slide.leaving` at 1700ms
`ease-in-out`. The slider advances on its own over roughly a minute in live
observation, moving from slide one to slide two to slide three; the exact
auto-advance interval was not recorded, so use a calm interval and pause it
on hover, on focus and under reduced motion. A "Next slide" button advances
manually. Dots under the slider use `.dot-item`: 200ms `ease-in-out` at
rest, 200ms `ease-out` for the active dot, and 600ms `ease-in-out` for
inactive dots. A tab strip above the slider uses `.tab-slider`, whose
transform moves over 1100ms with `cubic-bezier(0.01, 0.97, 0.01, 1)`, with
`.tab-active` and `.tab-inactive` states transitioning background colour
over 1500ms and 1000ms `ease` and text colour over 1000ms and 300ms `ease`.
A "More details" link anchors down to the awards section.

## §4 Fragments and gallery modal

A section headed "Fragments" with the count 343 shows a dense grid of small
work thumbnails, each a labelled placeholder such as "Finance app brand
graphics", "Travel service interface", "Jewellery brand identity" or
"Food delivery screens". Images inside `.images` containers transition
transform over 1500ms at rest and snap to 10ms on hover, producing the
signature instant-on, slow-release feel. Some thumbnails in live
observation failed to load and showed their alt text instead; in this build
every placeholder renders, but keep meaningful alt text on each one so the
grid still reads correctly with images off.

Activating a fragment thumbnail opens a full-screen dark gallery modal: a
dialog labelled "Image gallery", a large centred image placeholder, a
counter showing the current position such as "3", previous and next arrow
buttons using `.modal-prev` and `.modal-next`, a close button using
`.modal-close`, and a caption block reading, for the third item, "Ledgerly
— Finance tracking app — Graphic materials — Awarded in the UX/UI category
on the portfolio network". A hint line reads "Arrow keys navigate, Escape
closes, Space or Enter magnifies". The modal controls transition colour over
500ms `ease-out` at rest and 10ms `ease-out` on hover, with no transition
in their active state. Keyboard support is required: left and right arrows
move between images, Escape closes and returns focus to the thumbnail, and
Space or Enter toggles a magnified view of the placeholder. The image preview
element `.image-preview` transitions transform over 200ms. The modal
opening and closing animation itself was not timed; implement a plain fade
without claiming a measured value.

## §5 Awards, cases and skills

An awards section headed "Awards" shows the total "7" split into a small
table: "UI/UX Design — 5" and "XD — 2", with supporting lines "9 cases on
the portfolio network" and "77.77% efficiency", plus the sentence "The
portfolio network hosts more than 50 million unique users." Case studies
follow under the heading "Cases", presented as large linked rows or cards
with image placeholders and short result lines, in this order: "Earnfield"
with the lines "Rated 4.6 of 5 in user reviews", "Referral programme 15%"
and "Up to 30% yearly return"; "Wander Atelier" with "+14% revenue" and
"+17% orders"; "Velvet Route" with "25 days" and "Site and identity for a
travel organiser"; "Strawberry Index" with "793 varieties"; "Ledgerly"
with "5 sections, 91 screens"; "Oracle Studio AI"; "CW"; and "Logos". Case
header links use `.case-header-name-text` and `.cases-number-site-link`,
whose colour and underline background transition over 1900ms `ease` at rest
and snap in 10ms on hover. Section header links use
`.section-header-first-link` with the same 1900ms and 10ms pairing, and
description column links under `.desc__second-column a` use 1900ms
`ease-out` at rest and 10ms `ease-out` on hover. Plain list links use
`.list-link`, transitioning text decoration colour over 1500ms `ease` at
rest and 10ms `ease` on hover.

Three skill blocks follow, each with an English heading and one explanatory
line: "Product management — To know what needs to be done", "UX/UI design —
To know how to do it", and "Frontend — So the result matches the layouts
100%". A community section headed "Community participation" states that
the designer is the first and so far only jury representative from his
country in a major international design competition, with a placeholder
link written mid-sentence, for example "See the jury profile at
jury.rurikkett.example for the current season."

## §6 Counts, industries, featured case and branding

A statistics band shows three oversized numerals with labels: "8 cases",
"343 fragments" and "49 sketches". Under "Client industries" list:
AdTech and MarTech, EdTech, FinTech, TravelTech, HealthTech, E-commerce
and Media. Under "Presented work" list: Websites, Mobile applications for
iOS, Brand marks and logos, Corporate styles, Landing pages and Online
stores. A featured case block for "Velvet Route" describes the research:
"5 interview sessions, 8 hours, video calls" and the summary "Site and
identity for an organiser of guided visits", with a large image placeholder
labelled "Velvet Route case cover". A branding section headed "Branding"
shows the example project "Iva Vale" described as "A jewellery brand
referencing traditional eastern ornament", with identity placeholders. A
small decorative element using `.square-on-square` and
`.square-on-square-fill` appears in this area, transitioning opacity over
500ms and 1500ms `ease-out` and colour over 1500ms `ease-out`.

## §7 Geography, directions and contact

A geography section headed "Order geography" with the line "Worked with
residents of" lists countries as plain text across Europe, Asia and North
America, naming each one in the original layout, followed by "Since 2020
working as a Senior UX/UI Designer". A directions section headed "Areas I
work in" lists ten items: Web design, UX/UI design, Product design,
Product management, Branding, Digital product audit, Product analytics,
Research, SEO for initial optimisation, and Frontend.

The page closes with a contact block headed "For a consultation on your
project", the hours "Monday — Friday, 8:00 to 19:00" and "GMT +3", the
sentence "Write to hello@rurikkett.example and describe your task", a
"Collaborate" mail link, and guidance on what the first letter should
contain: "What do you want to make, and why?", "Goals and problems of your
business?", "What result do you expect from working together?" and "How
will you know the work is done well?" There is no separate copyright footer;
the contact block ends the page. The copy-email button in the header and
contact area uses `.button-copy`: colour transitions 500ms `ease-out` at
rest and 10ms `ease-out` on hover, and its icon transitions opacity over
10ms `ease-out`. Activating it copies the address; in live observation no
toast or confirmation appeared, so show at most a subtle inline label change
and do not build a toast system. Buttons throughout use the
`.button-24px`, `.button-32px` and `.button-64px-secondary` families,
including their `-primery` and `-secondary` variants spelled exactly that
way, transitioning background colour and colour over 1500ms `ease` at rest
and 10ms `ease` on hover and active states. Behind each button, a
`.blur-effect` glow layer, with size variants `.blur-effect-24`,
`.blur-effect-32` and `.blur-effect-64`, transitions opacity over 3900ms
`ease` at rest and 10ms `ease` on hover or active.

Service detail blocks for website development, landing pages and online
stores may be included as expandable sections. Each states the minimum fee
as "[minimum fee placeholder]" and the minimum term as "30 calendar days",
includes "Brand mark development" and "Site design and engineering for all
devices", and notes "Frontend is agreed separately". A nine-step process
list reads: Application; Short call to clarify conditions; Contract;
Prepayment; Research and analysis of the client business; Identity;
Information architecture and interaction design; Design concept; Adaptive
page versions.

## §8 Custom scrollbar and loader

A custom scrollbar indicator uses `.custom-scrollbar` on desktop and
`.mobile-custom-scrollbar` on mobile. Its appearing state transitions
opacity over 100ms `ease-out`, its disappearing state over 2000ms
`ease-out`, its thumb transform over 130ms `ease-out` and its height over
200ms `ease-out`. It appears while scrolling and fades away slowly after
scrolling stops. A `.loader` spinner exists with a `spin` keyframe
animation of 1000ms `linear` infinite; it is a page-load loader, excluded
from the motion count, and should only show while content genuinely loads.
Mobile number links `.mobile-fragments-number-site-link` and
`.mobile-cases-number-site-link`, including their underline pseudo-elements,
transition colour and background colour over 1900ms `ease` at rest and
100ms `ease` on hover.

## §8A Motion Table

All values below are measured stylesheet values with their real selectors,
unless a row says otherwise. A rendered browser capture of this site was
attempted twice and timed out on page load both times, so no rendered
values exist; that failure is recorded honestly and the table rests on
measured stylesheet values plus live observation. Script-side searching
found no duration, easing-array, stagger or spring literals in the served
page, only timers; the motion system is stylesheet-driven. The signature
pattern: base rules carry slow 1500ms to 1900ms durations while matching
hover and active rules carry 10ms, so effects snap on and fade out slowly.
The 10ms values are real measured values, not placeholders.

| # | Selector | Property | Duration | Easing | Source |
|---|---|---|---|---|---|
| 1 | `.award-slide` | opacity | 1300ms | `ease-in-out` | CSS measured; slider observed advancing live |
| 2 | `.award-slide.active` | opacity | 1300ms | `ease-out` | CSS measured |
| 3 | `.award-slide:not(.active)` | opacity | 1300ms | `ease-in-out` | CSS measured |
| 4 | `.award-slide.leaving` | opacity | 1700ms | `ease-in-out` | CSS measured; state class, base present |
| 5 | `.tab-slider` | transform | 1100ms | `cubic-bezier(0.01,0.97,0.01,1)` | CSS measured |
| 6 | `.tab-active` | background-color | 1500ms | `ease` | CSS measured |
| 7 | `.tab-inactive` | background-color | 1000ms | `ease` | CSS measured |
| 8 | `.tab-active` / `.tab-inactive` | color | 1000ms / 300ms | `ease` | CSS measured |
| 9 | `.dot-item` | all | 200ms | `ease-in-out` | CSS measured; second dot observed selected live |
| 10 | `.dot.active .dot-item` | all | 200ms | `ease-out` | CSS measured |
| 11 | `.dot:not(.active) .dot-item` | all | 600ms | `ease-in-out` | CSS measured |
| 12 | `.menu-link` | border-bottom | 500ms | `ease-out` | CSS measured |
| 13 | `.menu-link:hover` | border-bottom | 140ms | inherited | CSS measured |
| 14 | `.button-copy` | color | 500ms | `ease-out` | CSS measured; click observed, no toast |
| 15 | `.button-copy:hover` | color | 10ms | `ease-out` | CSS measured |
| 16 | `.button-copy svg` | opacity | 10ms | `ease-out` | CSS measured |
| 17 | `.button-24px`, `.button-32px`, `.button-64px-secondary` families with `-primery` and `-secondary` variants | background-color, color | 1500ms at rest, 10ms on hover and active | `ease` | CSS measured |
| 18 | `.blur-effect`, `.blur-effect-24`, `.blur-effect-32`, `.blur-effect-64` | opacity | 3900ms at rest, 10ms on hover and active | `ease` | CSS measured |
| 19 | `.images img` | transform | 1500ms at rest, 10ms on hover | inherited | CSS measured |
| 20 | `.square-on-square` | opacity | 500ms | `ease-out` | CSS measured |
| 21 | `.square-on-square-fill` | opacity, color | 1500ms | `ease-out` | CSS measured |
| 22 | `.modal-close`, `.modal-prev`, `.modal-next` | color | 500ms at rest, 10ms on hover, none when active | `ease-out` | CSS measured; modal observed opening and closing live |
| 23 | `.image-preview` | transform | 200ms | inherited | CSS measured |
| 24 | `.list-link` | text-decoration-color | 1500ms at rest, 10ms on hover | `ease` | CSS measured |
| 25 | `.section-header-first-link` | color | 1900ms at rest, 10ms on hover | `ease` | CSS measured |
| 26 | `.cases-number-site-link::after` | background-color | 1900ms at rest, 10ms on hover | `ease` | CSS measured |
| 27 | `.case-header-name-text::after` | background-color | 1900ms at rest, 10ms on hover | `ease` | CSS measured |
| 28 | `.desc__second-column a` | color | 1900ms at rest, 10ms on hover | `ease-out` | CSS measured |
| 29 | `.mobile-fragments-number-site-link`, `.mobile-cases-number-site-link` and pseudo-elements | color, background-color | 1900ms at rest, 100ms on hover | `ease` | CSS measured |
| 30 | `.mobile-menu-overlay` | opacity, visibility | 300ms | `ease` | CSS measured |
| 31 | `.mobile-menu-link` | border-bottom | 500ms at rest, 140ms on hover | `ease-out` | CSS measured |
| 32 | `.custom-scrollbar`, `.mobile-custom-scrollbar` appearing | opacity | 100ms | `ease-out` | CSS measured; state classes, base present |
| 33 | `.custom-scrollbar`, `.mobile-custom-scrollbar` disappearing | opacity | 2000ms | `ease-out` | CSS measured |
| 34 | `.custom-scrollbar` thumb | transform, height | 130ms, 200ms | `ease-out` | CSS measured |
| 35 | `.tooltip` | opacity | 300ms | `ease` | CSS measured; tooltip itself not observed live, build only if a tooltip is added |
| 36 | `.button-email__tooltip::after`, `.button-email__tooltip::before` | opacity | 150ms | `ease-out` | CSS measured; base element absent from served page, not observed live |
| 37 | `.loader` | `spin` rotation | 1000ms infinite | `linear` | CSS measured; loader, excluded from count |
| 38 | Awards slider auto-advance | slide change | not recorded, observed advancing over roughly a minute | not recorded | Live observation |
| 39 | Gallery modal open and close | fade | not recorded | not recorded | Live observation |
| 40 | Theme and language switch | full interface change | not recorded, appears instant | not recorded | Live observation |

No animation library is required: plain CSS transitions plus small scripts
for the slider, modal, theme, language and scrollbar reproduce the whole
system, which is also the free alternative to any library. Reduced motion:
under `prefers-reduced-motion: reduce`, a global rule collapses every
animation and transition duration to 0.01ms, limits animations to one
iteration and makes scrolling behaviour auto; reproduce that kill-switch
exactly, and additionally stop the slider auto-advance.

## Responsive

Measured breakpoints in the stylesheet cluster at max-widths of 1280px,
1038px, 909px, 830px, 804px, 777px, 738px, 733px, 654px, 652px, 591px,
544px and 527px, with hover-none coarse-pointer rules for touch devices.
Use these as the step points where grids lose columns, the hero type
scales down, the second navigation row collapses into the mobile menu
overlay, and the custom scrollbar switches to its mobile variant. At
390px wide there must be no horizontal overflow, fragment thumbnails form a
two-column grid, case rows stack, the statistics numerals shrink but stay
on one line each, and the gallery modal controls remain reachable with
44px touch targets. On coarse pointers, hover snap states must not stick:
tapping a link navigates or opens, it does not leave a half-faded state.
The exact per-breakpoint layout values beyond these widths were not
recorded; choose clean steps and do not claim them as measured.

## What does not exist

There is no cookie banner, no site search and no contact form; contact is
email only. There is no telephone number, no street address and no map.
There is no separate copyright footer. There is no toast notification
system; copying the email shows no toast. There is no account area, cart
or checkout. The header email button is the copy button, not a separate
email tooltip button; do not build the absent tooltip variant as visible
UI. Nothing requires sign-in. Fragment images that fail to load are not a
feature to reproduce; placeholders always render with alt text.

## Build

Build a single self-contained page with semantic landmarks and the exact
class names from the motion table on their components. Use CSS custom
properties for the token palette so the theme switch is a variable swap.
Implement the slider, gallery modal, copy-email button, theme switch,
language switch, mobile menu and custom scrollbar with small vanilla
scripts. Keep the visually hidden `h1` truly hidden but available to
assistive technology, and the visible `h1` in pale grey display type.
Reserve aspect-ratio boxes for all placeholders so the fragment grid does
not shift while loading. Provide visible focus styles using the system
blue accent, aria labels on icon-only controls, and a logical tab order
that enters and leaves the modal correctly. With scripts disabled, all
sections, counts, cases and contact details remain readable in the light
theme and primary language.

## Verify

Check each item before finishing. Exactly two `h1` elements with the
specified texts, and the name as `h2`. Hero shows the watermark monogram,
portrait placeholder and three-slide awards slider; the next button and
dots advance it, and the active dot is visibly selected. Hovering buttons
and links snaps the state on in about 10ms and leaving fades it out over
1500ms to 1900ms. Dark theme inverts the whole page and light theme
restores it. The language switch translates every visible string and back.
A fragment thumbnail opens the gallery modal with counter, caption,
previous and next controls; arrow keys navigate, Escape closes and focus
returns. Copy-email copies the address with no toast. The custom scrollbar
appears on scroll and fades over 2000ms. Counts read 8, 343 and 49; awards
read 7 split 5 and 2. Service blocks show the fee placeholder and the 30
calendar day term, with no currency wording anywhere. At 390px wide there
is no horizontal overflow. With reduced motion requested, transitions
collapse to 0.01ms and the slider stops auto-advancing. Every external
placeholder address ends in `.example` inside a sentence.
