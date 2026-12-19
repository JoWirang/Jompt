---
title: Tavira Veyra
sourceUrl: https://khanhnguyen.design/
siteType: Portfolio
author: agot
tags: portfolio, horizontal-scroll, editorial, designer, dark
---

# Tavira Veyra

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-designer portfolio as a faithful structural and behavioural replica.
The person, projects, clients, city, and copy in this specification are
fictional placeholders. Reproduce the layout logic, panel order, typography
contrast, colour temperature, and motion timings exactly as specified, and
do not substitute a generic vertical portfolio template.

## Goal

Build a dark, editorial, horizontally travelling portfolio for an
independent designer named Tavira Veyra. Vertical wheel input, trackpad
scroll, keyboard scroll, and touch drag must move the visitor sideways
through a sequence of full-height panels: hero, decade intro, about chapter,
work collage, selected work, services, clients, and contact. Supporting
pages repeat the same visual system for an about page, an all-work index,
and five project detail pages connected by a cycling next-project chain.
The finished site must feel like a printed folio that slides: warm near-black
grounds, bone-coloured serif display type, small mono-like labels, thin
rules, generous negative space, and restrained link underlines rather than
buttons, cards with shadows, or bright calls to action.

## Rules

- Keep exactly one level-one heading on the home page, one on the about
  page, one on the all-work page, and one on each project detail page.
- The home hero heading is the designer's name in uppercase serif, split
  into word spans so the intro can rise line by line. Do not add a second
  heading for the tagline, chapter labels, or panel titles.
- Every photograph, portrait, project thumbnail, and mockup is a labelled
  placeholder panel with a caption naming what belongs there. Never use a
  real person's photograph and never hotlink an external image.
- Contact is by email and social profile links only. There is no contact
  form, no telephone number, no street address, no booking widget, no shop,
  no cart, and no price anywhere. Write the email as
  hello@taviraveyra.example in the footer and menu, always followed by more
  words in the same sentence so the address never ends a sentence.
- Social links point to placeholder profile addresses on the same fictional
  domain pattern, for example profiles at taviraveyra.example with a label
  naming the network, followed by explanatory text.
- Do not invent motion values. Section 8A labels every timing by source:
  rendered capture first, then measured stylesheet values, then script
  literals, then live observation. Anything marked not recorded must be
  implemented with a plain, immediate state change or the closest measured
  system value, and the code comment must say the original timing was not
  recorded.
- The intro must never trap the visitor. If scripting fails, the hero is
  simply visible, the menu button is enabled, and horizontal travel still
  works through native overflow.
- Respect reduced-motion preferences for the underline system exactly as
  specified in section 8A. The original had no stylesheet rule disabling
  the scripted horizontal travel or the intro, so record that absence in a
  comment rather than silently claiming a fallback that was not observed;
  still provide a skip-intro control for keyboard users.
- No cookie banner, accordion, tab set, carousel, modal dialog other than
  the menu overlay, search box, or newsletter field exists. Do not add any.

# Replica Specification

## §1 Palette and type

Measured stylesheet colours, warm and desaturated throughout:

- Deepest ground: #1f1d1b
- Raised panel ground: #262220
- Secondary panel ground: #2e2b28
- Rule and border tone: #34312e
- Muted brown-grey surface: #3a3632
- Mid grey-brown for inactive menu words: #5f5a54
- Warm taupe for labels and captions: #8a8178
- Pale stone for secondary text: #b8b3ac
- Bone for display type and primary text: #d8d1c8

Use #1f1d1b as the default page ground, #262220 and #2e2b28 to separate
adjacent horizontal panels without visible seams, #34312e for hairline
borders, #8a8178 for chapter labels and metadata, #b8b3ac for paragraph
text on dark, and #d8d1c8 for headings. Inactive menu words use #5f5a54 and
the active word uses #d8d1c8. There is no saturated accent colour; emphasis
comes from scale, serif contrast, and underline movement. Placeholder image
panels use #3a3632 with a #8a8178 caption and a thin #34312e border.

