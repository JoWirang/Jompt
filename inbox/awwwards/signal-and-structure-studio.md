---
title: Signal and Structure — Product Experience Studio
sourceUrl: http://www.byintention.de
siteType: Agency & Studio
author: tole
tags: [studio, ux-design, engineering, editorial, carousel]
---

# Signal and Structure — Product Experience Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
fictional digital-product studio homepage as a single, polished, responsive
page. Work from this specification only. Every name, client, project, article,
person, address, and metric below is invented placeholder content; do not
replace it with real-world brands or copy.

## Goal

Build a confident, editorial studio homepage that sells judgement as much as
craft: a sticky header that changes state over dark and light sections, a
large typographic hero, a row of client wordmarks, a full-bleed project
carousel with three moving case studies, a short studio statement, five
numbered service chapters, a client wall, three insight articles, a direct
contact call to action, and a dense utility footer. The page should feel
precise and Swiss in rhythm — generous white space, hairline rules, small
monospaced labels, one loud red accent used sparingly, and motion that is
mostly a calm 500 ms rise-and-fade.

## Rules

- Single homepage only. Navigation and card links are in-page anchors or
  clearly labelled placeholder links to `https://signal-structure.example/`
  paths; never link to a real company.
- No consent banner, cookie notice, pop-up, chat widget, or newsletter modal
  of any kind.
- No proprietary typefaces and no external font files. Describe type by
  character (see §1) and use system stacks.
- All media are labelled placeholders: grey or duotone panels with a visible
  caption such as "Placeholder — project film still", a play glyph where a
  film belongs, and descriptive `alt` text. No stock photography, no real
  logos, no hotlinked images.
- Client wordmarks are fictional text set in varied weights and cases, never
  drawn as real logos.
- Respect `prefers-reduced-motion`: disable rises, the marquee, carousel
  auto-advance, and hover rotations, and show all content in its final state.
- Everything must remain usable with JavaScript disabled except the carousel
  controls and the mobile menu toggle, which degrade to stacked slides and a
  visible link list.
- Keep focus visible at all times, keep tap targets at least 44 px, and do
  not trap scroll anywhere.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Paper white `#fff` — page background and text on dark sections.
- Near-black `#0a0a0a` — primary text and the dark header/footer fields.
- Charcoal `#232323` — secondary dark surfaces and card backgrounds.
- Signal red `#ed0000` — the single accent: headline dash, eyebrow labels,
  active states, hover colour, and the contact call to action.
- Mist grey `#f3f3f3` — light section and card fills.
- Mid grey `#6c6c6c` — secondary text, dates, and captions.
- Hairline grey `#cecece` — borders, rules, and dividers.

No other hex values anywhere, including shadows and focus rings; derive
transparency from these with opacity where needed.

Type character: a neutral grotesque sans for everything structural — tight
letter-spacing on display lines, regular-to-medium weights, sentence case
headlines with hard line breaks on desktop. A monospaced companion face is
used for eyebrows, indices, dates, tags, and footer column labels, usually
small (around 12 px), uppercase or sentence case, sometimes in signal red.
Observed size steps to follow: 12 px labels, 14–16 px small text, 18–20 px
body and lead paragraphs, 24–32 px card and chapter titles, 40–48 px section
headlines, and a hero display line in the 72–96 px range on wide screens,
scaling down fluidly. Line height is tight on display type (about 1.0–1.1)
and relaxed on body copy (about 1.5). Corners are essentially square:
radius 0 on cards, panels, and images; fully rounded pills only on small
tags and circular arrow buttons.

Layout rhythm: a wide content column with side padding that grows at larger
breakpoints, hairline rules between chapters, and vertical spacing that
alternates dense label rows with very open headline blocks.

## §2 Sticky header and navigation

A sticky header, 68 px tall on small screens, about 72 px at the next step,
and 84 px on desktop, sits above everything. Over the dark hero it is
transparent-to-black with white text and no visible border; once the page
scrolls into light sections it becomes white at roughly 80% opacity with a
10 px backdrop blur, near-black text, and a hairline bottom border. That
state change is animated (see §8A).

Left: the fictional wordmark "SIGNAL+STRUCTURE" in bold grotesque, with the
plus in signal red. Centre/right on desktop: primary links — Work, Services,
AI Services, Studio, Insights — where Services and AI Services carry a small
chevron and open a dropdown panel on hover and on keyboard focus-within.
Each dropdown lists the five service chapters with a one-line descriptor;
the chevron rotates 180 degrees while open and the panel fades in. Far
right: a language toggle "EN" and a "Contact" link, both dimmed to about
80% opacity until hovered.

On mobile the links collapse behind a 44 px hamburger button. Opening it
reveals a full-height black panel under the header with the same links
stacked large, service sub-links indented, and Contact pinned at the bottom.
The panel fades and slides as one piece; closing returns focus to the
button. No search field exists in the header.

