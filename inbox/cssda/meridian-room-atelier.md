---
title: Meridian Room Atelier — Tailored Building, Interior and Product Design
sourceUrl: https://solisestudio.com/
siteType: Agency & Studio
author: tole
tags: architecture, interiors, portfolio, scroll-animation, editorial
---

# Meridian Room Atelier

## Role

You are a front-end developer and motion designer recreating a single-page
website for a fictional design practice, Meridian Room Atelier, which works
across buildings, interiors and products. Build one long, cinematic page:
a word-cycling intro overlay, a full-viewport hero with two opposing image
rails, a manifesto block, four looping video panels, a scroll-driven project
showcase, and a large contact footer. All copy, project names and contact
details below are invented; keep them fictional.

## Goal

The page should feel like a printed architecture annual brought to life:
warm bone-white ground, near-black ink, one burnt-rust accent, enormous
uppercase display type, and imagery that starts greyscale and earns its
colour as the visitor scrolls. Motion is the product here — opposing rails,
masked line reveals, a horizontal project slide driven by vertical scroll,
and a compass mark that never stops swinging.

## Rules

- One page only; navigation links are in-page or inert placeholders.
- Use labelled placeholder boxes for every image and video (for example
  "[Image: timber-batten house at dusk]"); never hotlink real photography.
- Contact links use the .example domain only, e.g.
  hello@meridianroom.example. No real phone numbers or street addresses.
- No cookie banner, consent bar or pop-up of any kind.
- Respect prefers-reduced-motion: pause autoplay panels, stop smooth
  scrolling, and make reveal animations effectively instant.
- Every animation duration below is measured; do not invent extra timings.
  Anything not listed is "not recorded" and should use a plain, instant
  state change.

# Replica Specification

## §1 Palette and type

Measured colours (use only these):

- Bone ground: #F0EFEB — page background, light sections.
- Paper white: #FFFFFF — text and icon strokes over imagery and dark panels.
- Warm ink: #2B2926 — body text and headings on light ground.
- Charcoal: #1E1C1B — dark sections, footer, menu overlay.
- Rust: #A95225 — logo mark and small graphic accents.
- Burnt orange: #AA5000 — primary accent (compass icon, highlights, hover
  states), also used at low opacity as a wash.

Type, described by character only: headings use a tight, editorial display
face with strong contrast, set uppercase, very large and tightly leaded;
body and UI use a neutral humanist grotesque sans. Fluid scale measured from
the stylesheet: hero display clamps from 6rem to 18rem, primary headings
3.6rem to 12rem, secondary headings 3.6rem to 8rem, body text 1.3rem to
1.6rem, small labels 1rem to 1.2rem. Corners are mostly square (radius 0);
circular badges and the compass disc use a 50% radius. Section padding is
generous and fluid, roughly 3.2rem to 10.4rem vertically.

## §2 Intro overlay

On first load a full-screen bone overlay covers the page. A thin progress
bar fills in staged steps while four words cycle vertically through a
masked slot — "Passion", "Style", "Design", "Art" — each word swapping
every 500ms with a strong ease-in-out curve, the bar advancing in
700ms / 1500ms / 700ms / 700ms stages. Finally the whole overlay slides up
and away over 600ms. Keep the total sequence skippable on click and never
block content if scripts fail.

## §3 Header and menu

A slim fixed header carries a small logo mark at the left and a "Menu /
close" text toggle at the right, the two words stacked in a masked slot.
Clicking it slides a charcoal menu panel in from the side over 500ms with
a strong ease-in-out curve while the toggle word rolls up over the same
500ms; menu links (Home, About, Designs, Media, Contact) reveal line by
line with a 400ms masked wipe, staggered by 200ms then 450ms offsets.
Phone-style and email contact lines sit at the foot of the panel as
fictional placeholders. Internal page links trigger a page-transition
curtain: a panel rises to cover the viewport over 800ms before navigation.

## §4 Hero

The hero fills the viewport. Behind everything, two horizontal image rails
run in opposite directions: on load the left rail travels in from +220%
and the right rail from -250% to -150%, each over 2000ms with a strong
ease-in-out curve. In front, a huge stacked statement reads "MERIDIAN IS"
followed by the cycling words, with the lines "Tailored · Curated ·
Designed", a short strapline ("A creative studio with a passion for
interior design — focused on creating art, not just spaces"), invented
coordinates for a fictional coastal city, and a small rust compass icon
that swings continuously (see §8A). As the visitor scrolls, the hero is
scrubbed: the rails drift apart, the imagery fades in from 10% opacity and
from full greyscale to colour, the foreground text fades out, and finally
the whole slider fades away before the next section. Scrub-linked motion
has no fixed wall-clock duration; tie it directly to scroll position.

## §5 Manifesto

A light section headed "Who we are" with one large paragraph, invented
copy in this spirit: every choice in a space acts as a lever, working
together so the whole feels better, flows better and lives better than
before. Above it, a three-line display statement — "Crafting spaces,
shaping stories. Designing destinations that set a global standard. Where
design is passion and style is art." — reveals line by line behind a
coloured mask wipe (700ms, strong ease-out, mask exits offset by 200ms).
Four fictional project cards with year labels (for example "Casa Mirador,
2025", "North Loft Kitchen, 2025", "Nonna's Courtyard House, 2025",
"Harbour Beach Club, 2024") sit in a row; their captions reveal with the
same masked wipe at 500ms and a small icon scales in over 400ms.

