---
title: Maren Vale — Design Engineer Portfolio
sourceUrl: https://creativeatishay.in
siteType: Portfolio
author: tole
tags: portfolio, design-engineer, dual-mode, playful, one-page
---

# Maren Vale — Design Engineer Portfolio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page personal portfolio for a fictional design engineer. The defining
idea is a two-personality page: a quiet, text-first "Minimal" reading mode and
a whimsical, illustrated "Creative" mode, switchable from a small pill toggle
fixed at the top of the page. Both modes present the same person and the same
body of work; only the presentation changes. Build it as one self-contained
page with no backend, no accounts, and no real external services.

## Goal

Recreate the feeling of a portfolio that is simultaneously a tidy document and
a small animated diorama. A visitor should be able to read the whole career
story as clean lists in Minimal mode, then flip one switch and see the same
story retold with folders, mascots, drifting birds, a banner-towing plane, and
playful micro-interactions — without losing their place or waiting for a page
reload. Every name, project, metric, and line of copy below is fictional and
must be used as written; do not substitute real people, real products, or real
statistics.

## Rules

- One page, two modes. The mode toggle is the primary control and must work
  instantly, in place, with no navigation.
- All copy, names, projects, and numbers are fictional placeholders. Contact
  links use `.example` addresses only, for example `hello@marenvale.example`.
