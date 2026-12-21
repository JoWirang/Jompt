---
title: Quietform
sourceUrl: https://prado.com
siteType: Shopping & Retail
author: agot
tags: invisible home technology, video hero, monochrome, gsap scroll, flush outlets
---

# Quietform

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page storefront homepage for Quietform, a fictional maker of
invisible home technology: flush outlets, integrated lighting, and
hidden ventilation for architect-designed homes. Build the page
exactly as specified: monochrome palette, full-viewport video hero,
numbered systems, featured projects, a product highlight, journal
entries, a process statement, and a newsletter footer. All names,
projects, people, places, and copy are fictional. Use labelled
placeholder boxes for every photograph and a labelled video
placeholder frame wherever moving footage would play; never use a
photograph of a person.

## Goal

The page should feel like an architecture monograph that happens to
sell hardware. A silent full-screen interior video carries one line,
"Invisible home technology". Below it, large calm statements, three
numbered systems, project cards, one hero product, journal cards, and
a process manifesto lead to a restrained footer. Commerce is present
but quiet: a cart drawer, a region picker, a menu overlay, and a
free-shipping threshold written in words.

## Rules

- One page. Links point to in-page anchors or to a placeholder address
  at quietform.example placed mid-sentence, never at the end of a
  sentence.
- No currency symbols. Write money in words, for example "free
  shipping from 250 US dollars" and an empty-cart subtotal of "0 US
  dollars" written as "no charge yet" in visible copy.
- No real brand, project, person, city, or publication names. Project
  and journal titles are fictional. Avatars do not appear; bylines are
  text only.
- Motion values are exact, taken from rendered capture, stylesheet
  measurement, and script literals as labelled in the motion table.
  Rows marked "not recorded" must not be given invented timings in
  comments or copy.
- Respect prefers-reduced-motion: video posters replace autoplay,
  parallax stops, reveals render at final state, smooth scrolling is
  disabled.
- The hero video is muted, looping, inline, and decorative; provide a
  poster placeholder and pause it when off-screen.

# Replica Specification

## §1 Palette and type

Palette is strictly monochrome: background #FFFFFF, foreground and
text #000000, card background #EEEEEE, border #EDEDED, soft panel
#F2F2F2, panel #F5F5F5, hairline #F4F4F4. Over the hero video, text is
white #FFFFFF and the header starts transparent with white text, then
becomes solid white with black text after scrolling. No accent colour
anywhere; emphasis comes from size, weight, and space. Image
placeholder boxes use #EEEEEE fill with a centred 12px mono label in
#000000 at 45 percent opacity.

Type: display face is Neue Haas Grotesk Display or an equivalent
neo-grotesque; text face is Neue Haas Grotesk Text with Helvetica
Neue and Arial fallbacks. Hero headline clamp(27px, 2.4vw, 64px),
weight 500, line-height 1.05, letter-spacing -0.02em; measured mobile
size at 390px width is 31.5px with no horizontal overflow. Section
headings 40px to 56px desktop, 28px mobile, weight 500. Lead
paragraphs clamp(17px, 1.05vw, 24px), line-height 1.4. Body 15px to
17px. Eyebrows and counts: 12px uppercase, letter-spacing 0.08em.
Buttons 14px medium. Footer headings 12px uppercase; footer links
15px.

Geometry: header height 64px mobile, 80px desktop, fixed, full width.
Page padding clamp(16px, 2vw, 20px) at hero edges; content container
padded 20px mobile, 40px desktop. Input radius clamp(5px, 0.33vw,
7.5px), growing to clamp(9px, 0.33vw, 13.5px) on hover for cards;
button radius clamp(4px, 0.33vw, 6px); pills 9999px; circular icon
buttons 50 percent. Grid: 12 columns desktop with 16px gaps; project
cards span 6 columns, some portrait cards span 6 with taller aspect;
mobile cards span the full 4-column grid. Spacing scale is 4px-based;
section vertical padding 96px to 160px desktop, 64px mobile.

