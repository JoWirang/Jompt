---
title: Jasper Vale
sourceUrl: https://stephenhannon.co.uk/
siteType: Portfolio
author: agot
tags: portfolio, designer, carousel, minimal, smooth scroll
---

# Jasper Vale

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page designer portfolio as a static, self-contained web page. You work
from measured values only: every colour, size, duration, delay and easing
curve in this specification was read from rendered animation capture, from
stylesheet declarations, from script literals, or from direct live
observation, and each motion row states which of those sources it came from.
Where a behaviour could not be observed, this specification says "not
recorded" instead of guessing, and you must not invent a timing for it.

## Goal

Build one long, white, gallery-quiet portfolio page for a fictional designer
named Jasper Vale. The page has no hero headline and no level-one heading at
all: after a slim fixed-feeling header and a tall band of empty white space,
seven project entries follow one another down the page, each entry a large
media carousel filling most of the viewport width, with the project title,
its disciplines and the collaborating studio named in a small text row.
Several carousel slides are short muted videos that play as they arrive.
There is no footer, no pricing, no contact form and no call-to-action button;
the page simply ends after the seventh project. A second, simpler page type
(the information page) is described briefly so its link target makes sense,
but the homepage is the deliverable.

## Rules

- Fictional content only. The designer is Jasper Vale. Every project name,
  studio name, place name and sentence of copy in this specification is
  invented; use it exactly as written and do not substitute real names.
- No prices, no currency symbols and no currency codes appear anywhere. If a
  figure is ever needed, write the amount in words.
- The email address uses the reserved example domain and appears only inside
  a sentence or a labelled header row, for example "Write to
  hello@jaspervale.example about new commissions" with more words after the
  address, never as the last token before a full stop.
- Project screenshots and any photograph of a person are labelled
  placeholder boxes: a flat rectangle in a stated hex colour with a short
  caption inside it, such as "Placeholder screenshot: film studio homepage".
  Never draw, fetch or imitate a real person's likeness or a real client's
  artwork.
- Motion timings come only from the motion table in section 8A. The intro
  choreography, the 200ms opacity fades and the smooth-scroll behaviour are
  the whole motion system; do not add parallax, hover zooms, magnetic
  buttons or scroll-reveal effects beyond the listed intro resets.
- Respect the reduced-motion fallback stated in section 8A: under a
  reduced-motion preference the intro animations are neutralised, smooth
  scrolling is disabled, and carousel videos show poster frames only.
- Keep the page readable with scripting disabled: all seven project titles,
  disciplines and collaborator names must be present in the initial markup.

# Replica Specification

## §1 Palette and type

The page is black on white. Background `#ffffff`, primary text `#000000`,
with near-black `#080808` used as the backdrop behind one project's media.
Two soft tints appear inside project preview backgrounds: pale blue
`#c2d3ff` and coral orange `#ff7a50`, each used repeatedly across slides;
they belong to the project artwork, not to the page chrome, so in this
replica they colour the placeholder boxes of the relevant projects.
Translucent black `#0000001a` (ten percent) and `#000000b3` (seventy
percent) provide hairlines and dimmed overlays. No other colour appears in
the chrome: links, titles and labels are all `#000000`, and there is no
accent colour, no button fill and no coloured badge anywhere.

One typeface carries everything: a bold grotesque display sans, weight 700,
in the family of a neo-grotesque. Use a free alternative stack of
"Helvetica Neue", Arial, sans-serif at weight 700. Text is small and
deliberately uniform: navigation, email, project titles, disciplines and
collaborator names are all set at a fluid size that computes to 12px or 13px
at the design width, using a scaling formula of the form
`max(13px - 13px * var(--scale-modifier) + 100vw * 13 / var(--target-window-width) * var(--scale-modifier), 13px)`,
so type grows gently with viewport width and never drops below its 12px or
13px floor. The scale modifier steps through 0.2, 0.5 and 0.6 across
breakpoints, and the target window width steps through 375, 760, 1440 and
1920. There are no large display headlines on the homepage; the biggest
text on the page is the same 13px grotesque as the smallest label, which is
the defining typographic gesture of the design. Side padding is a gutter
variable of 12px on small screens, growing with the same scaling system on
large screens. Breakpoints are 760px, 1280px and 1600px, with hover styles
gated behind a hover-capable, fine-pointer media query, and almost every
animation gated behind a no-preference reduced-motion query.

## Header

