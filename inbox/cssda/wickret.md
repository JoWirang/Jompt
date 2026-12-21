---
title: Ondine — Banking Reimagined
sourceUrl: https://wickret.cuberto.com/
siteType: Finance
author: agot
tags: digital bank, fintech landing, scroll animation, video showreel, playful 3d
---

# Ondine — Banking Reimagined

## Role

You are a senior creative front-end engineer rebuilding an award-style
product landing page for a fictional fully digital bank. Every colour,
size, duration, delay, stagger and easing in this specification was
measured from the reference page's served HTML, its single stylesheet, its
JavaScript bundle, and a rendered-animation capture (CDP) of the live page.
Trust order when values conflict: rendered capture first, then measured
CSS, then JavaScript literals. Behaviours that could not be observed are
labelled unobserved rather than invented. Reproduce the layout and the
choreography faithfully; the brand, copy and media are fictional
placeholders that stay as written here.

## Goal

Build one long, bright, playful marketing page that sells a fee-free
digital bank: a fixed navbar with a marquee sign-up button, a hero with a
huge tight-tracked headline and floating three-dimensional shapes, a
scroll-driven video showreel, envelope sections where illustrated letters
burst with particles, a feature demo with phone screens, an advantages
grid, a security section, and a download outro with app-store buttons.
Motion is the product: headlines rise word by word with a slight skew,
sections parallax at different rates, and scroll position drives several
scenes over one to two viewport heights. The page is a concept showcase —
there is no real account opening, no login, no pricing table and no form
that submits anywhere.

## Rules

- One page, semantic HTML, one stylesheet, one script bundle. A tween
  engine plus a scroll-scene controller is expected (the reference bundles
  a GSAP-style tween engine with a ScrollMagic-style scene system);
  free equivalents are GSAP with ScrollTrigger, or the Web Animations API
  with IntersectionObserver if you can match the timings exactly.
- All names and copy are fictional and final. Do not reintroduce the real
  product name, the real studio name, or any real banking details.
- No photographs of people. Phones, cards, envelopes, coins and abstract
  three-dimensional shapes only, as labelled placeholders or inline SVG.
- Amounts and percentages in prose are written in words ("zero percent",
  "up to two days early"). No currency symbols or currency codes anywhere.
- Any placeholder address uses `.example` mid-sentence, never sentence-final.
- The custom cursor, loader and menu are part of the design; keep them,
  but every interactive element must remain usable by keyboard and touch.
- Respect `prefers-reduced-motion: reduce` even though the reference ships
  no reduced-motion block: disable the marquee, parallax and word reveals,
  show all content in its final state, and remove the loader immediately.
- Videos are muted, looping and inline; they must pause when off-screen
  and must not autoplay with sound under any circumstance.

# Replica Specification

## §1 Palette and type

Palette (measured hex values):

- Primary blue, body text and main ground accents: `#2128bd`
- Deep blue, gradients and shadows: `#0019ac`
- Bright blue, buttons and links: `#005ffe`
- Darkest blue, footer depths: `#030762` and `#090d99`
- Pale ice blue, section ground: `#eefbff`
- Paler blue-grey ground: `#ecf1fd`
- Cyan highlight: `#89f6ff`
- Orange accent: `#ff5e00`
- Warm cream ground: `#fdf0e5`
- Blush pink ground: `#ffe5e3` and `#fff3f3`
- Sunny yellow accent: `#ffcc57` and `#feca00`
- White ground: `#ffffff`

Type:

- One family throughout: Montserrat, sans-serif. Body fourteen pixels,
  colour `#2128bd` on white, antialiased.
- Display headline (`h1`): weight six hundred, letter-spacing negative
  zero point zero seven five em, line-height ninety-three percent.
  Forty-six pixels on small screens, fifty-two pixels from three hundred
  and seventy-five pixels wide, ninety pixels from seven hundred and
  sixty-eight, and up to one hundred and ten pixels in the largest
  display contexts. The rendered mobile pass at three hundred and ninety
  pixels wide measured the `h1` at fifty-two pixels with no overflow.
- Section headings step through forty, sixty, seventy and eighty pixels
  by breakpoint; supporting text runs fifteen to eighteen pixels;
  feature titles twenty-four to thirty pixels; small labels twelve to
  thirteen pixels.
- Corner radii in use: ten, twelve, fifteen, eighteen, twenty, twenty-six
  and thirty pixels for cards and buttons; fifty percent for circular
  badges and particles.

