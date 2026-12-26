---
title: Theorem Atelier
sourceUrl: https://pensatori-irrazionali.com/
siteType: Agency & Studio
author: agot
tags: creative atelier, diagram hero, video works, disciplines accordion, editorial type
---

# Theorem Atelier — Creative House One-Pager

## Role

You are a senior creative developer rebuilding a single-page site for a
fictional creative atelier that works across branding, websites, games,
and film production. You reproduce the structure, editorial typography,
diagram-like hero, video work grid, and measured motion faithfully,
while every name, client, city, award, and line of copy is invented.
Media are labelled placeholder boxes or muted looping placeholder video
panels, never real campaign footage, logos, or photography of people.

## Goal

Build one very long scrolling page (about 17,257px at a 1920px viewport,
about 9,153px at 390px) that feels like a technical drawing crossed
with a fashion editorial: a loading percentage, a hero built from five
rotating "option set" diagram panels with mono-spaced system labels, a
discipline ticker, an atelier introduction, six video work cards, a
coordinates interlude with animated rolling digits, four expandable
discipline rows with marquee calls to action, a giant scattered-letter
manifesto, and a footer with menu, contact city, and email addresses.
The mood is monochrome greys with rare acid accents, hairline rules,
parenthesised labels, and numbers everywhere.

## Rules

- One self-contained page; the only external assets allowed are font
  files and the animation libraries named in the motion table, each with
  a free fallback of identical timing.
- Fictional content only: invented studio, invented clients, invented
  cities, invented awards and publications. Emails use a reserved
  example domain, for instance hello@theorematelier.example, and never
  end a sentence.
- No currency symbols or currency codes anywhere on the page.
- Motion timings come from three labelled evidence sources: rendered
  capture, stylesheet measurement, and script literals. Do not invent
  timings for unmeasured states; where a value is a script literal for a
  family of tweens, say so.
- Honest caveat: this specification was assembled from served markup,
  the inline stylesheet, the script bundles, and a headless
  rendered-motion capture. No live visual browser session was available,
  so exact hero diagram geometry is described structurally rather than
  pixel-traced, and pointer-driven states that never fired during
  capture are labelled stylesheet- or script-measured, not observed.
  Much of the reference motion runs on a JavaScript tween engine, which
  does not emit browser animation events; those rows are labelled script
  literals even though the movement itself is real.
- Respect reduced-motion preferences per the motion table; the
  reference stylesheet does ship reduced-motion blocks that collapse
  transitions, and the replica must do at least that.
- Every image and video is a labelled placeholder: caption, aspect
  ratio, and intended subject, for instance "Placeholder video: flag
  fabric in wind, 16 by 9, muted loop".

# Replica Specification

## §1 Palette and type

Measured palette, overwhelmingly monochrome: ink #1f1f1f and near-black
#0a0a0a and #111111 for text and dark panels; mid greys #282828,
#383838, #434343 (the single most used colour), #5b5b5b, #5e5e5e,
#6a6a6a, #949494 for rules, labels, and secondary text; light greys
#bdbdbd, #d3d3d3, #d8d8d8, #e5e5e5, #e7e7e7, #e9e9e9, #f5f5f5 and white
#ffffff for surfaces. Rare acid accents, used sparingly for status dots,
diagram highlights, and hover states: signal red #ce2b37, acid green
#2bff00, chartreuse #adf800, magenta #ff0066, and orchid #f669e4. The
default transition timing token is cubic-bezier(0.4, 0, 0.2, 1) at
150ms, with a sharper house easing cubic-bezier(0.2, 0, 0, 1) and an
ease-out token cubic-bezier(0, 0, 0.2, 1).

Type is a four-voice system. A grotesque sans (substitute a free
Helvetica-like variable sans) carries UI and body. A high-contrast
editorial serif carries display lines and italic asides. A script
display face appears once or twice as oversized calligraphic words. A
typewriter mono carries system labels, coordinates, option-set headers,
and status rows. Labels are frequently parenthesised, for instance
"( Atelier )", "( Works )", "( 01 )", set in small mono or sans with
wide letter spacing. Headlines mix roman and italic serif within one
line. The studio name in the hero is set small (the rendered heading
measures 16px) because the diagram, not the wordmark, is the hero.

