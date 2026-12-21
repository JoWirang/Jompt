---
title: Framelight Films
sourceUrl: https://dreamcube.com.au
siteType: Agency & Studio
author: agot
tags: video production, agency, dark hero, work slider, logo marquee
---

# Framelight Films

## Role

You are a senior front-end engineer and motion designer building a
single-page site for a fictional video production studio. Work from
this specification alone: colours, sizes, durations, delays, and
easings below are measured values to reproduce exactly. Where a
behaviour is labelled not observed, implement the stated fallback and
do not invent extra motion, sections, or claims.

## Goal

Build one cinematic page that sells story-driven video production to
building, property, and corporate clients. It opens on a full-viewport
cover video under a dark overlay with a large centred headline and two
calls to action, then a client logo marquee, a work slider of project
films with client, type, and duration metadata, a testimonial slider, a
why-choose-us block, a services list with hover zoom rows, a wide
gallery stripe, and a footer over a looping background clip with a big
contact call. Scroll reveals are slow one-second fades and rises;
sliders move on long linear tracks; the header condenses on scroll.

## Rules

- Fictional content only. The studio is Framelight Films. Clients,
  projects, people, quotes, and places in this document are invented;
  use them as written and add no real-world names.
- No prices appear on this page. If a figure is ever needed, write the
  amount in words and never render a currency symbol or code.
- Contact details use a reserved example domain mid-sentence, for
  example write to hello@framelightfilms.example to start a project,
  and never end a sentence directly after that address. No real phone
  number or street address appears; the studio location is described
  only as a fictional riverside district.
- No photographs of identifiable people. Project stills, portraits, and
  gallery frames are labelled placeholder panels describing the shot.
  Client logos are plain fictional wordmarks in text, never traced
  artwork.
- Motion values are exact. Keep the one-second reveal, the five-second
  linear marquee track, and the listed delays as specified.
- Respect prefers-reduced-motion: reduce by showing final states
  immediately, stopping the marquee and background clips, and leaving
  sliders under manual control only.
- The page must remain readable with JavaScript disabled: stacked
  sections, first slide of each slider visible, no hidden content.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet:

- Scene navy: #0a1326. Dark section grounds, preloader dots, footer
  overlay tint, headline text on light ground.
- Ink grey: #404040. Body copy and button text on light ground.
- Soft black: #2c2c2c. Secondary dark panels and card grounds.
- Deep grey: #3f3f3f. Captions and metadata on light ground.
- Mid grey: #444444. Borders on dark, muted icons.
- Mist: #ebecf0. Light section background and hairlines on light.
- Warm paper: #f1eee8. Alternate light section background.
- Slate blue-grey: #77868c. Secondary labels and slider metadata.
- Pale slate: #abb8c3. Disabled controls and faint captions on dark.
- Gold: #d3a14c. The single accent: active slider dot, quote glyph,
  link hover underline, and the small rule above section eyebrows.
- Link blue: #1363c6. Inline text links on light ground only.
- White: #ffffff. Text on navy and on video.
- Hairline grey: #cccccc. Dividers on light ground.
- Error red: #cc0000. Form validation text only.

Type system: one grotesque sans family throughout, a neutral Swiss-style
face with fallback stack -apple-system, "Segoe UI", Roboto, Helvetica,
Arial, sans-serif, plus a small icon font for chevrons, arrows, and the
quote glyph. Headings are medium weight, tight letter-spacing
-0.02em, line-height 1.05 to 1.15, sentence case. The hero headline is
clamp(32px, 5.4vw, 76px) white over video. Section headings are
clamp(28px, 3.6vw, 52px). Lede paragraphs are 18px to 20px with
line-height 1.6. Eyebrow labels are 12px uppercase with 0.16em
letter-spacing in gold #d3a14c or slate #77868c. Body copy is 16px,
captions and metadata 13px to 14px. Buttons are 14px medium with fully
round 100px radius.

Layout rhythm: content container max-width 1440px with 24px gutters on
mobile and 64px on desktop. Sections pad 96px to 120px vertically on
desktop and 56px on mobile. Cards and media panels use 16px to 24px
radius. The gallery stripe is 180px tall on mobile and 360px on
desktop, rising to 480px and 640px on very wide screens.

## §2 Preloader and header

