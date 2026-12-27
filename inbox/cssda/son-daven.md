---
title: Mirela Vane — A Mountain Design Hotel to Co-Own
sourceUrl: https://sondaven.com/
siteType: Real Estate & Architecture
author: agot
tags: design hotel, investment, mountains, gsap, preloader
---

# Mirela Vane — A Mountain Design Hotel to Co-Own

## Role

You are a senior front-end developer and motion designer rebuilding a long,
cinematic, single-page investment site for a fictional mountain design hotel.
Work from this specification only. Every brand, person, place, developer,
figure and quotation below is fictional, translated into plain English and
must stay fictional in the build. Do not fetch, copy or hot-link any asset
from the reference address; all photography, renders and video are labelled
placeholder boxes with fixed aspect ratios that a later asset pass can swap.

## Goal

Build one very long scrolling page that sells co-ownership of a design hotel
in a fictional alpine town. The experience opens with a short preloader, then
a full-viewport hero with huge uppercase display type, yield figures and a
mountain render placeholder. The page then unfolds as a story: a prologue, an
about and concept block, a location chapter with walking times to landmarks,
an infrastructure and uniqueness chapter covering wellness, food, fitness,
coworking, children and culture, a construction timeline, apartment types
with galleries, financial indicators, a seasons comparison, the developer
story, a gallery, news and construction updates, an investor call to action, a
frequently-asked-questions accordion, contacts and a consultation modal. The
mood is warm stone, bronze and near-black brown, hairline rules everywhere,
tiny uppercase labels and enormous serif display headlines. Motion is the
signature: split-text line reveals, hairlines that draw themselves, buttons
whose fills sweep in, tabs that slide, and inertial smooth scrolling
throughout.

## Rules

- One page, semantic landmarks, exactly one h1 in the replica even where the
  reference reuses display styles for figures.
- Fictional copy only; never invent real places, real developers, real press
  mentions, real phone numbers or real email addresses.
- Contact address, if shown, is stay@mirelavane.example and never ends a
  sentence. Phone numbers are written as fictional digit groups in words or
  clearly placeholder digits.
- Money amounts are written in words, never with currency symbols or codes.
- All media are labelled placeholder boxes; no external media requests.
- Respect prefers-reduced-motion in every animation in section 8A, including
  skipping the preloader.
- Keyboard focus visible everywhere; the modal traps focus and closes on
  Escape.
- No horizontal overflow at 390 by 844 or at 1920 by 1000.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet variables. The theme system swaps the
same tokens between light, dark and bronze grounds:

- Bronze accent: #a89474, with 50 percent and 10 percent tints #a8947480 and
  #a894741a
- Near-black warm brown ink: #2c2824, with 50 percent and 10 percent tints
  #2c282480 and #2c28241a
- White: #ffffff, with 60 percent and 20 percent tints #fff9 and #fff3
- Success green for form states: #1ba64b
- Warning amber: #ffa800
- Error red: #e23d3d

Type: a Roman-style display serif for headlines, falling back to Times New
Roman, serif; a clean grotesque sans for body and labels, falling back to
Arial, sans-serif. Sizes are defined as a fluid scale keyed to a 1440px
design width, so at desktop they land at: display one 96px, line-height 83.3
percent, letter-spacing minus 0.064em, uppercase, weight 400; display two
48px, line-height 100 percent, same tracking, uppercase; display three 40px,
line-height 88.9 percent; display four 40px, line-height 100 percent; small
headings 24px, line-height 100 percent. Body sizes: large body 16px,
line-height 150 percent, letter-spacing 0.08em, uppercase for labels; medium
12px, line-height 166.7 percent; micro label 10px, line-height 160 percent,
letter-spacing 0.08em, uppercase. The micro label is everywhere: navigation,
tags, table rows, buttons and footnotes all use it, usually in the ink colour
on light ground or white on dark. Spacing follows a unit scale of 4, 8, 12,
16, 24, 32, 40, 48, 72, 104, 136 and 176px at desktop, compressing on mobile.
Hairlines are 1px in the ink or bronze tint. Corner radius is mostly square;
buttons and image frames keep hard edges, which is part of the identity.