Type system: an editorial serif with light weight, high stroke contrast,
and tight leading for the name, chapter headlines, and project titles; a
neutral grotesque sans in regular and medium weights for body copy, labels,
and navigation; and a system mono stack only for small technical labels
such as coordinates and edition marks. Free substitutes that preserve the
contrast are Fraunces or Playfair Display for the serif and Inter or Archivo
for the sans. The hero name is uppercase, leading 1.0, letter-spacing
slightly tight, and sized fluidly so that at a 390px wide viewport it
renders at 90px with no horizontal overflow, as measured in rendered
capture. Chapter headlines are uppercase serif at roughly one third of the
hero size. Body copy is 16px to 18px with 1.5 line height. Labels are 11px
to 13px, uppercase, letter-spacing 0.08em. Numerals in counters and years
use the sans with tabular figures where available.

Layout constants: a fixed header rail, 64px wide on desktop at the left
edge and a full-width top bar below the medium breakpoint, with 20px inline
padding and 16px block padding in the top-bar form. Panels are 100svh tall.
Content gutters are 20px on small screens and grow fluidly with a scale
variable on desktop. Hairlines are 1px. Corner radius is effectively zero
except on placeholder thumbnails, which may use 2px. There are no drop
shadows.

## Header rail and live clock

The fixed header contains a small wordmark, a menu button, the fictional
city label Port Lissane, and a live clock labelled with a fixed offset,
written as GMT+2 in parentheses beside the time. The clock updates once per
minute and shows hours and minutes in 24-hour form. During the intro the
menu button is disabled and visibly dimmed; it enables when the hero
settles. The header background, text colour, and border colours transition
together when the panel beneath changes tone: 500ms,
cubic-bezier(0, 0, 0.2, 1), delay 0ms, confirmed by rendered capture across
background-color, color, and all four border colours. One list element also
fades opacity over 500ms with the same easing in rendered capture, so use
that pairing for header-adjacent fades. The header itself starts at opacity
0 during the intro and becomes fully visible with the hero.

## Intro sequence

On every fresh load and every reload, a black screen plays a year-counting
intro: years advance from 2013 to 2026 while large letterforms rise into
place, then the hero is revealed and scroll position resets to the start.
The menu button stays disabled for the whole intro. Duration, delay, and
easing for the year counter and letter rise were observed live but not
recorded as measured values, so implement them as a short scripted sequence
and mark the timing not recorded in a comment; do not present an invented
number as measured. The intro row is excluded from the motion table count.
Provide a visible skip control and honour the Escape key. After the intro,
the hero must be pixel-stable: two frames sampled about two seconds apart
in live observation differed by only 2.29 percent of sampled pixels, the
difference being the subline still settling, so no looping hero animation,
parallax drift, or blinking element may run at rest.

## Hero panel

The first panel is a dark brown-black field with the name TAVIRA VEYRA in
huge uppercase serif, split into two word spans with inline-block words so
each line can rise independently. Beneath it, the subline reads:
Independent designer based in Port Lissane, focused on thoughtful,
considered digital work. Supporting lines read A journey through years of
design and Open for collaborations. A SCROLL cue with a thin directional
mark sits near the lower edge. The city label and live clock from the
header remain visible. Claim counters appear in the hero or the following
panel as plain text figures: 10+ years of design experience, 9+ years of
work experience, 100+ projects completed, 48+ happy clients, and 12+ awards
won. Keep these as typographic statements separated by hairlines, never as
badge cards. The footer edition mark reads FOLIO, EDITION, with a copyright
line for the current year, placed at the end of the journey rather than in
the hero.

## Decade intro panel

The second panel carries the headline A JOURNEY THROUGH YEARS OF DESIGN, the
paragraph: For over a decade, I have been shaping digital experiences where
design is more than decoration. It is the way a product thinks, moves, and
connects with people. A counter reads 01 / 04 and a year range reads
2026 to 2013, written with an em dash between the years. The panel is mostly
empty space; the headline and paragraph occupy one column and the counter
sits at a panel corner in taupe label type.

## About chapter panel

