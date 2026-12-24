---
title: Velora Quiet Rooms — Interior Studio
sourceUrl: https://www.anuchome.com/
siteType: Agency & Studio
author: tole
tags: interior-design, studio, editorial, feng-shui, portfolio
---

# Velora Quiet Rooms — Interior Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional interior-design studio. You care
about editorial typography, hairline rules, generous white space, slow
considered motion, and a calm, gallery-like presentation of rooms. You build
with semantic HTML, modern CSS, and a small amount of JavaScript for
scroll-triggered reveals, a mobile menu, and repeating card rails. No
framework is required; if you use one, the rendered result must match this
specification exactly.

## Goal

Recreate the look, layout, and motion character of a serene interior-studio
homepage: a slim header, an oversized three-line serif headline with a wide
panoramic room photograph, a numbered services list, a four-project gallery,
a repeating values rail, an articles rail, and a quiet footer. All copy,
brand names, people, dates, and links in your build are fictional and come
from this document. The page should feel like a printed architecture journal
that happens to scroll: mostly white, stone-grey hairlines, one warm earth
accent used sparingly, and photography doing the emotional work.

## Rules

- Use only the fictional copy supplied here. Do not invent a real studio,
  real people, real addresses, or real contact details.
- Every email or external link uses a `.example` address, for example
  `hello@veloraquietrooms.example` and `https://veloraquietrooms.example/`.
- Media are labelled placeholder boxes, not hotlinked photographs. Each
  placeholder states what the image shows and keeps the aspect ratio given
  in the section specification.
- Do not build any cookie banner, consent dialog, newsletter pop-up, chat
  widget, or marketing overlay. None of those belong in this replica.
- Do not add prices, booking calendars, e-commerce, search, or a contact
  form. The only conversion action is a single call-to-action link.
- Keep motion slow and soft. Nothing bounces, spins, or flashes. Respect
  `prefers-reduced-motion` by removing transforms and showing final states.
- Headings, landmarks, alt text, focus states, and keyboard order must be
  correct. The mobile menu is a real button with an expanded state.

# Replica Specification

## §1 Palette and type

Measured palette, converted from the source colour variables. Use at most
these seven values as literal colours in the build:

- Paper white `#FFFFFF` — page background, header, footer, card surfaces.
- Ink near-black `#1A1A1E` — primary text, headline, footer rules.
- Off-white `#FBFBFB` — alternating section wash behind services.
- Stone mist `#F0F0EF` — hairline dividers, placeholder fills, hover wash.
- Warm brown-grey `#4D4942` — secondary text, captions, years, dates.
- Pale metal grey `#C1C2BD` — borders at low opacity, rail separators,
  disabled-looking meta text.
- Earth ochre `#9A682C` — the single warm accent: eyebrows, numbers,
  category labels, and the active underline. Use it sparingly.

Three further accent hues exist in the source system and may be described
and used as soft tints only, without adding new literal values beyond the
seven above: a muted slate blue, a fired-clay terracotta, and a moss green.
They appear as tiny category dots and placeholder tints, never as large
colour fields. The overall impression is white and stone with warm
photography; colour never shouts.

Typography is a two-family system described by character only:

- Display serif: an elegant, high-contrast serif with fine hairlines,
  bracketed serifs, and a true italic. It carries the hero headline,
  section headlines, project titles, and article titles. Weight is regular
  only; size and italic do the emphasis work. Tight line-height around 1.0
  to 1.1, slight negative tracking at display sizes.
- UI sans: a clean, neutral grotesque sans in regular, medium, and
  semibold. It carries navigation, eyebrows, body copy, captions, buttons,
  and footer links. Eyebrows and nav labels are uppercase with wide letter
  spacing at small sizes.

Fluid type scale, measured as clamp ranges between a small phone and a
wide desktop:

- Hero display: 68px growing to 120px, line-height 1.0.
- Section headline: 36px growing to 80px, line-height 1.0.
- Card title: 24px growing to 56px, line-height 1.1.
- Small display: 30px growing to 32px, line-height 1.0.
- Subtitle: 18px growing to 20px, line-height 1.1.
- Body large: 16px growing to 18px, line-height 1.2.
- Body: 14px growing to 16px, line-height 1.2.
- Caption: 12px growing to 16px, line-height 1.2; a fixed 16px caption
  variant is used for nav and meta rows.