The header occupies the top of the page in three groups. At the left, the
designer's name "Jasper Vale" as a logo link back to the top, 13px bold
grotesque, colour `#000000`, with a short tagline beside or beneath it
reading "Designer at Northlight" in the same size. The email sentence sits
with the header group: "Write to hello@jaspervale.example about new
commissions and collaborations", the address acting as a mail link. At the
right, two navigation links, "Work" and "Info", 13px, colour `#000000`; the
current page's link carries an underline, and the underline element is the
animated rule described in section 8A. On load the header performs the intro
choreography: logo, tagline, email and links each rise from a clipped,
translated start into place over 1000ms with staggered delays of 0ms, 100ms
and 200ms, and the underline fades in last at an 800ms delay. Hovering a
navigation link fades its opacity over 200ms; live observation could not
confirm an underline sweep on hover, and the measured 1000ms left-and-width
transition belongs to the intro underline element, so do not build a hover
underline animation. Below the header the page opens with a tall spacer of
empty white, roughly a third of the viewport height, before the first
project media appears; that emptiness is part of the design and must be
kept.

## Project entry pattern

Each of the seven entries follows the same pattern. A media carousel spans
the content width between the 12px gutters, its slides cropped to a wide
ratio close to 16:9 for landscape work, with occasional portrait slides
shown contained rather than cropped. Slides are still images or short muted
videos; video slides autoplay muted and inline when their entry is in view,
with durations between 3500ms and 10000ms as listed per project below.
Invisible left and right observer zones over the media act as previous and
next controls, with a small "Next" label appearing at the right edge; there
are no visible arrows, dots or progress bars at rest. Under the media, a
text row in 12px to 13px grotesque holds the project title as a level-two
heading, the disciplines, and the collaborator credit in the form "With
Studio Name", the studio name being a link. Entries are separated by large
vertical white space, using section padding that scales from a 65px floor to
a 135px floor at the widest breakpoint. Media fades in over 200ms as each
asset loads. The entry block itself performs an intro reset on arrival: its
middle and inner containers settle from a translated start over 1000ms, a
spacer rule settles over 750ms after a 250ms delay, and a pale overlay fades
out over 750ms. Forty-three image assets and two video elements were counted
in the rendered capture, so expect roughly six slides per project.

## The seven projects

In order, with fictional names, disciplines and collaborators:

1. "Ember Films" — Website Design, With Northlight. The first entry, its
   media filling the first viewport below the white spacer. Slides include
   two landscape videos of 5000ms each at a 1440 by 810 frame and one
   portrait video of 3517ms at a 306 by 600 frame, shown contained.
   Placeholder captions: "Placeholder video: production company homepage,
   dark portrait close-up" and "Placeholder screenshot: film catalogue
   grid". Backdrop behind the media is `#080808`.
2. "Camden Hart" — Website Design, With Northlight. Still-image slides on
   white. Placeholder caption: "Placeholder screenshot: photographer
   portfolio index".
3. "Saffron and Smoke" — Art Direction and Campaign, With Warm Room. Slides
   include one video of 10000ms at a 1920 by 1080 frame. Placeholder
   boxes use the coral tint `#ff7a50`. Caption: "Placeholder video:
   restaurant campaign film".
4. "Sunroom Retreat" — Branding and Website Design, With Northlight. Slides
   include one video of 9983ms at a 1440 by 810 frame. Placeholder boxes
   use the pale blue tint `#c2d3ff`. Caption: "Placeholder video: holiday
   house in morning light".
5. "Round Again" — Website Design, With Northlight. Still-image slides.
   Caption: "Placeholder screenshot: resale marketplace listings".
6. "Night Garden" — Website Design and Branding, With Northlight.
   Still-image slides on a black backdrop `#000000`. Caption: "Placeholder
   screenshot: event series poster wall".
7. "Studio Fern" — Website Design, With Outfield. Slides include one video
   of 5000ms at a 1440 by 810 frame. Caption: "Placeholder video:
   architecture practice homepage".

Project titles are level-two headings; there is no level-one heading on the
homepage in any observed load, and the replica must keep it that way rather
than promoting a title for tidiness. Titles are not links in the observed
markup pattern beyond the collaborator credit link; clicking media advances
the carousel instead of navigating. No year tags, category chips or
description paragraphs accompany the entries on the homepage: title,
disciplines and collaborator are the complete text of each entry.

## Information page (link target only)