The third panel is labelled CHAPTER I / ABOUT ME with the headline
DESIGNING WITH PURPOSE. A placeholder portrait panel, captioned as a
designer portrait in front of an archive cabinet, sits beside the text:
Hi, I am Tavira Veyra, a designer with a sharp eye for detail and a soft
spot for clean, expressive design. A closing line in spaced capitals reads
FROM IDEAS TO IMPACTFUL DIGITAL EXPERIENCES. The portrait placeholder keeps
the archive-cabinet caption so a builder knows the intended composition
without using a real photograph.

## Work collage panel

The fourth panel is titled THE WORK and shows a collage of project thumbnail
placeholders at varied sizes, slightly overlapping, each captioned with a
fictional project name. Tiles are small and some are intentionally soft or
cropped. No hover effect was verified on these tiles: a live hover attempt
could not target them reliably and produced no confirmed visual change, so
tiles are static links or plain placeholders with no invented zoom, tilt,
or reveal. Keep the collage dense enough to read as a wall of work, with
the title set in large serif over or beside it.

## Selected work panel

The fifth panel is labelled CHAPTER II / RELATED WORK with the heading
Selected work and five project cards in a horizontal row that continues the
sideways travel. The fictional projects, in order, are Vela Money, a
fintech lending site; Fernloop, a plant-care companion app; Oakmere, a
furniture shop site; Courtyard Living, a property and asset site; and Aster
Wealth, a financial services site. Each card shows a placeholder cover, the
project name in serif, a category label, and an arrow that appears on hover
or focus: arrow opacity transitions over 300ms ease-out and arrow transform
over 450ms cubic-bezier(.22, 1, .36, 1), both measured in the stylesheet.
A footnote in label type reads: LIVE SITE UNAVAILABLE FOR SOME INACTIVE OR
INCOMPLETE PROJECTS, preceded by a small asterisk-like glyph. Clicking a
card opens that project detail page. A separate View all work link leads to
the all-work index. Card hover beyond the arrow showed no clear visual
change in live observation, so do not add image scaling or colour washes.

## Services panel

The sixth panel is labelled CHAPTER III / SERVICES with the headline WHAT
I DO and three numbered services separated by hairlines. First, 01 Website
Design: Designing modern, responsive websites that look great on any
screen. Second, 02 Product Design: Designing intuitive and engaging mobile
apps and digital products. Third, 03 Brand Identity: Creating distinctive
brand identities that make businesses stand out. Each service carries the
small label DESIGN, DEVELOPMENT. Numbers are taupe, titles are serif, and
descriptions are sans at body size. No prices, packages, or enquiry buttons
appear here.

## Clients panel

The seventh panel is labelled CHAPTER IV / CLIENTS with the headline WORK
SPANNING BRANDS, PRODUCTS, AND DIGITAL TEAMS. Below it, a plain text list
of fictional client names in large serif or medium sans: Lumen Trust,
Workhaven, Autonomo, Studio Vela, Glasspine, and the closing words And
more. Names are separated by hairlines or generous line spacing. No client
logos are used; the list is typographic only. Hover behaviour on client
names was not verified, so keep them static text.

## Contact panel and footer

The final panel is labelled CHAPTER V / CONTACT with the headline WHERE
STORIES FIND THEIR FORM and the label CONTACT TO above the email address
hello@taviraveyra.example written large in serif, with the sentence
continuing after the address. Social links for a photo network, a portfolio
network, and a professional network sit below in label type, each pointing
to a placeholder profile at taviraveyra.example with descriptive text after
the address. The footer carries the copyright line and the FOLIO, EDITION
mark. There is no form, no telephone number, and no postal address.

## Menu overlay

Activating the menu button opens a full-screen dark overlay. Four large
words stack vertically: HOME, ABOUT, WORKS, CONTACT. The current page word
is bone coloured and the others are #5f5a54. A CLOSE control sits at the
top right and social links sit at the bottom right. HOME leads to the home
page, ABOUT to the about page, WORKS to the all-work page, and CONTACT is
the email link hello@taviraveyra.example followed by the words write any
time in the same line. Overlay open and close timing was observed live but
not recorded as a measured value; implement an immediate or short fade and
label it not recorded. Focus moves into the overlay on open, Escape closes
it, and focus returns to the menu button. Link underlines inside the
overlay use the underline system from section 8A.