## §2 Preloader and header

First visit: a full-screen preloader on the ink ground with a small looping
video placeholder labelled Preloader film placeholder, a loading label, a
please-wait line and the hotel wordmark, Mirela Vane. It plays an intro
sequence once per session and a shorter version on repeat visits, gated by a
session flag; the replica keeps that behaviour but caps the whole preloader
at about two and a half seconds and skips it entirely under reduced motion.
The header is fixed, inset to the top, stacking order high, transparent over
the hero. Left: a menu button with two horizontal lines. Centre: the wordmark
logo placeholder. Right: an Invest button and a language-style label. Header
elements recolour between white and ink as sections pass beneath, with 600ms
colour and visibility transitions; the menu lines, logo and micro labels all
share that timing. Opening the menu reveals a full-screen overlay with large
display links: About the project, Location, Advantages, Apartments, Financial
indicators, Gallery, News, Construction progress, Contacts, plus a phone
label, the contact address stay@mirelavane.example shown mid-sentence, and a
Consultation button. Menu links stagger in with split-line reveals.

## §3 Hero

Full viewport, dark mountain render placeholder filling the frame, labelled
Hero render placeholder, hotel among pine slopes at dusk, with a subtle
ink overlay for legibility. Top-left micro label: Investment project. The h1
in display one, uppercase, white: A resort design hotel in Velmora. Beneath,
two figure blocks: Up to ten percent, forecast annual yield; Up to thirty
percent, capitalisation potential, each figure at display two size with a
micro label under it. A row of facts follows: Velmora, the Alder foothills;
Development by Northgate Group, a fictional developer; Construction timeline,
twenty twenty-six to twenty twenty-nine. One primary Invest in Mirela Vane
button, bronze fill sweep on hover. A scroll hint at the bottom edge. Hero
headline lines reveal with split-text masking on load after the preloader,
each line rising from below its mask.

## §4 Prologue, about and concept

Prologue: a centred display-three quotation, Here among the mountains, your
apartments become part of a larger story of hospitality; you become a
co-owner of the hotel and receive income from its work, with a Download the
presentation button beneath. About: eyebrow About us, headline Mirela Vane,
paragraph describing a premium design hotel in the heart of the fictional
town, combining contemporary architecture, highland craft authenticity and a
systematic investment model, with a Learn more button. Concept: eyebrow
Concept, a large statement that the hotel is the image of an old dream in
which the mountains reveal their true strength, a place where legend, nature
and modern comfort exist as one, closing with the refrain See you in the
dream, repeated as a display line. Wide image placeholders, aspect ratio 16
by 9, separate the three blocks, each with a caption label.

## §5 Location

Eyebrow Location, display headline Where the mountains speak. A horizontal
rail of landmark cards, each with an image placeholder, a name and a walking
time: Alder Falls, six minutes on foot; the Legend Park, five minutes; the
highland craft market, five minutes; the Shepherd Path, fifteen minutes; the
Mountains in Miniature park, thirty-one minutes; the Heritage Restaurant
museum, seven minutes. A paragraph places the hotel in the town centre, a few
minutes from the main sights, with the mountains as a daily reminder of the
scale of nature. A Consultation button and an address block follow: 6 Lantern
Lane, Velmora, Alder Province, written as fictional text. Location rows use
the micro label with a hairline under each row; the hairlines draw in from
zero to full width over 1200ms as rows enter the viewport, the single most
repeated rendered motion on the page.

## §6 Uniqueness and infrastructure

Eyebrow Uniqueness, headline What draws people to Mirela Vane. Six benefit
blocks, each a title, a short lead line and a list: Wellness and spa, with an
indoor pool, a collection of saunas and a salt room, relaxation and sleep
zones, cosmetology and massage rooms and a private adults-only spa unit with a
panoramic infinity pool; Food, with a main restaurant reworking highland and
European cooking, a rooftop restaurant and bar, a bakery cafe and a lobby bar;
Movement, with a fitness centre, group training zones, yoga and suspension
training, introduced by the playful line The sheep will lead you to yoga;
Business and coworking, with an art space for exhibitions and festivals and a
coworking and conference hall; Children, with a club, play zones, a special
menu and themed celebrations; Culture, reviving highland customs in a modern
format, carolling with a star, a midsummer bonfire festival and old mountain
traditions, plus a children's cultural camp teaching weaving, clay painting
and cheese making. A final block describes an authentic shop collaborating
with fictional makers on collectible objects. Show more buttons expand the
longer lists. Benefit rows brighten their micro labels from half to full
opacity on hover over 600ms.

