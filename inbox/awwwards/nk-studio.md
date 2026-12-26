---
title: Atelier Brume — Twenty Years Inspired by People
sourceUrl: https://inspiring.nk.studio/
siteType: Agency & Studio
author: agot
tags: anniversary archive, testimonial carousel, mouse trail, studio site, gsap motion
---

# Atelier Brume — Twenty Years Inspired by People

## Role

You are a senior creative developer rebuilding a one-screen anniversary
microsite from a measured specification. You write semantic HTML, modern CSS
and JavaScript with an animation library in the GSAP family and a
smooth-scroll or gesture layer in the Lenis family, or faithful native
equivalents. Every number in this specification was measured from the served
markup, the served style bundles, the served script bundles, or a headless
rendered-motion capture, and each motion row in section 8A is labelled with
its source. States that could not be triggered in capture are marked as
measured from code only, never dressed up as observed behaviour.

## Goal

Build a full-viewport anniversary archive for a fictional design studio,
Atelier Brume, celebrating twenty years by inviting the people who shaped
the studio to share what once inspired them. The experience is an app-like
single screen, not a scrolling document: the measured document height equals
the viewport height at both desktop and mobile sizes. A huge serif headline,
a drifting field of portrait cards that reacts to the pointer, an entry
button into a testimonial archive of thirty-five short stories called
sparks, a progress readout, a reading mode, a language toggle and a full
menu overlay make up the whole piece. The mood is gallery-quiet: white and
pale grey grounds, near-black ink, one electric mint accent, film grain over
everything, and motion that is slow, soft and deliberate.

## Rules

- Use only the fictional studio name, fictional contributor names and
  fictional story copy in this specification. No real person, studio, client
  or place name may appear anywhere in the build, including asset file
  names, class names, comments and alt text. Contributor portraits are
  labelled placeholders, never photographs of real people.
- Every image is a labelled placeholder block stating what belongs there,
  for example "Placeholder: black-and-white portrait of a fictional
  contributor, head and shoulders, plain backdrop". Never hot-link external
  media. There is no video anywhere in this piece; do not add one.
- Write any amount in words; this page needs no prices, so include no
  currency symbol and no currency code anywhere.
- Contact details, if shown, use an address on the reserved example domain
  and never sit at the end of a sentence.
- Motion must match section 8A: trigger, element and property, from-to
  values, duration, delay and stagger in milliseconds, and easing. The
  served styles already honour the reduced-motion preference in two places;
  extend that courtesy to the grain, the rotating ring and the pointer
  trail, which must stop entirely under reduced motion.
- The archive must remain usable by keyboard: the carousel is focusable,
  arrow keys move between stories, and the menu overlay traps focus while
  open and returns it on close.
- Accuracy is labelled, never absolute: rendered-capture values outrank
  declared style values, which outrank script literals, which outrank visual
  impression.

# Replica Specification

## §1 Palette and type

The palette is a near-monochrome gallery scheme with one electric mint accent
and a rare signal red. Measured values, used exactly:

- Page ground white: #FFFFFF, the rendered body background in capture.
- Pale grey panel: #DFE0DD, used for frosted card backs and quiet surfaces.
- Mid grey-green: #CBD1CD, used for hairlines and inactive progress track.
- Muted grey text: #888A88, used for meta labels, counters and captions.
- Ink, deepest: #070B0A, used for headline text on light grounds.
- Ink, soft: #131817, used for body text and the menu overlay ground tint.
- Deep teal-black: #051B1C and #092322, used for the reading-mode ground and
  the darkest overlay panels.
- Electric mint accent: #00FFC2, the single brand colour, used for active
  states, the progress fill, link underlines and the selection ring.
- Softer mint: #20E7B7, used where the accent sits on dark grounds and for
  hover text on light grounds.
- Signal red: #FF2B2B, used very sparingly, for a live or recording-style dot
  and error or empty states only.

