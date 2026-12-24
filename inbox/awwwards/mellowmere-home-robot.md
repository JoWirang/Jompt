---
title: Mellowmere — The Gentle Home Robot
sourceUrl: https://www.sunday.ai/
siteType: Tech & SaaS
author: tole
tags: robotics, home robot, product launch, video storytelling, beta programme
---

# Mellowmere — The Gentle Home Robot

## Role

You are a senior front-end engineer and interaction designer rebuilding a
long, editorial product-launch page for a fictional home-robotics company.
Work from this specification alone. Every brand, product, person, place,
date, and line of copy below is invented for the replica; keep it that way
and do not substitute any real company, robot, or programme name.

## Goal

Build a single scrolling marketing page that introduces "Wren", a soft,
wheeled, two-armed home robot made by the fictional company Mellowmere.
The page must feel calm, domestic, and quietly confident rather than
futuristic: warm off-white surfaces, near-black ink, one cheerful yellow
accent, generous rounded corners, and a steady rhythm of large video
panels with small mono-spaced labels. A visitor should leave understanding
three things: Wren already works in real homes through a small pilot
programme, Wren learns household chores from human demonstrations, and
applications to join the next pilot cohort are open. The page is long —
roughly fourteen thousand pixels tall on desktop — and reads like a
chaptered story with a contents index near the top, not like a dense
feature grid.

## Rules

- One page only. Navigation items may point to in-page anchors or be inert
  placeholders; do not build sub-pages, a shop, a checkout, or accounts.
- All media are labelled placeholder boxes (for example
  `[Video placeholder: Wren clearing a breakfast table, 16:9]`). Never hotlink
  real photography or video, and never draw a photorealistic robot.
- Every email address and link target uses a `.example` domain, such as
  `hello@mellowmere.example`. Never use a real domain.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or
  exit-intent overlay of any kind.
- Motion timings come only from the Motion Table in §8A. Where the table
  says "not recorded", use a plain instant state change or a simple fade
  and do not invent a duration.
- Respect `prefers-reduced-motion`: disable the blinking dot, the spring
  entrances, and autoplaying placeholder shimmer, keeping content visible.
- Keep text selectable and the layout usable with JavaScript disabled:
  sections, FAQ answers, and calls to action must not depend on script to
  exist, only to animate.

# Replica Specification

## §1 Palette and type

Measured colours (use only these seven hex values; everything else is
described in words):

- Ink, near-black warm charcoal: `#1a1a1a` — primary text, dark panels,
  primary buttons.
- Warm paper grey: `#f3f3f0` — the main surface behind cards and bands.
- Deeper warm grey: `#ecece8` — secondary surface, hover fills, dividers
  with body.
- Signal yellow: `#f7e731` — the single accent: status dot, highlighted
  words, small bars, focus highlights. Use sparingly; it should feel like
  a sticky note, not a theme.
- Pale cream tint: `#faf7eb` — soft background for the pilot/cohort band.
- Sage green tint: `#aec2b8` — one calm panel colour, used for a single
  chapter background or card.
- Clear blue: `#3b6cf3` — rare informational links or a small chart line;
  never a button colour.

Page background is plain white; reversed sections are plain black with
white text at reduced opacity for secondary copy. Borders are hairlines of
ink at roughly ten percent opacity on light, white at roughly twenty
percent on dark. Shadows are almost absent; depth comes from surface
colour changes and 12–24px rounded corners. Pills and the play button are
fully rounded.

Typography is a clean humanist sans for everything, with a mono-spaced
companion for eyebrow labels, counters, speed badges, and table-like
details. Headlines are large, tight, medium weight (never extra-bold),
sentence case, with slightly tightened letter-spacing; the hero headline
is the largest text on the page and wraps to two lines on desktop. Body
copy is 16–18px with relaxed line-height, set in short paragraphs of two
to four sentences. Eyebrow labels are 11–13px mono, uppercase or small
caps in feel, letterspaced, often paired with a small yellow square or
dot. Buttons are pill-shaped, 44–60px tall, medium weight, with an arrow
glyph that nudges on hover.

