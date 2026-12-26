---
title: Horizon Deeptech Fund — Capital for Shared Resilience
sourceUrl: https://www.nif.fund/
siteType: Finance
author: agot
tags: venture fund, deep tech, dark hero, logo ticker, portfolio slider
---

# Horizon Deeptech Fund — Capital for Shared Resilience

## Role

You are a senior front-end engineer and motion designer building a single
homepage for Horizon Deeptech Fund, a fictional venture fund backed by a
fictional coalition of partner nations. Work only from this specification.
Every organisation, company, person, figure, place and sentence in the
build is invented for this exercise; do not import real fund names, real
portfolio companies, real logos, real photography or real copy from
anywhere else. Media are labelled placeholder boxes stating aspect ratio,
crop intent and colour note. Company logos in the ticker are fictional
wordmark placeholders drawn as text, never traced or copied marks.

## Goal

Reproduce the measured feel of a dark, confident institutional fund site:
a full-viewport hero over moving imagery with a huge light-weight
headline whose words and emphasised characters rise out of masks, a dark
mission section with three large statistics that count up on digit reels,
a dark focus section, a bright cyan logo ticker, a dark tabbed section
about three investment themes with a fading media panel, a pale feature
slider of portfolio highlights, a white news grid, a cyan newsletter call
to action, and a dark footer. Rendered height at a 1920 by 1000 viewport
is roughly seven thousand nine hundred and thirty-three pixels. The visual
system is almost binary: deep navy and electric cyan against white and
pale ice, one light sans at large sizes, square corners, hairline rules,
and motion that mixes a few rendered CSS transitions with a richer layer
of scripted reveal work whose exact values are tabled in section 8A.

## Rules

- One self-contained page. No external fonts, images, video files or
  libraries are required to open it; use the fallback stacks in section 1
  and placeholder boxes for every visual.
- Fictional everything: fund, coalition, companies, people, figures and
  copy are invented. Money amounts are written in words, for example one
  point five billion credits of co-investment attracted, never with a
  currency symbol or currency code.
- Links and email addresses use the reserved example domain and are never
  the final token of a sentence.
- Motion values in section 8A are measured. Keep durations, delays,
  staggers and easings exactly as tabled and keep the source label on each
  row. Rows labelled JS are script literals; rows labelled CDP are
  rendered events captured from the live page; rows labelled CSS are
  stylesheet measurements.
- Reduced motion is a first-class state, as it is in the measured build:
  scripted reveals, counters, parallax and autoplay check the preference
  and stand down, and the stylesheet stills the ticker. The page must be
  complete and legible with every animation removed.
- Keyboard parity for tabs, sliders, menu and forms, with visible focus
  and correct tablist semantics where section 8A and the section notes
  require them.
- Do not add sections listed under What does not exist.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet tokens and rendered sections:

- Deep navy #051230 — hero, mission, focus, tabbed themes and footer
  ground; also the pixel-grid reveal colour on dark panels.
- Electric cyan #22C7FF — logo ticker ground, newsletter call-to-action
  ground, reveal pixels on dark ground, small accents and focus hints.
- Pale ice #EAF3FD — body ground behind light sections and the portfolio
  feature slider ground.
- Pure white #FFFFFF — news grid ground, text on navy, cards.
- Ink black #000000 — text on cyan, ice and white.
- Mid grey #CACACA — quiet borders and inactive marks on light ground.
- Translucent black at ten percent for news-grid hairlines, at fifty and
  twenty-five percent for scrims, and white at eight percent for reveal
  backing on dark ground. A selected tab wash is grey at roughly nine
  percent opacity.
- No other hues. In particular there is no gradient brand wash; sections
  are flat colour fields that butt against each other edge to edge.