## Link underline system

Underlines are the signature micro-interaction and the only keyframed
animation in the measured stylesheet; exactly two underline keyframe
sequences exist. The from-variant underline transitions transform over
400ms ease-in-out. The to-variant underline transitions transform over
400ms cubic-bezier(.21, 0, .32, 1). Each variant has a fill phase and a
clear phase driven by a data attribute set by script: fill runs the
fill-forward keyframes for 400ms with the variant easing and forwards fill
mode, and clear runs the clear-forward keyframes for 400ms with the variant
easing and forwards fill mode. The visual result is a 1px line that sweeps
in under the link text on hover or focus and sweeps out on leave, with the
two variants entering from opposite directions. Base underline classes are
present in the served markup; the phase attribute is script state, and the
fill and clear movements were observed live on links.

## About page

The about page keeps the header rail, clock, menu, and dark palette. Its
single heading is the designer name in uppercase serif. Copy blocks read: A
decade in design, grounded in craft and driven by curiosity. I am Tavira
Veyra, a senior product designer with 10+ years of experience crafting
digital products that are both beautiful and purposeful. A section headed
Career Journey lists five roles with year ranges: 2023 to now, Senior
Product Designer at Lumen Trust; 2021 to 2023, Product Designer at
Autonomo; 2020 to 2022, Interface Designer at Studio Vela; 2019 to 2020,
Junior Interface Designer at Glasspine; 2016 to 2019, Graphic Designer at
an unnamed agency. A lifestyle line lists football, watches, aquariums, and
martial arts. Hovering the word football turns the word dark against a
light chip and reveals a small black-and-white placeholder photograph,
captioned as three players statue in front of a stadium, with a caption in
capitals naming a fictional club, NORTHFIELD UNITED. Reveal timing was
observed live but not recorded. A closing block headed Beyond the screen
reads: I am always learning, new skills, new tools, new ways to solve
problems and grow as a designer.

## All-work page and inline detail

The all-work page heading is ALL WORK. Five rows list number, category,
year, and name: 01 Fintech 2026 Vela Money; 02 Lifestyle 2025 Fernloop;
03 E-commerce 2025 Oakmere; 04 Real Estate 2024 Courtyard Living;
05 Financial Services 2024 Aster Wealth. Row links are in-page anchors:
activating a row opens that project detail inline on the same page without
navigation, and the page heading becomes the project name. A Back to works
control returns to the list. This inline behaviour coexists with the
standalone detail pages reached from the home cards; implement both. Arrow
motion on rows reuses the measured 300ms opacity and 450ms transform
pairing.

## Project detail pages

Each detail page has one heading, the project name in uppercase serif, a
metadata block with client, year, scope, and a See It Live link, an
overview paragraph, placeholder gallery panels below the fold, the shared
contact footer, a Back to works link, and a next-project link. The chain
cycles: Vela Money to Fernloop to Oakmere to Courtyard Living to Aster
Wealth and back to Vela Money. Fictional details: Vela Money, client Lumen
Trust, year 2026, scope Designer and site builder, overview: A modern money
lending website, designed to feel trustworthy and effortless, making it
easy for users to borrow with confidence. Fernloop, client Fernlab, year
2025, scope Product Designer, overview: A plant care app designed to help
users keep track of their plants, care routines, reminders, and growth.
Oakmere, client Case Study, year 2025, scope Designer and site builder,
overview: An online shop for a furniture brand, bringing together
collections of tables, chairs, storage, and sofas with product details and
a shopping experience. Courtyard Living, client Case Study, year 2024,
scope Designer and site builder, overview: A website for a property and
asset management company, presenting its projects, expertise, company
profile, and career opportunities. Aster Wealth, client Case Study, year
2024, scope Designer and site builder, overview: A financial services
website covering investment management, wealth management, research, and
other services. See It Live links point to placeholder addresses at
taviraveyra.example with the project slug in words after the address, never
to a real external site.

## §8A Motion Table

Trust order applied per row: rendered capture, then measured stylesheet,
then script literal, then live observation. Unobserved or unmeasured rows
say not recorded and must not be given invented numbers.

