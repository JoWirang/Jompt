---
title: Selin Ardu — Art Director and Photographer Portfolio
sourceUrl: https://jozue.fr
siteType: Portfolio
author: tole
tags: portfolio, art-direction, photography, motion, filterable-works
---

# Selin Ardu — Art Director and Photographer Portfolio

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page freelance portfolio for a fictional multidisciplinary creative.
You care about typographic scale, choreographed entrances, and a strict
motion-token system: every animation on the page draws its duration and
easing from one shared set of tokens, never from ad-hoc values.

## Goal

Build one long scrolling homepage for "Selin Ardu", a fictional art director
and photographer based in Porto, with: an animated intro signature, a giant
rotating hero title, a discipline marquee with live counts, a filterable
grid of 18 selected works driven by a floating filter island, a dark
contact panel, an awards archive, a personal about section, a partners
row, and a footer. Work cards link out to individual project pages
(placeholder routes are fine). The page must feel like a printed poster that
happens to move: huge lowercase grotesque type, near-black ink on white,
one loud signal red, and motion that is fast, staggered, and physical.

## Rules

- All copy, names, clients, awards, and contact details are fictional and
  written for this build. Do not reuse any real person's name, studio,
  client list, or biography.
- Use only the seven measured colours in §1. Do not invent additional hex
  values; derive tints with opacity on those colours if needed.
- Every duration and easing comes from the token table in §8A. If a motion
  is not listed there, it does not animate.
- Media are labelled placeholder boxes (e.g. "[Placeholder: campaign key
  visual, 4:3]") with the aspect ratios given per section. No stock-photo
  URLs, no external image services.
- Emails and links use `.example` domains only, e.g.
  `hello@selinardu.example`, `https://selinardu.example/works/…`.
- No cookie or consent banner anywhere in the build.
- Respect `prefers-reduced-motion` exactly as specified in §8A.
- Interactive elements are real buttons/links with visible focus states;
  the filter island and menu must work by keyboard.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, no others):

- Paper white `#fff` — page background, work-card background, text on dark.
- Ink `#111319` — body text, dark panels, pill backgrounds.
- Signal red `#f73326` — the scroll-hint band, selected filter pills,
  small accents. Used sparingly; it is the only saturated colour.
- Pale stone `#f3f2f0` — alternate section background.
- Hairline grey `#dcdcd9` — dividers, inactive category text, borders.
- Graphite `#2e2f37` — secondary text on light, muted UI chrome.
- Near-black `#050507` — intro signature strokes and deepest overlays.

Type: one neutral grotesque sans-serif family in two weights only,
regular (400) and bold (700), with a system-sans fallback stack. Display
lines are lowercase, bold, very tight letter-spacing (about -0.01em to
-0.03em) and line-height near 1. The root font size is set so 1rem equals
10px; body text is 1.6rem (16px) with line-height 1.6. Recurring sizes:
small labels 1.1–1.3rem, UI text 1.5–1.7rem, section subheads 2.2–2.3rem,
panel titles 3.5rem rising to 4.2rem on wide screens, and hero display
type that scales fluidly with viewport width up to roughly 17rem on very
wide screens. Numbers (counts, years) use the same family, never a mono
font. Layout gutter is generous: at least 3.8rem, growing to one twelfth
of the viewport width. Corners are either square or fully pill-shaped
(2rem–3rem radius); circles use 50% radius. Nothing uses soft card
shadows — separation comes from colour blocks and hairlines.

## §2 Intro signature overlay

On first load a full-screen intro covers the page: a hand-drawn signature
wordmark (placeholder: an inline SVG scribble spelling the fictional name)
draws itself stroke by stroke in near-black on white, with a small "Skip"
control. The stroke draw-on runs about 1711ms for the longest strokes,
with shorter stroke groups at roughly 1222ms, 778ms, and 566ms; the
loader strokes themselves tick at 917ms. The whole intro is capped: a
fallback dismisses it after 2600ms even if assets stall, and clicking or
tapping anywhere on the intro (or "Skip") dismisses it immediately. Exit
is a panel move: the intro stage slides away over 360ms while the hero
content underneath begins its staggered entrance (see §8A). The intro
never blocks scrolling after dismissal and never reappears during the
session.