Layout rhythm: a centred column with wide side margins on desktop
(content roughly 1200–1400px), full-bleed coloured bands that break the
column, and cards inset with consistent 16–24px gaps. Section spacing is
large — 96–160px of vertical air between chapters on desktop, roughly
half that on mobile. Dashed hairline rules (short dashes, about 10px on,
10px off) separate chapters and underline the contents index.

## §2 Announcement bar and header

At the very top sits a slim announcement bar, ink-dark or white with a
hairline under it, containing a small blinking yellow dot, the line
"Pilot applications are open for the spring cohort." and an underlined
"Apply now →" link in the accent treatment. The dot blinks continuously
(see §8A). The bar is static, not dismissible, and scrolls away.

Below it, a sticky header about 60px tall, white with a hairline bottom
border, in three zones: left, a compact square logo mark (a rounded square
containing a simple arc-and-dot glyph, drawn as a placeholder) beside the
wordmark "Mellowmere"; centre, quiet text links — "Pilot", "Technology",
"Company", "Careers", "Journal", "Our story"; right, a pill button
"Join the next pilot" in ink with white text. Link hover is a soft grey
pill background fading in (background-colour, 300ms). On scroll the header
stays pinned and gains no shadow; only its border remains. On mobile the
centre links collapse behind a round menu button at the right; opening it
reveals a full-width white sheet with the same links stacked large, plus
the pilot button — the sheet's own entrance timing is not recorded, so use
the measured 300ms spring entrance from §8A or an instant toggle under
reduced motion.

## §3 Hero — "Say hello to Wren"

The hero is a light, airy opening. A small mono eyebrow reads "THE GENTLE
HOME ROBOT". Beneath it, the headline "Say hello to Wren" in very large
type, followed by a two-sentence subhead: Wren is built for busy
households and works around the clock to make the day lighter; hand over
the repetitive chores and keep your attention for the people in the room.
A primary pill button "Applications open" and a quiet secondary link
"Watch Wren at work" sit under the copy.

The dominant element is a large rounded video placeholder (16:9 on
desktop, taller crop on mobile) showing, by its label, Wren rolling
through a sunlit kitchen carrying a laundry basket. A circular play
button, translucent dark with a white triangle, is centred on the panel;
a small caption chip in the corner reads "Uncut footage · real home".
The hero copy and panel fade/slide in on load with the measured spring
entrance (500–650ms, staggered delays). Nothing in the hero autoplays
with sound; the placeholder may carry a slow, silent shimmer only if
reduced motion is off, with timing not recorded.

## §4 Contents index

Immediately after the hero, a "Contents" index lists the chapters as
numbered rows separated by dashed hairlines: Introduction; Pilot —
"Now working in real homes"; Services — "Ordinary chores, quietly
handled"; Technology — "From copying hands to understanding homes";
Design — "Made for real rooms"; FAQs — "Answers to common questions".
Each row has a mono chapter number, a medium-weight title, a one-line
description in secondary ink, and a right-aligned arrow. Hovering a row
fills it with the warm paper grey (background-colour, 300ms) and nudges
the arrow. Rows are anchor links to the sections below. On mobile the
description wraps under the title and the arrow stays right-aligned.

## §5 Pilot chapter — "Now working in real homes"

A chapter heading "Now working in real homes" with a short paragraph
explaining that since last autumn Wren has been living with a small group
of volunteer households — the "Hearth Households" — in three fictional
towns. Two large video cards follow, side by side on desktop, stacked on
mobile:

1. "Pilot, first season" — placeholder label: a family kitchen at
   breakfast, Wren folding a tea towel. Caption: "Follow the first
   households as they settle into life with Wren."
2. "The road to pilot" — placeholder label: engineers and designers
   around a workbench. Caption: "Behind the scenes with the people who
   brought Wren out of the lab."

Each card has the same centred circular play button and a "Play" label;
clicking toggles a "Pause" state on the placeholder (no real media). Under
the cards, a cream-tinted band (`#faf7eb`) carries the cohort call to
action: heading "Be one of our Hearth Households", line "Help shape what
a helpful home robot becomes", and an ink pill button "Apply now". A
small mono note adds "Applications reviewed monthly · no purchase
required".

