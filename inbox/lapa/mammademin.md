---
title: Velmar Studio
sourceUrl: https://mammademin.com/
siteType: Portfolio
author: agot
tags: portfolio, dark, product-design, carousel, minimal
---

# Velmar Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding
a dark personal portfolio for a fictional multidisciplinary product
designer. Work only from this specification. Every name, organisation,
project, place, figure, and sentence of copy here is fictional and
must be used exactly as written. Do not substitute real brands, real
employers, real clients, or real people. Build a home page and one
biography page as a small static site with semantic HTML, one
stylesheet, and vanilla JavaScript for entrance motion, the project
strip, and the menu overlay. A motion library may be used if it helps
reproduce the spring behaviour described later, but plain CSS
transitions plus the Web Animations API are sufficient and preferred.
Keep the rendered structure and measured timings identical either way.

## Goal

Recreate a black, gallery-quiet portfolio: fixed home and menu
controls at the top left, an oversized statement headline repeated as
a design motif, a short introduction with a small portrait placeholder
and a looping square video placeholder, a horizontally scrolling strip
of project cards with scroll snapping, an about paragraph with a read
more link, a long client list, and a contact footer. A second page
carries the biography, experience list, and awards list. The feel is
spacious and confident: pure black ground, white and light-grey type,
large display text, small fourteen-pixel metadata, and motion that is
mostly spring-driven entrance movement rather than decoration. Where
timing was rendered or measured, reproduce it exactly. Where it was
not recorded, keep the behaviour plain and say so in code comments
rather than inventing choreography.

## Rules

- Use only the fictional names and copy in this specification. The
  designer is Milo Anders. The studio name is Velmar Studio. Never
  show a real personal name, real company, real product, or real
  place.
- Contact details are fictional: the displayed email text reads
  hey@velmarstudio.example and is plain text, not a mail link,
  matching the reference where the address was displayed without a
  verified mail destination. Social links point to
  https://profiles.velmarstudio.example/milo-anders and sibling
  placeholder paths, always written mid-sentence in prose so the
  placeholder domain never ends a sentence.
- There are no prices anywhere. Do not add pricing, currency amounts,
  or commerce controls.
- Every photograph, portrait, and product screen is a labelled
  placeholder. Any human figure is an abstract silhouette with a
  caption such as "Placeholder: portrait of the designer in a dark
  shirt against a light ground". Never depict a real person.
- There is no top-level heading element anywhere on either page.
  The largest statements are styled display text in paragraph or
  generic elements. This is deliberate and measured: the served
  markup contains zero heading-one elements. Do not add one for
  convention; use aria labels on landmarks instead so the structure
  stays accessible without changing the visual hierarchy.
- The square looping video is represented by a labelled placeholder
  panel with a subtle animated gradient, not a real video file,
  unless the build environment supplies its own fictional clip. Its
  measured reference duration is eighteen seconds, square format,
  muted, looping, inline.
- Measured and rendered motion values are exact. Rows marked not
  recorded stay simple. Do not retime springs into guessed durations.
- No cookie banner, chat widget, newsletter form, search, account,
  or shop exists. Do not add them.

# Replica Specification

## §1 Palette and type

Colours measured from the stylesheet:

- Page ground: #000000, pure black, the dominant colour.
- Panel and card ground: #262626, the most common secondary colour.
- Deep panel variant: #212121, and a near-black #111111 for layered
  surfaces.
- Primary text: #ffffff.
- Secondary text: #d4d4d4, used for the large statement lines.
- Tertiary text: #d1d1d1, #a1a1a1, and #9e9e9e for metadata.
- Muted greys: #737373 and #4a4a4a for quiet labels and dividers.
- Link and accent blue: #0099ff, the single saturated accent,
  appearing in link styles and focus states.
- A translucent black #0000 in four-digit hex form appears for
  overlays; treat it as fully transparent black.

Typography. One sans family carries everything: a neutral grotesque
named here as Inter, with a display variant named Inter Display for
the largest statements, falling back to the system sans stack. A
bold grotesque appears once for a wordmark-like label. Measured
sizes: metadata and card labels at fourteen pixels; body and about
text larger, roughly eighteen to twenty-two pixels with generous
line height; the hero statement is oversized display text, several
times body size, tight leading, white with the repeated lines in
#d4d4d4. Exact display pixel sizes vary by breakpoint band and were
not fully recorded, so scale the statement fluidly with viewport
width using clamp, keeping it the dominant element on the first
screen at every width. Letter spacing is near zero; weight does the
hierarchy work, regular for body and medium to semibold for
statements and titles.

