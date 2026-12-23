---
title: Velora Creative Studio
sourceUrl: https://www.fillet.com.br/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, draggable-cases, sticky-services, dark-mode
---

# Velora Creative Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page agency homepage as a polished, production-quality website. Build
the experience described below exactly in structure, rhythm, and behaviour,
using only the fictional brand, copy, people, and contact details given here.
Do not fetch, copy, or imitate any real company's assets, logo, photography,
wording, or identity. Every image is a labelled placeholder box that a later
editor can replace.

## Goal

Create the homepage for Velora, a fictional creative studio that combines
strategy, design, film, technology, and growth work under one roof. The page
must feel confident, playful, and editorial: oversized sans-serif headlines,
a near-black and white base that can flip into a dark theme, small pill-shaped
controls, a draggable rail of case cards, a stack of five sticky service
panels, a word-by-word manifesto reveal, a giant coffee invitation, an
endless email marquee in the footer, and a full contact form that can open as
an overlay. A visitor should understand within one screen that this is a
creative partner for ambitious brands, then be pulled downward through work,
services, and a friendly invitation to talk.

## Rules

- One homepage only. Navigation items may point to in-page anchors or to
  placeholder routes labelled Work, Services, and People; do not build those
  secondary pages.
- Use only the fictional copy supplied in this specification. Invent no real
  client names, awards, statistics, addresses, or prices.
- All email addresses use the `.example` suffix, for example
  `hello@velora.example`. All outbound links are `#` placeholders or
  `.example` addresses. Never use a real domain.
- Media is always a labelled placeholder box with a visible caption such as
  "[Placeholder: case cover — harbour rebrand]" plus a simple geometric
  pattern. No external images, no stock photography, no embedded video.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget,
  pricing table, testimonial carousel, blog grid, or search box. None of
  those belong on this page.
- Respect `prefers-reduced-motion`: reveals become instant, the marquee
  pauses, and dragging still works without momentum flourishes.
- Keep every interactive element keyboard reachable with a visible focus
  ring. The menu, language pill, theme toggle, drag rail, service links,
  and contact form must all work without a pointer.
- Type is one humanist sans family throughout, described in section 1. Do
  not introduce a serif display face or a monospace accent face for body
  copy; small labels stay in the same sans, tracked wide and uppercased.

# Replica Specification

## §1 Palette and type

The palette is deliberately small: a warm near-black, white, one burnt-orange
accent, and three soft pastel tints used sparingly for panel backgrounds and
small highlights, plus a pale grey for muted footer text.

- Near-black ink and dark surface: `#141414`
- White page surface and reversed text: `#FFFFFF`
- Burnt-orange accent for highlights, hover fills, and one call-to-action
  field: `#E86243`
- Sage tint for quiet panel washes and hairline borders: `#B4C1BA`
- Bubblegum pink tint for a single playful panel: `#FFC7FB`
- Mint tint for a single fresh panel: `#BBEFD0`
- Pale grey for muted small print on the dark footer: `#CFCFCF`

No other hex values may appear. Tints of the near-black at reduced opacity
are allowed for secondary text, hairlines, and the dimmed backdrop behind
overlays; tints of white at reduced opacity are allowed on dark surfaces.
The light theme is white background with near-black text. The dark theme
inverts exactly: near-black background, white text, pastel panels unchanged,
orange accent unchanged. The footer always contrasts with the page above it:
near-black with white text in the light theme, white with near-black text in
the dark theme.

Typography uses a single contemporary grotesque sans with a slightly narrow
stance, clean terminals, a true italic/oblique companion, and a wide weight
range from light through black. Headlines sit tight with line-height near
1.0 and slight negative tracking; body copy sits at a relaxed 1.5–1.6
line-height. The scale is dramatic and measured in fixed steps rather than a
fluid ramp:

- Eyebrow and micro-labels: 10–12 px, uppercase, letter-spacing wide.
- Small links and footer text: 12–14 px.
- Body copy: 16–20 px, with 20 px as the workhorse size for list rows.
- Card titles and service names: 24–32 px.
- Section headlines: 48 px on small screens, 80 px on medium screens.
- Menu navigation labels: 48 px rising to 100 px on large screens.
- The closing coffee invitation: up to 150 px, one or two words per line.

