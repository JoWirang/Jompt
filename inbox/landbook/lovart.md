---
title: Prompt Atelier — Your AI Design Agent
sourceUrl: https://www.lovart.ai/
siteType: Tech & SaaS
author: agot
tags: ai-design, agent, prompt-ui, dashboard, creative-tools
---

# Prompt Atelier — Your AI Design Agent

## Role

You are a senior product engineer rebuilding the home screen of an AI design
agent: not a marketing landing page, but the working front door of a tool.
The screen is a calm, warm-white canvas with a slim sidebar, a greeting, one
large prompt box whose placeholder suggestions rotate, and shelves of
starting points below. Your craft is in the micro-motion — placeholder text
that rolls over like a slot machine, a dock that rises, cards that fade up —
and in keeping a dense product surface feeling light. Every duration,
easing and hex value below is a requirement measured from the real
stylesheet, scripts and rendered capture, labelled by source.

## Goal

Build the complete signed-in home screen of Prompt Atelier, a fictional AI
design agent that turns one conversation into finished design work: a logo,
packaging, social content, a video advertisement. The page contains a left
sidebar (new project, home, projects, skills, assets, profile), a top bar
(user guide, contact, what is new, get started), a centred greeting, the
prompt composer with rotating placeholder suggestions and a tools row, a
quick-starts shelf of skill chips, and a featured shelf of example project
cards with labelled placeholder artwork. Loading skeletons, toasts, menus
and a bottom dock are part of the system. One page, fully responsive, with
the motion table in section 8A implemented exactly.

## Rules

- Fictional brand only. The product is Prompt Atelier; the assistant persona
  inside it is called Atti. Every name, count and sentence here is invented
  for the build; do not copy copy or artwork from any real product.
- Counts and prices, where mentioned, are written as amounts in words in
  this document. The built page may show plain numerals for counts; never
  show a currency symbol or code anywhere.
- All artwork is labelled placeholder media: generated-looking poster,
  packaging and social tiles rendered as neutral placeholder blocks with
  honest labels such as "Placeholder poster artwork". Never reproduce a real
  campaign, logo or photograph. Short looping preview clips may be
  represented by labelled placeholder panels; the served page references
  preview clip files in code but contains no video element in its initial
  markup, so do not autoplay anything.
- No font licence is assumed: use the free alternatives in section 1 and
  match the warm, slightly editorial grotesque feel.
- Motion is CSS transitions, CSS keyframe animations and, where the table
  says JS, a small script using the measured easing arrays. A free
  equivalent for every effect is plain CSS plus the Web Animations API; no
  paid library is needed.
- Skeleton pulse is a loading artefact, not a design feature: it was the
  majority of captured animation events and is specified once, honestly, as
  a loading state — do not present it as hero motion.
- Accessibility: the rotating placeholder must not be the only label for the
  composer (give the textarea a real aria-label), rotation pauses on focus
  and under reduced motion, and every chip and card is keyboard reachable
  with a visible focus ring in the highlight blue.

# Replica Specification

## §1 Palette and type

Palette (measured design tokens, reproduced exactly). The default theme is
warm light; a dark theme exists in the token set and is specified at the
end of this section.

- Warm paper #FFFDF7 — page background and floating panels. The warmth is
  the identity; do not cool it to plain white.
- Pure white #FFFFFF — cards, composer surface, glass panels at ninety-five
  and seventy-five percent opacity variants.
- Canvas grey #F5F5F5 — inset wells, thumbnail backgrounds, hover fills.
- Ink #161616 — primary text on light; also the dark theme page background.
- Soft ink #1F1F1F — dark floating panels; secondary headings on light.
- Inverted fill #2C2C2C — primary buttons on light, with hover #4A4A4A and
  active #1A1A1A.
- Tooltip black #1A1A1A.
- Highlight blue #3B82F6 — focus rings, links, selected states; hover and
  active #2563EB, and #2F6FED in the dark theme.
- Reference violet #8B5CF6 — attached-reference chips and mentions, with a
  twelve-percent tint variant for chip backgrounds.
- Signal lime #E1FF67 — sparing badge accent (beta tags, new-feature dots).
- Overlay tints: black at four, six and eight percent for hover, pressed
  and disabled fills on light; white at seven, nine and eleven percent on
  dark.