Type: one grotesque sans in the spirit of Studio Feixen Sans, falling
back through Inter, Roboto, Helvetica Neue, Arial Nova, Nimbus Sans and
Arial. Weights are light three hundred for display and body, medium five
hundred sparingly, bold seven hundred for small uppercase labels. Body
text renders at twenty-four pixels on twenty-eight point eight line
height, weight three hundred — unusually large and light, and central to
the institutional calm. Hero headline ninety-six pixels, line height one
hundred point eight, letter spacing minus point nine six pixels, weight
three hundred, white, uppercase in effect through copy casing. Section
headlines forty-eight pixels on fifty-seven point six line height, weight
three hundred. One newsletter headline renders near sixty pixels on
seventy-two line height. Small uppercase labels, such as the portfolio
companies label, are twenty-four pixels bold. Navigation is twenty-four
pixels light with uppercase logo lockup text. A monospace stack exists for
figures and meta labels only. Display text is never bold; authority comes
from scale and space.

Spacing tokens measured: base spacing unit a quarter rem, gutter three
rem, and fluid section paddings — extra small max of three rem or three
point one three viewport-width units, small max of three rem or four
point one seven, medium max of three rem or five point two one, large max
of three rem or six point two five, extra large max of three rem or eight
point three three. Corners are square. Rules are one pixel hairlines.
Buttons are rectangular with generous horizontal padding; primary buttons
on navy are white or cyan with ink text, and text links carry a small
arrow.

## §2 Header and menu

A fixed header, one hundred and twenty pixels tall in the captured pass,
transparent over the hero, white text: fictional fund lockup left — a
simple geometric placeholder mark plus uppercase fund name — and
navigation right with five entries, About, Portfolio, News and Insights,
Team, Jobs, plus a Contact button. Link colour transitions run two
hundred and fifty milliseconds with cubic-bezier point four, zero, point
two, one; that exact transition was captured rendered eleven times during
scripted hovering, and the logo lockup opacity transition at the same
timing was captured twice, so both are rendered facts. On load, after the
hero reveal label point, the header slides down from translateY minus one
hundred percent over eight hundred milliseconds with an expo-style
power-three-out ease, then clears its transform. Below the large
breakpoint the navigation collapses to a menu toggle opening a full-screen
nav panel; opening sets aria-expanded true, swaps the toggle label to
Close menu, makes the page content inert, traps focus inside the panel,
and Escape closes it and restores the page. Menu links are large, light,
uppercase, stacked with hairlines.

## §3 Hero

Full viewport height, measured one thousand pixels at the captured
viewport, deep navy #051230 ground, a moving-image placeholder covering
the panel labelled as a muted looping film of engineers testing fictional
equipment at dawn, with separate desktop and mobile crops noted; the
measured build swaps the film source at a nine-hundred-pixel breakpoint,
preserving playback position across the swap, and the build should note
that behaviour even with placeholders. Over the film sits a panel with a
pixel-pattern decoration and the headline: Twenty-Five Partner Nations.
One Shared Mission. with the final words emphasised. Two buttons sit
under the headline, for example Explore the Portfolio and Meet the Team,
plus a small eyebrow label. Entrance choreography, measured in script:
the headline is split into masked words and characters; plain words rise
from yPercent one hundred and ten over one thousand one hundred
milliseconds expo-out with ninety-millisecond stagger; emphasised
characters rise the same distance over eight hundred milliseconds
expo-out with thirty-five-millisecond stagger starting at five hundred and
fifty milliseconds; at the reveal label, three hundred and fifty
milliseconds before the character run ends, a navy pixel grid covering
the media panel dissolves cell by cell — each cell fades in ten
milliseconds with a random stagger spread over nine hundred milliseconds
total — the buttons fade and rise twenty-four pixels over eight hundred
milliseconds expo-out, the pattern fades in over one thousand
milliseconds power-two-out, three hundred milliseconds later a pixel
column wipes up with a seven-step stepped clip over seven hundred
milliseconds, and two hundred milliseconds after the reveal label the
header slides in as tabled. If the page loads already scrolled, the intro
is skipped entirely and content is simply present. Under reduced motion
there is no split, no grid and no travel; headline, buttons and header
are present at once, and the film shows its poster placeholder.

## §4 Mission and statistics