Buttons and pills are fully rounded (`border-radius: 999px`). Cards and
panels are almost square, with at most a small 4–10 px radius; the contrast
between pill controls and square panels is part of the identity. Hairlines
are 0.75–1 px. Shadows are essentially absent; separation comes from colour
blocks, hairlines, and generous white space. Horizontal page padding is
24 px on small screens and 48 px from the medium breakpoint upward. Content
columns cap around 1280 px where a centred measure is needed, while colour
panels and the footer run edge to edge.

## §2 Fixed header and full-screen menu

A fixed header bar spans the full width at the top, transparent over the
hero, with three groups. Left: the wordmark "Velora" as plain bold text with
a small round dot after it, linking home. Right: a cluster of pill controls
— a MENU button, a two-option language pill showing PT and EN with the
active option filled, and a circular theme toggle showing a sun or moon
glyph. The pills have a 0.75 px border, a very slight backdrop blur, and
invert on hover: background fills with the opposite colour and text flips,
over 300 ms. On the dark hero treatment the pills are white-bordered with
white text; once the page is scrolled onto light sections they adopt the
ink treatment. Keep the header above all content except the open menu and
the contact overlay.

Activating MENU opens a full-screen overlay menu. The overlay is a solid
panel in the current theme's background colour. At its top sits a CLOSE pill
in the same style as the header pills. Below, a small uppercase eyebrow
reads "NAVIGATION", then three enormous numbered links stacked vertically:

- Work (01)
- Services (02)
- People (03)

Each label is set at the menu scale from section 1, with the parenthesised
number smaller, raised, and at half opacity; on hover the number reaches
full opacity after a short 75 ms delay while the label shifts slightly. A
footer row inside the overlay carries "© 2026, Velora" on the left, social
text links (Instagram, LinkedIn, Behance) in the middle, and a "Talk to
Velora" contact trigger on the right. Choosing the contact trigger swaps the
overlay content for the contact form described in section 7 without closing
the overlay shell. Closing returns focus to the MENU button. The exact
entrance choreography of the overlay panel itself is not recorded; use a
simple fade-and-rise consistent with the motion table and label nothing
more specific than that.

## §3 Hero

The hero occupies the first viewport beneath the fixed header. It is mostly
empty space with one large statement set low in the frame, left aligned,
with a small round face-like glyph placeholder — a simple smiling circle
drawn with strokes, roughly 68 px on small screens and 128 px on extra-large
screens — tucked beside the opening words as a mascot. The fictional hero
statement reads:

"Velora is a studio with the curiosity to dig, the stamina to make, and the
nerve to ship work people actually remember."

Words enter one by one: each word starts translated down 12 px, fully
transparent, and blurred by 6 px, then settles into place. The measured
word-reveal transition is 360 ms with the easing
`cubic-bezier(0.22, 1, 0.36, 1)`; stagger the words so the sentence reads as
a wave rather than a block. Below the statement, a text link with a small
arrow glyph reads "See the work" and scrolls to the case rail. The hero
background is the plain theme background; do not add a hero photograph,
gradient mesh, or video. A thin scroll hint may sit at the bottom edge, but
nothing else competes with the statement.

## §4 Draggable case rail

Directly after the hero, a full-bleed section introduces selected work. A
row above the rail holds a short fictional intro line on the left — "Recent
partnerships, prototypes, and launches from the studio floor." — and a
"See all work" link on the right. The rail itself is a horizontally
draggable strip of tall case cards with a visible "Drag" hint label and a
grab cursor; on touch devices it scrolls natively with snap points. Build
six fictional cases:

1. Harbour & Pine — identity and wayfinding for a coastal hotel group.
2. Nimbus Bank — a calmer mobile banking experience.
3. Terra Ferments — packaging and film for a small-batch food label.
4. Orbit Play — launch campaign for a family games platform.
5. Casa Lume — e-commerce and editorial design for a lighting maker.
6. Verde Mobility — brand and product design for city e-bikes.