Layout containers: hero, intro, outro and showreel containers pad thirty
pixels on mobile, ninety from seven hundred and sixty-eight, one hundred
and twenty from one thousand and twenty-four, and cap at one thousand two
hundred pixels maximum width with one hundred and thirty pixels of side
padding from one thousand six hundred.

## Loader and custom cursor

A full-screen loader overlay covers the page on arrival. When loading
completes it fades out: opacity transitions over seven hundred
milliseconds with `ease`, and max-height collapses with a zero-millisecond
transition delayed by seven hundred milliseconds — both confirmed in the
rendered capture on the loader element. A custom cursor replaces the
pointer on fine-pointer devices: its ring pseudo-elements transition
transform over four hundred milliseconds `ease-in-out`, and a loading
state pulses scale from one point five to one over six hundred
milliseconds, infinite, alternate-reverse (paused until activated). The
cursor must never hide the native focus indicator for keyboard users, and
it is disabled on coarse pointers.

## Navbar

Fixed top bar. Left: logo placeholder. Centre/right: two nav items,
Benefits and Security, which smooth-scroll to their sections over one
thousand two hundred milliseconds (JavaScript literal in the bundle; the
logo scrolls back to the header over the same duration). Each nav item is
a masked rolling label: the text span and its duplicate pseudo-element
translate vertically over one thousand milliseconds with
`cubic-bezier(0.19, 1, 0.22, 1)` on hover, so the word rolls upward and its
copy rolls in. Right: a pill sign-up button whose label is an infinite
marquee — the span translates from zero to negative one hundred percent
over two thousand milliseconds, linear, infinite (confirmed in the
rendered capture). The button's background disc scales in over one
thousand milliseconds with `cubic-bezier(0.19, 1, 0.22, 1)` while its
colour transitions over three hundred milliseconds. Rounded buttons
elsewhere use the same rolling-label trick at nine hundred milliseconds
with the same easing, plus a two-hundred-millisecond opacity transition.

The navbar strip itself transitions top and transform over four hundred
milliseconds and background over three hundred, so it can tuck away and
change ground while scrolling. On mobile a burger button (two spans)
opens a full menu: the spans animate top over three hundred milliseconds
with a three-hundred-millisecond delay, then rotate over three hundred
milliseconds with no delay — and reverse the delay order when closing, a
classic two-step burger morph. The menu container delays its max-height
collapse by six hundred milliseconds; its fill layer translates over seven
hundred milliseconds with `cubic-bezier(0.19, 1, 0.22, 1)` after a
three-hundred-millisecond delay; its content fades over five hundred
milliseconds; and each menu nav item rises in with a keyframe animation of
one thousand two hundred milliseconds, `cubic-bezier(0.19, 1, 0.22, 1)`,
backwards fill, from `skewY(7deg) translateY(110%)` with transform-origin
left centre to `skewY(0) translateY(0)`.

## Hero

Headline, two lines: "Banking / Reimagined", set at the display sizes
above, each word masked and revealed on load (see motion table). Around
and behind the headline float three illustrated three-dimensional shape
placeholders. Below, a short line of supporting copy and the marquee
sign-up button. A looping muted inline video (the "hello" clip) plays in
the hero area: preload auto, loop, muted, autoplay, playsinline — the
only autoplaying video on the page; the four showreel clips below do not
autoplay. The hero entrance is a JavaScript timeline: headline words rise
from one hundred and twenty percent below with five degrees of skew and
zero opacity to rest, two seconds each, `Expo.easeOut`, staggered by two
hundred milliseconds, starting at nine hundred milliseconds into the
timeline; supporting lines rise eighty pixels with the same skew over two
seconds, staggered by fifty milliseconds, starting at one thousand four
hundred milliseconds; a large shape travels from four hundred and fifty
pixels below to rest over two and a half seconds, `Expo.easeOut`, starting
at nine hundred milliseconds; and a secondary element rises two hundred
and fifty pixels while fading in over two seconds from one thousand four
hundred milliseconds. On smaller viewports the same timeline runs with
tighter offsets (words at two hundred milliseconds, lines staggered fifty
milliseconds from seven hundred, shapes from three hundred and fifty and
four hundred and fifty pixels). These are bundle literals; reproduce the
desktop values and scale the offsets down on mobile.

## Envelope sections (recurring motif)