## §6 Video panels

Four full-bleed looping video placeholder panels, each labelled with a
discipline: "Building design", "Interior design", "Product design" and
"Passion · Art · Design". Panels are muted, looping and inline, with a
play/pause affordance and keyboard support (Enter or Space toggles).
Measured transitions on these panels: a filter transition of 300ms with
the default ease, and a clip-path transition of 400ms with the default
ease, fired as panels enter and leave the active state. A centred line,
"Where space meets meridian — explore the art of space", overlays the set.

## §7 Project showcase and footer

The showcase is a long horizontal strip of project images. Vertical
scroll scrubs it sideways (desktop travel is a large fixed pixel distance;
mobile travel is -690% of the strip width) while images scale up from
0.44 and shift from greyscale to colour. Earlier in the scroll, a field of
fourteen project tiles is scrubbed outward — each tile grows to roughly
55–78vw wide and flies off-screen left or right with rotations between
-20deg and +20deg, staggered one after another. The footer opens with a
dark overlay that fades in under scroll scrub, a giant "Ready to talk?
Get in touch" heading, fictional email and phone placeholders, the same
five nav links revealing with a 400ms masked wipe, and a small-print
copyright and legal line. A live local-time clock in the footer updates
every 1000ms.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load, looping | Compass icon | Rotate 16deg → -25deg → 45deg → -100deg → 16deg | 4000ms, infinite | ease-in-out per keyframe |
| Panel state change | Video panel wrapper | Filter transition | 300ms | ease |
| Panel state change | Video element | Clip-path transition | 400ms | ease |
| Load | Hero left image rail | Slide in from x +220% | 2000ms | strong ease-in-out |
| Load | Hero right image rail | Slide from x -250% to -150% | 2000ms | strong ease-in-out |
| Scroll into view | Manifesto / heading lines | Masked line reveal, mask exits at 200ms offset | 700ms | strong ease-out |
| Scroll into view | Project captions | Masked reveal, mask exits at 400ms offset | 500ms | strong ease-out |
| Scroll into view | Caption icon | Scale from 0 | 400ms | not recorded |
| Click Menu | Menu panel + toggle word | Slide in / roll up | 500ms | strong ease-in-out |
| Click Menu | Menu links | Masked line reveal | 400ms | strong ease-in-out |
| Click internal link | Page-transition curtain | Rise to cover viewport | 800ms | strong ease-in-out |
| First load | Intro words | Vertical word swap | 500ms each | strong ease-in-out |
| First load | Intro overlay | Slide up and away | 600ms | strong ease-in |
| Scroll (scrub) | Hero rails, fade, greyscale | Drift apart, colourise, fade out | scrub-linked, no fixed ms | linear with scroll |
| Scroll (scrub) | Project strip | Horizontal slide, images scale from 0.44, colourise | scrub-linked, no fixed ms | linear with scroll |
| Scroll (scrub) | Fourteen project tiles | Grow to 55–78vw, fly off-screen, rotate -20deg to 20deg | scrub-linked, no fixed ms | linear with scroll |
| Scroll (scrub) | Footer overlay | Fade in | scrub-linked, no fixed ms | linear with scroll |
| Always | Smooth scrolling | Eased scroll smoothing | 1200ms | exponential ease-out |
| Always | Footer clock | Time text update | every 1000ms | n/a |

Hover micro-interactions beyond the measured filter/clip-path transitions
are not recorded; keep hovers as instant colour changes using the palette
above.

## Responsive

Measured breakpoints: 1024px, 801px, 600px and 480px. At 600px and below
the hero media wrapper becomes a full-height row, hero images widen from
60vw to 80vw minimum, the small hero text centres, and grids collapse to
fewer columns (caption grids span full width at 801px and 600px). The
project strip uses its percentage-based travel on small screens instead of
the desktop pixel travel. Exact intermediate layouts between breakpoints
were not verified; keep type fluid with the clamp scale in §1 and let
rails and tiles overflow horizontally inside clipped containers.

## What does not exist

- No cookie banner, consent dialog or newsletter pop-up.
- No pricing, shop, cart or booking flow.
- No blog index, search box or filterable gallery on this page.
- No testimonials, client logo wall or statistics counters.
- No contact form — contact is email/phone links only.
- No light/dark theme toggle.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) or
an equivalent small component app. Implement scroll-scrubbed sections with
a scroll-linked animation approach (scroll timeline or a small library),
masked line reveals by splitting heading lines into overflow-hidden spans
with a coloured mask layer, and the intro overlay as a timed sequence that
always removes itself. Placeholder boxes must carry descriptive labels and
the correct aspect ratios so layout matches before real media exists.
Keep the compass swing, rails and reveals working without any network
assets.

## Verify

- Intro overlay cycles four words, then slides away and never reappears.
- Hero rails enter from opposite sides over 2000ms; scrolling colourises
  and fades the hero, and the compass keeps swinging at 4000ms per cycle.
- Menu opens and closes over 500ms with masked link reveals; internal
  links show the 800ms curtain.
- Manifesto lines reveal with the 700ms masked wipe; video panels show
  the 300ms filter and 400ms clip-path transitions and pause on Space.
- Project strip slides horizontally under vertical scroll on desktop and
  mobile widths; tiles fly outward with rotation.
- Layout holds at 1440×900, 801px, 600px, 480px and 390×844 with no
  horizontal page scroll, and reduced-motion preferences calm everything.