## §3 Header and menu

A slim fixed header sits over the hero: three text nav buttons — About,
Works, Contact — spread across the width, plus a three-bar menu toggle at
the right edge. Nav buttons smooth-scroll to their sections. The toggle
bars morph into a close icon (transform transitions at the 380ms base
token). Opening the menu reveals a full-screen overlay panel that slides
in over 720ms with the move easing; inside are oversized lowercase links
(About. Works. Contact. — each with a full stop), a language switcher
(English. / Português.), and the contact email. Menu links use the
per-character roll hover described in §8A. The header inverts its ink
colour when it passes over dark sections.

## §4 Hero

The hero fills the first viewport. Top-left, a greeting line: "Hi, I am
Selin." Below it, the giant title cycles through three stacked variants,
each two lines, lowercase, bold, filling the content width:

1. "art director / + photographer"
2. "creative / + director"
3. "product / + brand designer"

Only one variant is visible at a time; they cross-fade and slide
vertically in a loop (cycle token 420ms per swap, outgoing line rises,
incoming line rises from below). Under the title, a short paragraph:
"Porto-based multidisciplinary art director and maker. Fifteen-plus years
shaping visual stories across digital and advertising. I chase strong
ideas and honest moments, in stills and in film. Generative tools are my
interns, not my authors." Then a contact block: fictional studio address
line, a fictional phone number, and `hello@selinardu.example`. A pill
button "Explore my work" (ink background, white text, fully rounded)
scrolls to the works section; it gently breathes (scale to 1.04 over
2600ms, looping) until first interaction. A very large, faint single
letterform watermark sits behind the hero at about 10% opacity.

Entrance choreography: nav items stagger in at 70ms steps; the greeting
starts at 140ms with 90ms steps; title characters rise one by one from
240ms, 18ms per character, capped at 460ms of total stagger; body text
follows from 780ms at 100ms steps; the address block at 960ms; the
explore pill at 1080ms. Each element moves on the 720ms move token for
titles and the 380ms base token for text, entering easing throughout.

At the very bottom of the hero, a signal-red hint band (55px tall) peeks
in as an 8px line, then grows to full height with a centred label and a
bouncing chevron (1800ms loop, 4px travel). The band breathes twice
before settling, nudges its label word every 6000ms, and acts as a
scroll button to the next section. On hover it grows by a further 8px.

## §5 What I do — marquee, counts, and filter island

A section headed by the sentence "As a multidisciplinary creative, I do"
followed by a horizontally scrolling marquee of six disciplines — Graphic
design, Copywriting, Photography, Filmmaking, Art Direction, Product
design — looping seamlessly (translate to -50%, linear, 24s per loop).
Beneath, two count columns: each discipline with the number of selected
works under it (e.g. Graphic design 6, Copywriting 4, Photography 9,
Filmmaking 4, Art Direction 8, Product design 2), and project types with
counts (Campaigns 5, Websites 3, Branding 3, Social Media 4). These rows
are the filter controls: choosing a discipline or a type filters the
works grid in §6, and an "all" reset sits above them with the sentence
"all, for different types of projects, like …" completing the thought.

While scrolling through the works, a floating filter island docks at the
bottom centre of the viewport: a dark ink pill bar (about 5.2rem tall on
mobile, 5.6rem on desktop, radius half its height) showing the active
filter word cycling in a slot-machine roll, the result count, and an
expandable panel listing all disciplines and types as selectable pills.
Selected pills fill signal red; unselected pills are outlined. The island
slides and resizes on the 720ms move token; its panel height animates on
the same token. Filter changes animate the grid: leaving cards fade and
drop on the 160ms micro token, entering cards rise and fade on the 380ms
base token with 60ms stagger steps.