A preloader layer covers the viewport in white with four navy #0a1326
dots, each 11px, arranged in a 64px box scaled to one and a half times,
centred near the top of the screen. The dots run a six-hundred
millisecond infinite keyframe set: the first scales from zero to one,
the middle pair translate nineteen pixels right, the last scales from
one to zero, all with cubic-bezier(0, 1, 1, 0) timing, producing the
classic expanding-dots loader. The layer itself fades and hides with a
one-second cubic-bezier(0.42, 0, 0.002, 1) transition once loading
completes, and it must never block content for more than the load: if
scripts fail, it is removed by a plain timeout fallback. Under reduced
motion the dots are static and the layer hides immediately.

The header is fixed, full width, transparent over the hero, with the
wordmark FRAMELIGHT at left in white, centre navigation links Services,
Projects, About, Insights, and Our Testimonials at 15px, and right-side
actions: a search toggle icon, a phone-style text link reading "Call
the studio", and a Contact Us pill. A services mega-menu drops from the
Services link listing five offerings, Building and Architecture,
Testimonial Videos, Real Estate, Corporate, and Brand Stories, each
with a one-line description and a View Service link. On scroll the
header gains a navy #0a1326 background, its vertical padding condenses,
and the wrapper padding animates on the three-hundred-millisecond curve
in the motion table; the header background and top position transition
over five hundred milliseconds ease. Below 1024px the navigation
collapses to a burger that opens a full-screen navy menu: two columns,
links left and contact details right, rising and fading in with an
eight-hundred-millisecond cubic-bezier(0.77, 0, 0.175, 1) transition
delayed three hundred milliseconds, submenus expanding over three
hundred milliseconds ease to a four-hundred-pixel maximum height.

## §3 Hero cover video

The hero fills the first viewport. A muted, looping, playsinline cover
video fills the frame under a navy overlay at roughly thirty percent
opacity; the overlay itself fades in over one second on load. Centred
content, maximum width 900px and eighty-five percent of the viewport,
holds an eyebrow "Video production studio", the headline "Visuals with
structure, detail, and soul", a bold sub-line "Bold videos. Epic
results.", and a paragraph explaining that the studio provides
story-driven video production to the building, property, and corporate
industries, with the three industry words styled as inline underlined
links. Two calls to action sit beneath: "Got an idea? Let us talk" as a
filled white pill with navy text, and "Our Services" as an outlined
white pill. A scroll cue at the bottom centre is a thin vertical line
with a moving dot. The hero content reveals as one group on load with
the one-second fade-and-rise used across the page. If the clip cannot
play, a labelled placeholder panel reading "Placeholder: showreel cover
frame, architecture at dusk" fills the hero under the same overlay, and
under reduced motion the poster shows with no autoplay.

## §4 Client logo marquee

A light mist #ebecf0 band headed by the eyebrow "Brands we have worked
with" carries a single row of fourteen fictional client wordmarks as
plain text in slate and ink, each cell about 150px tall on desktop and
80px on mobile, the wordmark constrained to seventy percent width and
thirty-five to forty percent height of its cell. The row is a slider
track translating on a five-second linear transition, looping
seamlessly by duplicating the set, with the wrapper timing forced to
linear so the drift never eases. It pauses on hover and under reduced
motion, where it becomes a static wrapped grid of the same wordmarks.
No real logo artwork is used; names such as Harrowgate Builders,
Silverline Property Group, and North Pier Developments are set in the
site sans at varied weights to suggest distinct marks.

## §5 Work slider

A navy #0a1326 section headed "Our Work" with an "All Projects" link at
the right of the heading row. The slider shows one large project film
at a time: a sixteen-by-nine media panel with a labelled placeholder
still, a play glyph, and an overlay link layer at thirty percent navy
that fades in on hover over one second with
cubic-bezier(0.42, 0, 0.002, 1). Beneath the panel, metadata rows read
Client, Type, and Duration, for example Client: Harrowgate Builders,
Type: Brand Stories, Duration: seven seconds; a second project reads
Client: Silverline Property Group, Type: Building and Architecture,
Duration: two minutes two seconds; a third reads Client: North Pier
Developments, Type: Real Estate, Duration: one minute forty-two
seconds. Each slide carries a two-paragraph description of the film and
its craft. Inactive slides sit scaled to eighty-five percent and the
active slide scales to one hundred percent over four hundred fifty
milliseconds with cubic-bezier(0.4, 0, 0.2, 1). Prev and next arrow
buttons and a progress indicator sit under the slider; dragging and
arrow keys also move it. Clicking a slide opens a lightbox video player
whose backdrop fades in and whose panel slides up fifteen percent to
rest, with the reverse on close, using the fade and slide keyframes in
the motion table. Lazy images inside slides fade from transparent to
opaque over one second as they load, with a four-hundred-fifty
millisecond ease on visibility and background colour.