Easing tokens: soft-out cubic-bezier(0.33, 1, 0.68, 1) for cards and
header colour; expo-out cubic-bezier(0.16, 1, 0.3, 1) for reveals and
banners; standard cubic-bezier(0.4, 0, 0.2, 1) for drawers and
toggles; drawer glide cubic-bezier(0.2, 0.8, 0.2, 1); a custom strong
curve equivalent to cubic-bezier(0.62, 0.05, 0.01, 0.99) for menu and
overlay choreography.

## §2 Region banner and header

At the very top, a region picker bar may appear: "Select your
preferred region" with options listed as fictional region labels
(Northern market, Coastal market, Central market, Alpine market,
Island market), each with a language label "English", and an Apply
button. It slides and fades in over 400ms cubic-bezier(0.16, 1, 0.3,
1) for both transform and opacity, measured in rendered capture. A
language chevron rotates over 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
its menu translates over 250ms with the same curve.

Header: left, a "Menu" button with two-line icon; centre-left, the
wordmark "QUIETFORM" in 18px medium letterspaced capitals; right,
"Search", "Account", and "Cart" text buttons, with "Contact" beside
them on desktop. Over the hero the header is transparent with white
text; after scrolling past the hero it gains a solid white background,
black text, and a bottom hairline. The solid-state change animates
background colour, height, colour, logo filter, and border colour
over 450ms cubic-bezier(0.33, 1, 0.68, 1), with top offset over 400ms
cubic-bezier(0.16, 1, 0.3, 1) and transform over 300ms ease-in, all
measured in rendered capture. Header height is 80px desktop, 64px
mobile; the solid state may shrink it slightly within that envelope.

Menu overlay: full-screen white panel. Left column "Explore" with
numbered system links (Outlets 1, Lighting 2, Ventilation 3),
"Accessories", "Samples", "Lighting design"; right column large links
"Products", "Projects", "Process"; bottom row "Search", "Account",
"Contact", and a Close button. Overlay entrance uses the strong
custom curve; link rows rise from translateY(24px) and opacity 0 over
1250ms expo easing with 75ms stagger and 150ms initial delay, a
script-literal pattern used for overlay and listing entrances. The
overlay itself glides with transform 800ms cubic-bezier(0.2, 0.8, 0.2,
1) and visibility toggling at the end, per stylesheet measurement.
Escape closes it; focus is trapped while open.

Cart drawer: right-side panel, "See full cart" link, heading "Cart"
with count, empty state "Your cart is empty", subtotal lines reading
"Subtotal before discount: no charge yet" and "Subtotal: no charge
yet", a black pill "Proceed to checkout", and a note "Free shipping
from 250 US dollars". Drawer glide matches the menu: transform 800ms
cubic-bezier(0.2, 0.8, 0.2, 1). Search opens a panel with input and
result cards; result cards enter from translateY(24px), opacity 0,
over 700ms expo easing with 40ms stagger, and a filtered set re-enters
from translateY(-24px) with the same timing, both script literals.

## §3 Hero

Full viewport height (100svh), padding clamp(16px, 2vw, 20px), rounded
inner frame with the input radius. Background: a muted, looping,
autoplay, inline video of a calm interior, object-fit cover, centred
at 50 percent 50 percent, with a poster placeholder; a second video
element in the page code serves an alternate crop, and further video
sources exist for product sections. In this build, render a labelled
video placeholder frame with a slow scale drift so the composition
reads without real footage, or a muted looping placeholder clip if
available. Parallax: the hero container and the video layer carry
scroll-driven lag and zoom animations measured at 50ms linear in
rendered capture, effectively tying transform to scroll position;
implement as a scrubbed translateY of the video by up to 60px and
scale from 1 to 1.06 across the hero scroll-out, linear, no easing.

Overlay content, bottom-left: mono eyebrow "1 Products" style count
chip is not used here; instead a small label "Invisible home
technology" repeats as the H1 at clamp size in white, with a
supporting line "We remove visual noise from living spaces, leaving
only what matters." at lead size, maximum width 560px. Bottom-right:
a project credit line, fictional: "Stone Meadow Lane, by a fictional
architect", and a "Scroll" indicator with a thin vertical line. The
announcement-style rise used on this page animates opacity and
translateY over 1250ms cubic-bezier(0.16, 1, 0.3, 1) with 150ms delay,
both fill modes; apply it to the hero copy block. A chat launcher
button sits fixed bottom-right and translates over 400ms
cubic-bezier(0.4, 0, 0.2, 1) when it appears or hides, measured in
rendered capture; label it "Chat" with no third-party branding.

