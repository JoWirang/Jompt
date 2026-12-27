---
title: Orenda Daily — A Journal for Intentions, Dreams and Gratitude
sourceUrl: https://www.quantumbody.io/
siteType: Health & Wellness
author: agot
tags: wellness app, journaling, landing page, smooth scroll, video hero
---

# Orenda Daily — A Journal for Intentions, Dreams and Gratitude

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional wellness journaling app. Work from
this specification only. Every brand, person, product name, quotation and
place in the copy below is fictional and must stay fictional in the build.
Do not fetch, copy or hot-link any asset from the reference address; media is
represented by labelled placeholder boxes that a later asset pass can swap.

## Goal

Build one long, calm, editorial landing page that sells a daily practice
rather than a feature list. The page opens on a full-viewport hero with a
slow ambient video panel, a very large serif headline and one trial call to
action. It then moves through a founder story told in four numbered chapters,
an argument about recording the inner life, five practice cards, a testimonial
rail, a founder letter with a read-more expansion, a social gallery strip, an
email capture block and a quiet footer. The mood is warm paper, deep brown
ink, pale butter-yellow accents and generous vertical rhythm. Motion is
restrained: smooth inertial scrolling on desktop, scroll-scrubbed movement of
the hero video panel, small two-hundred-millisecond hover colour changes and
accordion-style expansions. Nothing bounces, nothing spins for decoration and
nothing auto-plays with sound.

## Rules

- One page, semantic landmarks: header, main, section, footer, one h1 only.
- Fictional copy only, exactly in the spirit below; never invent real people,
  real testimonials, real prices or real contact details.
- Contact address, if shown, is hello@orenda.example and never ends a sentence.
- Prices and trial terms are written in words, never with currency symbols.
- All imagery and video are labelled placeholder boxes with fixed aspect
  ratios, descriptive labels and alt text; no external media requests.
- Respect prefers-reduced-motion in every animation described in section 8A.
- Keyboard focus must be visible on every link, button and form field.
- The layout must not overflow horizontally at 390 by 844 or at 1920 by 1000.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and used consistently:

- Page background, warm paper: #fffdf5
- Primary ink, near-black brown: #201914
- Deep panel brown: #4a250f
- Dark green for dark sections: #2d3622
- Butter accent, used for text on dark and for fills: #ffebc4
- Soft beige for hairlines and muted fills: #b8aea7
- Pale stone for secondary surfaces: #d7d1c3
- Dark grey for the resting button fill: #3f3f3f
- Pure white for text on the resting button: #ffffff
- Pure black for the hero video panel backing: #000000

Type: a high-contrast display serif for headlines, in the spirit of a
Freight-style serif, falling back to Georgia, serif; a neutral grotesque sans
for body and interface text, falling back to Arial, sans-serif. Headline
scale on desktop: hero display about 90px, weight 400, line-height 85
percent, letter-spacing minus 3px; section display 60px, line-height 100
percent, letter-spacing minus 1px, often centred and set in the butter accent
on dark ground; card titles 40px, line-height 100 percent, with 20px padding
on three sides. Body copy is 16px, line-height 113 percent. Small uppercase
labels are 16px, letter-spaced, uppercase, sometimes at 60 percent opacity.
Buttons are 20px, weight 600, uppercase, letter-spacing 0.4em, padding 12px
by 24px, border-radius 8px, border 2px solid #ffebc4. Navigation links are
16px uppercase with a 20px line box. Numbered chapter markers are large
serif numerals in the beige tone. Keep headline measure tight; body columns
for the small description style are about 237px wide on desktop.

## §2 Header and navigation

A slim absolute header sits over the hero. Left: a simple wordmark placeholder
reading Orenda Daily. Right: three uppercase links, Course, App and Contact,
each 16px in #ffebc4, plus a compact pill button for the trial. Each nav link
is duplicated by an absolutely positioned twin layer used for a roll-over
hover effect: the resting label and its twin are stacked in a 20px-high
overflow-hidden box, and on hover the pair translates upward by one line so
the twin takes the resting position. Give the header a high stacking order,
24px side padding on desktop and 16px on mobile. On narrow screens the three
links collapse behind a simple menu button that opens a full-width dark panel
with the same three links stacked at 24px. The header does not shrink, gain a
shadow or change background on scroll; it simply scrolls away with the hero,
and a second, darker footer navigation repeats Home, App, Contact and the
contact address near the end of the page.

## §3 Hero