Three envelope sections punctuate the page. Each shows a large illustrated
envelope that scales from zero point eight to one over two seconds,
`Expo.easeOut`, as its scroll scene progresses, while eight particle items
(diamonds, coins, money bags, cards, keys, checkmarks — sprite icons)
burst outward: each particle fades in over one sixth of its travel time
and flies upward past the envelope top over a randomised duration, with
randomised start offsets up to twenty seconds in the ambient loop. The
particle glyphs themselves transition transform over five hundred
milliseconds `ease-out` on state change. Envelope copy blocks carry the
section headlines: "It's Your Money — Stop paying fees", with supporting
lines "Fee-free banking is possible", "No monthly service fees,
transaction fees from zero percent", "Anonymous, no chargebacks",
"Simplify payment management" and "Deposit money, move money", arranged
as a small grid of benefit statements with sprite icons.

## Showreel

A scroll-driven roll of four video cards. Each card pairs a title with a
muted looping inline video (two formats per clip in the reference; one
webm plus one mp4 placeholder each is enough). The scene duration is two
hundred percent of the viewport height with trigger hook at the top, so
the cards roll through as the visitor scrolls two screens. On mobile the
card images fade with a three-hundred-millisecond opacity transition.
Videos play only while their card is active; pause them when the scene
leaves the viewport. No controls, no sound, no captions track was present;
add an accessible label per clip describing it as a decorative product
loop.

## Description and feature sections

Two description sections pair a figure (three to four stacked illustrated
panels each) with headline and copy. First: "Get Paid Early" — "Your
paycheck will be automatically deposited up to two days early", with a
Download button. Second: "Customer Service on Your Terms", with a grid of
four short statements: "Real-time alerts", "Next-day settlement",
"Flexible billing and payments", "Banking for all — personal, business".
Headline words in these sections use the same masked rise: two seconds,
`Expo.easeOut`, from one hundred and twenty percent below with five
degrees of skew, staggered two hundred milliseconds; supporting lines
rise eighty pixels, staggered fifty milliseconds. The figures parallax:
one travels from three hundred and fifty pixels below to rest over two
seconds, another from four hundred and fifty pixels with a fade, both
`Expo.easeOut`, scrubbed by scroll scenes of one hundred to two hundred
percent viewport duration with trigger hooks at zero point seven to one.

The feature section shows three demo items — phone-screen illustrations
with an SVG gooey filter applied inline — that cross-fade and translate:
opacity over two hundred milliseconds, transform over one thousand
milliseconds. Feature rows transition all properties over three hundred
milliseconds on hover/active. The demo block parallaxes from negative
eighty to positive eighty pixels, linear, scrubbed across its scene. A
phone-screen SVG layer fades over six hundred milliseconds when the
active demo changes.

## Advantages and security

An advantages grid presents the routing story: heading "A powerful
routing and payout engine", then "Borderless Account" with copy "Receive
money with international bank details, track your transactions." The
security section (anchor target of the Security nav item) leads with the
heading "Security", the statement "Superior security. Security and fraud
prevention is at the core of our business.", and "Fraud protection. Our
fraud tools can help your business minimise lost sales." Section
backgrounds alternate the pale grounds from §1 — ice blue, cream, blush —
with the primary blue reserved for text and the outro. Scroll scenes here
run one hundred percent viewport duration, trigger hook one, scrubbing
the same word-rise and figure-parallax patterns; one scene fades a layer
out over three hundred milliseconds while a background layer drifts to
thirty percent vertical offset, linear, and a badge rotates over five
hundred milliseconds.

## Outro and footer

The outro invites the download: heading "Download the app to get
started", two store buttons labelled "Soon on the App Store" and "Soon on
Google Play" (fictional store names are acceptable; keep the "Soon on"
wording, since the app is unreleased), each with an icon and a
two-hundred-millisecond opacity transition on the device illustration.
A large contact link carries an underline that scales from zero to one on
the horizontal axis, transform-origin left centre: two hundred
milliseconds on the pseudo-element transition, with a matching keyframe
hover animation of two hundred milliseconds (four hundred in the footer
mail variant). The footer credits design and development to a fictional
studio, written as a sentence containing `studio@northlight.example`
mid-sentence if an address is needed, and carries no legal wall, no
social row and no newsletter form. A frequently-asked-questions menu
component exists in the stylesheet (rows transition all properties over
three hundred milliseconds) but no FAQ content was present in the served
HTML; do not invent one — record it as unused.

## §8A Motion Table