## §4 What we do

White section. Eyebrow "What we do". Large statement heading: "The
right design supports a better quality of life." followed by a lead
paragraph: at Quietform, the team builds against architectural
fragmentation, translating living needs into a single spatial logic
where light, ventilation, outlets, and controls work as one. Text
column maximum 880px, left aligned, section padding 140px desktop.
Reveal: lines split and rise with a text-splitting helper; script
pattern is opacity 0 and translateY(24px) to final over 800ms expo
easing with 40ms stagger, triggered once when the section top reaches
80 percent of viewport height. Under reduced motion, plain text at
final state.

## §5 Our systems

Eyebrow "Our systems". Three large numbered rows or cards: "Outlets"
with count 1, "Lighting" with count 2, "Ventilation" with count 3,
each with a placeholder image box (aspect 4 by 3), a one-line
description, and an arrow link. An "All products" link closes the
section. Cards use card background #EEEEEE, input radius growing on
hover, and the rendered-capture card motion: transform and opacity
over 300ms cubic-bezier(0.33, 1, 0.68, 1). Image swap on hover fades
the alternate placeholder in over 100ms cubic-bezier(0.4, 0, 0.2, 1),
measured on collection imagery in rendered capture. Entrance stagger
for card grids in scripts: translateY(24px) and opacity 0 to final,
700ms expo, 40ms stagger; a taller variant uses translateY(120px),
1200ms, 140ms stagger for editorial grids.

## §6 Featured projects

Heading row: "Featured Projects" with count 25 as a superscript-style
number, and an "All projects (25)" link. Two large project cards:
fictional titles "Meadow House" and "Rhythm House", each with a
region label described generically ("Northern market"), a byline "By
a fictional studio", placeholder image area (one landscape, one
portrait), and a progress-bar track at the card foot that fills
linearly while the card is in view (stylesheet keyframe, linear, both
fill modes; duration tied to scroll or hover state, not a fixed
claim). Card hover motion is the 300ms soft-out transform and opacity
pair from rendered capture, with radius growing from the input radius
to the hover radius over the same 300ms. A scrubbed container drift
exists in scripts: translateY from a measured offset to 0, ease none,
scroll-triggered from "top bottom" to "center center" with scrub and
refresh invalidation; apply a gentle version to the projects grid.

## §7 Product highlight

Split section: left, a large placeholder image or video frame of a
flush countertop outlet in stone; right, eyebrow "Product Highlight",
heading "An outlet designed for the countertop.", paragraph: no pop-up
tower, just a clean outlet that sits flush with the surface, built for
stone, wood, or composite and finished in the colour you choose. A
series line "Part of the flush-fit series" and links "Discover the
flush-fit series" twice (text link and button). Product name below:
"flush-fit outlet, spill-proof" as an H3. A media progress bar fills
linearly over a custom-property duration while media plays; a
video-player bar track uses the same linear both-fill keyframe
pattern. Variant or finish switching swaps content with an exit fade
of 180ms power1-in easing, then an entrance fade of 340ms power2-out
with 40ms stagger, both script literals. A small caption swap uses a
400ms cubic-bezier(0.16, 1, 0.3, 1) rise from translateY(6px), a
script literal from the media player code.

## §8 Journal entries

Heading row: "Journal Entries" with count 11, "All entries (11)"
link. Four entry cards in a row on desktop, stacking on mobile, each
with category eyebrow (Events, Press, Culture), fictional title (a
first Quietform dinner in a fictional city, a gallery experience, a
team visit, a design-week notebook), placeholder image, and "Read
entry" link. Card motion matches §5: 300ms soft-out transform and
opacity, radius growth on hover, image fade 100ms. Entrance uses the
700ms expo, 40ms stagger card pattern, once, on scroll into view.

## §9 Process