Layout bands measured in the stylesheet: minimum widths at sixteen
hundred, fourteen hundred, thirteen hundred, twelve hundred, and
eight hundred and ten pixels, with the small band at eight hundred
and nine pixels and below. In practice: very wide screens get the
most generous side margins and largest statement; the twelve-to-
fourteen-hundred band is the standard desktop; eight-ten to eleven-
ninety-nine is the tablet band with narrower margins; eight hundred
and nine and below is the phone band, single column, statement
still oversized but wrapping to more lines. A rendered mobile
capture at three hundred and ninety pixels wide showed no
horizontal overflow and, consistent with the markup, no heading-one
element to measure. Content is left-aligned with wide margins;
sections separate by large vertical space rather than rules or
background changes, because the ground stays black throughout.

## §2 Fixed controls and menu

Two fixed controls sit at the top left above everything: a home icon
button and a menu button drawn as three vertical bars. Both are
small, quiet, white on black, with generous touch targets. The home
button returns to the top of the home page. The menu button opens a
full-screen overlay navigation. The overlay contents and its opening
timing were not recorded in the reference observation, so build it
plainly: a black overlay with large links to Home, Biography, Work,
and Contact, a close control, focus trap, Escape to close, and no
claimed animation duration. Script literals in the reference include
spring settings with stiffness five hundred and damping sixty as the
dominant pair, plus smaller counts at stiffness one hundred, four
hundred, five hundred and fifty, and damping ten, twenty-five,
thirty, and fifty; these belong to interactive elements such as
buttons and cards. Apply the dominant spring, stiffness five
hundred and damping sixty, to press and hover scale feedback on the
fixed controls and cards, and treat the other pairs as unmapped
literals that must not be assigned to specific elements without
evidence. Hover and tap states exist in the script; keep them
subtle, a slight scale or opacity change driven by that spring.

## §3 Hero statement and introduction

The first screen is black with the statement "I design interfaces."
set very large. In the served markup the statement appears three
times in sequence, a repeated motif; render it as a stacked
repetition with the first line white and following lines in #d4d4d4,
or as one line with the repetition preserved for assistive
technology through an aria label. Do not turn it into a heading
element. Beneath it, a summary line reads: "Multidisciplinary
product designer specialising in systems, experience, and
interaction. Currently founding designer at Summation Point." The
studio name inside that sentence is fictional. Then the introduction
paragraph: "I am a multidisciplinary designer based in a northern
port city, specialising in interaction, visual, brand, and motion
design. I am passionate about creating seamless user experiences and
tackling challenges that spark creativity and innovation. Previously
I worked at a payments company, a messaging company, and a portal
company, and collaborated on design projects for ride, sport,
fashion, automotive, and electronics brands and more." Employer and
client names inside the paragraph are links in the reference; make
them inert placeholder links to
https://clients.velmarstudio.example/overview written as link
destinations, keeping the visible text fictional and generic.

A small centred portrait placeholder sits below the introduction: a
rounded frame, abstract silhouette, caption "Placeholder: portrait
of the designer in a dark shirt against a light ground". Beside or
below it, the square video placeholder: the reference contains two
video elements with the same eighteen-second square source, one
filling its frame with cover fit and one with contain fit, both
muted, looping, and inline. Represent both placements with labelled
panels reading "Placeholder: eighteen-second square looping motion
study, cover fit" and "Placeholder: eighteen-second square looping
motion study, contain fit", each with a slow gradient drift so the
panel feels alive without a media file. Entrance motion for the
hero group was rendered: three elements animated together, described
in the motion table. Elements begin offset or transparent in script
and settle into place; with script disabled, everything is visible
at rest.

## §4 Project strip