Layout constants: a fixed header about 53px tall; page gutters of 32px on
mobile growing to 96px on large screens; hairline borders everywhere
instead of shadows; square corners on cards and images, with the single
exception of pill-shaped call-to-action buttons and circular icon discs.
Sections are separated by full-width hairlines and large vertical padding,
roughly 96px on desktop. A faint vertical column grid may be suggested by
side borders on content wrappers, removed on large screens where the
gutter takes over.

## §2 Header and mobile menu

On desktop a sticky, paper-white header spans the full width at the top
with a hairline bottom border. Left: the wordmark in the display serif, set as “Velora” followed
by a small superscript-style suffix “(EST)” in the sans, uppercase. Right
on desktop: three uppercase sans links — About, Services, Contact — evenly
spaced, each with an animated underline that grows from the left on hover
and an italic shift on the label. The header never changes colour; on
scroll it simply stays, white over white, separated by its hairline.

On mobile there is no top header. Instead a fixed bar sits at the bottom
of the viewport, inset by the page gutter, holding the wordmark on the
left and a “Menu” button on the right; the bar cross-fades its background
over 1000 ms as sections pass beneath it. Tapping Menu opens a full-screen
white overlay: the wordmark at the top, a “Close” button, and four large
serif links stacked vertically — Home, About, Services, Contact — each row
separated by a hairline. The overlay is a
dialog in behaviour: focus moves into it, Escape closes it, and focus
returns to the Menu button. Menu links are large, calm, and left-aligned
with the same page gutter as the rest of the site.

## §3 Hero

The hero opens below the header with a full-viewport-minus-header minimum
height on desktop. The headline is three lines of display serif, left
aligned, breaking exactly as:

“We reshape rooms,
we reconnect
feelings”

The word “feelings” may be set in italic for contrast. Beneath or beside
the headline sits one pill call-to-action: a bordered pill labelled “Tell
us about your project” with a small circular disc containing an arrow.
On hover the disc fills with stone mist, the arrow slides in from the
left, and the pill corners sharpen slightly — a slow, deliberate
micro-interaction detailed in the motion table. The button links to
`https://veloraquietrooms.example/start`.

Below the headline block, a wide panoramic placeholder image spans the
content width at roughly a 3:1 ratio: label it “Placeholder — sunlit
living room panorama, linen sofa, oak floor, plants by tall windows”.
The image is full-bleed within the gutters, square corners, object-cover
behaviour. Nothing overlays the photograph: no badge, no caption, no
scroll indicator. The calm is the point.

## §4 Introduction and numbered services

An off-white section. At the top, a small uppercase eyebrow in earth
ochre: “Room physicians”. Under it, a large serif statement, two to three
lines: “At Velora we treat rooms as tools for emotional balance, improving
how you live, feel, and work.”

Below the statement, three services are listed as numbered rows, each row
separated by a hairline, laid out as number, title, and description across
the width on desktop and stacked on mobile:

1. “01 — Interiors + spatial harmony” — “Turnkey projects that combine
   interior design with five-element spatial harmony to transform your
   home.”
2. “02 — The do-it-yourself service (applied harmony)” — “Reshape your
   space yourself, guided by our personalised room-by-room plans.”
3. “03 — Strategic harmony consultancy” — “We learn what matters to you
   and use spatial harmony to strengthen it in every corner.”

Numbers are small sans in ochre; titles are serif at card-title size;
descriptions are body text in warm brown-grey, narrow measure. A row of
three square placeholder images sits with the list — label them
“Placeholder — calm bedroom corner”, “Placeholder — reading chair by a
window”, and “Placeholder — kitchen shelf with ceramics”. The section
closes with a text link, “Our services”, with the growing underline and a
small arrow, pointing to `https://veloraquietrooms.example/services`.

## §5 Projects gallery

A white section. Eyebrow: “Projects”. Headline in serif: “Our rooms speak
of harmony and transformation.”

Four project cards follow in a two-column grid on desktop, one column on
mobile, with generous gaps. Each card is a tall placeholder image at
roughly a 0.95 aspect ratio, then a meta row: year in small brown-grey
sans on the left, project title in serif beneath it. The whole card is a
link. On hover the image scales slowly to about 110 percent inside its
clipped frame while the title turns italic. Fictional projects:

- 2024 — “Editorial styling for a family home” — placeholder: styled
  living room with art books and a sculptural lamp.
- 2019 — “En-suite bedroom, an intimate natural refuge” — placeholder:
  linen bed, timber headboard, morning light.
- 2018 — “A living room made for inhabiting calm” — placeholder: low
  sofa, wool rug, empty wall with one framed print.
- 2018 — “Kitchen with a central island: function that inspires” —
  placeholder: stone island, stools, pendant lights.