The "Info" link leads to a simple about page, described here only so the
link has a truthful target. It carries the page's single level-one heading:
"Designer based in a northern capital, co-founder of Northlight, crafting
websites, brands and digital work with a thoughtful approach." A short
paragraph follows about helping ambitious clients communicate through
design. Then three plain lists: services (Website Design, Art Direction,
Web Development, Brand Design, Motion Design), selected clients (the seven
fictional project names above), and a status line reading "Currently
available for freelance projects". The email sentence from the header
repeats here. No form, no portrait photograph and no map appear on that
page. Building this second page is optional; if built, reuse the header,
palette, type scale and intro timings exactly.

## End of page

There is no footer. After the seventh project's text row the page ends with
white space and stops. No copyright line, no back-to-top control, no
next-project teaser and no contact block were observed, and none should be
added. The absence of a footer is a deliberate part of the layout, matching
the empty white spacer at the top.

## §8A Motion Table

Trust order used to reconcile sources: rendered capture first, then measured
stylesheet values, then script literals, then live impression. A rendered
capture of this page succeeded and recorded 57 animation events: 43 image
opacity transitions of 200ms, 2 video opacity transitions of 200ms, and 12
intro animations. Rendered durations and delays match the measured
stylesheet values exactly; the capture reports easing as linear for the
intro animations while the stylesheet declares cubic-bezier(0.26, 1, 0.48, 1)
for the transform resets and cubic-bezier(0, 0, 1, 1) for the opacity
resets, so build with the stylesheet curves and treat the rendered values as
confirmation of duration and delay. Script chunks contain a smooth-scroll
library and scattered spring literals (stiffness values of 100, 500 and 550,
damping values of 10 and 25, one easing array of 0.25, 0.1, 0.35, 1) that
could not be mapped to a specific homepage element; they are recorded below
as unmapped rather than assigned.

| Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load, slow intro | Header container backdrop rule, transform | translated and clipped → resting position | 1000 / 0 / none | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Page load, slow intro | Logo and tagline container, transform | translated → resting | 750 / 250 / none | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Page load, slow intro | Logo, transform | translated → resting | 1000 / 0 / none | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Page load, slow intro | Tagline, tablet and mobile variants, transform | translated → resting | 1000 / 100 / none | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Page load, slow intro | Email line and each navigation link, transform | translated → resting | 1000 / 200 / 0 between the two links | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Page load, slow intro | Navigation underline, opacity | 0 → 1 | 200 / 800 / none | cubic-bezier(0, 0, 1, 1), fill forwards | CDP rendered and CSS measured |
| Entry arrival, intro enabled | Project spacer rule, transform | translated → resting | 750 / 250 / none | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Entry arrival, intro enabled | Project middle and inner containers, transform | translated → resting | 1000 / 0 / none | cubic-bezier(0.26, 1, 0.48, 1), fill forwards | CDP rendered and CSS measured |
| Entry arrival, intro enabled | Project overlay, opacity | 1 → 0 | 750 / 0 / none | cubic-bezier(0, 0, 1, 1), fill forwards | CDP rendered and CSS measured |
| Asset load | Each project image, opacity (43 counted) | 0 → 1 | 200 / 0 / none | cubic-bezier(0, 0, 1, 1) | CDP rendered and CSS measured |
| Asset load | Each project video element, opacity (2 counted) | 0 → 1 | 200 / 0 / none | cubic-bezier(0, 0, 1, 1) | CDP rendered and CSS measured |
| Hover | Logo, navigation links, email, collaborator links, opacity | 1 → dimmed value not recorded | 200 / 0 / none | cubic-bezier(0, 0, 1, 1) | CSS measured; hover effect itself ambiguous in live observation |
| Intro state change | Underline element, left and width | previous position → new position | 1000 / 0 / none | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| Carousel slide change | Slide media, background and preview surfaces | previous slide → next slide | 200 / 0 / none | cubic-bezier(0, 0, 1, 1) | CSS measured; click effect ambiguous live because video slides move on their own |
| Video slide in view | Project videos, playback | first frame → last frame | 3517 to 10000 depending on slide / 0 / none | linear playback, muted, inline | File measurement and live observation (28.77 percent of sampled hero pixels changed over 2282ms) |
| Scroll | Whole page, smooth-scroll easing | native position → eased position | not recorded | not recorded | JS literal (smooth-scroll library present in chunks) and live observation |
| Unmapped | Spring literals in script chunks | not recorded | not recorded | stiffness 100, 500, 550; damping 10, 25 | JS literal, element not identified |
| Fast intro variant | Header container, opacity reset | 0 → 1 | 200 / 0 / none | cubic-bezier(0, 0, 1, 1), fill forwards | CSS measured; homepage uses the slow variant, so this row is not built |

