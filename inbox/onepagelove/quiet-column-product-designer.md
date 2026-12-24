---
title: Mara Ellison — Product Designer
sourceUrl: https://www.hah.to/
siteType: Portfolio
author: tole
tags: portfolio, product-design, dark, single-column, showcase-reel
---

# Mara Ellison — Product Designer

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page personal portfolio for a fictional product designer. The page is
quiet, narrow, and text-led: a small glitching monogram, a name and role, one
large statement sentence, a stack of short testimonials, then a single wide
showcase reel that breaks out of the text column and carries three fully
built miniature product interfaces. Below the reel come plain project rows,
past-client rows, an about section with a portrait, and a minimal contact
row. Everything else — navigation bars, hero imagery, footers, forms — is
absent by design. Your job is to reproduce that restraint exactly, and to
spend the effort where the original spends it: inside the reel, whose three
slides are real, dense, working-looking product screens, and in the
scroll-linked 3D entrance that brings the reel into focus.

## Goal

Produce one self-contained page (semantic HTML, one stylesheet, vanilla
JavaScript; no framework required) that a visitor reads top to bottom in
under two minutes and remembers for two things: the calm narrow column of
15–16px text on a near-black ground, and the oversized 16:9 reel that starts
tilted back, blurred, and dimmed at the bottom of the first viewport, then
rotates flat, sharpens, and brightens as it scrolls toward the centre of the
screen. Inside the reel, three product stories auto-advance on a story-style
progress bar. The fictional content below stands in for the real person's
work; keep the structure, proportions, and motion, and use the fictional
names and copy given here.

## Rules

- Fictional content only. Use the invented designer, clients, products, and
  quotes in this specification. Do not invent additional real-sounding
  companies, and do not add testimonials, projects, or sections beyond those
  listed.
- No cookie banner, consent bar, newsletter popup, chat widget, or marketing
  overlay of any kind.
- No top navigation, no footer sitemap, no search, no form. The only links
  are the project/client rows, one booking link in the about text, and four
  small social icons at the very end.
- Media that would be photography or brand artwork is represented by clearly
  labelled placeholder boxes (for example `[Portrait photo]`,
  `[Map image]`, `[Product logo]`) with the correct aspect ratio and corner
  radius, never by external stock imagery. The three reel slides, however,
  are built interfaces made of real DOM elements, not pictures of interfaces.
- Contact and outbound links use `.example` addresses only, for example
  `hello@maraellison.example` and `https://booking.example/mara-15min`.
- Motion values in §8A are measured; reproduce them as written. Where the
  table says "not recorded", choose a tasteful equivalent and do not present
  it as measured. Respect `prefers-reduced-motion`: the marquee tracks and
  the glitch layers stop, and the reel rests flat and sharp.
- The page is dark by default. A light theme exists in the design tokens
  (white ground, near-black ink) and the body cross-fades between themes,
  but no visible theme toggle is part of this specification; ship dark.
- Keep the text column narrow even on very wide screens. The reel is the
  only element allowed to break out of the column.

# Replica Specification

## §1 Palette and type

Measured colours (dark theme, the shipped default):

- Ground: `#0f0f0f` — near-black page background.
- Ink: `#f2f2f2` — headings, names, project titles, the monogram.
- Body text: `#c9c9c9` — paragraphs and descriptions.
- Muted text: `#8f8f8f` — role line, section labels, secondary metadata.
- Hairline: `#262626` — dividers and quiet borders.
- Glitch blue: `#3a86ff` — one chromatic layer of the monogram.
- Glitch pink: `#ff006e` — another chromatic layer of the monogram.

Supporting colours described in words only: the remaining two monogram
layers are a saturated violet and a warm amber; the story progress bar fill
is a soft gradient running pale gold through dusty rose to sage green; hover
washes are white at roughly five percent opacity; the reel screen sits on a
very dark grey with a faint white border and a deep soft shadow; inside the
slides, status colours are a conventional green for passing checks, a soft
red for the one failing check, and amber/grey for partial or unknown states
in the comparison table. The light theme inverts to a white ground with
near-black ink, dark grey body text, mid-grey muted text, and pale grey
hairlines; the reel slides stay dark in both themes.