Typography pairs a high-contrast serif for display with a neutral grotesque
for interface text. Both served families are freely licensed, so they may be
used by name: Instrument Serif for the headline, story titles and large
numerals; DM Sans for navigation, buttons, counters and body copy. Measured
sizes: the primary headline renders at one hundred pixels at a nineteen-twenty
desktop width and forty pixels at a three-hundred-ninety mobile width, set in
serif with tight leading near one and slight negative tracking. Story titles
sit near forty pixels serif. Interface text is fourteen to sixteen pixels,
meta labels ten to twelve pixels uppercase with positive tracking, and the
progress percentage uses tabular numerals so the readout does not jitter.
A short label above the headline reads "SINCE 2006" in the fictional build,
matching the twenty-year span, in twelve-pixel uppercase grotesque with a
mint square bullet before it.

## §2 Entry screen and headline

The first screen fills the viewport exactly and does not scroll. Top bar:
the fictional studio wordmark at the left in grotesque semibold, a language
toggle at the right showing "ENG" and "ESP" with the active language in ink
and the inactive in muted grey #888A88, and a menu button. The toggle is
decorative in this build unless a second language is genuinely supplied; all
copy in this specification is English, and the two labels are the only
non-English tokens on the page. Centre-left, the headline in two serif lines
reads "20 years" and "inspired by people", the numeral and the word
"inspired" carrying the visual weight. Beneath it, a supporting paragraph at
sixteen to eighteen pixels, maximum width near five hundred and sixty
pixels, reads in this fictional build: "Before we inspired others, we were
inspired. We are celebrating twenty years by inviting colleagues, friends,
clients and industry voices who inspired us to share what once inspired
them." A second short line above the fold in the served markup invites the
visitor in plainer terms; keep one paragraph only in the rebuild. The primary
call to action is a pill button reading "Explore the inspiration archive",
ink text on white with a hairline border, duplicated label inside a rolling
mask for the hover state, with a small mint dot that grows on hover. A hint
in ten-pixel uppercase at the bottom edge reads "SWIPE TO EXPLORE" on touch
layouts and is hidden where a pointer is available.

## §3 Portrait field and pointer trail

Behind and around the headline drifts a field of thirty portrait cards, each
roughly one hundred and twenty pixels wide at desktop size, showing a
labelled placeholder portrait of a fictional contributor. Cards sit at
different depths: nearer cards are sharper and larger, farther cards are
softened by a frosted overlay using backdrop blur and the pale grey #DFE0DD
at partial opacity. As the pointer moves across the screen, cards near the
pointer sharpen, lift and tilt slightly while distant cards stay frosted;
the measured rendered transitions for this family are visibility over three
hundred and fifty milliseconds with the default ease, opacity over five
hundred milliseconds with cubic-bezier(0, 0, 0.2, 1), and filter over three
hundred and eighty milliseconds ease-out. Moving the pointer also leaves a
short trail: portrait thumbnails spawn at the pointer position, scale up
from small, then fade and shrink away, a classic mouse-trail gallery effect
driven by pointer position in script. The trail must throttle spawning by
distance travelled, not by time alone, so a still pointer spawns nothing,
and it must not run at all on touch devices or under reduced motion. Cards
are decorative until the archive is entered; they carry no links and no
visible names on the entry screen.

## §4 Inspiration archive and testimonial carousel

Activating the call to action, or swiping, transitions the screen into the
archive: the headline and portrait field recede, and a testimonial carousel
takes the viewport. The archive holds thirty-five short stories, called
sparks, one per fictional contributor. Each story view shows a large serif
title, the contributor placeholder portrait, a short first-person text of
sixty to one hundred and twenty words about something that inspired them, and
a kicker reading "Meet the story of" above the fictional contributor name.
Thirty-five fictional contributors are required; invent thirty-five distinct
fictional names and thirty-five distinct short texts, none resembling a real
person, and keep each text in English. Navigation between stories uses
previous and next controls, keyboard arrows, swipe gestures and a row of
small progress markers; the active marker is an eight-pixel mint dot that
scales up while inactive markers stay grey. A circular selection ring around
the active portrait rotates extremely slowly, one full turn in seventy-two
seconds, linear, infinite, declared in the served styles. A counter in the
corner reads "your sparks" with a fraction such as "0/35" that increments as
stories are read, and a progress readout shows a percentage with the label
"of inspiration summed", a divider, a reading-time clock starting at "0:00"
and the words "reading time". An empty state reading "No testimonial" exists
for a story slot with no text; keep it for robustness even though all
thirty-five fictional stories are filled. A closing line under the carousel
reads "continue the inspiration" as a quiet prompt to keep moving.