| # | Movement | Trigger | Element and property | From to | Duration | Delay and stagger | Easing | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Header tone change | Panel tone change while travelling | Header background-color, color, border colours | Panel tone A to panel tone B | 500ms | 0ms, no stagger | cubic-bezier(0, 0, 0.2, 1) | Rendered capture, 17 events total |
| 2 | List fade | Intro completion | List element opacity | 0 to 1 | 500ms | 0ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| 3 | From-variant underline | Link hover or focus | Underline pseudo-element transform | Scaled out to scaled in | 400ms | 0ms | ease-in-out | Measured stylesheet |
| 4 | To-variant underline | Link hover or focus | Underline pseudo-element transform | Scaled out to scaled in | 400ms | 0ms | cubic-bezier(.21, 0, .32, 1) | Measured stylesheet |
| 5 | From-variant fill phase | Script sets fill phase | Underline fill-forward keyframes | Empty to full | 400ms, forwards | 0ms | ease-in-out | Measured stylesheet, movement observed live |
| 6 | From-variant clear phase | Script sets clear phase | Underline clear-forward keyframes | Full to empty | 400ms, forwards | 0ms | ease-in-out | Measured stylesheet, movement observed live |
| 7 | To-variant fill phase | Script sets fill phase | Underline fill-forward keyframes | Empty to full | 400ms, forwards | 0ms | cubic-bezier(.21, 0, .32, 1) | Measured stylesheet, movement observed live |
| 8 | To-variant clear phase | Script sets clear phase | Underline clear-forward keyframes | Full to empty | 400ms, forwards | 0ms | cubic-bezier(.21, 0, .32, 1) | Measured stylesheet, movement observed live |
| 9 | Work arrow fade | Card or row hover or focus | Arrow opacity | 0 to 1 | 300ms | 0ms | ease-out | Measured stylesheet |
| 10 | Work arrow slide | Card or row hover or focus | Arrow transform | Offset to resting position | 450ms | 0ms | cubic-bezier(.22, 1, .36, 1) | Measured stylesheet |
| 11 | Duration utility short | Element state change | Elements carrying the 300ms utility | State A to state B | 300ms | 0ms | Not recorded per element | Measured stylesheet |
| 12 | Duration utility long | Element state change | Elements carrying the 500ms utility | State A to state B | 500ms | 0ms | cubic-bezier(0, 0, 0.2, 1) where rendered | Measured stylesheet and rendered capture |
| 13 | Opacity utility | Element state change | Opacity transition utility | State A to state B | 150ms | 0ms | cubic-bezier(.4, 0, .2, 1) system default | Measured stylesheet |
| 14 | Horizontal travel | Vertical wheel, trackpad, keys, touch | Panel track transform | Panel to panel, continuous | Not recorded | Not recorded | Not recorded | Live observation, script driven |
| 15 | Intro years and letter rise | Page load and reload | Year counter and heading word spans | Black screen to hero | Not recorded | Not recorded | Not recorded | Live observation, excluded from count |
| 16 | Live clock | Time passing | Header clock text | Minute to minute | Not recorded | 60s tick inferred from minute display | Not applicable | Live observation |
| 17 | Menu overlay | Menu button | Overlay visibility | Closed to open | Not recorded | Not recorded | Not recorded | Live observation |
| 18 | Hobby word photo reveal | Hover on the football word, about page | Word colour and small photo | Hidden to shown | Not recorded | Not recorded | Not recorded | Live observation |
| 19 | Project card hover beyond arrow | Card hover | Card surface | No clear change observed | Not recorded | Not recorded | Not recorded | Live observation, no verified change |
| 20 | Collage tile hover | Tile hover | Thumbnail tile | Not verified | Not recorded | Not recorded | Not recorded | Not recorded |