## §7 Timeline and apartments

Construction timeline: display numerals for the start and finish years, with
three milestones, construction start in the first quarter of the first year,
first section complete in the first quarter of the final year, second section
complete in the same quarter, laid out on a horizontal hairline with markers.
Apartments: intro line, Panoramic apartments with generous terraces, for
resting alone, as a pair or with family, finished and ready to live in, with
interiors in a contemporary style and natural textures. Type tabs switch
between Studio, One bedroom, Two bedroom, Family and Premium layouts; the
active tab slides its padding and icon over 600ms with the in-out easing.
Each type panel shows a gallery slider of render placeholders with previous
and next controls and a counter, area from thirty-seven to one hundred and
five square metres written in words, price per square metre written in words
as one hundred seventy-one thousand nine hundred credits, guest capacity,
bedroom count, view description, terrace note and a fitted kitchen, bathroom,
climate system, wardrobe, safe, minibar, ironing equipment, television and
fast wireless list. Buttons: Ask the price, and Watch the video, opening a
modal with a labelled video placeholder. Gallery images scale very slightly
on hover over 1200ms, the card timing.

## §8 Finance, seasons and developer

Financial indicators, repeated as a marquee-like display band behind the
section: dividend payments start in the first quarter of the final year;
forecast yield eight to ten percent per year; capital growth after opening up
to thirty percent; instalments up to two years with a first payment from
thirty percent. Forecasts: payback period about ten to twelve years; average
annual occupancy about sixty-five percent. Extra advantages: thirty free
nights a year, year-round operation, and an in-house management company
handling marketing and bookings. A Become an investor button opens the
consultation modal. Seasons: a hold-and-drag comparison between Summer and
Winter panels; summer copy promises hiking, rafting, festivals and food
journeys, winter copy notes a ski resort thirty-five kilometres away keeping
guest flow stable. Developer: the fictional Northgate Group, twenty plus
years of experience, thirty-seven completed projects, seven international
property awards, presented as large figure blocks with micro labels. Gallery:
a full-width slider of render placeholders with drag hint, counter and arrows.

## §8A Motion Table