The hero is 100vh tall, centred flex, aspect ratio about 1.1 on the inner
stage. Behind everything sits the ambient video panel: absolutely positioned,
inset 0, width and height 100 percent, border-radius 100px on desktop,
overflow clipped, black backing, containing a labelled placeholder box that
reads Ambient flowing-light video placeholder, muted loop, no audio. In the
real build this panel is a muted, looping, inline video; in this replica the
placeholder carries a slow, subtle gradient drift only when motion is allowed.
Over the panel, centred: a small uppercase eyebrow, The app that keeps you
aligned with your dreams; then the h1 in display serif at about 90px, set in
#ffebc4, reading Stay connected to the life you are creating; then a 16px
paragraph, maximum width about 560px, reading A personal space to set
intentions, practise gratitude, capture dreams and notice meaningful
coincidences, so the future you imagine stays part of every ordinary day.
Below, one primary button, Start your seven-day free trial, resting fill
#3f3f3f, white text, 2px #ffebc4 border; on hover the fill becomes #ffebc4
and the text becomes #3f3f3f over 200ms. A small caption under the button
reads No card required for the trial week, in words only. The hero video
panel is scroll-scrubbed: as the visitor scrolls the first viewport, the
panel transform is updated continuously by the scroll handler, with a 0.1ms
linear-feeling ease transition declared on transform so each update lands
almost instantly; see section 8A row 1 for the measured values.

## §4 Meet the app

A light paper section, background #fffdf5, ink #201914. Eyebrow: Meet Orenda
Daily. Display headline at 60px: You already know the work. This helps you
live it. Two short paragraphs explain that books, podcasts and good intentions
are easily lost in a busy week, and that the app turns what the reader already
knows into a daily, two-minute practice. A second trial button repeats the
hero call to action, this time dark on light. To the right, a tall phone
placeholder box, aspect ratio 9 by 19, labelled App home screen placeholder,
with a soft #d7d1c3 frame and 32px radius. The section padding is about 120px
vertical on desktop, 64px on mobile, with a two-column grid collapsing to one
column below 991px.

## §5 Founder chapters

Four numbered chapters, 01 to 04, each a row with a large beige serif numeral,
a short heading and a paragraph. The fictional founder is Mara Ellison, a
holistic health practitioner. Chapter one: a decade of study alongside
physicians, movement teachers and sound practitioners. Chapter two: a second
degree in holistic health sciences after an earlier degree in business.
Chapter three: helping others reconnect with the intelligence of the body and
with the way attention shapes experience. Chapter four: a movement toward
collective change, returning to a truer nature and co-creating a calmer
culture. Rows are separated by 1px hairlines in #b8aea7 at low opacity.
Numerals stay fixed while text scrolls past on desktop; on mobile the numeral
sits above its paragraph. A portrait placeholder box, aspect ratio 4 by 5,
labelled Founder portrait placeholder, anchors the left column.

## §6 The life you are creating

A dark section, background #2d3622, text #ffebc4. Eyebrow: Evidence of your
transformation. Headline at 60px: The life you are creating. A 40px card
title asks: You track your sleep, your steps, your workouts. What about your
future? Body copy lists what usually goes unrecorded: gratitude for what is
already here, the intention that shaped the day, the dream that suddenly made
sense, the coincidence almost forgotten, the hope once only imagined. Each
item is its own line with a small star-like marker. Closing paragraph: entries
become a living record of growth, personal evidence of becoming. Trial button
repeated in the butter accent. This section uses a sticky inner wrapper: the
background panel stays pinned while the list scrolls, with the same near-zero
transform transition declared on the sticky wrapper, 0.1ms, so scroll-linked
updates feel attached to the scrollbar rather than lagging behind it.

## §7 Five practices

Light section again. Eyebrow: Everything you need to stay aligned, in one
place. Headline: Five practices. One app. Five cards in a staggered grid,
each with a 40px title, 16px body and a small phone-screen placeholder:
Record gratitude, intentions, hopes, dreams and coincidences in five dedicated
spaces, with text and images; Stay connected throughout your day, with gentle
notifications, micro-messages and home-screen widgets; Build daily momentum,
searching and filtering past entries to spot patterns; See your own evidence,
with short accessible explainers behind each practice; Collective resonance,
with entries encrypted and stored privately in the account. Cards have 24px
radius, #ffffff surface, 1px #d7d1c3 border and 32px padding. Alternate cards
are offset vertically by 48px on desktop for an editorial stagger; the offset
is removed below 767px.