A dark navy section, about nine hundred and one pixels tall, eyebrow Our
Mission, headline We Accelerate Innovation at Pace and at Scale at
forty-eight pixels, then a light twenty-four-pixel paragraph explaining,
in fictional terms, that the fund invests in and champions deep-tech
dual-use companies across its partner nations. A text link, Learn More
About the Fund, with arrow. Below, a statistics row of three figures with
labels: thirty plus investments, one hundred plus adoption campaigns, and
co-investment attracted written in words as one point five billion
credits. The numerals are digit-reel counters: each digit is a vertical
strip of zero to nine clipped to one digit height, and a scripted tween
rolls the strips to the target over two thousand two hundred milliseconds
expo-out, delayed by one hundred and fifty milliseconds per statistic in
the group, triggered when the figure reaches eighty-five percent of the
viewport height, replaying on re-entry from either direction and resetting
to zero when fully out of view. Screen readers get the final value as
plain text; the reels are aria-hidden. Reduced motion shows final values
statically, since the counter module is not loaded at all in that state.

## §5 Focus statement

A second dark band, about four hundred and seventy-four pixels, eyebrow
Our Focus, headline Deep Tech for Defence, Security, Resilience at
forty-eight pixels, a paragraph on evaluating every investment through
those three lenses, and a portfolio link. This band is typographic only —
no cards, no icons. Its media, if any, uses the figure reveal described in
section 8A. Keep the rhythm: two dark text sections in a row before the
first bright interruption.

## §6 Logo ticker

A bright cyan #22C7FF band, about three hundred and thirty-nine pixels
tall, small uppercase label Our Portfolio Companies in bold ink, then an
endless horizontal ticker of fictional company wordmarks in ink black,
each in a figure sixty-four pixels tall on desktop, forty-eight on
smaller screens, with large right margins. The track is duplicated so the
loop is seamless: translateX zero to minus fifty percent, linear,
infinite, duration equal to logo count multiplied by two thousand one
hundred milliseconds; the captured render ran sixty-nine thousand three
hundred milliseconds, implying thirty-three wordmarks in the loop, and
that rendered duration is the one to match with a comparable count.
Hovering the band pauses the ticker. Under reduced motion the stylesheet
removes the animation entirely and the row sits static, clipped by the
band. Wordmarks are fictional text placeholders in varied weights and
cases so the band reads as a logo wall without copying any real mark.

## §7 Investment themes tabs

A dark navy section, about one thousand one hundred and two pixels tall,
eyebrow Fund, headline What We Invest In, and three themes — Defence,
Security, Resilience — presented as a tabbed media feature. On wide
screens the theme list sits beside a media panel; selecting or hovering a
theme crossfades the panel. Measured behaviour: the media slider uses a
fade effect with crossfade, speed five hundred milliseconds, rewind
rather than loop, touch move disabled, autoplay delay four thousand
milliseconds that only runs at or below the large breakpoint and never
under reduced motion, clickable pagination, and slide changes sync the
selected tab. Each theme panel carries a fictional paragraph — defence as
deterrence capacity, security as protection against hybrid threats across
cyber, space and infrastructure, resilience as keeping energy,
communications, food, water, transport and finance running — and a Learn
More link naming the theme. The selected tab gets a grey wash at roughly
nine percent opacity and full-strength text; inactive tabs are dimmed.
At wide widths the list uses tablist semantics with arrow-key, Home and
End navigation and roving tabindex; below the breakpoint it becomes a
plain list with aria-current marking. A related map variant in the same
system zooms an inline map viewBox to the active region over nine hundred
milliseconds power-two-in-out; include that behaviour if a map panel is
built, with instant viewBox swap under reduced motion. Panels that are
not active are inert.

## §8 Portfolio highlights slider

A pale ice #EAF3FD section, about one thousand and sixteen pixels tall,
eyebrow Our Portfolio Highlights, headline From Investment to Real World
Capability, and a feature slider of five fictional companies, one per
slide: a surveillance-aircraft maker, an autonomous maritime systems
builder, a launch-vehicle company, an advanced-materials supplier and a
quantum-sensing firm, each with theme label, one-line fictional proof
point and a View Full Portfolio link. Slider mechanics measured: grab
cursor, one slide per view, thirty-pixel gaps, speed six hundred
milliseconds, clickable pagination, looping only when there are at least
twice as many slides as the largest slides-per-view setting. A gallery
variant in the same system centres slides at one point one five per view
on mobile, one point four from six hundred pixels, one point six one from
one thousand two hundred with percentage gaps, speed six hundred,
previous and next arrows; a series variant adds arrows and pagination at
the same speed. Slides use the figure reveal on first entry. Dragging
must not select text, and pagination bullets are real buttons with labels.