Dominant measured durations across the stylesheet were 400ms six times,
150ms four times, 300ms twice, 500ms once, and 450ms once, with no measured
delays. Dominant easings were cubic-bezier(.4, 0, .2, 1) four times,
ease-in-out three times, and cubic-bezier(.21, 0, .32, 1) three times.
Script-literal grep isolated no usable duration or easing literals for this
site, so no row rests on a script literal; the horizontal travel, intro,
clock, and overlay are script driven with timings not recorded. A suitable
free implementation stack is plain script with a requestAnimationFrame
loop for horizontal travel, or GSAP with ScrollTrigger as a free
alternative; either must preserve the measured stylesheet timings above
rather than replacing them with library defaults. Scroll behaviour: wheel
delta maps to horizontal translation, travel is continuous rather than
snapped panel by panel, the header tone updates as panels pass, and reload
resets travel to the hero while replaying the intro.

Reduced motion: the measured stylesheet contains three reduced-motion
declarations. Under a reduce preference, both underline variants lose their
transition, all four underline phase animations are disabled, and elements
marked to reduce motion are forced to opacity 1. Replicate exactly that.
No stylesheet rule disables the scripted horizontal travel or intro under
reduce, and that absence must be stated in a code comment.

## Responsive

Breakpoints measured in the stylesheet sit at 40rem, 48rem, 64rem, 80rem,
and 96rem. Below the medium breakpoint the header becomes a top bar instead
of a left rail. Rendered capture at 390px wide by 844px tall measured the
hero heading at 90px, document scroll width equal to the 390px viewport,
and no horizontal overflow, with a tall scroll height of 8132px in the
emulated layout. On small screens panels may stack vertically in the same
order if horizontal travel would crush the serif headlines, but the order,
copy, counters, and contact ending must not change, and the name must never
overflow its panel. Selected-work cards become a vertical list, the collage
becomes a two-column grid, services and clients keep hairline separation,
and tap targets for menu, close, cards, and rows are at least 44px tall.
Live mobile observation was not performed in the original session, so these
small-screen rules rest on stylesheet breakpoints and rendered emulation,
not on a handset check.

## What does not exist

There is no price, package, rate card, shop, cart, checkout, booking system,
contact form, newsletter field, search, account, login, cookie banner,
accordion, tab interface, carousel, slider, audio, video player, map,
street address, or telephone number. There are no client logos, no award
badges, no testimonial carousel, and no social feed embed. Project galleries
below the fold on detail pages were not fully scrolled in observation, so
their exact panel count is not recorded; use three to five placeholder
panels per project and label them as gallery placeholders. External live
project sites and social profiles were recorded as links only and never
opened, so nothing about their content belongs in this replica.

## Build

Build a static site with semantic landmarks, one heading per page, split
word spans in the hero name, a fixed header rail that becomes a top bar on
small screens, a horizontal panel track driven by wheel, keyboard, and
touch with native overflow fallback, an intro overlay with skip control and
disabled menu state, a full-screen menu overlay with focus management, the
two-variant underline system with script-set fill and clear phases, work
cards and rows with the measured arrow pairing, an about page with the
hobby-word photo reveal, an all-work page with inline detail opening, five
project detail pages with a cycling next-project chain, a live minute
clock, and placeholder panels for every image. Keep all copy fictional as
specified, keep the email hello@taviraveyra.example mid-sentence wherever
it appears, and put source labels in comments beside each motion value so a
future editor can tell rendered, measured, and not-recorded timings apart.

## Verify

Check that the home page has exactly one level-one heading and that it reads
as the fictional name in uppercase serif. Travel the full panel sequence by
wheel, keyboard, and touch and confirm the order hero, decade intro, about,
collage, selected work, services, clients, contact. Reload and confirm the
intro replays, travel resets, and the menu is disabled until the hero
settles. Open and close the menu by pointer, keyboard, and Escape. Hover
and focus links and confirm both underline variants fill and clear in
400ms with their specified easings. Hover a work card and confirm the arrow
fades in 300ms and slides in 450ms. Open each project from the home panel,
follow the next-project chain through all five and back to the first, then
open the all-work page and confirm rows open detail inline without
navigation and Back to works restores the list. Confirm the clock advances,
the email address never ends a sentence, no price or form exists anywhere,
reduced-motion disables the underline system and forces marked elements
visible, and a 390px viewport shows the 90px hero heading with no
horizontal overflow.