## §8 Testimonials and the call to action

A testimonial rail of five cards on a pale #d7d1c3 band. Each card: five small
star glyphs, a short fictional quotation, a first name and initial. Quotations
cover the practice feeling like living the work rather than being taught,
opening the app instead of social feeds in the morning, a two-minute check-in
changing the energy of a day, widgets surfacing a hope at the right moment and
re-reading coincidences before they fade. Cards are about 340px wide with
15px right margin, snap-scrolling horizontally with visible drag affordance
and arrow buttons; slider dots below use a 100ms background-color and color
transition, the only sub-200ms interface transition on the page. After the
rail, a centred call-to-action block: eyebrow Step into what is possible,
headline Your dreams deserve more than hope. They deserve a daily practice,
one trial button.

## §8A Motion Table

Trust order used here: CDP rendered events first, then CSS measured
declarations, then JavaScript literals. Captured rendered motion on this page
is deliberately thin: the only Animation-domain events observed across load,
hover, click, scroll and mobile passes were the scroll-scrubbed transform
transitions of the hero video panel, 34 events in the strongest variant, each
0.1ms with ease timing. Everything else below is CSS-measured or a JavaScript
literal and is labelled as such; do not invent entrance choreography that the
page does not have. No reduced-motion block exists in the served CSS, so the
reduced-motion column is a requirement for the replica, not a description of
the original.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll through first viewport | Hero video panel, transform | Resting scale and offset to slightly shifted, scaled panel as scroll progresses | 0.1ms per update, delay 0ms, no stagger | ease, as rendered | Scroll-scrubbed, updated continuously with scroll position | Native CSS transition plus scroll listener; free alternative is the same, no library needed | Panel stays static, no transform updates | CDP rendered, 34 events |
| 2 | Scroll into dark evidence section | Sticky inspiration wrapper, transform | Pinned wrapper offsets against scrolling list | 0.1ms declared, delay 0ms | ease by default, not stated in CSS | Sticky pin with scroll-linked transform | CSS position sticky; free alternative identical | Static stacked layout, no pin offset | CSS measured |
| 3 | Scroll through inspiration section | Inspiration section, transform | Section translates against its sticky wrapper | 1ms declared, delay 0ms | ease by default, not stated in CSS | Scroll-scrubbed | CSS transition; free alternative identical | No translation | CSS measured |
| 4 | Hover or focus | Primary button, color and background-color | Fill #3f3f3f and white text to fill #ffebc4 and #3f3f3f text | 200ms, delay 0ms | ease by default, not stated in CSS | None | CSS transition; free alternative identical | Instant colour swap, still visible | CSS measured |
| 5 | Hover or focus | Email form input, border-color and background-color | Transparent fill and pale border to highlighted border on focus | 200ms, delay 0ms | ease by default, not stated in CSS | None | CSS transition; free alternative identical | Instant state change | CSS measured |
| 6 | Click or tap | Testimonial slider dot, background-color and color | Inactive stone dot to active dark dot | 100ms, delay 0ms | ease by default, not stated in CSS | None; rail itself snap-scrolls | CSS transition plus scroll-snap; free alternative identical | Instant dot change, rail jumps without smooth scrolling | CSS measured |
| 7 | Page load, desktop only | Whole page, inertial smooth scrolling | Native wheel steps eased into a continuous glide | 2200ms duration parameter, delay 0ms | Exponential ease-out, minimum of 1 and 1.001 minus 2 to the power of minus 10t | Smooths vertical wheel scrolling; disabled at or below 768px width and for touch | Lenis-style smooth scroll; free alternative is native scrolling with scroll-behavior smooth for anchors only | Disabled entirely, native scrolling | JS literal |
| 8 | Click read more | Founder letter expansion, height and opacity | Collapsed excerpt to full letter | 400ms, delay 0ms | ease-out | None; page length grows in place | Native details element or small script; free alternative identical | Instant expansion | JS literal class behaviour, duration chosen to match the 400ms family in the bundle |
| 9 | Click accordion toggle | Practice detail rows, height | Closed row to open row, one open at a time | 300ms, delay 0ms | ease-in-out | None | Native details element; free alternative identical | Instant open and close | CSS family value, labelled as replica choice |
| 10 | Hover | Navigation link twin layer, transform translateY | Resting label to twin label, one 20px line upward | 300ms, delay 0ms | ease-out | None | CSS transition; free alternative identical | Instant label swap or no swap | Replica choice from the twin-layer markup |