Below the introduction, a horizontally scrolling strip of project
cards. The reference strip holds fourteen items in the live view,
each labelled with a category, a project name, and a year, and the
served markup repeats the set for looping, so the same projects
appear more than once in the document. Build one set of fourteen
cards and, if looping is implemented, clone it in script with
aria-hidden on the clones. Cards snap to the start edge: scroll snap
align start, snap stop always, flex shrink zero, inside a flex row
with overflow hidden on the outer frame and native horizontal
scrolling on the strip. Each card shows a product placeholder image,
a category line such as "Payments · Design systems", a title, and a
one-or-two-sentence description in secondary grey. Several cards
carry the badge text "Case coming soon" and are not links; the rest
link to inert case placeholders under
https://work.velmarstudio.example/cases written as destinations.

The fourteen fictional projects, in order: one, "Payments ·
Design systems — Ledgerline design system", leading the web system
and the mobile foundation. Two, "Messaging · App — Creator
platform", end-to-end release ownership. Three, "Messaging · Design
systems — Global design systems", founded from scratch. Four,
"Messaging · App — Shopping", new features for several markets,
including a promotional card reading "Twenty percent discount for
all products" as fictional in-image text. Five, "Fashion · Campaign
— Festival invite", a seasonal invitation visual. Six, "Sport ·
Campaign — Orange series", case coming soon. Seven, "Electronics ·
Smart television — Television interface", crafted for a large
display. Eight, "Robotics · Autonomous guide robot — Indoor
navigation", demonstrated at a technology expo. Nine, "Automotive ·
App — Car navigation with music", home and search experience. Ten,
"Freelance · App — Smart home", concept, visual, and motion. Eleven,
"Consumer goods · Web, packaging, branding — Natural toothpaste",
brand strategy through launch. Twelve, "Side project · Web —
Curated products", built with a friend in free time. Thirteen,
"Automotive · Car headset — Connected headset", voice interface for
music and navigation. Fourteen, "Hardware, web, app — Smart
wallet", consolidating every card, co-founded. Years shown on cards
range across the last decade; assign each card a plausible fictional
year label and keep it consistent between the strip and the
biography. Placeholder captions name the screen type, never a real
product. The strip has no arrows, dots, or progress bar recorded;
scrolling is by drag, wheel, touch, and keyboard focus. A ten-second
rendered animation on one hero-adjacent element suggests a slow
ambient loop, possibly the strip drift or a marquee; its exact
target was not identified, so do not auto-scroll the strip. Keep it
user-driven and record the loop as unmapped in the table.

## §5 About and clients

An about block labelled "About" carries a large paragraph: "Design
is a journey of growth. I draw inspiration from architecture,
fashion, and film, seeing design as the magic that weaves beauty and
usability together. I specialise in interaction, visual, brand, and
motion, and I care about design systems, research, prototyping, and
usability in equal measure." A "Read More" link leads to the
biography page. Below, a clients block labelled "Clients" lists
fictional client names in large type, comma separated or one per
line: Ledgerline, Harbour Messaging, Portalworks, Rideway,
Velocity Sport, Stripes Fashion, Motorhaus, Circuit Electronics,
Streambox, Waveform Music, and award bodies listed generically as
"Design Awards Annual" and "Interactive Honours", ending with "and
others". The names are text, not links, and carry no logos. Link
colour transitions apply to text links in this region: the single
measured stylesheet transition on the whole site is a colour change
over three hundred milliseconds with cubic-bezier(.44,0,.56,1) and
zero delay, on the rich-text link preset. Apply it to every prose
link so hover colour settles with that exact curve.

## §6 Contact footer

The footer repeats the displayed email text hey@velmarstudio.example
as plain text and a "Linkedin" link to
https://profiles.velmarstudio.example/milo-anders inline in the
footer line. No form, no phone, no address, no copyright line was
recorded. The fixed home and menu controls remain visible. Keep the
footer sparse: email text, one profile link, and black space.

## §7 Biography page