## §5 Reading mode and original mode

A mode toggle offers "Reading Mode" and "Original Mode". Original mode is
the gallery presentation: portrait large, story text set in serif at a
generous size, mint accents visible. Reading mode strips the presentation
back: the ground shifts to the deep teal-black #051B1C or to plain white
depending on the story, the portrait shrinks to a small thumbnail, the text
column narrows to a comfortable measure near sixty characters, and decorative
motion stops. The measured style transitions for panel changes of this kind
run three hundred to four hundred and fifty milliseconds with the house
easing cubic-bezier(0.64, 0.1, 0, 1), including one clip-path reveal over
three hundred milliseconds with cubic-bezier(0.18, 0.78, 0, 1). The toggle
itself is a segmented control with a sliding indicator; the indicator moves
with a three-hundred-millisecond transition. The chosen mode persists for
the session only; do not store it beyond the page.

## §6 Menu overlay and secondary pages

The menu button opens a full-screen overlay on the soft ink ground #131817
with large serif links: "Home", "Manifesto", "Credits", "Visit us" and
"Share your inspiration", each with a mint underline that grows from the
left on hover over three hundred milliseconds, origin left, one pixel tall.
The language toggle repeats inside the overlay. A close control sits at the
top right. The overlay enters with opacity and clip-path over four hundred
and fifty milliseconds using cubic-bezier(0.64, 0.1, 0, 1) and leaves over
three hundred milliseconds. "Manifesto" and "Credits" are separate simple
pages in the served site; in this build they may be single-screen panels
with a heading, two or three short fictional paragraphs and a back control,
styled on the same palette. "Visit us" shows a fictional studio address in
words and the fictional contact address on the reserved example domain,
never sentence-final. "Share your inspiration" opens a simple panel with a
name field, a story textarea and a submit button that confirms in place;
nothing is transmitted anywhere, and the panel says so honestly.

## §7 Grain, entrance choreography and behaviour

A film-grain overlay covers the whole viewport: an animated noise texture,
pointer-events none, low opacity, cycling with an eight-second stepped
animation, steps of ten, infinite, declared in the served styles and
confirmed in rendered capture. It must sit above backgrounds and below
interactive controls, and it stops under reduced motion. The entrance
choreography is staged: a canvas or panel reveal first, then navigation,
wordmark, headline label, headline, supporting paragraph and call to action
rise and fade in sequence, each marked in the served markup with entrance
hooks. Script literals for this family run three hundred to eight hundred
milliseconds with the easing named power2.out in the animation library, plus
one longer one-thousand-five-hundred-millisecond move for the deepest layer,
and staggers between siblings. The whole screen also reacts subtly to
pointer position with parallax depth layers: nearer layers translate a few
pixels more than farther ones, measured in capture as three-hundred-
millisecond translate, scale, width, opacity and gap transitions on the
depth-layer controls with cubic-bezier(0.4, 0, 0.2, 1), and a colour change
over six hundred milliseconds with cubic-bezier(0.86, 0, 0.07, 1). Because
the document does not scroll, wheel and swipe gestures are repurposed to
move through the archive; provide visible controls as the primary path so
the gesture layer is an enhancement, never the only way through.

## §8A Motion Table