| # | Trigger | Element/property | From → to | ms | Easing | Source |
|---|---------|------------------|-----------|----|--------|--------|
| 1 | Load complete | Loader overlay opacity | 1 → 0 | 700 | ease | CDP rendered + CSS |
| 2 | Load complete | Loader overlay max-height | full → collapsed, delay 700 | 0 | ease | CDP rendered + CSS |
| 3 | Always | Sign-up button marquee span translateX | 0 → -100%, infinite | 2000 | linear | CDP rendered + CSS keyframes |
| 4 | Load timeline | Headline words translateY/skew/opacity | 120%, 5deg, 0 → 0, 0, 1; stagger 200; start 900 | 2000 | Expo.easeOut | JS literal |
| 5 | Load timeline | Supporting lines translateY/skew/opacity | 80px, 5deg, 0 → rest; stagger 50; start 1400 | 2000 | Expo.easeOut | JS literal |
| 6 | Load timeline | Hero shape translateY | 450px → 0; start 900 | 2500 | Expo.easeOut | JS literal |
| 7 | Load timeline | Hero secondary element translateY/opacity | 250px, 0 → 0, 1; start 1400 | 2000 | Expo.easeOut | JS literal |
| 8 | Hover nav item | Rolling label span and duplicate translateY | rest → rolled | 1000 | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 9 | Hover rounded button | Rolling label translateY | rest → rolled | 900 | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 10 | Hover sign-up button | Background disc transform / colour | scaled down → full / colour swap | 1000 / 300 | cubic-bezier(0.19, 1, 0.22, 1) / not stated | CSS measured |
| 11 | Scroll | Navbar strip top/transform, background | shown → tucked, ground change | 400 / 300 | not stated | CSS measured |
| 12 | Tap burger | Burger spans top then rotate (delays swap on close) | lines → cross | 300 + 300, delays 300/0 | not stated | CSS measured |
| 13 | Open mobile menu | Menu fill translate; content opacity; item keyframes | offset → rest; 0 → 1; skewY(7deg) translateY(110%) → rest, backwards | 700 delay 300; 500; 1200 | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 14 | Click nav item or logo | Smooth scroll to section/header | current → target | 1200 | not stated | JS literal |
| 15 | Scroll scene (200% viewport, hook 0) | Showreel cards roll | stacked → rolled through | scrubbed | scene-driven | JS literal |
| 16 | Scroll scene (100–200%, hooks 0.7–1) | Section headline words and lines | as rows 4–5, scrubbed/triggered | 2000 | Expo.easeOut | JS literal |
| 17 | Scroll scene | Figure parallax translateY/opacity | 350–450px below, faded → rest | 2000 | Expo.easeOut | JS literal |
| 18 | Scroll scene | Envelope scale; particles burst and rise | 0.8 → 1; particles fade in over one sixth of travel, rise past top | 2000; randomised | Expo.easeOut; linear | JS literal |
| 19 | State change | Particle glyph transform | rest → displaced | 500 | ease-out | CSS measured |
| 20 | Scroll scene | Feature demo parallax translateY | -80px → 80px | scrubbed (0.4 timeline units) | linear | JS literal |
| 21 | Demo change | Feature demo item opacity/transform; phone screen opacity | hidden → shown | 200 / 1000; 600 | not stated | CSS measured |
| 22 | Hover feature row / FAQ row | All properties | rest → hover state | 300 | not stated | CSS measured (FAQ unused in markup) |
| 23 | Hover outro/footer link | Underline scaleX, origin left | 0 → 1 | 200 (footer mail 400) | not stated | CSS measured + keyframes |
| 24 | Pointer move / loading | Custom cursor ring transform; loading pulse scale | follow; 1.5 → 1 alternate-reverse infinite | 400; 600 | ease-in-out; not stated | CSS measured |
| 25 | Input focus (component CSS) | Input and placeholder colour | rest → focused | 200 | not stated | CSS measured (no form in markup) |
| 26 | Scroll | Mobile showreel card image opacity | faded → shown | 300 | not stated | CSS measured |

Notes on sources: the rendered capture recorded three animation events —
the loader fade and collapse and the sign-up marquee — because the
scroll-scrubbed scenes need real scrolling to fire; their parameters come
from the bundle literals above. The bundle contains a tween engine and a
scroll-scene controller (scenes of one hundred and two hundred percent
viewport duration, trigger hooks zero, zero point seven and one), nine
IntersectionObserver references and sixteen requestAnimationFrame
references; no smooth-scroll library and no reduced-motion handling were
found. Five video elements exist in the served HTML: one autoplaying hero
clip and four showreel clips, each muted, looping and inline, the
showreel clips in two formats each. No source maps were referenced by the
bundle.