Each card is a square-cornered placeholder cover with its caption, a title
row beneath it, and a category tag in small uppercase text. Cards sit at
slightly different vertical offsets so the rail feels hand-placed rather
than gridded. While dragging, the whole strip scales its inner cards down
to 0.95; at rest, hovering a card scales its cover image placeholder up to
1.1 inside its frame. The card inner transform transition is a measured
600 ms with easing `cubic-bezier(0.19, 1, 0.22, 1)`, and the cover scale on
hover is a measured 800 ms ease-out. Dragging must not trigger card links on
release; a simple click still follows the card's placeholder link. The rail
never auto-advances and has no arrows or progress bar.

## §5 Sticky service stack

The services section is the structural centrepiece: five full-width panels
that stick to the top of the viewport one after another, each new panel
sliding over the previous so the visitor peels through the studio's
offerings. Each panel has a large service title, a two-to-three-line
fictional description, a "Learn more" link with an arrow, and a row of three
capability tags, each tag duplicated once in a muted echo row beneath it —
a typographic stutter that is part of the design. Panels alternate between
white, sage tint, pink tint, mint tint, and near-black with white text, so
the stack reads as a deck of coloured cards. The five fictional services:

1. Strategy & Branding — "Positioning, naming, and identity systems that
   give ambitious teams a sharper story to tell." Tags: Brand strategy,
   Visual identity, Naming.
2. Digital Experience — "Websites and products designed around real
   behaviour, tested with real people, and refined in the open." Tags:
   UX design, UI design, Prototyping.
3. Content & Film — "Editorial, photography, and moving image made in-house,
   from first treatment to final grade." Tags: Copywriting, Photography,
   Film production.
4. Development & Technology — "Front-end craft, resilient back ends, and
   native apps built by the same team that designed them." Tags: Front-end,
   Back-end, Mobile apps.
5. Marketing & Growth — "Search, social, and analytics run as one loop, so
   every campaign teaches the next one something." Tags: SEO, Social media,
   Analytics.

Panel content blocks reveal on entry with the measured block transition:
850 ms, easing `cubic-bezier(0.22, 1, 0.36, 1)`, starting 16 px lower,
transparent, and blurred by 4 px. The sticky offset increases by one step
per panel so a sliver of each earlier panel remains visible at the top edge,
like stacked sheets. On small screens the panels still stack, with titles at
48 px and tags wrapping into two rows. No accordion behaviour: every panel's
full text is always present in the document.

## §6 Manifesto and coffee invitation

After the service stack, a quiet white section carries a manifesto paragraph
set large, centred, with a maximum measure near 1280 px:

"We believe good work starts with listening, grows through making, and
earns its keep by being useful long after launch day."

The paragraph reveals word by word on scroll, using the same word treatment
as the hero but slower: the measured large-text reveal is 900 ms per word
with easing `cubic-bezier(0.22, 1, 0.36, 1)`, each word rising from a 12 px
offset with blur clearing as opacity arrives. A "Learn more" link sits
beneath it. Immediately below, the closing invitation fills the screen over
a full-bleed placeholder background panel in the burnt-orange accent. The
headline is enormous — up to 150 px — broken across lines:

"Shall we
have a
coffee?"

Each word uses the 360 ms word reveal. Under the headline, a large pill
button in pale grey with ink text, 64 px tall on small screens and 100 px on
extra-large screens, reads "Start a conversation" and opens the contact
overlay from section 7. The button inverts on hover over 300 ms. Nothing
else sits in this section; the scale of the type is the whole gesture.

## §7 Contact overlay and form

The contact experience is a full-screen overlay reachable from the menu, the
footer, and the coffee invitation. Its header row shows a CLOSE pill. The
title reads "Talk to Velora" with the supporting line "Projects, ideas,
opportunities, or entirely new directions." The form fields, in order:

- Name (text input)
- Email (email input)
- Phone (telephone input)
- Subject (select with options: Work with us, General contact, Questions,
  Budgets, Become a supplier)