## §3 Hero

The hero is a dark, near-black field. A small monospaced eyebrow reads
"— UX & Engineering Studio for digital products". Below it, the display
headline breaks across two lines on desktop, for example "We build
considered product experiences." with the final word followed by a short
signal-red dash that draws itself in horizontally after the headline rises.
A lead paragraph, right-aligned in a column of about 536 px maximum width on
desktop, states the proposition in two sentences, with one phrase picked out
in red and one inline link. A small downward arrow at the lower edge hints
at scrolling; it is decorative and not a button.

Under the headline block, a single row of five fictional client wordmarks
sits on the dark field in white, evenly spaced, each in a different weight
or case so the row reads as a logo strip without using real marks. On
narrow screens the strip wraps or scrolls horizontally without shrinking
the type below legibility.

## §4 Project carousel

Immediately after the hero, a full-bleed carousel presents three case
studies. Each slide is a large media panel (16:9 or taller on mobile) with
a labelled placeholder film still, a muted-autoplay behaviour in spirit:
the panel cross-fades between two tonal states to suggest motion, pauses
when off-screen or when reduced motion is preferred, and never plays sound.
Overlaid at the lower left of each slide: the fictional client name in bold,
a one-to-two sentence outcome summary, and a pill tag naming the sector.
Slides shown in order: a hospitality finance app, a medical training
platform with booking, and a creative workshop booking portal — all
invented, with invented names such as "North Table Finance", "Cardio
College", and "Field Days Studio".

Controls: previous/next circular arrow buttons and a slide counter in
monospace ("01 / 03"). The track translates horizontally with a 500 ms ease
when advancing; inactive slides are dimmed. The carousel loops, supports
swipe on touch devices, arrow keys when focused, and does not auto-advance
while hovered, focused, or when reduced motion is set. Below the carousel,
a thin progress rule fills in signal red for the active slide. On mobile
the overlay text stacks under the media instead of covering it.

## §5 Studio statement

A light section opens with the monospaced eyebrow "— Studio". One large
statement paragraph, set at 32–48 px, explains that the studio turns
products, content, and services into experiences people understand quickly
and remember, closing with a short red-accented sign-off phrase. The text
block is offset: eyebrow at the left margin, statement starting around the
middle of the column on desktop, full width on mobile. Nothing else
competes in this section — no image, no button.

## §6 Services chapters