Eyebrow "Process". Two large statement paragraphs at lead-to-heading
size: "No one likes a tangled home. Which is what happens when
functionalities are blindly stacked and stacked upon each other.
Quietform designs against this fragmentation in homes." Then: "We are
genuinely bothered by things that do not quite work. So we hold every
decision to one measure: does this increase the quality of life? Does
this instil peace?" An "Our process" link and a "Discover Projects"
link with count 25 follow. Reveal pattern matches §4: split lines,
800ms expo, 40ms stagger, once at 80 percent viewport trigger. A
counter animation exists in scripts for numeric stats: value tween
over 500ms power2-out with rounding on update; use it if you add a
stat row, otherwise omit stats entirely.

## §10 Footer

Black or white footer with hairline top border; measured palette
keeps it white with black text and #EDEDED borders. Columns:
Navigation (Home, Explore, Products, Process, Projects, Journal, Your
privacy choices), Socials (four fictionalised platform labels written
as plain text links: Photo feed, Pin board, Social page, Work
network), Company (Careers, Support, Requests, Partners), Newsletter
with heading, one-line invitation, email input with button-radius
corners, subscribe button, and a consent line about the privacy
policy and commercial emails. Bottom row: copyright line with the
fictional legal name and year, "Privacy policy", "Terms of use", and
the region selector repeated. Input focus border animates over 200ms
ease; link colour and background animate over 300ms ease; newsletter
submit shows a confirmation line fading in over 300ms
cubic-bezier(0.33, 1, 0.68, 1). The wordmark appears large above the
columns at 64px, letterspaced, black on white.

## §8A Motion Table

| # | Element / trigger | From → To | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Region banner entrance | translateY(-8px), opacity 0 → final | 400ms transform and opacity | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 2 | Language chevron and menu | rotate; menu translate | 300ms chevron; 250ms menu | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 3 | Header solid state on scroll | transparent white-text → solid, height, colour, logo filter, border | 450ms colour family; 400ms top; 300ms transform | cubic-bezier(0.33, 1, 0.68, 1); cubic-bezier(0.16, 1, 0.3, 1); ease-in | CDP rendered |
| 4 | Hero parallax lag and zoom | video translate and scale tied to scroll | 50ms linear scroll-driven | linear | CDP rendered |
| 5 | Hero copy announcement rise | opacity 0, translateY(16px) → final | 1250ms, delay 150ms, both | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 6 | Project and system card hover | transform, opacity, radius growth | 300ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP rendered |
| 7 | Collection image hover swap | opacity 0 → 1 alternate image | 100ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| 8 | Chat launcher appear and hide | translate | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| 9 | Menu overlay and cart drawer glide | translateX or translateY full → 0, visibility at end | 800ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 10 | Overlay and listing link entrance | opacity 0, translateY(24px) → final | 1250ms, delay 150ms, stagger 75ms | expo | JS literal |
| 11 | Card grid entrance | opacity 0, translateY(24px) → final | 700ms, stagger 40ms | expo | JS literal |
| 12 | Editorial grid entrance variant | opacity 0, translateY(120px) → final | 1200ms, stagger 140ms | expo | JS literal |
| 13 | Statement line reveal on scroll | split lines opacity 0, translateY(24px) → final, once at top 80 percent | 800ms, stagger 40ms | expo | JS literal |
| 14 | Search result cards, filtered set | translateY(-24px) or 24px, opacity 0 → final | 700ms, stagger 40ms | expo | JS literal |
| 15 | Variant swap in product highlight | exit fade, then entrance fade | 180ms out; 340ms in, stagger 40ms | power1.in; power2.out | JS literal |
| 16 | Media caption swap | opacity 0, translateY(6px) → final | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | JS literal |
| 17 | Numeric counter tween | value 0 → target, rounded | 500ms | power2.out | JS literal |
| 18 | Projects container scrub drift | translateY offset → 0, top bottom to center center, scrub | scroll-linked, no fixed duration | none | JS literal |
| 19 | Smooth scroll to top | animated scroll position | 1100ms, immediate under reduced motion | library default | JS literal |
| 20 | Generic opacity fades across components | opacity change | 300ms most common; also 200ms and 250ms variants | ease; cubic-bezier(0.33, 1, 0.68, 1) | CSS measured |
| 21 | Grid column and panel size transitions | grid-template-columns, max-width, padding | 400ms | cubic-bezier(0.4, 0, 0.2, 1); cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 22 | Media and project progress bars | scaleX 0 → 1 while playing or in view | custom-property duration, linear, forwards | linear | CSS measured |
| 23 | Custom strong curve definition | menu choreography easing token | cubic-bezier(0.62, 0.05, 0.01, 0.99) equivalent | custom | JS literal |
| 24 | Mobile menu exact stagger | panel links entrance on small screens | not recorded | not recorded | not recorded |
| 25 | Checkout flow motion | beyond the cart drawer | not recorded | not recorded | not recorded |