## §9 News grid

A white section, about one thousand four hundred and seventeen pixels
tall, eyebrow News and Insights, headline What Is Happening Across the
Horizon Universe, then three article rows or cards, each with category
label, fictional date, headline, short excerpt and a Read Article link.
Articles after the first are separated by a hairline at ten percent black
with forty-eight pixels of top padding. Categories rotate among Fund,
Portfolio and Insight. Headlines are fictional, for example a holiday
reading shortlist from the team, a radar company investment announcement
and an essay on savings and security. A View All Articles link closes the
section. Article media placeholders use the figure reveal; text links use
the two-hundred-and-fifty-millisecond colour transition. Dates are written
out in words or plain numerals without any real publication claim.

## §10 Newsletter call to action and footer

A cyan #22C7FF band, about four hundred and five pixels tall, eyebrow
Newsletter, headline near sixty pixels: Stay Ahead on Deep Tech for
Defence, Security and Resilience, an email input and subscribe button in
ink on white or ink outline, and a one-line privacy note linking to a
reserved example address that is never sentence-final. Form validation is
inline and front-end only. The footer is deep navy, about six hundred and
seventy-seven pixels tall, white text: fund lockup, columns for About,
Portfolio, News and Insights, Team and Jobs; Connect column with Contact,
Press Contact, Offices, Newsletter and a professional-network link;
Legal column with data-protection, sustainability disclosure, principal
adverse impacts and responsible investment entries, all fictional; a
copyright line with the fictional fund name and year; and a Back to Top
control that smooth-scrolls unless reduced motion requests an instant
jump. Footer links use the same colour transition as the header.

## §8A Motion Table

Every row states trigger, element and property, from-to values, duration,
delay and stagger in milliseconds, easing, scroll behaviour, library with
a free alternative, reduced-motion fallback, and a source label. CDP rows
are rendered Animation-domain events captured live; JS rows are literals
in the served script chunks; CSS rows are stylesheet measurements. Where
rendered and declared values differ, both are stated and the rendered
value governs.

| # | Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|---------|-------------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Page load, not pre-scrolled | Hero plain words, masked rise yPercent | one hundred and ten to zero | 1100 / 0 / 90 per word | expo-out | none, load only | GSAP SplitText style splitting; free alternative is hand-rolled word spans with CSS transitions | words present instantly | JS |
| 2 | Page load | Hero emphasised characters, masked rise yPercent | one hundred and ten to zero | 800 / 550 / 35 per character | expo-out | none | GSAP; free alternative is character spans plus CSS | present instantly | JS |
| 3 | Reveal label in hero timeline | Navy pixel grid cells opacity | one to zero, random order | 10 per cell / 0 / random spread totalling 900 | linear steps in effect | none | GSAP stagger; free alternative is CSS animation with per-cell delay | grid never rendered | JS |
| 4 | Reveal label | Hero buttons opacity and y | opacity zero, y twenty-four pixels, to opacity one, y zero | 800 / 0 / 0 | expo-out | none | GSAP; free alternative is CSS transition | present instantly | JS |
| 5 | Reveal label | Hero pattern opacity | zero to one | 1000 / 0 / 0 | power-two-out | none | GSAP; free alternative is CSS | present instantly | JS |
| 6 | Reveal label plus three hundred | Pixel column clip-path inset top | one hundred percent to zero percent | 700 / 300 after label / 0 | steps of seven | none | GSAP; free alternative is CSS steps keyframes | column present instantly | JS |
| 7 | Reveal label plus two hundred | Header yPercent | minus one hundred to zero, transform cleared after | 800 / 200 after label / 0 | power-three-out | none | GSAP; free alternative is CSS keyframes | header present instantly | JS |
| 8 | Hover and focus | Navigation and footer link colour | white to cyan or ink shift | 250 / 0 / 0 | cubic-bezier point four, zero, point two, one | none | plain CSS transition, the framework default token | instant colour change | CDP, eleven events |
| 9 | Hover | Logo lockup opacity | full to dimmed and back | 250 / 0 / 0 | cubic-bezier point four, zero, point two, one | none | plain CSS transition | instant | CDP, two events |
| 10 | Page load and continuous | Logo ticker translateX | zero to minus fifty percent, duplicated track | 69300 rendered, being logo count times 2100 / 0 / 0 | linear | none; hover pauses | plain CSS keyframes; no library needed | animation removed, static row | CDP, one event, plus CSS formula |
| 11 | Figure enters at ninety percent viewport | Pixel-grid cover clip-path, then media scale and blur, cells dissolve | cover inset from corner cell to full, media scale one point one two and blur five pixels to scale one and blur zero, cells fade random | cover 100 then 350 then 350; media 1400; cells 10 with random spread totalling 800; group delay up to 360 in one-hundred-and-twenty steps | expo-in-out for cover, expo-out for media | once only, scroll triggered | GSAP ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | module not loaded; media present instantly | JS |
| 12 | Wipe element enters | Clip-path inset top | one hundred percent to zero | 700 / 0 / 0 | steps of seven | once only, scroll triggered | GSAP ScrollTrigger; free alternative is CSS steps with observer | present instantly | JS |
| 13 | Statistic enters at eighty-five percent viewport | Digit reel strips translateY | zero to target digit positions | 2200 / 150 per statistic index / 0 | expo-out | replays on re-entry, resets when fully out | GSAP ScrollTrigger; free alternative is requestAnimationFrame counter | final values static, module not loaded | JS |
| 14 | Scroll, wide screens only | Parallax media y inside figure | figure height minus media height to zero | scrubbed to scroll / 0 / 0 | none, linear scrub | scrub, minimum width one thousand two hundred only | GSAP ScrollTrigger; free alternative is CSS scroll-driven animation | disabled entirely | JS |
| 15 | Theme select, hover or autoplay on narrow screens | Media panel crossfade | active slide opacity to next slide opacity | 500 / autoplay 4000 narrow only / 0 | slider default ease | none | Swiper fade; free alternative is stacked panels with CSS opacity transitions | no autoplay; instant or short fade swap | JS |
| 16 | Slider navigation or drag | Feature and gallery slides translateX | current slide to target slide | 600 / 0 / 0 | slider default ease | none | Swiper; free alternative is scroll-snap track | instant slide change | JS |
| 17 | Tab select with map | Map viewBox attribute | full view to zoomed region view | 900 / 0 / 0 | power-two-in-out | none | GSAP attribute tween; free alternative is CSS transform on a map group | instant viewBox swap | JS |
| 18 | Accordion or disclosure toggle | Grid rows and opacity | collapsed rows zero fraction to one fraction, opacity zero to one | 500 rows, 300 to 400 opacity with 150 delay on open / 0 | cubic-bezier point six five, zero, point three five, one | none | plain CSS grid-row transition | instant open and close | CSS |
| 19 | Reveal-state elements | Opacity, transform, translate and scale | dimmed offset state to rest state | 800 / 0 / 0, colour parts 300 | ease-reveal token cubic-bezier point six five, zero, point three five, one for translate and scale at 700 | scroll triggered where applied | plain CSS transitions; free alternative is observer-added class | final state immediately | CSS |
| 20 | Menu open and close | Nav panel and toggle state | closed to open, content inert | 300 / 0 / 0 | ease | body scroll locked while open | plain CSS plus focus trap script | instant show and hide | CSS and JS |

Framework tokens measured: default transition duration two hundred and
fifty milliseconds with cubic-bezier point four, zero, point two, one,
which is exactly what the rendered capture shows; reveal easing token
cubic-bezier point six five, zero, point three five, one. Smooth
scrolling is present in the bundle as a Lenis-style layer integrated with
the scroll-trigger system; if reproduced, it must disable under reduced
motion and never hijack keyboard scrolling. Consent banners, form-plugin
spinners and lazy-load artefacts in the captured page are third-party
noise and are excluded from this build.