- Attach CV (file input accepting PDF, with helper text "Select one PDF
  file up to 100 MB" — the upload is decorative and submits nowhere)
- Message (textarea)
- A consent checkbox labelled "I agree to be contacted by Velora about this
  project." This is a form checkbox only; it is not a cookie or tracking
  consent banner and no such banner exists anywhere on the page.
- A full-width SEND button in ink that inverts on hover over 300 ms.

Inputs are underline-style fields: transparent background, a single hairline
bottom border, floating small labels above the entered text, and a border
that darkens on focus. On medium screens the form becomes two columns with
the title and supporting line pinned in the left column. Submitting shows an
inline thank-you message in place of the button; no network request is made.
Beside or beneath the form, a short line reads "Or write to us directly:"
followed by `hello@velora.example`. The overlay entrance uses the measured
modal treatment: the panel scales from 0.92 and rises 16 px while fading in
over 300 ms with easing `cubic-bezier(0.34, 1.56, 0.64, 1)`, and the dimmed
backdrop fades in over 250 ms; leaving reverses both over 250 ms.

## §8 Footer with email marquee

The footer is a contrasting colour block, near-black in the light theme and
white in the dark theme. Its top area repeats the primary navigation as
large text links — Work, Services, People, Contact — in two columns on
desktop and one column on mobile, each link with a small arrow glyph that
slides diagonally on hover over 300 ms. Below the navigation, an endless
horizontal marquee repeats the studio's contact addresses separated by small
geometric glyphs (circle, square, triangle, asterisk shapes drawn as inline
SVG-like marks, 11 px on mobile and 28 px on desktop):

`hello@velora.example` · `work@velora.example` · `press@velora.example` ·
`partners@velora.example`

The marquee track contains the sequence twice and translates from 0 to
-50% in a linear loop so the join is invisible; its loop duration is not
recorded, so choose a calm constant speed and do not claim a measured value.
Hovering the marquee does not pause it unless reduced motion is requested.
The bottom row carries "© 2026, Velora" on the left, social text links in
the middle, and muted small print in pale grey on the right. Footer links
fade to 60% opacity on hover with a measured 150 ms opacity transition, and
footer text colour transitions run at 150 ms as well. The giant wordmark may
close the footer as oversized text cropped by the bottom edge; if used, it
is plain text, never an image.

## §8A Motion Table

Only measured motion is listed. Durations and easings below come from
rendered transition evidence first, then from the page's own style rules;
anything not observed is marked not recorded rather than estimated.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Hero and coffee headline words, on load / scroll into view | Rise 12 px, opacity 0→1, blur 6 px→0 | 360 ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered transitions, both viewports |
| Manifesto words, on scroll into view | Rise 12 px, opacity 0→1, blur clears | 900 ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered transitions, both viewports |
| Service panel content blocks, on entry | Rise 16 px, opacity 0→1, blur 4 px→0 | 850 ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered transitions, both viewports |
| Case card inner, drag start / release | Scale to 0.95 while dragging, back to 1 at rest | 600 ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered transitions, both viewports |
| Case cover placeholder, card hover | Scale to 1.1 inside its frame | 800 ms | ease-out, cubic-bezier(0, 0, 0.2, 1) | Rendered transitions, desktop |
| Header pills and primary buttons, hover / focus | Background and text colour invert | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered transitions, desktop |
| Footer and social links, hover | Opacity to 0.6; colour shift | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered transitions, desktop |
| Language pill container and theme toggle, state change | Colour transition; sliding indicator | 500 ms | cubic-bezier(0.4, 0, 0.2, 1), indicator overshoot cubic-bezier(0.68, -0.6, 0.32, 1.6) | Rendered transitions, desktop |
| Menu number badges, link hover | Opacity 0.5→1 after 75 ms delay | 300 ms | default ease | Style rules |
| Contact overlay panel, open | Scale 0.92→1, rise 16 px, fade in | 300 ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Style rules |
| Contact overlay backdrop, open / close | Fade in / out | 250 ms | default ease | Style rules |
| Contact overlay panel, close | Scale 1→0.92, sink 16 px, fade out | 250 ms | default ease | Style rules |
| Footer email marquee, continuous | Translate 0→-50%, linear loop | not recorded | linear | Style rules (keyframes only) |
| Menu overlay entrance choreography | Panel reveal | not recorded | not recorded | Not observed |
| Page scroll behaviour | Smooth anchor scrolling | not recorded | not recorded | Style rules |

Script-driven tween libraries may also animate menu and scroll sequences
with short power-eased tweens in the 200–600 ms range; where such a tween is
not individually attributable to an element above, treat its exact timing as
not recorded and rely on the table.

## Responsive

Two rendered viewports anchor this specification: a 1440×900 desktop frame
and a 390×844 mobile frame. The page is roughly ten thousand pixels tall in
both, so the mobile layout is a genuine reflow, not a truncation. Style
rules define breakpoints at 640, 768, 1024, 1100, 1280, 1536, 1920, 2560,
and 3840 px; the load-bearing ones are 768 px (padding grows from 24 to
48 px, two-column form and footer arrangements appear, footer glyphs grow
from 11 to 28 px), 1024 px (menu labels reach their largest step), and
1280 px (the coffee button reaches full height). Between the two rendered
viewports, behaviour at intermediate widths is inferred from those rules
only and is not separately verified. On mobile the header pills compress but
remain in one row, the case rail becomes a native snap-scrolling strip, the
service stack keeps its sticky behaviour with 48 px titles, the manifesto
stays centred at a narrower measure, and the coffee headline wraps to one
word per line. No horizontal page scroll is allowed at any width; the rail
and marquee contain their own overflow.

## What does not exist

There is no cookie or consent banner, no pricing section, no testimonial
slider, no client logo wall, no statistics band, no blog or news grid, no
newsletter signup, no chat widget, no video hero, no search, no breadcrumb,
and no secondary page content beyond placeholder navigation targets. There
are no drop shadows on cards, no gradients except the dimmed overlay
backdrop, no rounded card corners beyond a few pixels, and no second type
family. If a component is not described above, do not invent it.

## Build

Build a single self-contained page with semantic landmarks: header, nav,
main, sections with aria labels, and footer. Implement the theme toggle by
flipping a class on the root element that swaps the background and
foreground variables; persist the choice for the session only. Implement
the language pill as a visual toggle between PT and EN that updates its own
filled state; translating the full copy is out of scope, but the control
must be operable and announce its state. Word reveals split headline text
into word spans and observe them with an intersection observer, applying
the measured durations from the motion table. The case rail uses pointer
events for drag with click suppression after a drag threshold, plus native
scroll snap as the touch fallback. Service panels use sticky positioning
with incrementing top offsets. The marquee duplicates its track content
once and animates the track with a linear infinite keyframe translating to
-50%. The contact overlay traps focus while open, closes on Escape, and
returns focus to its trigger. All placeholder media are labelled boxes with
a caption and a simple pattern; none load external resources.

## Verify

Check the finished page against this list before calling it done:

- Header pills invert on hover in 300 ms and remain legible over both light
  and dark sections; the theme toggle flips the whole page including the
  footer contrast.
- The menu opens full-screen with three numbered links at display size, a
  CLOSE pill, and a contact trigger that swaps in the form.
- Hero words rise, unblur, and fade in at 360 ms each; manifesto words do
  the same at 900 ms; service blocks enter at 850 ms.
- The case rail drags with cards scaling to 0.95, covers scale to 1.1 on
  hover over 800 ms, and a drag never fires a card link.
- Five service panels stick and stack with visible slivers, alternating
  white, sage, pink, mint, and near-black.
- The coffee headline reaches display size over the orange field and its
  pill opens the contact overlay with the 300 ms overshoot entrance.
- The footer marquee loops seamlessly with `.example` addresses only, and
  footer links fade to 60% opacity over 150 ms.
- At 390 px wide nothing overflows horizontally, titles step down to 48 px,
  and every control is still reachable by touch and keyboard.
- With reduced motion requested, reveals are instant and the marquee is
  still.
- No real brand names, domains, photographs, or consent banners appear
  anywhere in the build.
