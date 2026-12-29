---
title: Velvet Anvil Films - Playful Content Agency
sourceUrl: https://mojostudio.co
siteType: Agency
author: tole
tags: agency, video, portfolio, playful, sticky-cards
---

# Velvet Anvil Films - Playful Content Agency

## Role

You are a front-end builder recreating a single-page homepage for a fictional
content agency. Build only the homepage described below. Every brand, person,
client, project, place, and line of copy in this specification is invented;
use it as written and do not substitute real-world names. Media are labelled
placeholder boxes, never hot-linked assets.

## Goal

Produce a bold, sticker-covered agency homepage on a warm cream ground: a
fixed header, a full-height hero with an oversized stacked wordmark and three
rotating "latest project" video cards, three scrolling marquee bands, a short
manifesto line, five numbered project cards that stack and stick while
scrolling, an "all projects" layered button, a near-full-screen contact
panel, and a dark-beige footer. The mood is playful and editorial: thick
1px ink borders everywhere, flat saturated accent colours, outlined display
type, starburst stickers, and springy elastic motion.

## Rules

- Homepage only. Navigation and footer links may point to placeholder
  routes such as https://velvetanvil.example/projects and
  https://velvetanvil.example/contact; do not build those pages.
- Contact email, if shown, is hello@velvetanvil.example.
- No consent or cookie banner of any kind.
- No proprietary font names. Describe and choose type by character only
  (see section 1).
- Use only the measured palette in section 1; do not invent extra hex
  values. Tints are made with opacity over those colours.
- Every image and video is a labelled placeholder box (for example
  "[Placeholder: looping project film, 16:9]") with a flat accent or
  dark-beige fill, a 1px ink border, and object-cover behaviour.
- Motion durations and easings come only from the motion table in
  section 8A. Where it says "not recorded", do not invent a number;
  use a plain fade or leave the element static.
- Keep the page usable with keyboard focus visible on every link and
  control, and honour reduced-motion preferences by pausing marquees,
  elastic entrances, and smooth scrolling.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Warm cream (page ground, button faces): #FDF8EC
- Dark beige (footer ground, muted panels): #DBD2BF
- Ink (text, 1px borders, outlines): #333333
- Electric blue (accent, about-style highlights, one button layer): #2D1AFF
- Mint green (accent, one button layer, sticker fills): #6ADCA2
- Raspberry red (project accent, one button layer): #ED1B57
- White (card and panel faces, text on media): #FFFFFF

Colour behaviour: the page sits on cream. Project-related accents lean
raspberry, about-related accents lean electric blue, and post or news
accents lean mint. Media cards carry a translucent ink scrim (roughly
4 percent to 50 percent ink opacity) so white type stays legible.
Starburst stickers are white, blue, mint, or raspberry with a thin ink
stroke. Borders are almost always a flat 1px ink rule; corners are
square except for fully round pill and circular sticker shapes.

Type by character:

- Display face: a very wide, geometric, slightly futuristic sans with
  rounded terminals and heavy weights, used for the hero wordmark,
  headings, buttons, and numbers. Headings run tight, often uppercase,
  at roughly 20, 32, 50, and 70 units on a fluid root scale (the root
  font size scales with viewport width, so type grows with the screen).
- Body face: a clean humanist sans, regular to semibold, for paragraphs,
  labels, and navigation. Small labels are uppercase, medium weight,
  letter-spaced, around 10 units; body copy sits around 14 to 16 units
  with 117 to 125 percent line height. One uppercase body style uses
  tight negative letter-spacing.
- Buttons: display face, bold, uppercase, about 12 units, generous
  167 percent line height.
- Outlined type: several marquee and hero words are white-filled or
  transparent-filled with a 1px ink text stroke, giving a hollow
  sticker-outline look. Alternate solid and outlined words.

Layout system: a fluid container with padding of 1rem on small screens
and 2rem from tablet width up. A fine multi-column grid with consistent
gutters underlies the hero, cards, and footer. Breakpoints observed at
768, 1024, 1200, 1600, and 2560 pixels, plus height-aware rules for
short and tall viewports in the project stack.

## Fixed header and menu overlay

The header is fixed to the top, full width below desktop size, with
container padding and pointer events only on its interactive children.
Left: a compact logotype lockup (placeholder wordmark box). Centre: one
prominent link. Right: a "Menu" control. Header text uses the bold
uppercase button style. On large screens the logotype grows taller
(about 7rem) and the header top padding tightens slightly.

Opening the menu reveals a full-screen overlay with five large links in
order: "Projects", "A little spark", "The agency", "Clients", and
"Contact", plus a "Close" control. Links are oversized display type;
hovering or focusing one shifts its colour or reveals a layered offset
panel behind it (see motion table). The same five links reappear in the
footer.

A brief loading state precedes the hero on first paint: a cream screen
with the words "Almost" and "(there)" and a scatter of starburst
stickers that pop in with elastic easing, then the whole loader fades
away as the hero content scales and fades in. Keep it under a couple of
seconds and skippable by reduced-motion settings.