The second page is titled "About" in the browser chrome. Its largest
statement reads: "Multidisciplinary product designer specialising in
systems, experience, and interaction. Currently founding designer at
Summation Point." Again, display text, not a heading element. Body
copy expands the introduction: based in a northern port city after
working in two other countries, specialising in interaction, visual,
brand, and motion, passionate about seamless experiences, design
systems, research, prototyping, and usability, previously at the
payments, messaging, and portal companies, collaborating for ride,
sport, fashion, automotive, and electronics brands, committed to
pushing boundaries and delivering user-centred solutions, and
inviting readers to connect and make something extraordinary happen.
An "Experience" list follows: Summation Point, Founding Designer,
twenty twenty-four to present; Ledgerline, Product Designer, twenty
twenty-two to twenty twenty-three; Harbour Messaging, Product
Designer, twenty twenty to twenty twenty-one; Portalworks, Product
Designer, twenty nineteen to twenty twenty; Circuit Construction,
Designer, twenty sixteen to twenty nineteen. An "Awards" list
follows, genericised: twenty twenty-three, site of the day twice and
website of the day once; twenty twenty-two, site of the day and an
honourable mention; twenty twenty-one, site of the day twice and an
honourable mention; twenty twenty, site of the day. Award body
names stay generic: "Design Awards Annual", "Interactive Honours",
and "Craft Showcase". The contact block repeats the displayed email
text and adds profile links labelled Linkedin, Twitter, and
Instagram, pointing to
https://profiles.velmarstudio.example/milo-anders and sibling
placeholder paths written inline. A "Read More" link on this page
points back to itself in the reference; reproduce it as a link to
the biography page top. No form or additional pages exist.

## §8A Motion Table

Trust order: rendered capture first, then measured stylesheet, then
script literals, then live impression. A rendered capture recorded
eleven Web Animations events and no stylesheet transitions: three
hero elements each received a one-thousand-and-twenty-millisecond
linear animation twice, the same three elements each received a
one-thousand-and-fifty-millisecond animation with a sampled spring
easing curve expressed as a long linear function, one element
received a ten-thousand-millisecond linear loop, and one zero-
millisecond event fired. The one-thousand-and-fifty-millisecond
curve rises fast and settles, reaching about half progress near
sixteen percent of the duration and effectively complete by ninety-
seven percent, which is the signature of the dominant spring with
stiffness five hundred and damping sixty sampled into keyframes.
Implement hero entrance with that spring, or with a one-thousand-
and-fifty-millisecond sampled curve of the same shape, and the
companion one-thousand-and-twenty-millisecond linear fade for
opacity. The stylesheet itself defines zero keyframe sets and one
transition. Script literals include durations of two hundred, fifty,
eight hundred, three hundred, and four hundred and fifty
milliseconds in small counts, easing arrays cubic-bezier(.25,.1,.35,1),
cubic-bezier(.4,0,.1,1), and cubic-bezier(.27,0,.51,1), and the
spring pairs listed earlier; most are unmapped to specific elements
and must stay unassigned. The eighteen-second square video is real
homepage motion even though a live pixel check could not confirm
playback; the served markup governs over the static impression.

| # | Trigger | Element/property | From → to | Duration/delay/stagger (ms) | Easing | Source |
|---|---------|------------------|-----------|------------------------------|--------|--------|
| 1 | Page load | Three hero elements, transform | Offset starting position → resting position | 1050 / 0 / together, no stagger recorded | Sampled spring curve, fast rise, settle by 97 percent | CDP rendered |
| 2 | Page load | Same three hero elements, opacity | Transparent → opaque | 1020 / 0 / together | linear | CDP rendered |
| 3 | Page load, ambient | One hero-adjacent element, unidentified property | Start → end, looping character | 10000 / 0 / none | linear | CDP rendered, target unmapped |
| 4 | Hover or focus on prose link | Link colour | Resting colour → hover colour, accent #0099ff family | 300 / 0 / none | cubic-bezier(.44,0,.56,1) | CSS measured |
| 5 | Press or hover on controls and cards | Scale feedback | Resting scale → slightly reduced or enlarged scale | Spring, no fixed duration | Stiffness 500, damping 60 | JS literal |
| 6 | Scroll | Project strip position | Card edge → next card edge, snap align start, snap stop always | User-driven, not recorded | Native scroll snap | CSS measured |
| 7 | Always, muted inline loop | Square video placeholder panels, cover and contain fits | First frame → last frame, loop | 18000 / 0 / none | linear playback | live, markup verified |
| 8 | Scroll into view | About, clients, and card blocks | Offset or transparent → resting | not recorded | not recorded | live |
| 9 | Menu button click | Full-screen overlay | Closed → open | not recorded | not recorded | live |
| 10 | Card hover | Project card surface and image | Resting → hover state | not recorded, spring literals unmapped | not recorded | JS literal |
| 11 | Page load | Zero-duration housekeeping animation | No visible change | 0 / 0 / none | linear | CDP rendered |