## §6 Services chapter — "Ordinary chores, quietly handled"

The chapter opens with the heading "Ordinary chores, quietly handled" and
a paragraph: powered by modern AI models and a growing library of learned
skills, Wren does not just know a few tricks — each month it gets better
at the chores it already knows and learns new ones. The phrase "skill
library" is highlighted with a yellow underline or marker stroke.

Then three story blocks, each pairing copy with a video placeholder and a
small mono badge showing playback speed and autonomy, for example
"Autonomous · 5×" with Play/Pause toggle:

- "Wren in the kitchen" — subhead "Lightening the load". Copy: Wren
  quietly clears plates and delicate glasses from the table, scrapes food
  scraps into the bin, and loads the dishwasher before starting it, so
  the household can get on with the things only people can do.
- "Wren in homes it has never seen" — subhead "Every home is different.
  Wren works in yours." Copy: Wren is designed to work out of the box in
  unfamiliar rooms; hundreds of volunteer teachers demonstrate chores in
  their own homes each day so Wren can cope with real-life clutter. Two
  smaller video tiles sit under this block, labelled "Picking up cutlery"
  and "Loading a plate into the dishwasher", each with its own speed
  badge ("Autonomous · 4×").
- "Wren is always learning" — subhead "New skills every month". Copy
  tells a short timeline: two winters ago Wren had one arm and learned
  its first task, lining up shoes by the door; by the following autumn it
  was folding piles of socks, handling glassware, and pulling a shot of
  espresso. Two video tiles: "Wren making an espresso" ("Autonomous ·
  1×") and "Wren folding six pairs of socks in a row" ("Autonomous ·
  5×").

Blocks alternate copy-left/media-right on desktop and stack copy-first on
mobile. Video panels fade in at 1000ms with the measured standard curve
as they enter the viewport; badges and captions fade at 250ms.

## §7 Technology chapter — "From copying hands to understanding homes"

This chapter inverts to a dark band: black background, white text,
secondary copy at reduced white opacity, hairlines in translucent white.
The headline "From copying hands to understanding homes" is set at hero
scale. Copy explains the fictional "Practice Mitt": a soft sensor glove
worn by volunteer "Hearth Teachers" that records how hands actually move
through a chore, turning millions of small human movements into training
data Wren can learn from. The line "What the mitt does, Wren learns."
stands alone as a pull-quote.

A wide video placeholder labelled "Practice Mitt in use, folding a
sweater" carries a speed badge "Autonomous · 1×" and Play/Pause. Below,
a paragraph notes that thousands of mitts have been sent to teachers who
record demonstrations in their own kitchens and laundry rooms, so Wren
arrives already useful in yours. Two buttons close the chapter: a white
pill "Explore the technology" and an outlined pill "Become a Hearth
Teacher". Button hover is a background-colour shift at 300ms; on dark,
the hover fill is translucent white.

## §8 Design chapter — "Made for real rooms"

Back on light ground, heading "Made for real rooms" introduces four
feature cards in a two-by-two grid on desktop, one column on mobile. Each
card sits on the warm paper grey surface with 16–24px rounded corners, a
small line-icon placeholder, a medium-weight title, and two sentences:

- "Your privacy is protected" — Wren does not learn by being remotely
  driven around your home; training data comes from teachers wearing the
  Practice Mitt in their own homes.
- "Safe for the whole family" — a low centre of gravity, a stable
  wheeled base, and a light body make Wren safe around small children and
  pets.
- "Tailored to your home" — choose from a small set of shell colourways
  and add a personalised cap or scarf so Wren fits the room, not the
  other way round. One card may show the sage tint `#aec2b8` as a swatch
  strip; do not invent further swatch hex values — describe the rest in
  words ("oat", "clay", "sky").
- "Simple, soft, easy to clean" — a soft-touch shell with no sharp
  corners that wipes down with ordinary household cleaner.

Cards fade/slide in with the 500ms spring entrance, staggered by roughly
100ms per card (measured delays run in 100ms steps). Hover raises no
shadow; at most the surface deepens to the secondary grey at 300ms.

## §8A Motion Table

All values below were measured from the rendered page; anything not
listed is "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load, continuous | Yellow status dot in announcement bar | Opacity blinks to 0 at midpoint, infinite | 750ms | ease-in-out |
| Scroll into view | Video panels, large media cards | Opacity fade-in | 1000ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Captions, badges, small labels | Opacity fade | 250ms | ease |
| Scroll into view | Headings, copy blocks, cards | Rise-and-settle entrance with slight overshoot (spring) | 500ms | spring curve, overshoot ≈1.11 |
| Scroll into view | Hero copy and hero panel | Rise-and-settle entrance, gentler overshoot | 650ms | spring curve, overshoot ≈1.03 |
| Scroll into view | Contents rows, small tiles | Entrance with stronger overshoot | 550ms | spring curve, overshoot ≈1.21 |
| Entrance stagger | Sibling cards/rows | Delay steps between items | 100–300ms delay | — |
| Hover | Nav links, contents rows, buttons, cards | Background-colour shift | 300ms | ease |
| Hover | Small icon buttons | Background-colour shift | 200ms | ease |
| Click | FAQ accordion panel | Height expand/collapse | 300ms | ease |
| Click | Menu / overlay sheet content | Fade-and-rise entrance | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) |
| Click | Play/Pause toggle on video placeholders | Icon swap; panel state change | not recorded | not recorded |
| Scroll | Thin accent progress bar at top of a chapter | Width grows with scroll; updates are instant steps with staggered delays (75–1250ms) | 0ms steps | ease-out |
| Hover | Arrow glyphs in links/buttons | Small horizontal nudge | not recorded | not recorded |
| Page load | Dashed chapter rules | Static; a marching-dash variant exists in styles (250ms linear infinite) but was not observed running — treat as not recorded in the replica | not recorded | not recorded |