## Hero

The hero fills the viewport height (minimum about 700px on desktop,
taller on very large screens) and centres its content in a column with
text centred. Composition, top to bottom:

1. A small line: "We are" in body type.
2. The agency name as an oversized stacked display wordmark, two lines,
   tight leading, ink on cream, with one word or letter group picked
   out in electric blue.
3. A three-word tagline split around small inline sticker shapes, for
   example "Original [starburst] nice [arrow] content", mixing solid
   and outlined words.
4. A one-line descriptor in uppercase body type: "Content creation
   agency".
5. A row (stacked on mobile) of three "latest project" cards. Each
   card is a 16:9 placeholder film box with a lazy-fading poster, a
   muted looping film placeholder, a small "Latest project" eyebrow,
   an invented title such as "The singer's clips", "Ten years on",
   and "New outfits", and a "Discover" pill link. Cards sit at slight
   rotations and overlap the hero's lower edge.
6. A video control cluster for the featured film: Pause, Play, a
   00:00 time readout, Sound Off / On toggle, and Close. These are
   small uppercase labels with 1px borders; only one of Pause or Play
   shows at a time.

Starburst and arrow stickers in white, mint, blue, and raspberry are
scattered around the wordmark at varied rotations (roughly -30 to
+18 degrees) and sizes, each with a thin ink stroke. They are
decorative and hidden from assistive technology.

## Marquee bands and manifesto

Below the hero, three full-width marquee bands stack with 1px ink rules
between them. Each band repeats one word four or more times, for
example "Bright-eyed", "Inventive", and "Independent", in large display
type alternating solid ink, outlined, and accent-coloured words. Bands
scroll horizontally in a seamless loop, alternate direction per band if
desired, and only run while on screen; off-screen bands pause. Speed is
constant in pixels per second rather than fixed-duration, so wider
content takes proportionally longer per loop.

Under the bands sits a single manifesto sentence in large body type,
centred or left-aligned within the container: "The agency imagines,
shoots, and post-produces original, relevant content, always with a
pinch of daring (it is more fun that way)." The parenthetical aside may
sit on its own line in an accent colour.

## Selected projects stack

A section heading "Our projects" introduces five numbered project
cards, 01 to 05. Each card is a full-width panel, roughly viewport
height, with a 1px ink border, a white or cream face, and this anatomy:

- Top row: the two-digit number in display type, category pills with
  1px borders (for example "Advertising", "Social", "Food", "Beauty",
  "Home"), and the client name in uppercase body type.
- Centre: a large placeholder film box (16:9, object-cover) with a
  lazy-fading poster and muted looping film placeholder; on some cards
  the media is portrait instead. White title type may overlay the
  media with a translucent ink scrim.
- Title in large display type, invented examples: "The Calm
  Chrono-Driver" for a grocery client, "HYDRA" for a beauty client,
  "35-Minute Dash" for a laundry client, "Swing, Carried" for an
  outdoor client, and "TITANIC-SIZED!" for a home-improvement client.
- The whole card is one link to a placeholder project route.

Scrolling behaviour: on tall desktop viewports each card sticks near
the top of the viewport while the next card slides over it, producing a
stacking deck; a scroll-progress offset nudges the stuck card upward
slightly as the next arrives. On shorter viewports and mobile the
cards simply flow in a column with a hairline overlap, no sticking.
Category pills and titles animate in with a small rotation and rise
when a card enters (see motion table).

After the fifth card, a centred "All our projects" button uses the
signature layered construction: a cream face with ink border and an
arrow glyph, backed by three offset layers in raspberry, electric
blue, and mint, each shifted a few tenths of a rem up and left so the
coloured edges peek out like a stack of stickers. On hover the layers
fan or collapse with a springy transform transition.

## Contact panel

A near-full-screen section holds a white panel with a 1px ink border
and container padding. Inside, an oversized two-line display headline
asks "Need content?" with the second line emphasised, followed by the
subtitle "That is exactly what we are here for." in uppercase body
type. White starburst stickers peek from behind the panel corners at
varied rotations, hidden below large screens. Along the panel's bottom
edge sits a wide "Contact us" button in the same layered style as
above (cream face, ink border, arrow), full width on mobile and
roughly a third of the grid on desktop. The headline block itself is
also a link to the placeholder contact route.

## Footer