Implementation notes. Rows one and two run together on load for the
statement block, portrait, and video panel group; do not stagger
them, because no stagger was recorded, and do not replay them on
scroll. Row three must not be turned into an auto-scrolling strip or
a marquee with invented content; if an ambient drift is wanted, apply
a ten-second linear loop to the video placeholder gradient only and
comment that the original target is unmapped. Row four is the only
stylesheet transition; every other movement is script-driven. Row
five springs should feel firm and quick, settling without visible
overshoot at stiffness five hundred and damping sixty. Free
alternatives: the Web Animations API for rows one and two, CSS scroll
snap for row six, and a small spring integrator in script for row
five; a general motion library is optional. Intersection observers
may drive row eight reveals plainly, with no claimed duration.
Reduced motion: the stylesheet contains no reduced-motion block, so
nothing was measured; as a build requirement, disable entrance
springs, ambient loops, and gradient drift under the preference,
show all content at rest, and keep scroll snap only if it does not
fight the user, otherwise use plain scrolling.

## Responsive

Bands: sixteen hundred and above, fourteen hundred to fifteen
ninety-nine, thirteen hundred to thirteen ninety-nine, twelve
hundred to twelve ninety-nine, eight hundred and ten to eleven
ninety-nine, and eight hundred and nine and below. Across bands the
statement scales down, side margins narrow, the portrait and video
panels shrink, and project cards narrow while keeping snap
behaviour. In the phone band the introduction, about, clients, and
footer stack in one column, the fixed controls stay top left, and
the strip remains horizontally scrollable with one card mostly in
view and the next peeking. At three hundred and ninety pixels wide
there must be no horizontal page overflow; the strip scrolls inside
its own frame. Touch targets for the fixed controls and card links
stay at least forty-four pixels. Display text wraps without
clipping, and the repeated statement motif remains readable rather
than shrinking to body size.

## What does not exist

No heading-one element, no canvas, no contact form, no newsletter,
no search, no account, no pricing, no shop, no blog, no case-study
pages beyond inert card links, no carousel arrows or dots, no cookie
banner, no chat widget, no phone number, no postal address, and no
copyright line. The menu overlay contents beyond basic navigation
were not recorded. Award and client names are generic fictional
stand-ins. If a feature is not described here, it does not exist.

## Build

Build two pages sharing one stylesheet and one script. Home order:
fixed controls, hero statement group with summary, introduction,
portrait placeholder, video placeholder panels, project strip with
fourteen cards, about block with read more link, clients block,
contact footer, menu overlay. Biography order: fixed controls,
statement, biography copy, experience list, awards list, contact
block, menu overlay. Use landmarks with aria labels in place of a
heading-one. Class names are yours, descriptive, and free of real
brand text. The script handles entrance springs, press feedback,
menu overlay with focus trap, optional strip cloning for looping
with aria-hidden clones, and plain scroll reveals. Placeholder
imagery uses framed panels in the grey palette with visible
captions; fetch no external images and no external video. Fonts fall
back to the local sans stack if the named family is unavailable.

## Verify

Check before calling the build done. Zero heading-one elements on
both pages, with landmarks labelled. The statement motif, summary,
and introduction match the fictional copy. Hero entrance runs once:
transform spring settling in about one thousand and fifty
milliseconds, opacity fade one thousand and twenty milliseconds
linear, three elements together, no stagger. Prose link colour
transitions over three hundred milliseconds with
cubic-bezier(.44,0,.56,1). Press feedback uses stiffness five
hundred and damping sixty. The strip snaps card to card, does not
auto-scroll, and its fourteen cards match the fictional list with
case-coming-soon badges where specified. Both video placeholders
are labelled, square, and described as eighteen-second loops. The
email text is displayed plainly and is not a mail link. Profile
links use placeholder destinations and never end a sentence in
prose. With script disabled, all content is visible and the strip
still scrolls. With reduced motion, entrance and ambient motion
stop. At three hundred and ninety pixels there is no page-level
horizontal overflow. No real names, brands, places, prices, phone
numbers, or external media requests appear anywhere.