Years and titles are fictional. Card links point to
`https://veloraquietrooms.example/projects` variants with fictional slugs.

## §6 Values rail and studio teaser

A section that begins with the wordmark again, large, followed by three
small serif words in a row: “Harmony”, “Balance”, “Wellbeing”. Beneath,
four value cards repeat in a horizontal rail. On desktop the rail shows
the cards in a four-column row with hairline separators; the set is
duplicated in the markup so the rail can loop or scroll seamlessly, and
on mobile it becomes a swipeable row with the next card peeking in. Each
card: a tall placeholder image at roughly a 0.7 aspect ratio on mobile
and square on desktop, a serif value title, and two short lines of body
copy. The four fictional values:

- “Emotional wellbeing” — “We design rooms that inspire calm and
  balance.”
- “Design that connects with you” — “Unique projects, made to reflect
  who you are.”
- “Rooms that work and flow” — “We improve your day with functional,
  harmonious design.”
- “Positive energy, always” — “Spatial harmony applied to lift every
  corner of the home.”

Placeholder labels: “Placeholder — meditation corner with floor cushion”,
“Placeholder — desk by a garden window”, “Placeholder — hallway with
arched doorway”, “Placeholder — bathroom with stone basin and eucalyptus”.
Under the rail, a single underlined link: “More about Velora”, pointing
to `https://veloraquietrooms.example/about`.

## §7 Articles rail

A white section. Eyebrow: “Articles”. Headline in serif across three
lines: “Get inspired, learn, and transform your rooms.”

Four article cards in a rail like the values rail: duplicated set for
looping, four across on desktop, swipeable with a peek on mobile. Each
card has a placeholder image at roughly a 1.4 aspect ratio on desktop, a
date in small brown-grey sans, a serif title, and a category label in
ochre uppercase. Fictional articles:

- 17.07.2025 — “Offices with purpose: a setting that lifts creativity,
  collaboration, and team wellbeing” — category “Office design”.
- 12.07.2025 — “Conscious, emotional interiors: beyond aesthetics” —
  category “Emotional wellbeing”.
- 09.07.2025 — “What spatial harmony is, and how it can change your
  life” — category “Spatial harmony”.
- 14.04.2025 — “Your ideal home is not measured only in metres” —
  category “Housing”.

Placeholder labels describe calm workspaces, a reading nook, a compass
sketch over a floor plan, and a small bright apartment. Card links point
to fictional article addresses under
`https://veloraquietrooms.example/articles/`.

## §8 Footer

A white footer with a hairline top border. Top row: the wordmark “Velora
(EST)” in serif at small-display size. Below, two or three quiet columns
of uppercase sans links: Home, About, Services, Contact, Frequently asked
questions; then social links labelled Instagram and LinkedIn pointing to
`https://veloraquietrooms.example/social`; then legal links labelled
Legal notice, Privacy policy, and Cookie policy pointing to fictional
legal pages under the same `.example` domain. Link hover is the same
growing underline and italic shift as the header. The bottom row is a
small caption: “© 2026 Velora (EST)” and the fictional contact address
`hello@veloraquietrooms.example`. No newsletter field, no map, no badge
row.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then
measured stylesheet values, then script literals, then live impression.
Anything not observed is marked “not recorded” and must be implemented as
a simple fade or left static rather than invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Page load and scroll, headline and text lines | Lines rise from below a clipped mask, fading in, staggered by 100 ms steps (delays 0–500 ms) | 1500 ms | cubic-bezier(0.22, 0.61, 0.36, 1) | rendered capture, both viewports |
| Page load, hero panorama | Image settles from a slight scale and fade | 1500 ms | ease-out | script literal |
| Scroll into view, section headlines | Rise and fade, once, same line-mask treatment | 1500 ms | cubic-bezier(0.22, 0.61, 0.36, 1) | rendered capture |
| Scroll into view, cards and rows | Rise and fade with a short stagger | 1500 ms | cubic-bezier(0.22, 0.61, 0.36, 1) | rendered capture |
| Small accent elements | Short rise/fade | 300 ms | cubic-bezier(0.25, 0.1, 0.35, 1) | rendered capture |
| Mobile bottom bar, section change | Background colour cross-fade | 1000 ms | ease-out curve above | rendered capture + measured stylesheet |
| Project card image, hover | Scale to about 110% inside clipped frame | 1000 ms | cubic-bezier(0.22, 0.61, 0.36, 1) | rendered capture + measured stylesheet |
| Nav and footer links, hover | Underline grows from left; label turns italic | 500 ms | ease-out curve above | measured stylesheet |
| Call-to-action pill, hover | Arrow disc slides in, fill shifts to stone, corners sharpen (transform, background, and radius together) | 1000 ms | cubic-bezier(0.22, 0.61, 0.36, 1) | rendered capture + measured stylesheet |
| Buttons and links, colour change | Colour and background cross-fade | 500 ms | ease-out curve above | measured stylesheet |
| Accordion rows, if used for services on mobile | Height expand/collapse | 500 ms | cubic-bezier(0.65, 0.05, 0.36, 1) | measured stylesheet keyframes |
| Mobile menu overlay, open/close | Full-screen fade with links rising | not recorded | not recorded | implement as 500 ms fade |
| Values and articles rails | Horizontal scroll/loop of duplicated cards | not recorded | not recorded | implement as native scroll-snap |
| Smooth page scrolling | Eased, slightly weighted scroll | not recorded | not recorded | script presence only |
| Header on scroll | No colour or size change observed | not recorded | not recorded | keep static |
| Cursor-following or parallax effects | None observed | not recorded | not recorded | do not add |