Headed "What we do." with the eyebrow "— Services", this is the longest
section: five chapters stacked vertically, separated by hairlines. Each
chapter follows the same pattern — a monospaced index and category label
(for example "— 01 Product Innovation"), a two-line display headline such
as "From zero to momentum", and a paragraph of about forty words describing
the offer, plus a text link "Explore the chapter" with a small arrow.
Chapters, in order: Product Innovation, Experience Design, Engineering &
Platforms, Search & AI Visibility, and AI Services & Execution, each with
its own invented headline in the same declarative style ("Stand out by
design", "Build fast. Scale clean.", "Turn signals into growth", "AI is a
shift, not an add-on").

On desktop, alternate the alignment: headline left and paragraph right for
odd chapters, mirrored for even ones, so the eye zig-zags down the page.
Hovering a chapter link shifts its colour to signal red and nudges the
arrow. Chapters reveal with the standard rise as they enter the viewport,
staggered by their inner elements.

## §7 Client wall and insights

The client wall is headed "Our clients" and shows roughly twenty-four
fictional wordmarks in a grid on desktop — four to six columns, hairline
cell borders, each mark centred in its cell in near-black on white, turning
red on hover. On mobile the grid becomes a continuously scrolling marquee:
the row of marks translates left by half its width and loops seamlessly,
linear and slow, pausing under reduced-motion settings, where it becomes a
static wrapped list instead.

Insights follow under the heading "What we are thinking about." with a
"To the journal" link. Three article cards in a row on desktop, stacked on
mobile. Each card: a labelled placeholder cover panel, a monospaced date,
a bold headline of two to three lines, a two-sentence excerpt, and an
author row with a circular placeholder portrait, invented name, and role.
The whole card is one link; hovering lifts the cover panel's tone and
underlines the headline. Dates use a plain numeric format.

## §8 Contact call to action and footer

A dark closing section carries the eyebrow "— Let's talk", the headline
"How can we help you?", and a large email link in signal red,
`hello@signal-structure.example`, set big enough to tap comfortably. No
form fields; the email link is the only action.

The footer continues on near-black with white text in four to five columns:
a contact column with the fictional studio name, an invented street
address, and the email link; a Services column; a Studio column (Work,
About, Insights, Contact); a topics column grouping technology, design, and
visibility links; and a social column with text links only, no icon fonts.
Column headings are small monospaced labels in mid grey. A bottom bar holds
the copyright line with the current year, plus "Imprint" and "Privacy"
placeholder links. Footer links dim to 80% opacity and return to full
opacity, or red, on hover.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals, then impression. Anything not observed is written as
"not recorded" rather than estimated. Durations below are in milliseconds.

| Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | Sticky header | Opacity fade from 0 | 500 ms | 0 ms | ease |
| Page load | Headline dash | Horizontal draw, scaleX from 0 | 500 ms | 560 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Page load | Hero text blocks | Rise 12 px while fading in | 500 ms | 60 ms and 180 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Scroll into view | Section content, cards, logos, rules | Rise 12 px while fading in, staggered | 500 ms | 60 / 120 / 180 / 240 / 300 / 360 ms steps | cubic-bezier(0.65, 0, 0.35, 1) |
| Scroll | Header state change | Background, border, text colour, backdrop blur cross-fade | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus-within | Nav dropdown panel | Opacity and visibility fade | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus-within | Nav chevron | Rotate 180 degrees | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Links and wordmarks | Opacity and colour shift | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Carousel advance | Slide track | Horizontal translate | 500 ms | 0 ms | ease |
| Scroll into view | Decorative line artwork | Clip-path reveal | 600 ms | 0 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Mobile menu open/close | Full-height nav panel | Opacity, transform, visibility | 300 ms | 0 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Continuous, mobile | Client wordmark marquee | Translate to -50%, linear loop | 20000 ms and 100000 ms rows | 0 ms | linear |
| Carousel auto-advance interval | Slide track | Timed advance | not recorded | not recorded | not recorded |
| Hero scroll-arrow loop | Arrow glyph | Idle bob, if any | not recorded | not recorded | not recorded |

Implementation notes: the shared timing tokens are a 250 ms fast step, a
300 ms mid step, and a 500 ms slow step, with the 12 px lift used by every
rise. Reveals fire once; elements do not re-hide when scrolled past again.
Stagger delays follow the 60 ms base plus 120 ms increments pattern seen in
the table. Keep all motion transform-and-opacity only, except the header
colour/blur cross-fade and the one clip-path line reveal.

## Responsive

Breakpoints follow the measured steps at 768 px, 992 px, and 1200 px, with
a further widening near 1280 px for the content column. Verified behaviour
at the two captured viewports: at 1440 × 900 the page is a long editorial
scroll (about 10608 px tall) with the full horizontal nav, dropdowns,
two-line hero headline, gridded client wall, and three-column insights; at
390 × 844 (about 8229 px tall) the nav collapses to the hamburger and
full-height panel, the hero headline wraps without its desktop line break,
the carousel overlay stacks, service chapters become single-column, the
client wall switches to the looping marquee, and article cards stack.

Between those widths, interpolate conservatively: keep the hamburger below
992 px, let the client grid drop columns before shrinking wordmarks, and
allow the insights row to wrap to one card per line below 768 px. Exact
tablet layouts at intermediate widths were not separately verified, so
treat 768–991 px behaviour as a sensible interpolation, not a measured
fact. Touch targets stay at least 44 px and body text never drops below
14 px at any width.

## What does not exist

- No consent or cookie banner, and no settings dialog for one.
- No contact form, newsletter signup, search overlay, or chat widget.
- No pricing table, team grid, testimonial slider, awards strip, or
  statistics counters on this homepage.
- No video sound, no fullscreen takeover intro, no preloader screen, and
  no custom cursor.
- No dark-mode toggle; dark and light are section treatments, not themes.
- No real client logos, real project photography, or real article content —
  every mark, image, and name is a labelled fictional placeholder.

## Build

Build one static page with semantic landmarks: header, nav, main with one
section per chapter above, and footer. Use CSS custom properties for the
seven palette values and the three timing tokens, fluid type with clamp()
between the measured steps, and an IntersectionObserver to add the reveal
class once per element. The carousel is a track with transform-based
translation, buttons, counter, keyboard support, and touch swipe; pause any
auto-advance on hover, focus, hidden tab, or reduced motion. The header
state toggles from a scroll listener with a small threshold, and the mobile
menu is a button-controlled panel with proper expanded state and focus
return. All placeholder media are CSS panels with captions; wordmarks are
styled text. No external requests of any kind: no fonts, images, scripts,
or analytics from third parties.

## Verify

Check, in order: the header is sticky, changes state after scrolling past
the hero, and its dropdowns open by hover and keyboard; the hero dash draws
in once and the headline breaks match the desktop/mobile rules; the
carousel advances by button, key, and swipe, loops, and reports the
correct counter; every section reveals once with the 500 ms rise and the
stagger steps; the client wall is a grid on desktop and a seamless marquee
on mobile; the mobile menu opens, closes, and returns focus; reduced
motion disables rises, marquee, rotation, and auto-advance while leaving
all content visible; no consent banner or external request appears
anywhere; only the seven palette values occur in the stylesheet; and the
page remains fully readable at 390 px and 1440 px widths with no horizontal
scrollbar.