Type: a single neutral grotesque sans-serif throughout, humanist-neutral in
character with tabular figures where numbers align, weights from regular
through semibold only. Base size 15px with 1.6 line height for body copy.
The name is 16px semibold with slightly tightened tracking; the role beneath
it is 15px muted. The opening statement is 16px regular ink-coloured text at
1.65 line height, capped near 58 characters per line — deliberately not a
display headline. Section labels are plain 15px body-coloured text, not
uppercase, not letterspaced, sitting 20px above their content. Project
titles are 15px medium ink; descriptions are 15px body text. Inside the reel
slides the type scales up: slide headlines reach roughly 57–60px medium with
tight tracking and 1.1–1.18 line height, centred or left-aligned per slide,
while the miniature product UI inside uses 12–15px labels. Nothing on the
page is set in a serif, a mono display face, or all-caps except tiny status
chips inside the slides.

Layout constants: text column maximum width 520px, centred, with 24px side
padding. Vertical rhythm between sections is 104px. The header begins 56px
from the top of the page. The reel is 89 percent of viewport width, capped
at 1440px, with a 16:9 aspect ratio, 16px corner radius, and a 1200px
perspective on its parent. The about portrait is 128px square with a 64px
corner radius (a circle crop), floated right with text wrapping around it.

## §2 Header and identity

At the top of the column, a small monogram mark about 24px tall: the
designer's initials drawn as bold geometric letterforms in ink colour, with
four chromatic copies stacked exactly beneath it in blue, violet, pink, and
amber. The copies are always present, offset by only a pixel or two, so the
mark carries a constant faint colour fringe; every few seconds each layer
snaps — with stepped, broken-signal jumps, never smooth drift — to a larger
offset with a slight skew, then snaps back. The four layers run on different
periods so the bursts occasionally stack into one visibly corrupted moment.
This is the only decorative element on the page and it is small; do not
enlarge it, centre it, or add a wordmark beside it.

Below the mark, 56px of space, then the identity block: the name
"Mara Ellison" in 16px semibold ink, and directly under it the role
"Product Designer" in 15px muted. No location, no availability badge, no
avatar beside the name, no buttons.

## §3 Opening statement and testimonials