- Hairline borders: ink at six, twelve and eighteen percent opacity,
  half-pixel to one pixel.
- Brand ramps exist for generated artwork placeholders only: yellow #FFC43A,
  orange #FF963D, blue #3B82F6, purple #8B5CF6 — use them inside placeholder
  tiles, never as interface chrome.

Dark theme tokens: page #161616, floating #1F1F1F, canvas #1A1A1A, inverted
fill white with near-white hover, tooltip pure black, same blue and violet.
Ship light as default; a theme toggle may switch token sets without layout
change.

Type. One grotesque family for interface text (free alternative: Inter,
weights 400, 500, 600), a mono companion for keyboard hints and counts
(free alternative: IBM Plex Mono or ui-monospace), and an editorial display
face reserved for the greeting and featured headings (free alternative: a
high-contrast serif such as Playfair Display at modest sizes, or the same
grotesque tightened — the greeting must feel warm, not corporate). Base
size 14px for interface text, 12px for metadata, 16px for composer input,
greeting around 28px to 32px. Radius language: generous — 12px cards, 16px
composer, fully round chips and icon buttons. Shadows are soft and low:
floating panels use a large blur at low opacity, never hard offsets.

## §2 Sidebar

A slim left rail, warm paper background, hairline right border. Top: the
wordmark "Prompt Atelier" with a small lime #E1FF67 beta badge. A primary
"New Project" button in inverted fill #2C2C2C with white text. Navigation
items with 20px icons and 14px labels: Home (selected, canvas-grey fill),
Projects, Skills, Assets. Lower down: Profile, and a "Delegated tasks"
entry with a count badge. The assistant entry shows a small avatar disc
labelled Atti with a Beta tag. Collapsing the rail to icons only animates
width with the entry-slot timing in section 8A (height and width share the
280ms cubic-bezier(0.32, 0.72, 0, 1) family). On narrow screens the sidebar
becomes a top bar with a menu button; navigation moves into a sheet that
enters with the standard enter animation (150ms ease, fade plus slight
rise).

## §3 Top bar

Right-aligned quiet links: User Guide, Contact Us, What's New (with a lime
dot when unread), and a "Get started" button. The bar is transparent over
the warm paper and gains a hairline bottom border plus a soft fade mask
when the content scrolls beneath it — the stylesheet carries a
scroll-driven fade for this bar; implement it as a scroll listener toggling
a class, with opacity transitioning 200ms ease. Icon buttons get overlay
hover fills (black at four percent) transitioning background-color over
150ms ease-in-out, the interface's default micro-timing.

## §4 Greeting and prompt composer

Centred column, maximum width about 760px. Greeting heading: "Welcome to
Prompt Atelier, version two" in the display face, entering with the hero
fade (opacity 0 to 1). Under it, the composer: a white rounded-16px panel
with hairline border and soft shadow, containing a textarea whose rotating
placeholder cycles through suggestions in the form "Ask Atti to create a
warm cafe-style menu poster", "Ask Atti to design a beautiful wedding
poster", and further fictional prompts you write in the same voice (a
skincare label, a festival line-up poster, a coffee bag, a social carousel).
A small "Tab" keyboard hint in mono sits at the placeholder's end, telling
the user Tab accepts the suggestion. This rotation is the screen's
signature motion and was captured live: the outgoing line transitions
transform and opacity over 220ms with cubic-bezier(0.4, 0, 1, 1), and the
incoming line transitions transform and opacity over 280ms with
cubic-bezier(0, 0, 0.2, 1) after a 60ms delay — a quick accelerating exit,
a breath, then a decelerating settle. Lines are stacked in one grid cell so
the box never changes height. Cycle roughly every three seconds; pause on
focus, on hover, and under reduced motion. Below the textarea, a tools row:
Tools, Explore, My Assets, Clipper, and Moodboard Import as pill buttons
with icons; on the right, an attach button and a round send button in
inverted fill that enables only when text exists. Focusing the composer
deepens its shadow and shows the blue #3B82F6 focus ring; the panel's
height changes (when a reference chip row appears) animate with the
entry-slot shell timing: height 280ms cubic-bezier(0.32, 0.72, 0, 1), while
the revealed row fades and rises over 240ms cubic-bezier(0.23, 1, 0.32, 1)
with a blur filter clearing, and collapses faster at 160ms with the same
easing. Reference chips use the violet #8B5CF6 tint.