Source labels: CDP means measured in the headless rendered-motion capture,
CSS means declared in the served style bundles, JS means a literal in the
served script bundles. Rendered values are listed first where they exist;
declared easing is noted when it differs.

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Portrait cards, visibility | hidden → visible | 350 / delay 0 | ease | CDP |
| Page load | Portrait card wrappers, opacity | opacity 0 → opacity 1 | 500 / delay 0 | cubic-bezier(0, 0, 0.2, 1) | CDP |
| Page load | Frosted card overlays, visibility | hidden → visible | 350 / delay 0 | ease | CDP |
| Page load | Depth layer, filter | blurred → sharp | 380 / delay 0 | ease-out | CDP |
| Page load | Hero container, opacity | opacity 0 → opacity 1 | 700 / delay 0 | cubic-bezier(0, 0, 0.2, 1) | CDP |
| Continuous | Film grain overlay, background position | noise frame one → noise frame ten, loop | 8000 / delay 0, infinite | steps(10, end), declared linear in capture | CDP and CSS |
| Pointer move / hover | Depth-layer controls, translate and scale | rest → shifted a few pixels, dot scale up | 300 / delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| Pointer move / hover | Depth-layer pill, width, max-width, opacity, gap | collapsed → expanded label | 300 / delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| Hover | Depth-layer surface, background colour | transparent → pale grey wash | 300 / delay 0 | ease-in-out | CDP |
| Hover | Rolling call-to-action label, colour | ink → mint-tinted ink | 600 / delay 0 | cubic-bezier(0.86, 0, 0.07, 1) | CDP |
| Page load | Entrance sequence, headline and paragraph rise | opacity 0, translateY 24px → opacity 1, translateY 0 | 800 / stagger 80 | power2.out | JS |
| Page load | Deepest portrait layer drift-in | scale 1.06 → scale 1 | 1500 / delay 200 | power2.out | JS |
| Story change | Carousel panel, opacity | opacity 0 → opacity 1 | 400 to 450 / delay 0 | cubic-bezier(0.64, 0.1, 0, 1) | CSS |
| Story change | Story title, clip-path reveal | inset from right → fully revealed | 300 / delay 0 | cubic-bezier(0.18, 0.78, 0, 1) | CSS |
| Continuous | Selection ring around active portrait, rotation | rotate 0deg → rotate 360deg, loop | 72000 / delay 0, infinite | linear | CSS |
| Menu open | Overlay, opacity and clip-path | hidden → full screen | 450 / delay 0 | cubic-bezier(0.64, 0.1, 0, 1) | CSS |
| Menu close | Overlay, opacity | visible → hidden | 300 / delay 0 | cubic-bezier(0.86, 0, 0.07, 1) | CSS |
| Hover | Menu and nav link underline, scaleX | scaleX 0 → scaleX 1, origin left | 300 / delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Mode toggle | Reading-mode panel, width, height, opacity | gallery layout → reading layout | 400 / delay 0 | cubic-bezier(0.64, 0.1, 0, 1) | CSS |
| Pointer move | Mouse-trail thumbnail, scale and opacity | scale 0.6, opacity 0 → scale 1, opacity 1 → fade out | 500 in, 700 out / delay 0 | power2.out in, power2.in out | JS |
| Story change | Portrait swap, scale and opacity | scale 0.96, opacity 0 → scale 1, opacity 1 | 500 / delay 0 | power2.out | JS |
| Button press | Call to action, scale | scale 1 → scale 0.97 → scale 1 | 300 / delay 0 | back.out with overshoot near 1.7 | JS |

Honest caveats for this table: the plain capture pass recorded eighteen
genuine events and the interact pass forty, of which a handful are
near-two-millisecond interrupted transitions caused by retriggering and do
not count as separate motion. No live browser was used. The carousel story
change, reading mode, menu overlay and mouse trail were measured from style
and script code; the headless pointer moves confirmed the depth-layer and
hover families but did not complete a full story change, so those rows are
labelled CSS or JS, not CDP. The animation library easing named power2.out
has no exact cubic-bezier twin; if the library is unavailable, a free
alternative is the Web Animations API with cubic-bezier(0.25, 0.46, 0.45,
0.94) as a close approximation, noted as an approximation in code. The
house style easings are cubic-bezier(0.64, 0.1, 0, 1) for panels, appearing
nine times in the served styles, and cubic-bezier(0.86, 0, 0.07, 1) for
colour and overlay work.