## §6 Testimonials and why choose us

A warm paper #f1eee8 section headed "Our Testimonials" and "What our
clients say" holds a testimonial slider: a large gold quote glyph at
forty to fifty pixels positioned at the top-left of the slide, fading
in over four hundred fifty milliseconds, a quote headline at 28px to
40px such as "The studio consistently elevates the marketing of a
home.", a supporting paragraph, and an attribution line with a fictional
name and role, for example Priya Nair, Marketing Lead, Silverline
Property Group. Five testimonials rotate with arrow and dot controls;
the slide change is a fade with the quote glyph leading. Beside or
below it, a "Why Choose Us?" block lists four short reasons in a two by
two grid: story first, craft in the details, calm on set, and delivery
that lands, each with a numbered eyebrow and two lines of copy. The
whole block reveals on scroll with the standard one-second fade and
rise, the slider container included.

## §7 Services list and gallery stripe

A navy section headed "Our Services" lists the five offerings as full
width rows separated by hairline borders: Building and Architecture,
Testimonial Videos, Real Estate, Corporate, and Brand Stories. Each row
shows a large title at 28px to 40px, a one-line description, a View
Service arrow link, and a thumbnail placeholder at the right on
desktop. Rows reveal on scroll with the one-second fade and rise,
staggered by one hundred, two hundred, three hundred, and four hundred
millisecond delays down the list. On hover, a row's thumbnail scales up
inside its clipped frame and the title shifts right by eight pixels,
the zoom handled by the row's transition; the exact hover duration was
not captured as a rendered event, so use four hundred fifty
milliseconds ease as a labelled fallback. Below the list, a full-bleed
gallery stripe, 180px tall on mobile and 360px on desktop, shows a
slow horizontal drift of labelled still placeholders, architecture,
interiors, and site details, revealing with the standard one-second
fade and rise and pausing under reduced motion.

## §8 Footer over video

The footer sits over a second muted looping background clip under a
navy overlay, with a labelled placeholder poster if the clip cannot
play. Content: a large heading "Have a project in mind?" with a "Let us
talk" pill, columns for Services, Studio links (Projects, About,
Insights, Our Testimonials, FAQs), and contact lines written
mid-sentence, for example write to hello@framelightfilms.example for
new projects, plus the line "Find the studio in the fictional
riverside district of Bellwater" as plain text. Social names appear as
text links. The bottom row carries a copyright line for the fictional
studio, Privacy Policy and Terms and Conditions links, and a small
"Site by Paperplane Studio" credit. The footer content reveals with the
standard one-second fade and rise as it enters the viewport, and the
background clip pauses when off screen or under reduced motion.

## §8A Motion Table

Source labels: CDP rendered means captured from the running page; CSS
measured means read from a stylesheet declaration; JS literal means a
numeric literal in a script bundle; Not observed means no measurement
exists and the behaviour is a fallback.