## Responsive

- Breakpoints measured: three hundred and sixty, three hundred and
  seventy-five, seven hundred and sixty-eight, one thousand and
  twenty-four, one thousand two hundred, one thousand four hundred and
  one thousand six hundred pixels, plus coarse-pointer variants.
- Container padding steps thirty → ninety → one hundred and twenty →
  one hundred and thirty pixels with a one-thousand-two-hundred-pixel cap,
  as in §1. Headline sizes step forty-six → fifty-two → ninety → up to one
  hundred and ten pixels.
- Below seven hundred and sixty-eight the nav collapses to the burger and
  full-screen menu; grids stack; envelope particles reduce in count if
  performance requires, keeping the burst readable.
- The rendered mobile pass at three hundred and ninety pixels wide showed
  the headline at fifty-two pixels, no horizontal overflow, and a body
  height of eight hundred and forty-four pixels in the capture viewport
  before scrolling scenes expanded it; verify the full scroll length on a
  real device rather than trusting that number.
- Touch devices: rolling labels become plain labels, the custom cursor is
  removed, hover states map to active states, and videos still pause
  off-screen.

## What does not exist

- No real banking: no login, no account opening, no dashboard, no cards
  management, no transfers.
- No pricing table, no fee schedule page, no comparison chart.
- No working form: input styles ship in the CSS but no form is in the
  markup; the sign-up button is a marquee pill, not a submit control.
- No FAQ content, despite FAQ row styles in the stylesheet.
- No blog, no help centre, no legal pages, no cookie banner in the
  served HTML.
- No sound on any video, no video controls, no captions.
- No reduced-motion support in the reference — you add it per the Rules.
- No dark mode and no language switcher.

## Build

Build a single `index.html`, one stylesheet and one script. Use CSS custom
properties for the §1 palette and the signature easing
`cubic-bezier(0.19, 1, 0.22, 1)`. Split headlines into word spans with
overflow-hidden masks for the rise-and-skew reveals; keep the unsplit text
available to assistive technology via `aria-label` on the heading and
`aria-hidden` on the decorative spans. Implement scroll scenes with GSAP
ScrollTrigger (free) mapping scene durations of one hundred and two
hundred percent of viewport height and trigger hooks zero, zero point
seven and one to start positions; `Expo.easeOut` maps to `expo.out`.
Envelope particles are absolutely positioned sprite icons animated with
the tween engine; cap the count and use transform/opacity only. Videos:
muted, loop, playsinline, preload metadata for showreel clips, play/pause
via IntersectionObserver. The loader must dismiss even if assets fail:
timeout fallback at three seconds. The custom cursor is a fixed div with
lerped follow, disabled on coarse pointers and under reduced motion.
Navbar anchor scrolling animates over one thousand two hundred
milliseconds with an ease-out curve; move focus to the target section
heading for keyboard users. All interactive elements are real links or
buttons with visible focus rings in bright blue `#005ffe`.

## Verify

- Header fences present; title, sourceUrl, siteType, author and a single
  tags line of at most five tags.
- Palette hex values from §1 appear verbatim in the CSS custom properties.
- Loader fades over seven hundred milliseconds and collapses after a
  seven-hundred-millisecond delay; the page is usable if loading stalls.
- Sign-up marquee loops every two thousand milliseconds, linear, with no
  visible jump.
- Headline words rise from one hundred and twenty percent with five
  degrees of skew over two seconds, staggered two hundred milliseconds,
  starting nine hundred milliseconds into the load timeline.
- Nav rolling labels and rounded buttons roll over one thousand and nine
  hundred milliseconds respectively with `cubic-bezier(0.19, 1, 0.22, 1)`.
- Burger morphs in two three-hundred-millisecond steps with swapped delays
  on close; menu items rise over one thousand two hundred milliseconds
  from `skewY(7deg) translateY(110%)`.
- Nav clicks smooth-scroll over one thousand two hundred milliseconds and
  move focus to the section.
- Showreel scene scrubs across two viewport heights; only the active
  clip plays; all five videos are muted and inline.
- At three hundred and ninety pixels wide: headline fifty-two pixels, no
  horizontal overflow, burger menu functional.
- With `prefers-reduced-motion: reduce`: no marquee, no parallax, no word
  reveals, loader removed instantly, all content visible.
- Amounts and percentages in prose are written in words; no currency
  symbol or code appears; placeholder addresses use `.example`
  mid-sentence; no image depicts a person.