Reduced-motion fallback, measured in the stylesheet: under a
reduced-motion preference the header container starts at opacity 0 and is
restored by a 200ms opacity reset with cubic-bezier(0, 0, 1, 1), and the
transform intro animations, which are gated behind a no-preference query,
do not run. Apply the same treatment throughout this replica: no translated
intro states, instant or 200ms opacity appearance only, native scrolling
instead of smooth scrolling, and poster placeholders instead of playing
carousel videos.

## Responsive

At 1600px and wider the type scale targets a 1920 design width and section
padding reaches its widest step. Between 1280px and 1599px the target width
is 1440. Between 760px and 1279px the target width is 760 and the tablet
tagline variant shows. Below 760px the target width is 375, the mobile
tagline variant replaces the tablet one, side gutters are 12px, the header
groups stack with the name and tagline first and the Work and Info links
after, and each project carousel remains full content width with portrait
slides contained. A rendered mobile check at 390px wide found no horizontal
overflow and, correctly, no level-one heading. Landscape phones below 760px
have one dedicated media query adjusting the spacer height. Hover styles
are gated behind a hover-capable fine-pointer query. The intro choreography
runs at every width with the same durations and delays; only the tagline
variant changes. Under reduced motion, apply the section 8A fallback at
every width.

## What does not exist

No level-one heading, hero headline, subheading or call-to-action button on
the homepage. No footer, copyright line or back-to-top control. No prices,
price labels, billing periods or currency of any kind. No contact form,
newsletter field, search, sign-in or account area. No visible carousel
arrows, dots, thumbnails or progress bar at rest. No project description
paragraphs, year tags or category chips on the homepage. No client-logo
wall, testimonial, statistics band or awards list. No social-media icon row
in the observed homepage chrome. No canvas scene, WebGL, background video
or audio. No parallax, magnetic hover, custom cursor or page-transition
effect was measured or observed.

## Build

Build a single static page with semantic landmarks: a header, a main element
containing seven project sections, each with a level-two heading, and no
footer element. Use the palette and the single bold grotesque stack from
section 1; one font weight is enough, and the page must render acceptably in
the fallback stack alone. Implement the fluid type formula with the scale
modifier and target-width variables stepping at the 760px, 1280px and 1600px
breakpoints, with 12px and 13px floors. Media are labelled placeholder boxes
in white, `#080808`, `#000000`, `#c2d3ff` or `#ff7a50` as specified per
project, with centred 12px captions; video slides are placeholder boxes
captioned with their duration, or real muted inline clips if supplied.
Carousels need previous and next behaviour through the left and right media
zones, keyboard focusability for those zones, and a 200ms opacity crossfade
between slides with cubic-bezier(0, 0, 1, 1). The intro choreography is
plain CSS animation: transform resets of 750ms and 1000ms with
cubic-bezier(0.26, 1, 0.48, 1), delays of 0ms, 100ms, 200ms and 250ms, the
underline opacity reset of 200ms at an 800ms delay, all fill forwards and
all gated behind a no-preference reduced-motion query. Smooth scrolling may
use a free library in the family of the one detected in the script chunks,
or native scrolling with a scroll-behaviour declaration as the zero-weight
alternative; either way it must switch off under reduced motion. No other
library is required, and the unmapped spring literals must not be turned
into invented interactions.

## Verify

Check the finished page against this list. No level-one heading anywhere on
the homepage; exactly seven level-two headings with the project names given
above, in order. Header shows the name, the "Designer at Northlight"
tagline, the email sentence and the Work and Info links, followed by the
tall white spacer. Each entry shows a wide carousel, then title,
disciplines and a "With" collaborator credit, and nothing else. The first
project's backdrop is `#080808`, the third project's placeholders are
`#ff7a50`, the fourth project's are `#c2d3ff` and the sixth project's
backdrop is `#000000`. Reload and time the intro: logo settled by 1000ms,
email and links by 1200ms, underline visible by 1000ms. Confirm images and
videos fade in over 200ms. Advance a carousel from its right zone and back
from its left zone. Scroll to the end and confirm the page stops after the
seventh project with no footer. Search the page text: the fictional names
appear throughout, no real designer, studio or client name appears, no
currency symbol or code appears, and the email address sits mid-sentence.
Enable reduced motion and confirm no translated intro, native scrolling and
static video posters. Resize to 390px wide and confirm the mobile tagline,
12px gutters and no horizontal scrollbar.