## §2 Loading state and chrome

On first load a loading overlay shows the word "Loading" with a
parenthesised percentage that counts from 0 to 100, mono-spaced, on a
light grey field, then lifts away to reveal the hero. A fixed top bar
carries the studio wordmark left and menu items Home, Work, Universe,
Contact, plus social links labelled Media, LinkedIn, Instagram, and
X / Twitter on the right; in this replica the social links point at the
example domain. A thin scroll-progress rail is fixed at the right edge,
vertically centred, 4px wide and 176px tall, mix-blend exclusion,
hidden below the medium breakpoint, fading in once scrolling begins.
An awards ticker can run along the very top: dated entries with a
source, a month and year in parentheses, a one-line headline, and a
category tag such as ( Award ), ( Publication ), ( Feature ), or
( Event ) — all invented, for instance a design annual honour, a
magazine profile of a team member, a concept editorial feature, and a
game launch announcement.

## §3 Hero: five option-set diagrams

The hero is a full-viewport diagram board. Five panels, labelled
OPTION SET 1 to OPTION SET 5, cycle or stack as the visitor scrolls or
waits; each panel repeats its header lines three times in a staggered
echo (the same line rendered in three offset copies, a signature
visual device across the page). Panel anatomy, identical across sets:

- Top mono block, three echoed lines naming the system, for instance
  "SYSTEM / STUDIO CORE", "DESIGN / TECHNOLOGY / CULTURE",
  "POST-DEPLOYMENT / PRE-STABILITY".
- A scale ruler reading "T 1 2 3 4 5 6 7".
- A short serif caption, two to four lines, describing the diagram,
  ending with a credit line "Diagram by Theorem Atelier" and a row of
  cryptic four-letter codes.
- A module block: "IDENTITY / MODULE 01", an id line such as
  "ID: STUDIO-ID-A01", and three echoed aphorism lines, for instance
  "A container for intention.", "Form emerges before explanation.",
  "Identity stabilises only through repetition."
- Seven status rows, "01 STATUS / ACTIVE" through "07 STATUS /
  ACTIVE", each echoed three times, with acid-green status dots.