## §6 Selected works

Heading block: a huge count "18" beside "selected works", set at display
size. The grid holds 18 fictional projects. Each work is a full-width row
on mobile and a large tile on desktop (card height about 22.6rem at the
base size, growing with the layout), white background, containing: a
media placeholder box (labelled, e.g. "[Placeholder: product film still,
16:9]"), the project title in bold lowercase, and its category tags as
small pill labels. Invent 18 plausible fictional projects across the six
disciplines — a sneaker launch film, a bakery identity, a streaming
series key art, a rail-tourism campaign, a cookware brand, a museum
exhibition site, and so on — each tagged with two or three categories and
one project type, so the counts in §5 add up. On hover (pointer devices
only), the media image drifts toward the cursor with a slight scale
(magnet effect, 600ms token) and category pills invert; the whole card is
one link to `https://selinardu.example/works/<slug>/`. Initially only a
subset shows; a "load more?" text button reveals the rest with the same
staggered entrance. Filtering by discipline or type re-flows the grid
without a page reload and updates the island count.

## §7 Let's talk panel

A full-width dark ink panel, about 53rem tall, centred content: small
line "Got a project?", then "let's talk" at display size in white, then
"I'm available for freelance work, in-house or remote" and a red pill
button "Get in touch" linking to `mailto:hello@selinardu.example`. The
headline characters roll on hover like the menu links. The panel reveals
with the soft reveal (900ms, 32px rise) when scrolled into view.

## §8 Awards and archives

Heading "Awards & Archives". A list of ten archive entries; each row has
the project name, its disciplines, the honour in plain words, and a
client/agency credit line, all fictional. Example shape: "Paper Boats —
Art Direction, Photography — 1 special kudos, international design
awards — client Harbor Books / agency Studio North". Vary the honours
(best interface, best experience, site of the day, two web awards, and so
on) without naming real award bodies. Rows are links (`.example` URLs);
on hover the row shifts 6px and an underline sweeps in over 380ms.
Entries reveal with 60ms stagger as they enter the viewport.

## §9 Few words about me