| # | Trigger | Element/property | From → to | Duration/delay/stagger ms | Easing | Source label |
|---|---|---|---|---|---|---|
| 1 | Page load | Preloader dots transform scale and translate | scale(0) → scale(1), translateX(0) → translateX(19px), scale(1) → scale(0) | 600 / 0 / none, infinite | cubic-bezier(0, 1, 1, 0) | CSS measured |
| 2 | Load complete | Preloader layer opacity and visibility | opacity 1 visible → opacity 0 hidden | 1000 / 0 / none | cubic-bezier(0.42, 0, 0.002, 1) | CSS measured |
| 3 | Scroll | Header top and background-color | transparent → navy #0a1326, expanded → condensed | 500 / 0 / none | ease | CDP rendered |
| 4 | Scroll | Header wrapper padding-top and padding-bottom | 28px → 16px | 300 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| 5 | Page load | Hero cover overlay opacity | opacity 0 → opacity 1 | 1000 / 0 / none | ease | CDP rendered |
| 6 | Page load and scroll into view | Section containers, headings, sliders, opacity and transform | opacity 0, translateY(40px) → opacity 1, translateY(0) | 1000 / 0 / none | ease | CDP rendered |
| 7 | Scroll into view | Services rows opacity and transform | opacity 0, translateY(40px) → opacity 1, translateY(0) | 1000 / stagger delays 100, 200, 300, 400 | ease | CDP rendered |
| 8 | Always | Logo marquee track transform | translateX(0) → translateX(-50%) loop | 5000 per segment / 0 / none | linear | CDP rendered |
| 9 | Slide becomes active | Work slide panel transform scale | scale(0.85) → scale(1) | 450 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| 10 | Hover | Work slide overlay link opacity | opacity 0 → opacity 1 | 1000 / 0 / none | cubic-bezier(0.42, 0, 0.002, 1) | CDP rendered |
| 11 | Hover | Text link and search toggle color | white or ink → gold #d3a14c | 1000 / 0 / none | cubic-bezier(0.42, 0, 0.002, 1) | CDP rendered |
| 12 | Image load | Lazy image opacity | opacity 0 → opacity 1 | 1000 / 0 / none | ease | CDP rendered |
| 13 | Image load | Lazy wrapper opacity, visibility, background-color | hidden → visible | 450 / 0 / none | ease | CDP rendered |
| 14 | Testimonial change | Quote glyph opacity | opacity 0 → opacity 1 | 450 / 0 / none | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| 15 | Menu open, mobile | Menu columns opacity and transform | opacity 0, translateY(24px) → opacity 1, translateY(0) | 800 / 300 / none | cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| 16 | Submenu toggle, mobile | Submenu max-height | 0 → 400px | 300 / 0 / none | ease | CSS measured |
| 17 | Hover | Pill button inner span background and color | transparent → filled, ink → white | 300 / 0 / none | ease | CSS measured |
| 18 | Hover | Small link color | ink → gold | 200 / 0 / none | ease-out | CSS measured |
| 19 | Lightbox open | Lightbox backdrop opacity, panel transform | opacity 0 → 1, translateY(15%) → translateY(0) | 300 / 0 / none | ease | CSS measured keyframes, duration fallback |
| 20 | Lightbox close | Lightbox backdrop opacity, panel transform | opacity 1 → 0, translateY(0) → translateY(-10%) | 300 / 0 / none | ease | CSS measured keyframes, duration fallback |
| 21 | Scroll-linked headings | Heading lines transform and opacity via script | translateY(60px), opacity 0 → translateY(0), opacity 1 | 2000 / stagger 50 per line | power4 out | JS literal |
| 22 | Scroll-linked media | Media panels scale via script | scale(1.15) → scale(1) | 1000 / 0 / none | expo out | JS literal |
| 23 | Hover | Services row thumbnail transform | scale(1) → scale(1.06) | 450 / 0 / none | ease | Not observed, fallback |
| 24 | Reduced motion | Every transition, marquee, and clip | any → final state, loops stopped | 0 / 0 / none | linear | Not observed, fallback rule |

Implementation notes for the table. The measured stack is a slider
library for the marquee, work, and testimonial tracks, a scroll
animation library with scroll triggers for rows 21 and 22, a
smooth-scroll helper, and a lightbox plugin for rows 19 and 20; free
alternatives that reproduce the same values are Swiper or Embla for
sliders, GSAP with ScrollTrigger or plain IntersectionObserver plus CSS
transitions for reveals, Lenis or native scrolling for smoothness, and
a hand-rolled dialog element for the lightbox. Reveal rows 6 and 7 use
an animate-on-scroll pattern: elements start at opacity zero and
translateY(40px) and transition over one second ease when they enter,
with the services rows carrying the listed delay ladder. Utility
transition durations in the stylesheet run in fifty-millisecond steps
from fifty to seventeen hundred milliseconds, all ease unless a row
above names a curve; the recurring house curve for colour and overlay
changes is cubic-bezier(0.42, 0, 0.002, 1) at one second, and for
padding and scale it is cubic-bezier(0.4, 0, 0.2, 1). Script literals
also include a two-second heading tween with fifty-millisecond stagger,
a one-second media tween, and slider speeds of three hundred and four
hundred milliseconds for manual navigation; no spring stiffness or
damping values were found. Two muted looping clips exist, hero and
footer; project films open in the lightbox rather than autoplaying in
the slider. Under prefers-reduced-motion: reduce, no reduced-motion
block was measured in the stylesheet, so apply the fallback rule in
row 24 explicitly rather than assuming the original handles it.