The five sets rotate themes: identity, systems, form, interface
mediation, and archive/memory, with module ids in the pattern
STUDIO-ID-A01, SYS-CORE-B07, UI-THRESHOLD-C12, NAR-SEQ-D09,
FORM-FIELD-E03, and aphorisms in the same register ("Systems are not
designed. They are discovered through constraints." / "An interface is
a negotiation between machine logic and human instinct." / "Narrative
is not linear. It folds, repeats, and leaks across mediums." / "Form is
a consequence, not a decision. Shape follows pressure."). Behind or
beside the diagram, a full-bleed muted autoplay looping placeholder
video of flag fabric fills the frame at 16 by 9, fading in over 300ms.
One canvas element exists on the page for a generative backdrop; in the
replica a subtle animated line grid on canvas is acceptable, labelled
as decorative and aria-hidden.

## §4 Discipline ticker and introduction

Below the hero, two columns list disciplines and years: Websites,
Metaverse, Content, Games, Brands, Animations, 3D Models, AR and VR
against "Since 2018" through "Since 2025", mono-spaced, hairline
separated. Then the introduction: the studio name with "( Atelier )",
followed by a large serif statement, "A creative house based in
Europe, operating worldwide. We shape experiences where depth,
elegance, and essence are felt, not explained." Keep the continent
generic or invent a region; do not name a real city here.

## §5 Works

Section header repeated in the echo device: "Works ( 01 )" with "By
Theorem Atelier", six times in staggered copies. A trusted-by line
follows the grid: "( Trusted by ) From emerging ventures to global
names, we build work designed to feel sharper, deeper and more
memorable." Six work cards, each a 16 by 9 muted looping placeholder
video with a poster frame, preload deferred until near the viewport,
title echoed four times in large serif, a parenthesised collaborator
tag, and the category word "Corporate". Invent six clients in varied
sectors, for instance a boxer's media brand, a footballer's studio
collaboration, a telecom campaign, an esports organisation, a car
marque film, and a members' club platform — all with invented names.
Cards sit in an asymmetric editorial grid: alternating widths, generous
white space, hairline separators. Hovering a card plays or brightens
its video and shifts the title; see the motion table for what is
measured versus scripted.

## §6 Coordinates interlude

A full-width strip reads "From" an invented northern city with animated
coordinates, "To" an invented eastern city with animated coordinates.
Each coordinate is a rolling-digit number: individual digits spin
vertically into place like a mechanical counter, six decimal places,
for instance 41.387400, 2.168600 and 35.676200, 139.650300 with
invented city names attached. The digits animate when the strip enters
the viewport; measured rendered timing is in the motion table. Mono
type, large, with the city names in serif italic.

## §7 Disciplines accordion

Section header echoed six times: "Disciplines ( 02 ) By Theorem
Atelier". Four expandable rows. Each row header shows "Number",
"Service", the discipline name in parentheses echoed, and a large
two-line serif title. Expanded, a row reveals five sub-services, each
with a name and a one-line description, a "Learn More" link repeated
three times with the aside "(About it and Examples)", a one-sentence
positioning statement, and a full-width marquee strip repeating
"LEARN MORE ABOUT Branding — LET'S WORK —" sixteen times in mono
capitals, scrolling continuously. The four disciplines:

1. Branding — "Brand Identities": Logo (wordmark and monogram
   versions), Systems (font families with licensing), Psychology
   (cultural and emotional meaning), Visual (shapes, illustrations and
   texturing), Expression (social media kits, print and interface
   elements). Statement: "We do not do generic design. Our creative
   solutions make brands stand out, improve user experience, and boost
   revenue."
2. Websites — "Web Development": Frontend (component frameworks and
   WebGL builds), Backend (interfaces, databases and scalable
   infrastructure), E-Commerce (storefront integrations and payments),
   SEO (speed optimisation, structure and ranking), Maintenance
   (hosting, updates and ongoing support). Statement about visually
   striking, intuitive sites built for the modern web.
3. Gaming — "Game Design": Mechanics, Level Design, Interface and
   Experience, Visuals, Integration (economy, progression and
   features), each with a one-line description. Statement about
   immersive worlds and systems.
4. Production — "Video Production": Concept, Pre-Production,
   Production, Post-Production, Distribution. Statement about cinematic
   visual content.

Only one row open at a time is acceptable; the reference allows rows to
expand in place with height animation.

## §8 Manifesto and footer

A giant typographic statement fills a full screen: letters scattered
and staggered at huge sizes reading, in order, "THE IDEA IS NOT to
live forever, it is TO CREATE SOMETHING THAT WILL", mixing roman
capitals, italic serif lowercase, and offset baselines; the final word
is deliberately cut off by the section edge. Then a contact block:
"Contact 2026", "Imagery 2026", and the positioning sentence "We help
visionary brands flourish by crafting digital experiences that let
audiences feel the depth, elegance, and essence of their products."
Footer: a Menu column (Home, Clients, Work, Universe, Contact Us), a
Contact column with an invented city and district address, an Emails
column with hello and jobs addresses on the example domain, a "Back to
top" control, and a legal row with Website, Cookie Policy, Privacy
Policy, a copyright line with the year, and "All copyrights reserved"
credit to an invented parent entity.

## §8A Motion Table

Evidence labels: [rendered] fired during the headless rendered-motion
capture (79 genuine events on the commit plus long-wait plus interact
variant; the earlier domcontentloaded variant caught only 5, because
the loader gates the rest); [stylesheet] measured in the inline CSS;
[script] a literal in the served bundles. The tween engine rows do not
emit browser animation events, so their absence from the rendered count
is expected and is not evidence they do not run.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|---------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Coordinates strip enters viewport | Rolling digits, vertical translate per digit | Previous digit to target digit, mechanical counter roll | 900ms per digit roll, 0 delay; symbol glyphs 450ms | Spring-sampled curve rendered as a linear() easing approximating a soft spring settle; symbols ease-out | Fires once on entry | Number-flow style component; free alternative: CSS transform transitions per digit column with the same 900ms spring-like cubic-bezier(0.2, 0, 0, 1) | Digits show final values instantly | rendered |
| 2 | Hero diagram state change | Centred diagram frame, width and height | One option-set frame size to the next | 300ms width and 300ms height, 0 delay | cubic-bezier(0.4, 0, 0.2, 1) | Also fires during scroll through hero | CSS transition on width/height; no library needed | Instant resize | rendered |
| 3 | Scroll begins / ends | Right-edge progress rail, opacity | 0 to 1 and back | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Fixed rail, mix-blend exclusion, hidden under 768px | CSS transition; no library | Rail static or removed | rendered |
| 4 | Hero video ready | Flag placeholder video, opacity | 0 to 1 fade-in | 300ms | Default token cubic-bezier(0.4, 0, 0.2, 1) | Autoplay muted loop, plays inline | CSS transition; no library | Show poster frame only | stylesheet |
| 5 | Page load | Loading percentage counter | 0 to 100 percent, then overlay lifts | Duration not captured as a browser event; drive from asset readiness with a minimum display near 1200ms and label the value as chosen, not measured | Linear count, ease-out lift | Blocks scroll until complete | Script counter; free alternative: requestAnimationFrame counter | Skip overlay, show hero directly | script (presence), timing unmeasured |
| 6 | Scroll into view, section by section | Headlines, echoed header copies, cards: opacity and translateY | Offset and transparent to resting place, copies staggered | Family values: 1000ms, 1200ms, 1400ms, 1600ms durations; stagger 20ms, 50ms, 100ms (100ms most common), 25ms in one component | power2.out most common; also power3.out, power4.out, power1.inOut, power2.inOut | Scroll-triggered, once per element | GSAP with ScrollTrigger; free alternative: IntersectionObserver plus CSS transitions with identical durations and cubic-bezier(0.2, 0, 0, 1) | Elements appear in final state | script |
| 7 | Hero entrance after loader | Diagram labels, aphorism lines, status rows | Clipped or offset to revealed, line by line | 600ms, 800ms, 1000ms, 1400ms family; stagger 100ms | power2.out and power2.inOut | Runs once after loader lifts | GSAP; free alternative: CSS keyframe reveals with animation-delay steps of 100ms | Instant reveal | script |
| 8 | Discipline row expand/collapse | Row body height and inner fade | Closed to open revealing five sub-services and marquee | 400ms to 600ms family; marquee strip itself is a continuous loop, one long 40000ms linear tween exists in the bundles for a slow drift element | power2.inOut / power3.out; marquee linear | Page reflows; keep the row header anchored | GSAP height tween; free alternative: CSS grid-template-rows transition 500ms cubic-bezier(0.2, 0, 0, 1) | Instant open | script |
| 9 | Continuous | "Learn more" marquee strips, translateX | 0 to -50 percent of duplicated track | Long linear loop; exact period unmeasured, choose 20000ms and label as chosen | linear (ease none) | Runs while row is open | GSAP or CSS keyframes; free alternative: CSS keyframes | Static strip | script (presence) |
| 10 | Hover on links, rows, cards | Colour, background, border, scale | Rest to hover state | Token durations 75ms, 150ms, 200ms, 300ms, 400ms, 500ms, 600ms across components; 400ms with cubic-bezier(0, 0, 0, 1) on three diagram controls | cubic-bezier(0.4, 0, 0.2, 1) default; cubic-bezier(0.2, 0, 0, 1) house; cubic-bezier(0, 0, 0, 1) sharp | None | Tailwind-style utility transitions; free alternative: plain CSS with the same tokens | Instant state change (reference ships reduced-motion blocks collapsing transitions to 1ms) | stylesheet |
| 11 | Menu open | Overlay menu items | Offset and transparent to listed | Spring physics in one component: stiffness 500, damping 25; a second spring stiffness 550, damping 30 | Spring | Locks scroll while open | Motion library spring; free alternative: CSS transition 450ms cubic-bezier(0.2, 0, 0, 1) | Instant menu | script |
| 12 | Work card in view / hover | Placeholder video playback and poster fade | Poster to playing muted loop | Playback itself is media, not a tween; fade uses row 4 values | cubic-bezier(0.4, 0, 0.2, 1) | Deferred preload until near viewport | Native video element; no library | Poster only, no autoplay | stylesheet + markup |
| 13 | Decorative emblem (universe/not-found motifs in stylesheet) | Lion emblem fill and stride | Outline to filled; two-frame stride | Fill 2250ms forwards; stride 320ms steps(2, end) infinite; entrance 2650ms forwards | ease-in-out; steps(2, end); cubic-bezier(0.2, 0, 0, 1) | Not on the home scroll path; include only if an emblem is used | CSS keyframes; no library | Static emblem | stylesheet |
| 14 | Slider preloader (bundled CSS) | Preloader ring rotate | 0deg to 360deg | 1000ms loop | linear | None | Bundled slider CSS; free alternative: CSS ring | Static placeholder | stylesheet |

Notes: ten video elements exist in the served markup (one hero flag
loop plus work-card loops with posters); all are muted, looping, and
inline. One canvas exists for the generative backdrop. No source maps
are exposed. The sharp easing cubic-bezier(0, 0, 0, 1) at 400ms is a
signature of the diagram controls; do not soften it.

## Responsive

Stylesheet breakpoints: 40rem (640px), 48rem (768px), 64rem (1024px),
80rem (1280px), and 96rem (1536px), plus a short-viewport rule at
max-width 767px and max-height 760px, hover-capable media queries for
pointer states, and reduced-motion and forced-colours blocks. Rendered
mobile check at 390 by 844: no horizontal overflow, page height about
9,153px, hero heading still 16px because the diagram carries the
visual weight. On mobile the option-set panels stack full width, echoed
header copies reduce to fewer visible offsets, work cards go single
column, discipline rows keep the five sub-services in one column, the
coordinates strip wraps city over digits, the manifesto letters scale
with viewport width units so the cut-off final word still bleeds, and
the progress rail is hidden. Desktop at 1920 by 1000: page height about
17,257px. Keep mono labels at least 11px and tap targets at least 44px
even where the desktop design is dense.

## What does not exist

No light/dark toggle, no search, no cart, no account system, no cookie
banner in the captured render, no cursor follower measured, and no
horizontal scroll section. The awards ticker and loading overlay are
presentational; there is no news index behind them in this replica.
Work cards do not open case-study pages here. The canvas backdrop is
decorative and carries no content. No prices, rates, or currency appear
anywhere. Reduced-motion handling exists in the reference stylesheet as
transition-collapsing blocks; anything beyond that in the table is a
replica requirement.

## Build

Semantic landmarks: header with nav, main with one section per numbered
block, footer. Echoed header copies: render three copies with
aria-hidden on the duplicates and slight translate offsets. Rolling
digits: one column per digit with a vertical strip of 0 to 9, transform
driven, final value exposed to assistive technology as plain text.
Discipline rows: buttons with aria-expanded controlling regions.
Videos: muted, loop, playsInline, poster placeholder, preload none
except the hero, pause when off-screen. Canvas backdrop: device pixel
ratio aware, paused under reduced motion. Keep the monochrome discipline:
acid accents only on status dots, one diagram highlight per panel, and
hover states.

## Verify

At 1920 and 390 widths confirm no horizontal overflow and page heights
in the ranges above. Reload and watch the loading percentage complete
and lift. Scroll to the coordinates strip: digits roll for about 900ms
with a spring settle, symbols about 450ms. Change hero option sets and
confirm the frame resizes over 300ms cubic-bezier(0.4, 0, 0.2, 1).
Scroll: the right rail fades in over 300ms on desktop and never appears
on mobile. Expand each discipline row: five sub-services, the repeated
learn-more link, and the scrolling marquee strip appear; collapse
returns cleanly. Confirm all ten placeholder videos are muted loops
with posters and none autoplay with sound. Enable reduced motion:
transitions collapse, digits show final values, marquees stop, videos
show posters. Search the built page for real client names, real cities,
award bodies, currency symbols or codes, and non-example email domains;
all must be absent.