Heading "Few words / about me", then the discipline marquee again (same
24s loop, opposite visual weight — outline or grey text is acceptable if
it stays within the palette). Below, a first-person biography in short
paragraphs, fictional but specific: drawing since childhood, classmates
paying for artwork, a disposable camera and a wall of prints, graffiti
before it was called street art, growing up in a working suburb where hip
hop was the culture, studying interactive media when Flash was new, later
mastering studio flash lighting, then running a small digital studio for
fifteen years for music, film, platform, luxury, lifestyle, start-up, and
food-and-drink clients. Close with a candid day-rate note ("tell me your
budget and I'll tell you if I fit"), the availability line repeated, and
a "Get in touch" pill. A portrait placeholder box sits beside the text on
desktop, above it on mobile. Paragraphs reveal on scroll (480ms, 24px
rise, staggered).

## §10 Partners in crime

Heading "Partners in crime". Five partner rows or tiles, each about 25rem
tall on desktop: a logo placeholder box, a fictional name, and a role —
Creative collective, Front-end Developer, Art Director / 3D Designer, Art
Director / Motion Designer, Graphic Designer. Each links to a
`.example` site. Hover lifts the role label and inverts the tile to ink
with white text on the 380ms base token.

## §11 Footer

Footer repeats the essentials at large size: social links (instagram.
bluesky. linkedin. — each with a full stop, `.example` URLs), the phone
number, and `hello@selinardu.example` set big enough to tap. A final
oversized signature wordmark placeholder closes the page. Social links
use the underline sweep (380ms, 1px) on hover and focus.

## §12 Project detail pages (linked, minimal)

Each work card links to its own project page. Only the shell is
specified: a hero media placeholder, title, category pills, two or three
paragraphs of fictional case copy, a gallery of placeholder boxes with a
lightbox (see §8A), and a next-project link. Page transitions use the
sliding panel (720ms move token) with the destination title fading in at
40% of the panel travel. Do not build a CMS, search, or comments.

## §8A Motion Table

One token system drives everything. Durations: micro 160ms, base 380ms,
move 720ms, cinematic 1400ms; stagger step 60ms. Easings: enter
`cubic-bezier(0.22, 0.61, 0.36, 1)`, exit `cubic-bezier(0.4, 0, 1, 1)`,
move `cubic-bezier(0.4, 0, 0.2, 1)`, emphasis/roll
`cubic-bezier(0.2, 0.8, 0.2, 1)`, sweep
`linear(0, 0.02 5%, 0.69 80%, 0.93 92%, 1)` for the hint band enclosure.
Rendered behaviour was verified at desktop (1440×900) and mobile
(390×844); the timings below are the rendered values, and anything not
observed is marked "not recorded" rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Load | Intro signature strokes | SVG stroke draw-on, longest strokes | 1711ms | linear |
| Load | Intro signature, shorter stroke groups | Stroke draw-on | 1222ms / 778ms / 566ms | linear |
| Load | Intro loader strokes | Draw tick | 917ms | linear |
| Load / click / 2600ms cap | Intro overlay | Panel slides away | 360ms | move |
| Load | Header nav items | Fade + rise, 70ms stagger from 0ms | 380ms | enter |
| Load | Hero greeting | Fade + rise, from 140ms, 90ms steps | 380ms | enter |
| Load | Hero title characters | Rise from mask, from 240ms, 18ms/char, 460ms cap | 720ms | enter |
| Load | Hero title variant swap | Outgoing rises/fades, incoming rises | 420ms | enter / exit |
| Load | Hero paragraph lines | Fade + rise, from 780ms, 100ms steps | 380ms | enter |
| Load | Address block / explore pill | Fade + rise, from 960ms / 1080ms | 380ms | enter |
| Idle loop | Explore pill | Breathing scale to 1.04 | 2600ms | move |
| Load, then idle | Red hint band | Line (8px) rises, encloses to 55px, breathes twice, settles | 720ms rise, 2200ms enclose, 1800ms breath | enter / sweep / move |
| Idle loop | Hint chevron | Bounce, 4px travel | 1800ms | move |
| Idle loop | Hint label word | Nudge roll, 2480ms initial delay | 6000ms | exit then enter |
| Scroll into view | Reveal blocks (default) | Fade + 24px rise | 480ms | enter |
| Scroll into view | Soft reveal (dark panel, drawn media) | Fade + 32px rise | 900ms | enter |
| Scroll into view | Reveal from left / right | Fade + 24px horizontal slide | 480ms | enter |
| Hover / focus | Menu, talk, footer links | Per-character roll up, 20ms/char, 200ms cap | 420ms | emphasis |
| Hover / focus | Inline links | Underline sweep, 1px | 380ms | enter |
| Hover (pointer only) | Work card media | Magnet drift toward cursor + slight scale | 600ms | enter |
| Hover | Work card, category pills | Colour inversion, border colour shift | 380ms | enter |
| Click | Filter pill / island word slot | Word rolls, count updates | 420ms | enter / exit |
| Filter change | Works grid | Leaving fade/drop; entering rise, 60ms stagger | 160ms out, 380ms in | exit / enter |
| Click | Filter island expand | Panel height + island resize | 720ms | move |
| Click | Menu toggle | Bars morph to close icon | 380ms | enter |
| Click | Menu overlay / page panel | Slide in from edge; title fades at 40% travel | 720ms panel, 380ms title | move / enter |
| Click | Collapse panels | Height animation | 720ms | move |
| Idle loop | Discipline marquee | Translate to -50%, seamless | 24000ms | linear |
| Typing effect (about) | Caret | Blink, hard steps | 1000ms | steps(2, end) |
| Click media | Lightbox | Backdrop fade, stage scale from 0.96, chrome nudges 10px | 380ms | enter |
| Drag / arrows | Lightbox track | Slide between images | 500ms | move |
| Close | Lightbox | Stage/chrome fade out fast, backdrop slower | 160ms / 380ms | exit |
| Hover | Award rows | 6px shift + underline sweep | 380ms | enter |
| Scroll | Parallax media | Vertical drift tied to scroll | not recorded | not recorded |

Reduced motion: reveals shorten to 200ms with no translation and no
delay; panels to 200ms; word cycling to 150ms with no slide; underline to
120ms; lightbox to 150ms with no scale; marquee, caret, chevron, hint
breathing, character roll, magnet, and parallax are disabled entirely.
Content must be fully visible with JavaScript disabled (reveals default
to shown).

## Responsive

Breakpoints measured in the stylesheet: 374px, 420px, 560px, 600px,
767px (the main mobile/desktop switch, with a max-766px counterpart),
1024px, 1100px, and 1399px, plus hover-capable vs touch variants.
Verified rendered at 1440×900 (page height about 10664px) and 390×844
(about 7582px); tablet behaviour between 767px and 1024px is inferred
from those breakpoints, not separately rendered. On mobile: nav compresses
to the toggle plus centred links, hero title scales fluidly to the
viewport, works stack as full-width rows with a "load more?" reveal, the
filter island shrinks (5.2rem bar, smaller type) and stays docked, awards
and partners stack, and the hint band uses the same 55px height. On
desktop: multi-column works grid, wider gutter (one twelfth of viewport),
panel titles at 4.2rem, hover-only magnet and roll effects enabled.
Touch devices never get hover states stuck on.

## What does not exist

No shop, cart, pricing table, or booking flow. No blog or news section.
No contact form — contact is email and phone only. No newsletter signup.
No search. No client login. No comments or social feed embeds. No cookie
or consent banner. No dark-mode toggle (dark sections are designed, not a
theme). No statistics counters beyond the discipline/type counts. No
video player chrome on the homepage; film work is represented by still
placeholders.

## Build

Single-page static build (semantic HTML, one stylesheet, vanilla JS or a
light framework). Implement the token system as CSS custom properties
(`--dur-micro`, `--dur-base`, `--dur-move`, `--ease-enter`, `--ease-exit`,
`--ease-move`, `--stagger-step`, and the per-component tokens from §8A)
so every component reads from the same source. Split hero and menu titles
into per-character spans with masked overflow for the rise/roll effects.
Use IntersectionObserver for reveals, requestAnimationFrame for the
magnet and parallax, and a small state module for filtering (discipline,
type, visible count) that also drives the island. The intro is an inline
SVG with stroke-dasharray animation and a hard 2600ms dismissal fallback.
All placeholder media are labelled boxes with fixed aspect ratios so
layout never shifts when real assets arrive.

## Verify

- Intro draws, dismisses on click/Skip, and auto-dismisses by 2600ms;
  hero entrance staggers match §4 timings.
- Hero title cycles all three variants; hint band rises, breathes, and
  scrolls to the next section on activation.
- Filtering by each discipline and type updates grid and island count;
  counts in §5 match the 18 projects; "all" resets; "load more?" reveals
  the remainder.
- Menu opens/closes with panel slide and bar morph; keyboard focus is
  visible everywhere and trapped sensibly in menu and lightbox.
- Every animation duration/easing in the build matches §8A tokens; no
  invented timings; reduced-motion and no-JS states show all content.
- Only the seven §1 hex colours appear; all emails/links are `.example`;
  no real names, clients, or award bodies anywhere; no consent banner.
- Layout holds at 390×844 and 1440×900 with no horizontal scroll, and
  reflows cleanly across the 767px and 1100px breakpoints.