## Responsive

The main layout breakpoint is 1024px, with further steps at 768px,
1280px, 1400px, and 1720px, and very wide rules at 3072px. At 390px
wide the hero headline renders at 32px with no horizontal overflow, the
header shows wordmark, search, and burger only, and the hero calls to
action stack full width. Below 1024px the mega-menu and centre
navigation hide behind the full-screen menu, the work slider metadata
stacks under the panel, testimonial and why-choose-us grids go single
column, services rows drop their thumbnails, the logo cells shrink to
80px tall, and the gallery stripe is 180px tall. Between 1024px and
1280px container gutters are 40px; above 1280px they are 64px. The
gallery stripe grows to 480px at very wide widths and 640px at ultra
wide. Slider arrows remain at least 44px touch targets at every size,
and the marquee keeps its five-second linear segment on mobile.

## What does not exist

- No pricing, packages, currency figures, or booking calendar appears
  anywhere; contact is a single call to action.
- No real client logos, real project stills, or photographs of people;
  wordmarks are fictional text and stills are labelled placeholders.
- No real phone number, street address, or email address; contact
  lines use the example domain mid-sentence and a fictional district.
- No WebGL scene, canvas effect, cursor follower, or page-transition
  wipe was measured; do not add one.
- No reduced-motion stylesheet block was measured, so row 24 is an
  explicit fallback requirement, not a captured behaviour.
- The services row hover zoom, lightbox durations, and scroll cue
  timing were not captured as rendered events; their stated values are
  labelled fallbacks, with only the lightbox keyframe shapes measured.

## Build

Build a single self-contained page with semantic landmarks: header with
nav, main with one section per numbered block, and footer. Use CSS
custom properties for the palette. Implement the preloader as four dots
with the measured keyframes and hide it on load with the one-second
house curve, plus a plain timeout so it can never trap the page. The
header condenses by toggling a scrolled class past a small scroll
threshold. Reveals use an IntersectionObserver adding an in-view class
that runs the one-second fade and rise, with delay data attributes for
the services ladder; heading line reveals and media scale may use a
scroll-trigger library with the row 21 and 22 values, or the same
observer with CSS transitions. Sliders use a track-based slider with
the measured speeds: marquee five-second linear looping segments with
duplicated content, work slider with active-slide scaling and manual
navigation at three hundred to four hundred milliseconds, testimonial
slider with fade changes. The lightbox is a dialog element with the
fade and slide keyframes, focus trap, and escape to close. Hero and
footer clips are muted, looping, playsinline, paused off screen, and
replaced by labelled posters under reduced motion or data saving. Lazy
images fade in on load per rows 12 and 13. Everything degrades to a
readable stacked page with scripts off, first slides visible.

## Verify

- Load the page and confirm the preloader dots cycle at six hundred
  milliseconds, the layer fades over one second, the hero overlay fades
  in over one second, and the headline group rises into place.
- Scroll slowly and confirm each section reveals once over one second,
  the services rows ladder at one hundred millisecond steps, and the
  header condenses with five-hundred and three-hundred millisecond
  transitions.
- Watch the logo marquee for ten seconds: motion is linear with no
  easing, loops seamlessly, and pauses on hover.
- Advance the work slider and confirm the incoming panel scales from
  eighty-five to one hundred percent over four hundred fifty
  milliseconds, the hover overlay fades over one second, and the
  lightbox slides up from fifteen percent and closes to minus ten.
- Change testimonials and confirm the gold quote glyph fades in over
  four hundred fifty milliseconds ahead of the quote.
- Resize to 390px wide: headline 32px, no horizontal overflow, burger
  menu opens with the eight-hundred-millisecond column rise after a
  three-hundred-millisecond delay, gallery stripe 180px tall.
- Enable prefers-reduced-motion and confirm final states show at once,
  the marquee and clips stop, and sliders move only manually.
- Search the rendered text for currency symbols, currency codes, real
  brand or place names, and phone-number patterns; all searches must
  return nothing.