## §5 Quick starts with skills

Section heading "Quick Starts with Skills" in 14px semibold, with a quiet
"View all" link. A wrapping row of skill chips — Logo Suite, Packaging
System, Social Campaign, Menu Poster, Pitch Deck, Product Photography,
Video Advertisement, Brand Guidelines — each a white pill with a small
icon, hairline border, and hover lift. Chips may carry a one-second linear
text shimmer on a "new" chip only; do not shimmer the whole row. Selecting
a chip fills the composer with a starter prompt and focuses it; the fill is
instant, the focus ring animates as in section 4. Chips enter on load with
the fade-in keyframes at 200ms or 300ms ease-out, staggered by DOM order in
small steps you choose between 30ms and 60ms — note honestly in code
comments that this stagger is inferred, since no stagger literal was found
in the measured scripts.

## §6 Featured shelf

Heading "Featured by Prompt Atelier". A responsive grid of example project
cards: labelled placeholder artwork (poster, packaging, social tiles, a
short-clip panel) in the brand-ramp colours, a title, and metadata such as
the skill used and a remix count written as a plain numeral. Cards enter
with the campaign-card keyframes — opacity 0 and translateY(14px) to
resting — over 380ms cubic-bezier(0.22, 1, 0.36, 1), forwards, staggered by
column. Hover raises the card shadow and scales the artwork image from 1
to about 1.03 over 300ms ease-out; a glare/shadow overlay pair fades
opacity over 300ms for a subtle sheen. One featured card may carry a slow
six-second linear border glow; exactly one, as an accent. While data loads,
cards are replaced by skeleton blocks pulsing opacity over 2000ms
cubic-bezier(0.4, 0, 0.6, 1) infinite — this pulse accounted for one
hundred and four of the one hundred and fifteen captured animation events,
which is precisely why it must read as "loading" and nothing more.

## §7 Dock, menus, toasts and dialogs

A floating bottom dock (quick actions: new, upload, history, settings)
rises on load with the dock keyframes — opacity 0, translateY(48px) scale
0.7 to resting — over 420ms cubic-bezier(0.32, 0.72, 0, 1), both fill mode;
it sinks away over 200ms with the same easing when a dialog opens, and a
150ms ease-out fade reveals the hero variant. Menus, popovers and selects
use the enter/exit keyframe pair: enter 150ms ease (fade, slight rise,
scale from the trigger origin), exit 150ms ease; accordions and
collapsibles open and close over 300ms ease-out (200ms in the utility
variant). Toasts stack bottom-right: transform, opacity, height and shadow
transition over 400ms, shadow over 200ms; a dismissed toast behind the
front one settles over 500ms transform and 200ms opacity; swipe-out uses
the directional keyframes at the same family of timings. A caret blink for
the composer runs 1000ms step-end infinite. A shake keyframe (300ms) marks
invalid submission. Scrollbars are custom, thin, fading opacity and
visibility over 150ms to 200ms — captured live but classed as chrome, not
content motion.

## §8A Motion Table