## Responsive

Breakpoints measured: three hundred and seventy, six hundred, nine
hundred, one thousand two hundred, one thousand eight hundred, two
thousand two hundred and three thousand pixels, with hover-capable
pointer queries gating hover styles and a reduced-motion query in four
places. Structural rules: below nine hundred, burger menu, hero headline
scales down fluidly from ninety-six pixels toward roughly forty, film
uses the mobile crop, statistics stack, ticker figures forty-eight pixels
tall. The film source swap breakpoint is nine hundred pixels, preserving
playback position. Below one thousand two hundred, theme tabs become a
list with autoplay crossfade, parallax is off, and the pixel grid uses
twelve columns instead of twenty; at one thousand two hundred and above,
parallax and tablist semantics switch on and section padding reaches the
fluid large token. Gallery slides per view step at six hundred and one
thousand two hundred as tabled. The captured mobile pass did not return a
headline size, so mobile type here follows the fluid tokens and
breakpoints rather than a rendered mobile measurement; verify no
horizontal scrolling at three hundred and ninety pixels wide. Touch
targets at least forty-four pixels; ticker pause on hover only where
hover exists, and the ticker must remain readable when static.

## What does not exist

No pricing table, no application form on the homepage, no team grid, no
office map with pins beyond the optional tab map behaviour, no testimonial
carousel, no awards strip, no stock ticker, no live chat, no cookie
banner in the build, no preloader beyond the hero intro itself, no cursor
follower, no horizontal-scroll section, and no light-mode toggle. The
homepage is hero, mission with statistics, focus, ticker, themes,
highlights, news, newsletter and footer, in that order.

## Build

Build one page with semantic landmarks: header with navigation, main with
hero, mission, focus, ticker, themes, highlights, news and newsletter
sections, footer. Use CSS custom properties for palette, spacing and the
two easing tokens. Implement the hero intro as a small timeline: split
headline into masked word and character spans, run rows one to seven of
section 8A in order, skip everything if the page loads scrolled or
reduced motion is requested, and remove the pixel grid from the document
when finished. Implement figure reveals with an observer at the ninety
percent threshold, building the pixel cover with column count derived
from width — twenty columns on wide screens, twelve below — and dissolving
cells in random order. Implement counters as digit reels with an
aria-hidden visual layer and a screen-reader final value. Implement tabs
with correct roles per breakpoint, sliders as scroll-snap or a small
slider script matching the tabled speeds, and the ticker as a duplicated
track translating to minus fifty percent. Placeholder boxes carry dashed
hairlines, flat grounds in palette colours, and centred labels naming the
intended visual and crop. No network calls, no analytics, no third-party
scripts, no real logos.

## Verify

Check, in order: hero words rise over eleven hundred milliseconds with
ninety-millisecond stagger and emphasised characters over eight hundred
with thirty-five stagger from five hundred and fifty; pixel grid dissolves
randomly across nine hundred milliseconds; header arrives over eight
hundred milliseconds and link colour transitions render at two hundred and
fifty milliseconds with the tabled cubic-bezier; ticker loops seamlessly
at logo count times twenty-one hundred milliseconds, pauses on hover and
is static under reduced motion; statistics roll over twenty-two hundred
milliseconds expo-out with one-hundred-and-fifty-millisecond index delay
and reset out of view; figure reveals, wipes and parallax match rows
eleven, twelve and fourteen and never run under reduced motion; theme
crossfade is five hundred milliseconds with autoplay only on narrow
screens; feature slider speed is six hundred milliseconds; no currency
symbol or code appears and money is in words; no example address is
sentence-final; every visual is a labelled placeholder and every logo is a
fictional wordmark; keyboard operation works for menu, tabs and sliders
with visible focus; sections appear exactly in the specified order with
nothing from the exclusion list; and at three hundred and ninety pixels
wide there is no horizontal scrolling.