Forty pixels below the identity block, the opening statement as two short
paragraphs of 16px ink text: a one-line claim ("I simply enjoy building
complicated things.") followed by a credibility sentence ("I've helped 50+
founders and small teams ship thoughtful products since 2011 — from first
prototype to production code."). Keep both sentences; they set the tone for
the whole page.

Under the statement, a stack of testimonials. Each entry is two lines of
attribution — the person's name in ink, then their title and company in
muted text — followed by a short quoted sentence in body colour. Show five
entries initially, in this order, with fictional attribution:

1. Daniel Reyes, CEO, Northbeam — "Need to go from zero to one with a
   product? Mara is one of the best people to help you do it."
2. Priya Nair, Senior Engineer, CampusBridge — "More than design. She
   partnered with engineering, wrote production CSS, and delivered a
   seamless end-to-end experience."
3. Tomas Lindqvist, Founder and CEO, Reframe — "Mara helped us get from zero
   to one with a lot of listening, designing, and collaborating. A great
   mind and a great team player."
4. Rachel Osei, CEO, Loopwise — "She understood the service quickly and
   worked through a wide range of UX challenges to produce a clean,
   integrated design our users loved."
5. Jonas Weber, SEO and AEO, SignalWorks — "One of the brightest UX minds
   I've worked with. Having Mara on your project is a one-of-a-kind
   advantage."

Beneath the fifth entry, a quiet text button labelled "More" with a small
down-arrow icon, 14px muted text that darkens to ink on hover. Activating it
reveals additional testimonials of the same shape (invent three more in the
same register, with fictional names and companies) and the button then
disappears or becomes inert — there is no collapse control and no count
badge. The reveal is animated: the container's height expands over 320ms
with a smooth ease-out curve while its opacity fades in over 260ms.

## §4 The showcase reel (breakout)

The reel is the centrepiece and the only wide element. Its holder is
positioned so that at rest, before any scrolling, the top of the reel sits
about 320px above the bottom of the viewport: the visitor sees the story
bars and the top slice of the tilted screen peeking into the first screen,
inviting a scroll. On taller viewports, extra space is added above the reel
so this peek is preserved rather than letting the reel float fully into view.

Above the screen, three story-style progress bars in a row, 8px apart, each
6px tall with fully rounded ends, on a faint white track. The active bar
fills left to right with the gold-to-rose-to-sage gradient over the slide's
duration; completed bars stay full, upcoming bars stay empty. Each bar is a
button that jumps to its slide.

The screen itself is a 16:9 rounded rectangle (16px radius) with a faint
white border and a large soft drop shadow, containing one of three slides.
Only the active slide's internal animations run; inactive slides are paused
so their marquees and shaders do not churn unseen.

Entrance motion (desktop): the screen starts rotated back on the X axis by
about 14 degrees, scaled to 0.88, blurred, and slightly dimmed, as if lying
back and out of focus. As the visitor scrolls and the screen travels from
the viewport's lower edge toward its centre, it rotates flat to 0 degrees,
scales to 1, and the blur clears completely — at rest there is no residual
filter layer. The gloss highlight across the screen surface sweeps as the
angle changes, stronger at glancing angles. Once flat, the screen answers
the pointer with a gentle tilt: a few degrees of rotation toward or away
from the cursor on both axes, eased so it trails the pointer smoothly rather
than snapping, and the internal imagery parallaxes slightly against the
tilt. Moving the pointer to the left or right half of the screen summons a
directional cursor: a 48px white circle with a left or right arrow,
following the pointer, popping in with a springy scale when it appears or
changes direction. Clicking the left or right half goes to the previous or
next slide; a horizontal swipe does the same; left and right arrow keys
navigate when no form control has focus. Slides auto-advance after 12
seconds each, but only while the reel is properly in view and the entrance
has landed; scrolling away pauses the timer rather than skipping slides.

## §5 Reel slide one — competitive-intelligence product

A miniature marketing page for a fictional SaaS called Signalroom, built as
real DOM. Top bar: small logo and wordmark at left, "Log in" text link and a
pill button "Become a Design Partner" at right. Headline, large and
left-aligned: "Turn market changes into team decisions faster." Subcopy:
"Signalroom keeps your competitive context current and brings the signal
into your chat tool, so your team can react in hours, not weeks." Two calls
to action: a filled pill "Apply to become a Design Partner" and a quiet
"See how it works". Below, a product panel showing a competitor comparison
table: rows labelled Positioning and Feature Comparison, columns of small
status glyphs — ticks, tildes for partial, crosses, and question marks for
unknown — with a "+3" overflow chip and small avatar placeholders. The panel
has the layered, slightly floating look of a product screenshot rebuilt in
markup: soft borders, small chips, muted gridlines. Keep it dense but
legible; it should read as a real product surface at a glance, not as a
diagram.

## §6 Reel slide two — AI cost tool

A dark, theatrical slide for a fictional developer tool called Ledgerline.
Headline centred: "Every time you use AI, it costs money." Then a second
line: "Know what a change costs, before you merge it." with the final clause
in a gradient. Beneath, a terminal-style chip showing the install command
`npx ledgerline init` in monospace. Behind and around the text, four
horizontal marquee tracks of small outlined cards — like banknote or ticket
stubs with double-rule borders, corner denominations, and a centre oval —
drift slowly in alternating directions, pausing when the slide is inactive
or reduced motion is preferred. In front, a pull-request checks card:
"Some checks were not successful — 1 failing and 3 successful checks", rows
for a failing cost-regression check (red), and passing build, test, and
typecheck rows (green) with durations, a "Merging is blocked" notice, and a
disabled-looking merge button. Beside it, the punchline figure: "+$226.83 a
month", explained in one sentence: one model swap in one pull request takes
the feature from $66.62 to $293.45 a month, up 340.5%, and the check ran
before anyone merged it. A subtle holographic foil sheen moves across the
card surfaces with the pointer. The composition is centred and poster-like;
nothing here is clickable.

## §7 Reel slide three — local finder product

A map-and-list interface for a fictional local discovery product called
Verdant Atlas. Left panel: logo and wordmark, a search field placeholder
"Search shops and brands", a location line "San Francisco, California" with
a chevron, filter chips (Medical, Recreational, Delivery, Pickup, Open
Now), a sort line "Freshest" with "Showing 80 of 9,115 locations", and a
scrollable list of five result rows, each with a small avatar placeholder, a
fictional shop name (for example Harbor Botanica, Northlight Herbal, Green
Door Collective, The Apothecary Room, Mission Greens), a status line such as
"Open Now · Until 11:59 PM", a category line "Recreational · Pickup and
Delivery", and a freshness stamp such as "28m ago". Right side: a
`[Map image]` placeholder box filling the remaining area, with a small
floating summary card repeating the search field, chips, and first results
in miniature, as a phone-style overlay. The map layer parallaxes very
slightly against the reel tilt. Keep the list typography small and
product-real; do not turn it into marketing copy.

## §8 Current projects and past clients

Below the reel, back inside the 520px column, a section labelled "Current
projects" with four link rows. Each row: a small logo placeholder or simple
geometric mark at left, the project name in 15px medium ink on the same
line, a one-sentence description in body colour beneath, and a right-arrow
icon at the row's right edge. Rows have 12px vertical padding, 16px
horizontal padding, negative side margins so the hover wash breaks out past
the text column, 10px corner radius, and a faint white hover background.
The four fictional projects:

- Signalroom — "Product, design, and frontend for a competitive-intelligence
  SaaS."
- Ledgerline — "Prices an AI pipeline from its config file — before you
  build it."
- Verdant Atlas — "Find the shop you want. Not what paid to show up first."
- Ridgeworks — "The world's most extreme expedition truck."

Then a section labelled "Past clients" with three longer rows in the same
format, each description two to three sentences: Northgate Security (helped
a pre-seed founding team make a vague vision concrete and designed the
visual prototype behind their seed raise), CampusBridge (joined the
engineering team to design and ship a new donor experience that is still
live years later, serving over a thousand schools), and Reframe (assembled
a small team to design and build a first-of-its-kind coaching agent; its
mark is a single large initial letter). After the rows, one quiet paragraph:
"And many more — including Northbeam, Loopwise, Tempo Works, language-tutoring
language tutors…" — in this replica, name six fictional companies in a
comma list ending with "and PatternIndex." Keep the tone flat and factual; no
logos wall, no metrics band, no call-to-action button after the list.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Durations below are the measured values; anything not
observed is marked "not recorded" and must not be presented as measured.

| Element / trigger | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Monogram blue layer, continuous | Stepped translate/opacity glitch bursts | 2900ms | steps(1, end) | Infinite; mostly a 1px fringe, brief larger snaps |
| Monogram violet layer, continuous | Stepped translate/skew glitch bursts | 3700ms | steps(1, end) | Infinite; out of phase with the others |
| Monogram pink layer, continuous | Stepped translate/skew glitch bursts | 3300ms | steps(1, end) | Infinite |
| Monogram amber layer, continuous | Stepped translate glitch bursts | 4100ms | steps(1, end) | Infinite; bursts occasionally stack |
| Body, theme change | Background and text colour cross-fade | 200ms | ease | Dark is the shipped default |
| Project/client row, hover | Faint white wash fades in; right-arrow fades from transparent to full | 150ms | ease | Arrow is vertically centred, muted, and does not translate |
| "More" button, hover | Text colour muted to ink | 150ms | ease | — |
| Inline dotted-underline terms, hover | Tooltip pill scales 0.85 to 1 and fades in | 160ms opacity / 180ms transform | ease / cubic-bezier(0.3, 1.5, 0.5, 1) | White pill, dark text, springy overshoot |
| Directional reel cursor, appear or change side | White circle pops from scale 0.35 through 1.14 to 1, fading in | 280ms | cubic-bezier(0.3, 1.6, 0.5, 1) | Desktop only; hidden on touch widths |
| Reel slide auto-advance | Story bar fills, then next slide | 12000ms per slide | linear fill | Only while reel is properly in view; pauses off-screen |
| Reel entrance, scroll-linked | rotateX about 14deg to 0, scale 0.88 to 1, blur clears, gloss sweeps | scroll-linked, not time-based | not recorded | Starts peeking 320px into the first viewport |
| Reel pointer tilt, hover | Few degrees rotateX/rotateY trailing the pointer, inner parallax | not recorded | not recorded | Eased follow; exact smoothing not recorded |
| Slide-two marquee tracks, continuous | Cards translate −50% and loop, alternating direction per track | 950000ms / 1100000ms / 1300000ms / 1400000ms per track | linear | Infinite and extremely slow — near-imperceptible drift; negative delays pre-offset each track; paused when slide inactive or reduced motion |
| Slide crossfade / change | One slide replaces another | not recorded | not recorded | No slide or wipe was measured |
| Testimonials "More" reveal | Container height expands, opacity fades in | 320ms height / 260ms opacity | cubic-bezier(0.22, 0.9, 0.3, 1) / ease | One-way; no collapse |
| Slide-two foil face, activation | Holographic face layer fades in over the card wall | 700ms | ease-out | Canvas layer; observed on the mobile pass |
| Inline text links, hover | Colour shifts toward ink | 150ms | ease | Applies to booking and project-name links |
| Mobile reel marquee, idle | Slow auto-drift of the three slides, accelerated by vertical scroll, decaying when idle | not recorded | not recorded | Grab-drag with momentum; no bars, no timer |
| Reel overlay fade | Opacity fade with delayed visibility toggle | 450ms | ease | Visibility flips after the fade completes |

## §9 About me

A section labelled "About me". The portrait placeholder `[Portrait photo]`
floats right at 128px square, circle-cropped, with text wrapping around it.
Copy, four short paragraphs in 15–16px body text: an opening line ("From MVP
to IPO, I help teams turn ideas into thoughtful products."); a point of view
paragraph (product design is more than a tidy design file; today design is
real frontend code and opinionated patterns that humans and machines both
build from with conviction); a range paragraph (dropping into a new domain
cold is the comfort zone; startups across manufacturing, security,
healthcare, education, legal, and developer tools); and an invitation
paragraph offering a few slots each week for 15-minute brainstorm calls,
with the words "15-minute brainstorm calls" as an inline link to
`https://booking.example/mara-15min`, even for people not ready for a
designer yet. A closing line mentions building an expedition truck at
Ridgeworks in free time, with the name linked. Certain terms in the copy may
carry a dotted underline and the white tooltip pill from §8A on hover; use
this sparingly, at most a handful of terms.

## §10 Contact

A final section labelled "Contact" containing only a row of four small
social icons — X/Twitter-style bird-or-cross mark, professional-network
mark, code-host mark, and an envelope — each a simple monochrome glyph about
18–20px, spaced 18px apart, muted at rest and ink on hover, linking to
`.example` destinations (the envelope to `mailto:hello@maraellison.example`).
No email address printed as text, no form, no "let's work together"
headline, no footer beneath. The page simply ends after the icons with
generous bottom whitespace.

## Responsive

One breakpoint governs the page: at widths above 560px the desktop reel
applies (tilt entrance, story bars, directional cursor, click halves, arrow
keys, 12-second auto-advance). At 560px and below the reel forks into a
different machine: a full-bleed horizontal drag-scroll marquee containing
all three slides side by side, each slide a tall card about 62 percent of
viewport height with square corners and no border, separated by an 18px
gap. The marquee drifts slowly on its own, speeds up with vertical page
scroll and decays back when idle, and can be grabbed and dragged with
momentum on touch or mouse; there are no story bars, no timer, no hover
cursor, and no click-to-navigate. The text column keeps its 24px side
padding and simply narrows; the portrait stays floated right at 128px;
project rows keep their breakout hover wash, which matters less on touch.
Horizontal overflow from the full-bleed reel must be clipped at the root so
no sideways scrollbar sliver appears. Behaviour between 561px and roughly
900px (small laptop / large tablet) was not separately verified beyond the
desktop rules applying; the reel's 89-percent width keeps it inside the
viewport there, but treat intermediate widths as untested rather than
designed. Reduced-motion preferences stop the marquee tracks and are
honoured for the reel drift.

## What does not exist

No navigation bar, menu, or hamburger. No hero image, background video, or
gradient backdrop behind the column. No theme toggle control. No footer, no
copyright line, no sitemap. No contact form, newsletter signup, or booking
widget embedded in the page. No cookie or consent banner. No blog index or
article list, despite the writing-like tone of the about section. No skills
grid, logo wall, metrics band, pricing, or services list. No pagination, no
search, no filters outside the fictional slide interfaces. No lightbox:
project rows link straight out. The reel slides contain no working product
functionality — their buttons, search fields, and tables are inert scenery.
No autoplay audio anywhere, and no sound on any interaction.

## Build

Build as a single page with three layers: the narrow column (header,
identity, statement, testimonials, project rows, client rows, about,
contact), the breakout reel between testimonials and projects, and the
fixed-position helpers (tooltip pill, directional cursor). Implement the
monogram as one inline SVG symbol reused five times (ink copy on top, four
chromatic copies absolutely positioned beneath) with the stepped keyframe
animations from §8A. Implement the reel entrance with a scroll listener or
IntersectionObserver-driven progress value mapping scroll position to
rotateX, scale, blur, and gloss position; render through
requestAnimationFrame with eased pointer tilt composed on top. Drive the
story bars from the same clock as the 12-second slide timer, pausing both
when the reel leaves proper view or the document is hidden. Pause all
animations inside inactive slides. On narrow widths, fork at load into the
drag marquee implementation instead of the tilt reel; do not try to morph
one into the other on resize. Keep every slide's internal markup semantic
and static; the only scripted slide internals are the marquee tracks, the
foil sheen following the pointer, and the map parallax. Use placeholder
boxes with visible labels for the portrait, map, avatars, and logos, sized
to their final boxes so layout does not shift when real assets arrive.

## Verify

Check, in order: (1) At 1440×900 the first viewport shows the monogram,
name, role, statement, the first testimonials, and exactly the top slice of
the tilted, blurred reel peeking from the bottom edge. (2) Scrolling brings
the reel flat, sharp, and full-brightness by the time it centres, with no
residual blur. (3) Story bars fill over 12 seconds per slide and pause when
the reel is scrolled away; clicking a bar, a screen half, or an arrow key
changes slide and resets the timer. (4) The directional cursor appears only
over the reel on desktop, pops on side change, and never appears on touch
widths. (5) The monogram fringe is visible at rest and bursts are stepped,
not smooth. (6) "More" reveals extra testimonials once. (7) Row hover wash
extends past the text column on both sides. (8) At 390×844 the reel is a
full-bleed draggable marquee with no story bars and no horizontal page
scrollbar. (9) With reduced motion enabled, marquee tracks and glitch layers
are still. (10) No banner, popup, form, navigation, or footer exists
anywhere on the page, and every link points at a `.example` destination.