The footer ground is dark beige with overflow hidden. It contains, in
a grid: the five menu links again, legal links ("Legal notice",
"Terms 2026", "Contact", "Cookies"), a credits line such as "Built by
North Workshop" rendered as invented placeholder text, and social links
labelled "Instagram" and "LinkedIn" pointing to placeholder routes on
the .example domain. Footer items are separated by 1px ink rules, use
uppercase small type, and hover states shift colour over 400ms. A very
large outlined wordmark may crop off the footer's bottom edge as a
decorative sign-off.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet
values, then script literals, then impression. Anything not observed is
marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Scroll into view / load | Lazy poster images in project and hero cards | Opacity fades from 0 to 1 as each poster finishes loading | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile viewport, 8 events |
| Hover / focus | Header links, footer items, pills | Colour, background, and border colour cross-fade | 400ms | ease-out, cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Hover / focus | Layered button faces and sticker layers | Transform shift of offset layers | 400ms | ease-out, cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Hover / state change | Generic transform transitions (cards, stickers) | Translate or rotate with overshoot | 500ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Measured stylesheet |
| State change | Generic opacity transitions (overlays, controls) | Fade in or out | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Always, while on screen | Marquee band wrappers | Seamless horizontal loop, paused off screen; speed is a constant 120px per second so loop duration depends on content width | not recorded (width-dependent) | linear | Measured stylesheet keyframes plus script literal for speed |
| Page load | Loader stickers | Fade in staggered, then rotate and scale to rest with elastic overshoot | 400ms fade, 1000ms settle, 50ms stagger | elastic-out style curves | Script literals |
| Page load | Loader overlay | Whole loader fades away revealing hero | 400ms | custom alpha curve | Script literal |
| Page load | Hero content frame | Inset margins animate from padded to full-bleed | 1200ms | expo-out | Script literal |
| Scroll into view | Section titles | Title reveal with fade-in phase | 1200ms total, 400ms fade phase | expo-out / custom alpha curve | Script literals |
| Scroll into view | Project card category pills and titles | Rise and slight rotation (about 2.5 degrees) into place | 800ms | expo-out | Script literal |
| Scroll | Project cards in the stack | Sticky stacking with scroll-progress offset; scrubbed to scroll position, no fixed duration | not recorded (scroll-scrubbed) | none (linear scrub) | Measured stylesheet plus script behaviour |
| Hover | Menu and header link layers | Layered panel slides behind the label | not recorded | not recorded | Impression only |
| Click | Video Pause / Play / Sound controls | Control label swap; film state changes | not recorded | not recorded | Impression only |
| Load | Circular background shapes behind hero | Fade in while scaling slightly (to about 1.15) | 600ms fade; scale tied to loader timeline | custom alpha curve; linear for scale | Script literals |

Smooth scrolling with a slight inertia feel is present on desktop;
its exact parameters are not recorded, so keep native scrolling if in
doubt rather than inventing values.

## Responsive

Verified by rendered capture at a 390 by 844 mobile viewport: the page
renders fully, about 6367px tall, header logotype and centre link sit
on one row, hero type scales down with the fluid root size, project
cards flow in a single column, lazy posters fade in at 300ms, and the
contact button spans the panel width. The desktop 1440 by 900 rendered
capture was blocked by a firewall page, so desktop layout is specified
from the measured stylesheet and markup rather than rendered evidence;
treat exact desktop spacing as unverified. Stylesheet breakpoints at
768, 1024, 1200, 1600, and 2560 pixels, container padding growing from
1rem to 2rem, sticky card stacking only on tall desktop viewports, and
stickers hidden below large screens are all measured, not guessed.
Intermediate widths between the two captured viewports were not
rendered and are not verified beyond those breakpoint rules.

## What does not exist

- No pricing table, rates, or packages.
- No team grid, staff portraits, or biographies.
- No client logo wall beyond client names on project cards.
- No testimonials, awards list, or statistics counters.
- No blog, news list, or article cards on the homepage.
- No contact form fields on the homepage; contact is a link only.
- No search, filters, or sorting on the project list.
- No consent banner, popup, chat widget, or newsletter signup.

## Build

Build a single static homepage with semantic landmarks: header, main
with hero, marquee, manifesto, projects, and contact sections, and a
footer. Implement the fluid root font scaling, container padding, and
breakpoints from section 1. Use CSS transitions for the 300ms, 400ms,
and 500ms effects, keyframes for the marquee loop, and a small script
for the loader sequence, menu overlay, sticky-stack scroll progress,
marquee play and pause via intersection observation, lazy poster
fades, and video control toggles. Placeholder media boxes carry
visible labels and accent fills. All links use the .example domain.
Respect reduced-motion preferences throughout.

## Verify

- Palette check: only the seven measured hex values appear; borders
  are 1px ink; cream ground, dark-beige footer.
- Header stays fixed; menu overlay lists five links plus Close.
- Hero shows wordmark, tagline with stickers, descriptor, three latest
  project cards, and Pause / Play / time / Sound / Close controls.
- Three marquee bands loop seamlessly and pause off screen; manifesto
  sentence follows.
- Five numbered project cards with category pills, titles, and client
  names; sticky stacking on tall desktop, plain flow on mobile.
- Layered buttons show raspberry, blue, and mint offset edges.
- Contact panel headline, subtitle, corner stickers, and wide button
  are present; footer repeats links on dark beige.
- Motion matches the table: 300ms poster fades, 400ms hover
  cross-fades, 500ms overshoot transforms, elastic loader stickers,
  and no invented durations anywhere else.
- At 390px wide nothing overlaps or scrolls horizontally; keyboard
  focus is visible; reduced motion stills the marquees and loader.