Sources: CDP (rendered animation events captured from the live page), CSS
(measured stylesheet), JS (measured script literals). CDP outranks CSS,
which outranks JS. Capture honesty: one domcontentloaded capture with
mouse-move, hover, tab and scroll interaction recorded one hundred and
fifteen animation events; one hundred and four were skeleton pulse, three
were custom-scrollbar chrome, and eight were the genuine rotating
placeholder transitions in rows 1–2. That thin genuine count is stated
plainly rather than padded: the rest of this table is CSS- and JS-measured
from the served bundles (about four hundred and forty-eight kilobytes of
CSS and five megabytes of script were inspected). No live browser
observation was available to the author; untriggered states are labelled by
their measured source.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------------------------|--------|--------|
| 1 | Timer, about every 3s | Placeholder line exit, transform + opacity | resting, opaque → shifted, transparent | 220ms / 0ms / — | cubic-bezier(0.4, 0, 1, 1) | CDP |
| 2 | Timer, same cycle | Placeholder line enter, transform + opacity | shifted, transparent → resting, opaque | 280ms / 60ms / — | cubic-bezier(0, 0, 0.2, 1) | CDP |
| 3 | Load (loading state) | Skeleton blocks, opacity pulse | full → dim → full, infinite | 2000ms / 0ms / — | cubic-bezier(0.4, 0, 0.6, 1) | CDP |
| 4 | Scroll | Custom scrollbar, opacity + visibility | hidden → shown | 200ms / 0ms / — | ease | CDP |
| 5 | Load | Greeting, opacity (hero fade-in) | 0 → 1 | 300ms / 0ms / — | ease-out | CSS |
| 6 | Load | Composer panel, opacity + translateY (hero chat-in) | 0, 12px → 1, 0 | 360ms / 0ms / — | ease-out | CSS |
| 7 | Load | Featured artwork, opacity + scale + translateY (hero image-in) | 0, scale 1.1, 20px → 1, scale 1, 0 | 360ms / 0ms / — | ease-out | CSS |
| 8 | Load | Heading reveal, clip-path inset (hero clip-in) | inset(-100% 100% -100% 0) → inset(-100% 0 -100% 0) | 300ms / 0ms / — | ease-out | CSS |
| 9 | Load | Rule under heading, scaleX (hero scale-x-in) | 0 → 1 | 300ms / 0ms / — | ease-out | CSS |
| 10 | Load | Bottom dock, opacity + translateY + scale (dock rise) | 0, 48px, 0.7 → 1, 0, 1 | 420ms / 0ms / — | cubic-bezier(0.32, 0.72, 0, 1), both | CSS |
| 11 | Dialog open | Bottom dock sink, opacity + transform | resting → lowered, transparent | 200ms / 0ms / — | cubic-bezier(0.32, 0.72, 0, 1), forwards | CSS |
| 12 | Load | Dock hero reveal, opacity | 0 → 1 | 150ms / 0ms / — | ease-out, both | CSS |
| 13 | Shelf enter | Featured card, opacity + translateY(14px) | hidden, lowered → resting | 380ms / 0ms / by column | cubic-bezier(0.22, 1, 0.36, 1), forwards | CSS |
| 14 | Shelf enter | Featured fade layer, opacity | 0 → 1 | 300ms / 0ms / — | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 15 | Badge pop | Ring badge, scale | small → resting with overshoot feel | 300ms / 0ms / — | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 16 | Idle accent | Featured border glow | gradient sweep, infinite | 6000ms / 0ms / — | linear | CSS |
| 17 | Chip highlight | New-chip text shimmer | sweep across text, infinite | 1000ms / 0ms / — | linear | CSS |
| 18 | Tool run | Tool label shimmer | sweep, forwards | 800ms / 0ms / — | ease-out | CSS |
| 19 | Composer expand | Composer shell, height | collapsed → expanded | 280ms / 0ms / — | cubic-bezier(0.32, 0.72, 0, 1) | CSS |
| 20 | Reference added | Reveal row, opacity + transform + filter blur | hidden, blurred → shown, sharp | 240ms / 0ms / — | cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| 21 | Reference removed | Reveal row, opacity | shown → hidden | 160ms / 0ms / — | cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| 22 | Menu open | Menu/popover enter, opacity + transform | hidden, offset → shown | 150ms / 0ms / — | ease | CSS |
| 23 | Menu close | Menu/popover exit, opacity + transform | shown → hidden | 150ms / 0ms / — | ease | CSS |
| 24 | Accordion toggle | Accordion height (down/up keyframes) | closed → open and reverse | 300ms / 0ms / — | ease-out | CSS |
| 25 | Collapsible toggle | Collapsible height | closed → open | 200ms / 0ms / — | ease-out | CSS |
| 26 | Toast arrive | Toast transform + opacity + height | off-stack → in-stack | 400ms / 0ms / — | not stated (default) | CSS |
| 27 | Toast dismiss | Rear toast transform; opacity | stacked → settled; shown → hidden | 500ms; 200ms / 0ms / — | not stated | CSS |
| 28 | Card hover | Card sheen overlays (shadow, glare, edge), opacity | 0 → 1 | 300ms / 0ms / — | not stated | CSS |
| 29 | Link hover | Article link colour | ink → blue | 150ms / 0ms / — | ease-in-out | CSS |
| 30 | Invalid submit | Composer shake | resting → offset oscillation → resting | 300ms / 0ms / — | not stated | CSS |
| 31 | Composer focus | Caret blink | opaque → transparent, step-end, infinite | 1000ms / 0ms / — | step-end | CSS |
| 32 | Spinner | Loading spinner rotate | 0deg → 360deg, infinite | 1000ms / 0ms / — | linear | CSS |
| 33 | Scripted panels | Script easing arrays for panel motion | various | 180ms, 300ms, 600ms literals / — / — | cubic-bezier(0.4, 0, 0.1, 1); cubic-bezier(0.25, 0.1, 0.35, 1); cubic-bezier(0.58, 0, 0, 1); cubic-bezier(0.2, 0, 0, 1); cubic-bezier(0.33, 0.68, 0, 1) | JS |