Library note: shipped scripts load GSAP with ScrollTrigger, SplitText,
and CustomEase, plus Lenis smooth scrolling, verified from the page
assets; IntersectionObserver also drives in-view states. Free
alternative: GSAP is free for this use; or implement reveals with
IntersectionObserver plus CSS transitions at the same values and skip
smooth scrolling. Reduced-motion fallback: 27 reduced-motion blocks
were measured; transitions collapse, parallax and autoplay stop,
poster placeholders show, smooth scroll becomes immediate, and all
reveals render at final state.

## Responsive

Breakpoints measured: 640px, 768px, 1024px, 1280px, plus rem-based
40rem, 48rem, 64rem, 80rem tiers. Mobile: header 64px, Menu button and
Cart remain, Search and Account move into the overlay, hero headline
31.5px at 390px width with no overflow, hero copy stacks above the
credit line, systems and journal cards stack full width, project
cards span the full grid with portrait aspect kept, product highlight
stacks image above copy, footer columns stack with newsletter first.
Tablet 768px to 1023px: two-column card grids, header 64px to 80px
transition zone. Desktop from 1024px: 12-column grid, project cards
span 6, journal four across, footer four columns. Hover effects are
gated behind hover-capable media queries; touch devices get tap
states with the same 300ms soft-out timing. The hero stays 100svh at
every size with clamp padding.

## What does not exist

No prices on the homepage, no add-to-cart buttons outside the drawer,
no product grid with buy buttons, no testimonial slider, no logo
marquee, no cookie banner in the captured homepage markup, no
back-to-top button, no breadcrumb, no sticky buy bar, no discount
popup. Do not add any of these. Overlays are only: region picker,
menu, search panel, account link target, and cart drawer.

## Build

Single HTML file with embedded CSS and script, or a small static
build. Structure: region banner, header, menu overlay, cart drawer,
search panel, main with hero, what-we-do, systems, featured projects,
product highlight, journal, process, footer, chat launcher. Use CSS
custom properties for palette, radii, and easing tokens in §1. Video
areas are labelled placeholder frames with poster colour #EEEEEE;
if a placeholder clip is used it must be muted, looped, inline, and
paused off-screen and under reduced motion. Script duties: header
solid state on scroll, overlay and drawer toggling with focus trap
and Escape, region picker, card entrances and statement reveals via
IntersectionObserver at the 80 percent trigger, hero parallax scrub,
progress bars, newsletter confirmation. GSAP plus ScrollTrigger is
permitted; keep the same durations and easings if used. All visible
links use in-page anchors or the fictional .example address placed
mid-sentence.

## Verify

Check at 1920px, 1280px, 1024px, 768px, and 390px: no horizontal
overflow; mobile headline near 31.5px; header switches to solid with
the 450ms colour family; hero copy rises over 1250ms after 150ms;
cards hover with 300ms soft-out and radius growth; image swaps fade
in 100ms; overlay links stagger 75ms after a 150ms delay; drawer
glides 800ms; statement lines reveal once at the 80 percent trigger;
reduced-motion emulation stops video autoplay, parallax, and smooth
scroll and shows final states; keyboard focus reaches Menu, Search,
Account, Cart, overlay links, and newsletter input with a visible 2px
black outline; no currency symbols, no real names or places, no
person photographs in the rendered page.