Trust order: CDP rendered events first, then CSS measured declarations with
variables resolved, then JavaScript literals. The stylesheet defines four
durations, short 400ms, medium 600ms, long 1200ms, and easings out
cubic-bezier(0.25, 1, 0.5, 1), in-out cubic-bezier(0.76, 0, 0.24, 1), in
cubic-bezier(0.5, 0, 0.75, 0), standard cubic-bezier(0.25, 0.1, 0.25, 1) and
write cubic-bezier(0.333, 0, 0.667, 1). The script registers the same curves
as named custom easings, Out, InOut, In and Write, which is why rendered and
declared easings agree. Captured rendered motion: 52 Animation-domain events
in the interact variant, dominated by 1200ms hairline visibility transitions
and 600ms colour transitions in the header and labels. No reduced-motion
block exists in the served CSS; the reduced-motion column is a replica
requirement.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Row enters viewport | Hairline divider, width and visibility | Zero width to full width rule | 1200ms, delay 0ms, rows stagger by entry order | cubic-bezier(0.25, 1, 0.5, 1) | Scroll-triggered once per row | CSS transition with intersection observer; free alternative identical | Rule appears at full width instantly | CDP rendered, 20 events |
| 2 | Section theme changes under fixed header | Header micro labels, logo, menu lines, color and visibility | White on dark to ink on light and back | 600ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | Driven by scroll position | CSS transition; free alternative identical | Instant recolour | CDP rendered, 16 events |
| 3 | Hover or focus | Primary button background fill, background-color and color | Transparent or ink fill to bronze fill sweep | 600ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transition on a fill layer; free alternative identical | Instant fill swap | CDP rendered |
| 4 | Click apartment type tab | Active tab padding-left, opacity and icon transform | Inactive tab to active tab with icon shifted | 600ms, delay 0ms | cubic-bezier(0.76, 0, 0.24, 1) | None | CSS transition; free alternative identical | Instant tab state | CDP rendered |
| 5 | Hover | Icon button background fill, scale and icon colour | Fill scale 0 to 1, icon ink to white, border colour swap | 600ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transition; free alternative identical | Instant state | CSS measured, variables resolved |
| 6 | Hover | Card image, transform scale | Resting image to slightly enlarged image inside clipped frame | 1200ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transition; free alternative identical | No scale | CSS measured, variables resolved |
| 7 | Hover | Benefit row micro label, opacity | Half opacity to full opacity, tooltip scale 0.5 to 1 and rise 32px to 0 | 400ms for label and tooltip, 600ms for row | cubic-bezier(0.25, 1, 0.5, 1); row uses cubic-bezier(0.25, 0.1, 0.25, 1) | None | CSS transition; free alternative identical | Instant opacity, tooltip shown without rise | CSS measured, variables resolved |
| 8 | Load and scroll into view | Split headline lines, transform and opacity | Lines masked below, rising into place, words and characters in some headings | 1200ms to 1600ms per line group, stagger about 30ms per character or 250ms per line step | Out cubic-bezier(0.25, 1, 0.5, 1) and InOut cubic-bezier(0.76, 0, 0.24, 1) | Scroll-triggered, once | GSAP with SplitText and ScrollTrigger; free alternative is manual line splitting with intersection observer and CSS transitions | Lines shown in place, no mask rise | JS literal |
| 9 | First visit load | Preloader sequence, panels and wordmark | Loading state to revealed hero, shorter on repeat visits in the same session | Intro about 2500ms total in the replica cap, repeat about 1000ms | InOut and Out curves above | Blocks scroll until complete | GSAP timeline; free alternative is a CSS keyframe sequence | Preloader skipped entirely | JS literal |
| 10 | Scroll | Whole page inertial smooth scrolling | Wheel steps eased into a continuous glide, synced with scroll triggers | Duration parameter about 1200ms feel, delay 0ms | Exponential ease-out family | Smooths vertical scrolling; touch uses native behaviour | Lenis-style smooth scroll; free alternative is native scrolling | Disabled, native scrolling | JS literal |
| 11 | Drag | Seasons comparison and gallery sliders, transform | Panel follows pointer, snaps to season or slide | 500ms snap, delay 0ms | power4 out family, cubic-bezier(0.25, 1, 0.5, 1) equivalent | Horizontal drag, page scroll locked during drag | Swiper-style slider; free alternative is scroll-snap with drag handling | Buttons only, instant slide change | JS literal |
| 12 | Click consultation or price button | Modal panel, opacity and transform | Hidden panel to centred form panel with backdrop | 600ms, delay 0ms | cubic-bezier(0.76, 0, 0.24, 1) | Page scroll locked while open | Small script with CSS transition; free alternative is the native dialog element | Instant open and close | CSS family value, replica choice |
| 13 | Click question row | FAQ answer, height and opacity | Closed answer to open answer, one open at a time | 600ms, delay 0ms | cubic-bezier(0.76, 0, 0.24, 1) | None | Native details element or small script; free alternative identical | Instant expansion | CSS family value, replica choice |
| 14 | Hover | Close icon, transform translateX | Icon at rest to icon shifted fully across its box | 600ms, delay 0ms | cubic-bezier(0.25, 1, 0.5, 1) | None | CSS transition; free alternative identical | No shift | CSS measured, variables resolved |

Ambient loops in the script, such as slow background drifts of five to
twenty-four seconds with linear or elastic easing on decorative marks, are
optional flavour; if included they must pause off-screen and vanish under
reduced motion. They are not required for the replica to read correctly.

## §9 News, updates and investor call to action