Census behind the table: thirty-six transition declarations and fifty
animation declarations were measured in the served CSS, with forty-five
named keyframe sets including the hero family (fade, chat, image, clip,
scale-x, tool-label), the dock pair, the campaign family and the standard
enter/exit, accordion and collapsible sets. Autofill background transitions
of five thousand seconds exist in the bundle and are a browser-quirk
workaround, excluded from motion. Script literals show a motion library's
easing arrays (row 33) and duration values clustering at 180ms, 300ms and
600ms; no stagger literal was found, so any stagger in the build is an
inference and must be labelled as such in code. Reduced motion: placeholder
rotation stops on the first suggestion, dock and cards appear without
travel, shimmer and glow stop, skeleton pulse becomes a static tint.

## Responsive

The layout is an app shell: sidebar plus scrolling content column. Above
about 1100px the sidebar is fully labelled and the featured grid runs three
to four columns. Between 768px and 1100px the sidebar collapses to icons,
the composer column keeps its 760px cap with 24px gutters, and the featured
grid runs two to three columns. Below 768px the sidebar becomes a top bar
with a menu sheet, the greeting drops to about 24px, tool pills scroll
horizontally in one row, quick-start chips wrap, and the featured grid runs
one to two columns. Captured mobile evidence: at a 390 by 844 viewport
there is no horizontal overflow and no h1 element exists in the initial
markup (the greeting is a lower heading level), so match that semantics —
the product name in the sidebar is the brand, the greeting is an h2. The
composer must remain fully usable with the on-screen keyboard open: keep
the send button visible and let the shelves scroll beneath.

## What does not exist

No marketing hero, no pricing table, no testimonial wall, no footer sitemap
on this screen, no autoplay video element in the initial markup (preview
clips are referenced in code and represented here as labelled placeholder
panels), no parallax, no scroll-jacking, no confetti, no cursor follower,
and no dark-by-default theme — warm light is the default, dark is a token
variant. The skeleton pulse is not a brand animation. Do not invent a
canvas editor on this page; this is the home screen that leads to one.

## Build

Single-page app shell, semantic landmarks (aside for the sidebar, header
for the top bar, main for the column), skip link first. Implement the
placeholder rotation with stacked grid-cell lines and CSS transitions using
the exact 220ms and 280ms timings and 60ms delay from rows 1–2; Tab accepts
the visible suggestion into the textarea. Everything else is CSS keyframes
and transitions from the table, with the JS easing arrays in row 33 used
only if you script panel motion. Placeholder artwork is CSS-drawn tiles in
the brand-ramp colours with honest labels — no external images, no external
requests beyond the free fonts. Theme tokens as CSS custom properties so
the dark variant is a token swap. Keep the composer, chips and cards fully
keyboard operable with the blue focus ring.

## Verify

Check, in order: placeholder lines exit at 220ms cubic-bezier(0.4, 0, 1, 1)
and enter at 280ms cubic-bezier(0, 0, 0.2, 1) after 60ms, pausing on focus
and under reduced motion, and Tab accepts a suggestion; greeting and
composer enter with rows 5–6; dock rises 420ms cubic-bezier(0.32, 0.72, 0,
1) and sinks 200ms when a dialog opens; featured cards enter 380ms
cubic-bezier(0.22, 1, 0.36, 1) from translateY(14px); skeleton pulse is
2000ms and only during loading; menus enter and exit at 150ms; toasts
transition 400ms; the page background is #FFFDF7, primary buttons #2C2C2C,
focus ring #3B82F6, reference chips violet #8B5CF6; at 390px wide there is
no horizontal overflow; and a text search of the built page finds no real
product name, no real campaign copy and no currency symbol.