General motion character: everything is slow, soft, and once-only.
Reveals travel a short distance, never more than a line-height or two.
Hover states take a full second on imagery and half a second on text.
There are no loops, spinners, marquees with visible speed, or bouncing
elements in the genuine design.

## Responsive

Desktop at 1440×900: sticky top header with inline links; hero headline at the
top of its fluid range; services as wide numbered rows; projects in two
columns; values and articles as four-across rails; footer in columns;
gutters near 96px.

Mobile at 390×844: no top header; a fixed bottom bar carries wordmark
plus Menu button, opening a full-screen overlay; hero headline near 68px across three lines; services
stack number, title, description; projects in one column; values and
articles become swipeable rails with the next card peeking; footer links
stack; gutters near 32px. Type scales fluidly between these sizes using
the clamp ranges in §1, and the main structural breakpoint is around
1024px, where rails, grids, and the header switch modes.

Honest limits: the two viewports above are the verified sizes. Intermediate
tablet widths, landscape phones, and very wide monitors were not verified
and should simply follow the fluid type and the single breakpoint.
Placeholder aspect ratios are specified per section; real photography
cropping was not verified.

## What does not exist

- No cookie or consent banner, and no preferences dialog.
- No newsletter form, pop-up, chat widget, or announcement bar.
- No prices, shop, cart, booking, calendar, or availability widget.
- No contact form; the only contact routes are the call-to-action link
  and the fictional email in the footer.
- No search, filters, tags cloud, pagination, or comments.
- No video, audio, canvas scene, or 3D element.
- No dark mode toggle; the design is paper-white throughout.
- No testimonials, client logos, awards row, or statistics counters.
- No map, address block, or opening-hours table.

## Build

Build one static page with semantic landmarks: header, nav, main with one
section per numbered part above, and footer. Use CSS custom properties
for the seven palette values and the fluid type clamps. Implement reveals
with an intersection observer adding a visible class; initial states are
translated down slightly and transparent, final states are natural.
Implement rails as scroll-snap containers with the duplicated card set
marked aria-hidden so screen readers hear each card once. Implement the
mobile menu as a button toggling a dialog-like overlay with focus
management and Escape to close. All placeholder media are boxes with a
stone-mist fill, a centred label, and the specified aspect ratio; give
each an accessible name matching its label. Links use the fictional
`.example` addresses given. Keep the whole build dependency-light and
fast; the design's luxury is space and type, not effects.

## Verify

- Desktop header stays sticky and white; the mobile bottom bar stays
  reachable; the menu opens, traps focus sensibly,
  closes on Escape, and returns focus.
- Hero headline breaks into three lines at both verified viewports and
  the panorama keeps its wide ratio without distortion.
- Services show numbers 01–03 with hairlines between rows.
- Project images scale slowly on hover without moving surrounding layout;
  titles turn italic.
- Values and articles rails scroll or swipe smoothly, show a peek of the
  next card on mobile, and do not duplicate content for assistive tech.
- Every colour in the build is one of the seven palette values or a soft
  tint described in §1; no extra literal colours appear.
- Motion matches the table: 500 ms text hovers, 1000 ms image and button
  motion, 1500 ms staggered line reveals, ease-out character, nothing
  looping or bouncing.
- With reduced motion enabled, all content is visible immediately with no
  transforms.
- No banner, pop-up, form, price, or real brand, person, or address
  appears anywhere; every external link is a `.example` address.