- Media are labelled placeholder boxes (for example "Placeholder: portrait
  illustration, seated figure with laptop"), never hot-linked images.
- No cookie banner, consent dialog, newsletter modal, chat widget, or
  promotional popup anywhere in the build.
- Motion is purposeful and measured; use only the durations in §8A. Respect
  `prefers-reduced-motion` by disabling ambient loops and entrance staggers.
- Support a light theme and a dark theme; a saved preference may be applied
  before first paint so the page never flashes the wrong theme.
- Everything must remain usable with a keyboard: the toggle, folder buttons,
  and list rows are real buttons/links with visible focus states.

# Replica Specification

## §1 Palette and type

Measured palette (use these values and no others as literal colours; derive
tints and shades from them with opacity or colour mixing):

- Paper white `#fff` — page background in light theme, card surfaces.
- Ink `#111` — primary text in light theme.
- Signal blue `#0d99ff` — links, active toggle state, small accents.
- Deep accent blue `#3b5bff` — primary accent, hover underlines, highlights.
- Hairline grey `#eaeaea` — dividers, list row borders, folder edges.
- Muted grey `#94949d` — secondary text, metadata, timestamps.
- Near-black `#0e0e12` — dark-theme page background.

Dark theme inverts the relationship: near-black background, paper-white text,
the same two blues for accents, hairlines as translucent white. Folder and
mascot illustrations may use soft derived tints of the blues and greys plus
warm paper tones described in words only (pale cream, dusty rose, sage) —
describe those in words, do not add new literal colour values.

Typography is a three-voice system, described by character rather than by
proprietary name:

- Body voice: a friendly humanist grotesque sans, regular weight for prose,
  medium for row titles, tight-ish line height, used for almost everything.
- Display voice: a characterful, slightly quirky grotesque with uneven,
  hand-tuned letterforms, used sparingly for the big name, section titles in
  Creative mode, and folder labels.
- Metric voice: a clean monospace for numbers, dates, star counts, the footer
  clock, and small uppercase eyebrow labels with wide letter spacing.

Type scale: the name in the hero is the largest element on the page (roughly
three to four times body size on desktop, scaling down fluidly); section
headings sit at about one-and-a-half times body size; list rows are body size
with muted metadata at roughly seven-eighths size. Body copy measure stays
narrow — a single centred column roughly 640–720px wide in Minimal mode — so
the page reads like a well-set document, not a dashboard.

## Header and mode toggle

A slim header sits at the top of the column. On the left, a small round
avatar placeholder and the name "Maren Vale" with the role "Design Engineer"
in muted text. Centred or right-aligned is the mode toggle: a pill-shaped
segmented control with two options, "Minimal" and "Creative". The active
option is filled (ink on light theme, paper on dark) with contrasting text;
the inactive option is transparent with muted text. A small status line near
the header reads "2026 · open to work" with a gently pulsing availability dot.
The header participates in the entrance stagger (see §8A) and otherwise stays
quiet — no shrinking, no shadow on scroll, no mega-menu.

Switching modes cross-fades the page body: the outgoing mode fades and rises
slightly while the incoming mode fades in with a short stagger. The toggle
itself never moves. The choice may be remembered for the next visit.

## Minimal mode — introduction

Minimal mode opens with a short first-person introduction in large, readable
prose, with key phrases emphasised by weight or accent colour rather than by
boxes. Fictional copy in this spirit: "Hi, I'm Maren, an engineer who fell for
design and never stopped. I sketch interfaces, build them with a component
framework, and make it all move. By day I'm a design engineer at Northlight
Studio, with a dozen client sites shipped. Self-taught since 2023, my work has
been featured in a handful of design galleries, and I'm open to design
engineer roles." Inline links inside the prose carry a hairline underline that
deepens to the accent blue on hover. A "Skip to content" link is available for
keyboard users.

## Minimal mode — selected work list

Below the introduction, a "Selected work" heading introduces five project
rows. Each row is a full-width list item separated by hairlines: project name
in medium weight, a one-line description in muted text, and small tag chips
(for example "Design", "Development", "SEO") aligned to the right or beneath.
Fictional rows: "Portfolio Press — turns a résumé into a live portfolio site";
"Swatchbox — copies any site's colours and type as code"; "Prompt Pantry — a
library of copy-paste prompts that actually work"; "Roofline App — quoting
tools for roofing crews"; "Studio Fern — a site for a branding studio". On
hover, a row's title shifts a few pixels right, its underline or arrow
appears, and the background warms very slightly. A closing link reads "Let's
collaborate now →".

## Minimal mode — archive sections

The rest of Minimal mode is a long, calm archive of headed lists, each with
the same row anatomy (title, one-line description, muted meta such as year,
role, or a metric):

- Client works: eight to ten delivered sites and apps, each tagged with the
  engagement type ("Freelance design + dev", "Agency dev + design", and so
  on) and a status word where relevant ("private", "not public").
- Design case studies: four app-design stories, each noting whether a
  prototype exists.
- Creative coding: a dozen recreation studies and motion experiments, tagged
  by technique in generic words ("scroll-driven", "WebGL study", "draggable
  slider").
- Visuals: a horizontally scrolling strip of labelled placeholder thumbnails.
- Open source: two public projects with star counts in the metric voice.
- Activity: a contribution-style grid of small squares with a sweeping reveal,
  plus "Less / More" legend text.
- Contact: a short invitation, an email row with a "Copy" button, and a row
  of text links (code host, professional network, design community, social).

Each archive section ends with a quiet "View all" text button. Rows reveal
with the shared entrance stagger as they enter the viewport; nothing slides
in from off-screen edges.

## Creative mode — hero scene

Creative mode replaces the document column with a wide, illustrated scene.
The name appears in the display voice at large size, with the role and the
"open to work" status nearby, over a soft sky-like backdrop built from
layered placeholder shapes: rounded clouds that can be poked (they squash and
recover), a small sun that nudges when clicked, distant hills, and a meadow
band at the bottom. Ambient life runs continuously and quietly:

- A tiny plane tows a banner across the sky on a long linear crossing,
  bobbing gently, its propeller a two-frame flicker and its banner sagging
  and recovering out of phase with the plane.
- Birds glide across on long loops, wings flapping in stepped two-frame
  cycles, bodies bobbing; a few orbit a point in small circles.
- Butterflies wander on slow eased paths, wings flapping fast and soft.
- On the ground: a dog that wags and occasionally shakes, a frog that blinks
  and puffs, a hen that pecks and lifts, a sunflower that sways, and a small
  coder figure at a desk, tapping keys with steam rising from a mug.

All mascots are simple flat placeholder illustrations (labelled boxes with
simple shapes are acceptable); the motion, not detailed artwork, carries the
scene. Clicking clouds and the sun is the only direct manipulation here.

## Creative mode — selected work and folders

Below the hero, Creative mode shows "Selected work" as a row or stack of
larger cards with placeholder cover art, title, one-line description, and a
metric badge (for example "6,500+ users" — fictional). Then comes the
signature element: a set of seven folders, like desktop file folders, labelled
"Case studies", "Products", "Client works", "Full-stack projects", "Creative
coding", "Achievements", and "Open source". Folders sit in a loose grid with
slightly varied tints (described in words: cream, blush, sky, sage). Hovering
a folder lifts its front flap a few degrees and raises the folder slightly;
clicking opens that category as a panel below (or replaces the folder area)
listing its projects in the same row anatomy as Minimal mode, headed by a
"← All work" back button. Only one category is open at a time. Folder panels
animate in with a rising fade; rows inside stagger briefly.

Category contents mirror the archive: products are shipped tools with visitor
or download metrics; full-stack projects note accounts, payments, or data
features; achievements is a "receipts" list — big metric first, then a line
of explanation, followed by a grid of labelled screenshot placeholders;
open source lists public projects with star counts.

## Contact conversation and footer

The page closes, in both modes, with a playful contact block styled as a
short chat exchange: alternating message bubbles between a visitor ("your
portfolio is so clean — what's your story?") and Maren ("thanks! I'm a
developer who loves to design, so I do both…"), ending with the email address
`hello@marenvale.example`, a Copy button (with a brief "Copied" confirmation
state), and text links to fictional profiles on `.example` addresses. The
footer carries the name and role, a one-line summary of the practice, a live
clock in the metric voice (hours, minutes, seconds, AM/PM, and a fictional
city label), and the closing line "Creativity is the actual skill. Tech is
just the tool." A small pulsing dot marks the clock as live.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals; anything not observed is marked "not recorded". No
duration below is invented.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Header, intro, section blocks | Fade in while rising 8px, staggered | 420ms each | cubic-bezier(0.22, 1, 0.36, 1), fill both; delays step by about 50ms per block |
| Page load (compact variant) | Small blocks | Same rise-and-fade, quicker | 260ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Mode switch to Creative | Creative container | Fade/rise in | 400ms | cubic-bezier(0.22, 1, 0.36, 1), fill both |
| Mode switch | Hero blurb | Fade in | 600ms, 100ms delay | ease, fill forwards |
| Folder grid appears | Each folder | Rise and fade in, staggered | 550ms | cubic-bezier(0.22, 1, 0.36, 1), backwards fill |
| Category panel opens | Panel / bubble | Scale-fade pop | 450ms | cubic-bezier(0.22, 1, 0.36, 1), forwards |
| Paper / card reveal | Card sheet | Slide-fade out of folder | 500ms | cubic-bezier(0.22, 1, 0.36, 1), backwards |
| Hover | List rows, links, chips | Colour, underline, background, shadow shifts | 120–200ms | ease; transform shifts 160–220ms, some with cubic-bezier(0.34, 1.3, 0.64, 1) overshoot |
| Hover | Folder flap / card | Lift and tilt | 450–550ms | cubic-bezier(0.5, 0, 0.2, 1) or cubic-bezier(0.22, 1, 0.36, 1) |
| Hover | Large imagery | Slow scale settle | 900ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Ambient | Availability / live dot | Pulse | 2000ms, 4 iterations on load | ease-out |
| Ambient | Footer clock separator | Soft pulse | 1000ms | infinite |
| Ambient | Banner plane crossing | Linear traverse of the sky | 38000ms desktop / 16000ms mobile, 600ms delay, 3 iterations | linear, backwards fill |
| Ambient | Plane bob and banner sag | Vertical bob, sag out of phase | 3200ms | ease-in-out, infinite; sag delay −1100ms |
| Ambient | Propeller / rotor | Two-frame flicker / spin | 90ms / 260ms | steps(1) / linear, infinite |
| Ambient | Bird wings / body | Stepped flap, gentle bob | 280ms / 1100ms | steps(2) / ease-in-out, infinite |
| Ambient | Bird glide / orbit | Long crossing / small circles | 19875ms desktop, 6750ms mobile / 1800ms | linear, infinite |
| Ambient | Butterfly wings / body / path | Fast flap, bob, wandering flight | 160ms alternate / 900ms / 11000ms | ease-in-out, infinite |
| Ambient | Wide-wing birds | Flap, bob, three drift paths | 150–180ms alternate / 800ms / 6500–7500ms | ease-in-out, infinite, negative delays phase the paths |
| Ambient | Sunflower sway / nod | Sway then nod | 4500ms, 8 iterations / 1000ms | ease-in-out |
| Ambient | Dog wag / shake | Tail wag, occasional shake | 450ms alternate / 5000ms | ease-in-out, infinite |
| Ambient | Frog blink / puff | Blink, throat puff | 4400ms / 2600ms | ease-in-out, infinite |
| Ambient | Hen peck / lift / wing | Peck cycle with wing flicker | 2500–2600ms / 260ms | ease-in-out / steps(1), infinite |
| Ambient | Coder figure | Key tapping, body bob, mug steam, ping ring | 240ms steps(1) / 1400ms / 1600ms / 1500ms with 600ms delay | infinite |
| Ambient | Rain streaks in scene | Falling streaks | 1150ms cycle | infinite, phase-offset per streak |
| Click | Cloud | Squash and recover ("poke") | 550ms | single play |
| Click | Sun | Nudge | 1100ms, 2 iterations | single play |
| Scroll | Section rows | Entrance stagger on entry | 420ms | as page-load stagger |
| Scroll | Page scrolling itself | Smoothed inertial scroll | not recorded | easing/duration not measured; keep native-feeling |
| Copy button | Email row | Label swaps to confirmation | not recorded | keep under 200ms perceived |

Loader/spinner shimmer, if any internal loading state exists, is an artifact
and must not be replicated as a visible feature. There is no cookie or
consent motion of any kind.

## Responsive

The layout was verified at a desktop viewport (1440×900) and a mobile
viewport (390×844); intermediate widths are interpolated from the stylesheet
breakpoints rather than directly observed, so treat tablet behaviour as
inferred, not verified. Known breakpoints cluster around 600px, 900px, and
1100px, with extra room added beyond 1700px and 2300px.

- Desktop: Minimal mode is a centred narrow column; Creative mode spreads the
  hero scene and folder grid across a wider measure. Page height is roughly
  five viewport heights in Minimal reading flow.
- Mobile: the column becomes full-width with comfortable side padding; the
  mode toggle stays reachable at the top; folder grid collapses to fewer
  columns; hero mascots scale down and some ambient elements may be hidden
  to protect performance; list rows stack title, description, and meta
  vertically. Page height grows to roughly six viewport heights.
- Touch: hover lifts become tap states; folder opening and cloud poking work
  by tap. No interaction may depend on hover alone.
- Reduced motion and dark theme apply at every width.

## What does not exist

- No navigation menu, sidebar, or multi-page routing — one page, two modes.
- No blog, comment system, search, filters, or sorting controls.
- No pricing, checkout, booking calendar, or contact form; contact is an
  email address with a copy button plus profile links.
- No cookie banner, consent manager, newsletter capture, or popup of any
  kind.
- No real photography, real logos, real client names, or real metrics; every
  visual is a labelled placeholder and every number is fictional.
- No loading screen or branded preloader; content is present immediately and
  simply staggers in.

## Build

Build a single-page site with semantic landmarks (header, main, sections,
footer), a mode state toggled by the segmented control, and category state
for the folder panels. Keep Minimal and Creative as two render trees sharing
the same fictional data model (projects, categories, metrics) so content
never drifts between modes. Implement entrance staggers with CSS animations
using the §8A values, ambient mascots as lightweight inline SVG or CSS shapes
with transform/opacity animation only, and the activity grid as plain divs.
Theme via CSS custom properties using only the §1 palette; persist theme and
mode choices locally and apply them before first paint. The footer clock
updates once per second. The copy button uses the clipboard API with a
fallback that selects the address text. No external fonts by proprietary
name — use system stacks matching the three described voices, or any openly
licensed equivalents with the same character.

## Verify

- Toggle switches modes instantly both ways, preserves scroll position
  sensibly, and the active pill state is always obvious.
- All seven folders open, close via "← All work", and only one panel is open
  at a time; keyboard focus is visible on toggle, folders, rows, and links.
- Entrance stagger runs once per block at 420ms with roughly 50ms steps;
  ambient loops match §8A durations; reduced-motion disables loops and
  staggers.
- Only the seven §1 literal colours appear in the stylesheet; all other
  colour is derived or described in words.
- Every name, project, metric, and address is fictional; all links use
  `.example`; media are labelled placeholders.
- Layout holds at 1440×900 and 390×844 with no horizontal scroll, no overlap
  in the hero scene, and the clock ticking once per second.
- No cookie banner, popup, or loading screen appears at any point.