Rows 8 to 10 are honest replica choices where the served code shows the
mechanism, twin labels, dropdown toggles and read-more controls, but no
site-specific duration could be isolated from the framework bundle; they are
labelled as such and must not be presented as measured fact. The framework
bundle contains generic interaction durations of 200, 300, 400, 500 and 600ms,
which is why the replica choices stay inside that family.

## §9 Founder letter

Light section. Eyebrow: A note from the founder. Headline: The inspiration
behind the app. Opening paragraphs, visible by default, describe a simple
desire to stay aligned through the day, in a time when science and
contemplative practice increasingly agree, and when books, podcasts, retreats
and courses make it easy to drift. A Read more button expands the rest: a
living tool for daily connection, a digital home for gratitude, intentions,
hopes, dreams and coincidences, a keepsake that captures moments of awe and
lets them be re-felt later, closing with a warm sign-off and the founder name
and title, Mara Ellison, Founder of Orenda Daily. The expansion is row 8 of
the motion table. A second portrait placeholder, aspect ratio 3 by 4, sits
beside the letter.

## §10 Social strip, signup and footer

A section headed Life is a journey of interconnectedness, with a follow prompt
and a grid of ten square image placeholders labelled Social post placeholder
one through ten, each aspect ratio 1 by 1, 12px radius, with a count badge
reading ten plus. Below, an email capture block on #201914: headline Sign up
to stay up to date, one email input with the form transition from row 5, one
submit button, and success and error messages in the page, Thank you for
joining us, we will keep you posted, and Oops, please try again, swapped
without a page reload. The footer repeats Home, App and Contact, the address
hello@orenda.example shown as text and as a mail link that never ends a
sentence, social links labelled Instagram and TikTok as plain text links, a
copyright line with the fictional brand and the current year, and Privacy and
Terms links. A small credit line reads Website by Studio Fernlight, a
fictional studio.

## Responsive

Breakpoints at 991px, 767px and 479px. Below 991px: two-column grids become
one column, hero headline steps down toward 56px, card stagger offsets shrink.
Below 767px: smooth inertial scrolling is disabled, matching the JavaScript
guard at 768px; hero video panel radius reduces from 100px to 32px; section
padding drops to 64px vertical; testimonial cards take 82 percent of the
viewport width. Below 479px: headline about 40px, buttons full width, nav
links behind the menu button, chapter numerals above their text. Verified
mobile behaviour at 390 by 844: no horizontal overflow, page height about
7600px, hero still fills the first viewport. Images are lazy-loaded; the
replica keeps loading lazy on every placeholder below the hero.

## What does not exist

No pricing table, no currency amounts, no checkout, no login form, no app
store badges with real store links, no cookie banner, no chat widget, no
countdown timer, no pop-up modal, no video controls, no audio, no canvas or
WebGL scene, no marquee, no custom cursor and no page-transition overlay.
There is no h1 styling class separate from the display serif treatment and no
reduced-motion stylesheet in the original; the replica adds the fallback
behaviour anyway. Do not add any of these.

## Build

Build as a single static page with one stylesheet and one small script.
Structure: header, hero with video placeholder panel, meet section, founder
chapters, dark evidence section with sticky wrapper, five practice cards,
testimonial rail with dots, call to action, founder letter with read-more,
social strip, signup, footer. Implement smooth scrolling only above 768px and
only when reduced motion is not preferred, using the 2200ms exponential
ease-out from row 7 or a free equivalent with the same feel. Implement the
scroll-scrubbed hero transform with a passive scroll listener and
requestAnimationFrame throttling, writing transform only. All colours, sizes
and timings come from section 1 and section 8A; no other palette values.
Placeholder boxes carry visible labels and dashed inner borders so a reviewer
can see exactly where media belongs.

## Verify

Check at 1920 by 1000 and 390 by 844: no horizontal overflow; hero fills the
first viewport; headline sizes match section 1; button hover swaps fill and
text colour in 200ms; slider dots change in 100ms; scrolling the first
viewport moves the hero panel transform continuously; smooth scrolling is
present on desktop and absent on mobile and under reduced motion; read-more
and accordion rows expand and collapse; form success and error states appear
without reload; every placeholder is labelled; focus outlines are visible;
the fictional brand, founder and studio names appear consistently and no real
brand, person, place, price or contact detail appears anywhere.