Two update rails: News, with three fictional article cards carrying dates
written out in words and headlines about investing in the mountains, the
tourism potential of the town and a design hotel opening; and Construction
progress, with monthly update cards from spring to late autumn of the current
fictional year, each a render placeholder, a date and a short title, plus a
showroom card describing a thirty-seven square metre studio showroom. Each
rail has a See all button. Then a full-width investor band: Every investor
becomes a co-owner of a premium design hotel that redefines rest at the level
of feeling, aesthetics and meaning. Become part of the legend, with an Invest
button, the fictional phone label and the address stay@mirelavane.example
placed mid-sentence. A drag-to-scroll hint, Drag to scroll, appears on the
rails in micro label type.

## §10 FAQ, contacts, modal and footer

FAQ: eyebrow Answers to key questions, headline Everything worth knowing,
eight question rows with numbered markers: what income depends on, answered
with occupancy and a conservative model of two hundred thirty-seven days a
year; whether owners can stay, up to thirty free nights a year; selling at
any time; why dividends are paid per square metre; completion guarantees and
licences; why not buy a flat and rent it alone, answered with professional
service and occupancy; who manages the hotel; how and when dividends are
paid, annually in proportion to area from the first quarter of the opening
year; and instalment schemes of one hundred percent, fifty-fifty and
thirty-seventy. Contacts: the hotel address, two sales office addresses in
fictional towns, phone label and contact address. Consultation modal: title
We will share details and answer your questions, name and phone fields, a
privacy consent line, a Send request button, and success and error states,
Thank you, we will contact you soon, and an error message asking to try
again. Footer: copyright line with the fictional brand, Privacy policy link,
and the menu link list repeated.

## Responsive

Breakpoints at 991px, 767px and 479px, with a landscape coarse-pointer rule
below 991px. The fluid type scale compresses: at 390 by 844 the display one
size computes to about 12px in the reference because the scale ratio changes,
which the replica should treat as a floor problem and instead clamp display
headlines to a readable minimum of 34px on phones while keeping the same
proportions between levels; record this as a deliberate deviation for
legibility. Verified mobile behaviour: no horizontal overflow at 390px width,
page height about 24263px, header stays fixed with menu and invest actions,
rails become swipeable with snap, apartment tabs scroll horizontally, benefit
blocks stack, timeline turns vertical. Spacing units compress from the
desktop scale to roughly two thirds. Touch targets stay at least 44px.

## What does not exist

No booking engine, no room availability calendar, no currency amounts or
symbols, no real map embed, no live chat, no cookie banner in the replica
even though a consent script ships with the reference, no countdown, no
custom cursor, no canvas or WebGL scene, no audio and no auto-playing sound.
There is no reduced-motion stylesheet in the original and no separate mobile
site; the replica adds the fallback behaviour and the headline clamp anyway.
Do not add any of these.

## Build

Build as one static page with one stylesheet and one script, or a small
component build with the same output. Order: preloader, fixed header and menu
overlay, hero, prologue, about, concept, location, uniqueness, timeline,
apartments with tabs and gallery sliders, finance, seasons drag comparison,
developer, gallery, news and construction rails, investor band, FAQ,
contacts, footer, consultation modal. Implement split-line reveals with a
free manual splitter or GSAP and ScrollTrigger equivalents, hairline drawing
with intersection observers, inertial scrolling with a Lenis-style library or
native fallback, sliders with scroll-snap plus drag. Every colour, size and
timing comes from section 1 and section 8A. Placeholder boxes carry visible
labels and dashed inner borders so reviewers can see where renders, films and
photographs belong.

## Verify

Check at 1920 by 1000 and 390 by 844: no horizontal overflow; preloader plays
once per session, shorter on repeat, absent under reduced motion; hero
headline lines rise from masks; header recolours over light and dark sections
in 600ms; hairlines draw in 1200ms on entry; button fills sweep in 600ms;
apartment tabs slide in 600ms with the in-out curve; card images scale over
1200ms; benefit labels brighten and tooltips rise; seasons panel drags and
snaps; gallery counters and arrows work; FAQ opens one answer at a time;
modal traps focus, closes on Escape and shows success and error states;
smooth scrolling is present on desktop and absent under reduced motion;
every placeholder is labelled; all copy is fictional English with amounts in
words and no real brand, place, person or contact detail anywhere.