Notes: spring entrances are physics-based; approximate them with a
spring/overshoot easing that settles without bouncing twice. Fades must
end fully opaque and content must remain visible if animation is
disabled. No parallax, no scroll-jacking, no pinned sequences were
observed; do not add any.

## §9 FAQs

Heading "Frequently asked questions" with five accordion items, each a
full-width row with the question in medium weight, a plus/minus or chevron
icon at the right, and a dashed hairline beneath. Only one panel needs to
be open at a time; opening animates height at 300ms ease (desktop
measured; mobile panel height animation was not separately observed —
use the same value). Questions and the substance of answers:

1. "What can Wren do?" — Wren has cleared tables, loaded dishwashers,
   folded laundry, lined up shoes, and made espresso; the pilot cohort
   focused on one chore, laundry, folding and sorting piles of clothes in
   homes it had never seen.
2. "Can I buy one yet?" — Not yet. Wren is in volunteer homes through the
   pilot, applications are open, and general sale follows once pilot
   lessons are built into production hardware. Include an "Apply to join
   the pilot" link.
3. "How big is Wren, and how fast does it move?" — Wren can lower to the
   floor or reach about seven feet with its arms, resting near four feet
   for most tasks; software caps its speed at roughly half a natural
   human pace so it feels safe and precise.
4. "Is Wren safe?" — Yes: compliant control means you can push its arms
   aside mid-task without resistance, and passive stability means cutting
   power never makes it topple.
5. "What is the pilot programme?" — Hearth Households welcome Wren home
   and report what works, what could be better, and what they wish it did
   next; the programme began last autumn and is ongoing, with "See how
   it is going" and "Apply now" links.

## §10 Newsletter and footer

A closing band on the warm paper grey: heading "Get the latest in your
inbox", subhead "Sign up to our newsletter", and a single email field with
a pill "Subscribe" button. The field placeholder is
`you@household.example`; submitting shows an inline thank-you message
("Thanks — first letter arrives with the next cohort update.") with no
network call. Validation is a simple non-empty check with an inline error
line; its timing is not recorded.