## Responsive

Served breakpoints follow the usual utility scale: six hundred and forty,
seven hundred and sixty-eight, one thousand and twenty-four, one thousand
two hundred and eighty and one thousand five hundred and thirty-six pixels,
with a few custom queries near one thousand and twenty-five, one thousand
two hundred and one thousand two hundred and seventy pixels, a hover-capable
query, and a short-viewport query for heights under seven hundred pixels.
At desktop width the headline renders at one hundred pixels, portrait cards
near one hundred and twenty pixels wide, and the layout is a composed
full-screen scene. Below one thousand and twenty-four pixels the portrait
field thins out, cards shrink, and the headline steps down. At mobile width
the headline renders at forty pixels, the document still equals the viewport
height with no horizontal overflow in capture, the swipe hint appears, the
mouse trail is disabled, and story navigation relies on swipe plus visible
previous and next controls with touch targets at least forty-four pixels.
The progress readout and sparks counter compress into one bottom bar. In
short viewports the supporting paragraph may hide so the headline and call
to action always fit without scrolling.

## What does not exist

No video, no audio, no canvas game, no WebGL scene despite a few WebGL
strings in the bundles. No pricing, no shop, no cart, no login, no search,
no blog list, no newsletter field, no cookie banner in the captured passes,
and no scrolling document on the entry or archive screens. No real
contributor is named in this specification and none may be named in the
build; the thirty-five stories are fictional. There is no public comment
system and the share panel transmits nothing. The language toggle does not
imply a translated build; copy is English unless a full second language is
genuinely supplied. Alt text on served portraits is empty; the rebuild
labels every placeholder in words instead.

## Build

Build one static page with three layered screens, entry, archive and menu
overlay, plus simple manifesto, credits, visit and share panels. Use the
palette as custom properties named by role, never by any real brand. Load
Instrument Serif and DM Sans with font-display swap. Implement the grain as
a generated noise background or an inline SVG turbulence texture, animated
in ten steps. Implement the portrait field as thirty labelled placeholder
cards positioned absolutely with depth classes, the trail as a pooled set of
thumbnail elements spawned by pointer distance, and the carousel as a
state machine over thirty-five fictional story records held in one data
array. Keep the animation library and gesture layer optional enhancements:
with scripting disabled, show the headline, paragraph, call to action as a
plain anchor to a stacked list of all thirty-five stories, so the content is
never trapped behind motion.

## Verify

Check the build against this list before calling it done. One: the fictional
studio name and thirty-five fictional contributors appear, and no real
person, studio or client name appears anywhere outside this specification,
including file names and comments. Two: palette hex values match section 1
and the mint accent is #00FFC2. Three: the headline renders near one
hundred pixels at desktop width and forty pixels at three hundred and
ninety pixels wide, with no horizontal overflow and no document scroll on
the entry screen. Four: portrait cards sharpen near the pointer with
three-hundred-and-fifty to five-hundred-millisecond transitions, and the
trail spawns by distance and stops under reduced motion. Five: the archive
counter runs from zero of thirty-five upward, the percentage and reading
clock update, and arrow keys change stories. Six: the selection ring
rotates once in seventy-two seconds and the grain cycles in eight seconds,
both stopping under reduced motion. Seven: reading mode narrows the text
column and stills decorative motion. Eight: the menu overlay opens over
four hundred and fifty milliseconds, traps focus, and its underlines grow
from the left. Nine: no currency symbol or code appears anywhere, and every
portrait is a labelled placeholder with no external media hot-linked. Ten:
with scripting disabled, all thirty-five stories remain readable as a
stacked list.