The footer is ink-dark or white with a hairline top border — choose white
to keep the page ending light — arranged in columns: brand column with
logo mark, wordmark, and the line "Mellowmere, the gentle robotics
company"; "Explore" (Technology, Journal, About); "Company" (Careers,
Pilot programme); "Social" (Instagram, X, YouTube — inert `.example`
links); "Legal" (Terms of Service, Privacy and Cookies). A bottom row
carries "© 2026 Mellowmere Ltd" and repeats the legal links. Above the
footer columns, one last large line in headline type: "The dishes can
wait." Footer link hover is an underline or background fade at 300ms.

## Responsive

- Desktop (1440×900 reference): three-zone sticky header, hero copy above
  a wide 16:9 panel, contents rows full width, pilot cards two-up,
  services blocks alternating, design cards two-by-two, footer columns
  across. Page height is very long (about 14,300px measured).
- Mobile (390×844 reference): announcement bar wraps to two lines, header
  collapses to logo plus menu button, hero headline wraps tighter and the
  panel becomes a taller crop, contents descriptions wrap under titles,
  all cards and story blocks stack in one column, speed badges stay
  attached to their panels, FAQ rows remain full width, footer columns
  stack two-up then one-up. Measured mobile page height is about
  11,700px. The same motion values were observed on mobile (750ms blink,
  250ms/1000ms fades, 300ms background shifts, 500–650ms springs); the
  FAQ height animation was only observed on desktop, so treat the mobile
  value as carried over, not separately verified.
- Breakpoints in the measured styles step at roughly 40rem, 48rem, 64rem,
  80rem, and 96rem; the meaningful layout changes happen at the 48rem and
  64rem steps. Between them, cards may go two-up before copy blocks
  alternate. Never allow horizontal scrolling; video placeholders keep
  their aspect ratio at every width.

## What does not exist

- No shop, pricing, cart, checkout, or "buy" button anywhere; Wren is
  explicitly not for sale yet.
- No user accounts, sign-in, dashboard, or robot-control interface.
- No live chat, support widget, cookie/consent banner, or pop-ups.
- No blog index or article pages on this page — "Journal" is a label
  only; likewise Technology, Company, Careers, and Our story are labels
  or anchors, not built pages.
- No testimonials carousel, star ratings, press-logo wall, or statistics
  counters; the persuasion is carried by video placeholders and copy.
- No real photography, real video, real people, or real place names; all
  media are labelled placeholders and all households and towns invented.
- No parallax, pinned scroll sequences, horizontal scroll galleries, or
  cursor-following effects.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script
for accordion, menu, play/pause toggles, newsletter feedback, and
scroll-triggered entrances via IntersectionObserver). Define the seven
measured colours as custom properties and reference them everywhere; do
not introduce additional hex values. Use system humanist sans and mono
stacks — no webfont downloads. Placeholder media are divs with an aspect
ratio, a surface colour, a centred play button where specified, and a
visible label describing the intended footage. Entrances start from
opacity 0 and a small downward offset only when JavaScript and motion are
both enabled, so no-JS and reduced-motion visitors see complete content.
Keep the header sticky, anchors smooth-scrolling only when motion is
allowed, and focus states visible with the yellow accent as an outline
offset from the element. All links that leave the page point to
`.example` addresses.

## Verify

- Header block present with fictional title, exact source URL, canonical
  site type, author, and at most five tags.
- No real brand, product, programme, or domain word appears anywhere in
  the built page outside the source URL; search the output to confirm.
- At most seven distinct hex colours in the stylesheet, matching §1.
- Blink dot runs at 750ms ease-in-out; fades at 250ms and 1000ms with the
  specified curves; hover background shifts at 300ms; FAQ height at
  300ms; spring entrances between 500ms and 650ms with stagger.
- Contents index anchors land on the correct chapters; only one FAQ panel
  open at a time; play/pause toggles swap state without loading media.
- At 390px wide there is no horizontal scroll, the menu opens and closes,
  and every card stacks; at 1440px the two-up and alternating layouts
  hold.
- With JavaScript disabled and with reduced motion enabled, all copy,
  FAQ answers, and calls to action are visible and usable.
- Newsletter accepts an `.example` address, rejects an empty field
  inline, and makes no network request.
