---
title: Mischief Works — Animation Studio for Wilder Brands
sourceUrl: https://www.nerdo.tv
siteType: Agency & Studio
author: agot
tags: animation studio, marquee strips, giant typography, work modals, custom cursor
---

# Mischief Works — Animation Studio for Wilder Brands

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page marketing site for a fictional independent animation and
creative studio. You work from the measured specification below only:
exact hex values, viewport-relative type sizes, millisecond timings and
easing curves are given so the result lands close to the reference
layout and behaviour without copying its brand, clients, people or
copy. Every name, project, award and sentence in this prompt is
invented; keep it that way in the build.

## Goal

Build one long, loud, white page that behaves like a poster wall. A
fixed top navigation bar carries oversized uppercase links and a small
colour-cycling dot. Directly under it, two full-bleed award marquee
strips (purple, then yellow) scroll in opposite directions forever.
The studio's statement is set as a sequence of enormous uppercase
words — eleven viewport-widths tall — interleaved with small looping
animated thumbnails, so the sentence reads as a typographic river
wrapping across the page. A black five-slide work carousel with
background video follows, then two more giant-word statement blocks
("need direction? oh we got …", "need production? yeah we got … too.")
whose highlighted words open full-screen black project modals. A red
footer marquee, a five-column footer grid, and a hidden full-screen
red newsletter modal complete the page. A custom forty-two-pixel
cursor replaces the native pointer everywhere on non-touch devices.

## Rules

- Fictional content only: the studio is "Mischief Works"; clients,
  directors, awards and projects are the invented ones named below.
  Never reintroduce a real brand, person, festival or platform name.
- No prices, no currency symbols or codes anywhere. Counts that read
  as amounts (award multipliers, years) are written as words, for
  example "ten times" and "since two thousand nine".
- Contact addresses use the reserved example domain and sit
  mid-sentence, for example: write to hello@mischiefworks.example for
  new commissions, or to studio@mischiefworks.example for everything
  else.
- All imagery and video are labelled placeholders: looping muted
  background-video placeholders with poster frames, animated GIF-style
  thumbnail placeholders, and lottie-style vector placeholders. No
  photographs of real people; where a portrait would sit, use a flat
  labelled placeholder tile.
- The native cursor is hidden (`cursor: none`) on the body, links,
  inputs and buttons on hover-capable devices; the custom cursor is
  removed entirely on touch devices.
- Motion values come from the table in section 8A. Where the table
  says "not recorded", choose a restrained default and note the gap
  in a code comment instead of inventing a measured-sounding value.
- The page must remain fully usable with JavaScript disabled except
  for the modals, cursor and reveal stagger; marquee strips are pure
  CSS animation.

# Replica Specification

## §1 Palette and type

Colour tokens (define as CSS custom properties with these names):

- `--black: #000000` — primary text, modal and carousel background,
  award count badges, newsletter form fields.
- `--white: #ffffff` — page and navigation background, text on black.
- `--red: #fc2222` — studio-link hover, footer marquee strip,
  newsletter modal background.
- `--purple: #d371ff` — first award strip background, portfolio and
  production link hover, consent-style accent buttons if any.
- `--yellow: #ffeb00` — second award strip background (a near twin
  `#ffeb02` appears on the rightward variant; use `#ffeb00`
  everywhere), contacts link hover.
- `--grey: #969696` — production/grey link hover, placeholder text,
  submit-button text on black.
- `--green: #26bc59` — directors link hover.
- `--sky-blue: #0bc7fe` — wrapped-link hover.
- `--black-light: #222222` — resting colour of the home-variant
  navigation links.
- `--gray-light: #e3e3e3` — newsletter speech-bubble background.
- `#ededed` — one step of the header-dot colour cycle.
- `#00000066`-style translucent black at forty percent opacity —
  inactive carousel dots.

Typography. Primary family: a tight grotesque in the spirit of a
flexible-width sans (measured family name is a commercial face;
substitute a free variable grotesque such as "Archivo" or "Inter Tight"
with `Arial, sans-serif` fallback). A secondary antique serif is
declared for occasional display words, and a "lazer" display variant
for one-off headings; substitute a free serif and a heavy grotesque
respectively and keep them rare. Core sizes, all measured:

- Navigation links: `font-size: 3.18vw; line-height: 3vw;
  letter-spacing: -0.08vw; font-weight: 500; text-transform:
  uppercase`.
- Giant statement words: `font-size: 11vw; line-height: 8.37vw;
  letter-spacing: -0.8vw; text-transform: uppercase; font-weight:
  400`.
- Inline animated thumbnails inside the statement: `height: 7.69vw;
  margin-top: 0.5vw`, sitting on the text baseline flow.
- Marquee strip links: `font-size: 7.05vw; line-height: 5.3vw;
  letter-spacing: -0.4vw; text-transform: uppercase;
  white-space: nowrap`.
- Award names inside the small strips: `font-size: 3.4vw;
  line-height: 2.5vw; letter-spacing: -0.25vw; text-transform:
  uppercase; white-space: nowrap; margin-right: 4vw`.
- Award count badge: a `2.9vw` black circle, white centred text at
  `font-size: 1.5vw; line-height: 2.9vw`, `margin-right: 8px`.
- Carousel project title: `font-size: 4vw; line-height: 2.9vw;
  letter-spacing: -0.2vw; text-transform: uppercase`, inline, with
  the "directed by" credit inline at `24px` and a white inline link
  offset `margin-left: 7px`.
- Modal title: `font-size: 1.96vw; line-height: 2.15vw;
  font-weight: 600`; modal description `font-size: 1.15vw;
  line-height: 1.45vw` in three columns with `column-gap: 1vw`;
  modal side links `font-size: 1.15vw; line-height: 1.45vw`.
- Footer column titles `font-size: 1.88vw; line-height: 1.9vw`;
  footer info lines `font-size: 1.1vw; line-height: 1.3vw`.
- Newsletter heading `font-size: 7.1vw; line-height: 5.7vw;
  letter-spacing: -0.4vw; text-transform: uppercase`; form fields
  and submit `font-size: 4vw; line-height: 5vw`.
- Section headings elsewhere: `font-size: 8vw; line-height: 6.2vw;
  letter-spacing: -0.5vw; text-transform: uppercase; max-width:
  92%`.

Layout constants: body top margin `4vw` on desktop (clearing the
fixed bar); generic sections `margin-bottom: 4vw; overflow: hidden;
max-width: 100vw`; the statement section uses `margin-top: 2vw;
margin-bottom: 2.5vw`; the discover block `margin-bottom: 12vw`;
the last statement block `margin-bottom: 11vw`. Border radius is
essentially absent — square corners everywhere except circles
(badges, header dot, newsletter submit pill at `border-radius:
100%`) and the newsletter speech bubble (`1.7vw 1.7vw 1.7vw 0`).

## §2 Custom cursor

A fixed, full-viewport wrapper (`position: fixed; inset: 0;
z-index: 100; pointer-events: none; display: flex; align-items:
center; justify-content: center`) holds three stacked forty-two by
forty-two pixel cursor glyphs: a default ring, a hover glyph and a
"drag/slide" glyph, the latter two `display: none` and absolutely
positioned. The wrapper follows the pointer (exact follow easing was
not recorded; use a direct transform follow with no lag and note it).
The glyphs start at `opacity: 0` and fade to full opacity while the
pointer is anywhere over the body. Hovering any link or work card
swaps the default glyph for the hover glyph instantly via
mouseover/mouseout handlers toggling `display`; leaving restores the
default. On touch devices (mobile user agent plus touch support)
the whole wrapper is `display: none` and the native cursor returns.

## §3 Header and navigation

The header is `position: relative; z-index: 20; overflow: hidden`.
Inside it, a fixed navigation bar (`position: fixed; inset: 0 0 auto
0; display: flex; align-items: center; background: #ffffff;
border-bottom: 1px solid #000000; padding: 0.47vw 0 0.49vw 3vw`)
holds, in order: Manifesto (hidden on desktop, `display: none`),
Studio, Portfolio, Directors, Production, Wrapped, Contacts — each
an uppercase link at the navigation size above, separated by thin
header lines. Resting colour is `--black` (home variant
`--black-light`); hover and current-page colour is per link: Studio
`--red`, Directors `--green`, Production `--grey`, Portfolio
`--purple`, Wrapped `--sky-blue`, Contacts `--yellow`. Colour change
is instant; no transition is declared on the links.

At the top-left, overlapping the bar, sits the header dot: a fixed
circle `width: 2.32vw; height: 2.32vw; border-radius: 100%; top:
0.83vw; left: 0.5vw; z-index: 20`, linking home, whose background
cycles through the palette on a six-hundred-fifty-millisecond linear
infinite keyframe loop with hard steps (no blending): black for the
first eighth, then yellow, red, `#ededed`, grey, green, purple, and
back to `#ededed`, each colour held for roughly an eighth of the
cycle. This loop was confirmed in rendered capture at exactly
650ms, linear, zero delay.

A full-width trigger strip (`height: 13dvh`, hidden on desktop)
opens the mobile menu: clicking it adds an "open" class to the
header and locks body scroll (`overflow: hidden`); clicking the
current-page link closes it and restores scroll. On mobile the bar
becomes a full-height column (`height: 100dvh; flex-direction:
column; justify-content: space-around; padding-left: 0`) translated
up by a page-specific offset when closed (home manifesto variant
`translateY(0.5%)`, studio `-14%`, portfolio `-28.5%`, directors
`-43%`, production `-57.5%`, wrapped `-72.5%`, contacts `-86.5%`)
and `translateY(0)` when open, animated over 300ms ease-out. Header
lines fade with `opacity 200ms ease 200ms` delay, snapping to
`opacity 0ms` transition when open. Mobile links grow to
`font-size: 11.7vh; line-height: 8.3vh; letter-spacing: -0.8vh;
display: block`, Manifesto reappears with `margin-left: 9vh`, and
the dot becomes an `8.2vh` mobile variant at `top: 1.4vh`.

## §4 Award marquee strips

Immediately below the header, two small strips stack. Each strip is
a flex row of two identical components (`.strip__comp`, `display:
flex`) so the loop is seamless; each component translates from
`translate3d(0,0,0)` to `translate3d(-100%,0,0)` (rightward strip)
or `translate3d(100%,0,0)` (leftward strip) over fifty seconds,
linear, infinite, after a five-hundred-millisecond delay. Rendered
capture confirmed both strips at 50000ms linear, delay 500ms. Small
strips pad `0.43vw` top and `0.47vw` bottom. Hovering any strip
pauses its animation (`animation-play-state: paused !important`),
except the newsletter strip, which explicitly inherits play state
and keeps moving.

Strip one is purple (`--purple`) and scrolls rightward; strip two
is yellow (`--yellow`) and scrolls leftward. Each award item is a
flex row: an optional black count badge ("ten times", "once",
"three times", "twice", "five times", "four times" — written as
words in the visible copy, badge text short) followed by the award
name as a black uppercase link. Invented award copy, strip one:
Gold Digital Design Awards, Selection at a puppet-animation
festival, Special Jury Mention, Gold Global Excellence, Gold
European Award, Bronze Title-Design Awards, Selection at a New York
animation festival, Gold national design award, International
Design Award. Strip two: Bronze advertising award, Silver motion
award, five staff picks on a video platform, Gold view award,
Selection at an alpine animation festival, Best animation at a
shorts festival, Silver global excellence, Silver title-design
award, Gold European award, Gold title-design award. On mobile
(max-width 767px) strip one slows to one hundred seconds per loop
and strip two to one hundred twenty seconds; award names become
`50px/36px` with `letter-spacing: -3px`, badges `42px` circles with
`23px` text, strip padding `6px`.

## §5 Giant-word statement and inline media

The first statement is a wrapping flex row (`.soloist`, `display:
flex; flex-wrap: wrap; position: relative`) of individual word
items at the giant size, reading: "we work with [animated thumbnail]
for the creation of a wilder [project wordmark tile] — let's
discover what's hiding on the other side of the gate. [arrow] See
more" and continuing "braver and more authentic." One highlighted
word is a modal trigger; the "See more" affordance opens the same
modal. Between words sit inline media items: looping animated
thumbnail placeholders at `height: 7.69vw` and a lottie-style vector
placeholder of the same height (one variant carries a fifteen-pixel
black bottom border). A hidden fixed hover image (`max-width:
46vw; max-height: 80vh; top: 50%; left: 50%; transform:
translate(-50%,-50%); z-index: 3; display: none`) exists for
word-hover previews; its show/hide timing was not recorded.

Every statement item starts at `opacity: 0`. An IntersectionObserver
with `rootMargin: 0px 0px -50px 0px` and `threshold: 0.2` watches
all items; when a batch enters, entries are sorted by document
order and each item's opacity is set to one after `index × 300ms`,
then unobserved — a strict left-to-right stagger of three hundred
milliseconds per word. The stylesheet declares an opacity
transition of 200ms ease-in-out for these items (in one embedded
block that declaration is commented out while `opacity: 0` remains;
implement the 200ms ease-in-out fade, it matches the declared
intent). Below the statement, two paragraphs of studio copy at body
size explain the practice — direction to production, searching for
the next idea, authenticity and listening — followed by a "Discover
the studio" link. Invent the copy in that spirit; do not reuse the
reference sentences.

A manifesto overlay block also exists in the page: a full-screen
layer containing an autoplaying, looping, muted, inline background
video (sixteen-by-nine, `object-fit: cover`, poster frame, height
560px on desktop, aspect-ratio 16/9 on mobile) with a close button.
Its open/close animation timing was not recorded; show and hide it
instantly and lock body scroll while open, matching the other
modals.

## §6 Work carousel

A black section (`background: #000000`) holds a five-slide slider.
Each slide is a full-width work block (`overflow: hidden;
margin-bottom: 10px`) containing a background-video placeholder
that fills a `padding-bottom: 47%` frame (full variant `56.25%`,
fullscreen variant `50%`; the embedded player is oversized to one
hundred twenty percent height, offset `top: -10%`, pointer-events
none) and an info bar below it (`background: #000000; color:
#ffffff; padding: 15px 0; position: relative; z-index: 2`) with
the project title inline at carousel size, a dash, the piece name,
and "Directed by" plus one or two invented director names inline at
`24px`. An invisible trigger layer (`position: absolute; inset: 0;
z-index: 1`) over each slide opens that project's modal and locks
body scroll.

Invented slides, in order: a barefoot-shoe manifesto film; a
fast-food spicy-snack campaign; a motion-festival open-titles
sequence; a children's-channel clay-world ident; a music-channel
holiday-party ident. Slider navigation sits at `inset: auto 10px
10px auto` on desktop and drops to `inset: auto 0 -50px 0` in the
custom block; dots are bars `width: 10px; height: 25px` at forty
percent black, the active dot widening to `25px` solid black with
`transition: width 400ms ease` (the generic slider dot also
transitions background and colour over 100ms). Slide change
duration and easing were not recorded — use the slider library
default and comment the gap. The carousel section carries
`margin-bottom: 100px` in the custom block. On mobile the title is
`40px/30px` (sixty-pixel at the tablet step), credits `18px`, and
the video frame padding grows to `160%` (portrait crop) with the
player scaled to two hundred ninety percent and offset `-95%` on
both axes.

## §7 Statement blocks, project modals, footer, newsletter

Two further giant-word blocks repeat the statement pattern: "need
direction? oh we got [animated thumbnail]" and "need production?
yeah we got [lottie tile] too." Each contains one modal-trigger word
opening a project modal (a television title sequence; a game launch
teaser). A red footer marquee strip (`--red`, rightward, thirty
seconds linear infinite, delay five hundred milliseconds — confirmed
in rendered capture) repeats a slogan pair such as "stay true to
oneself → → → new drops — shop ← ← ← two steps forward in a
different direction" twice per component at strip-link size.

Project modals (eight in total: one from the first statement, five
from the carousel, two from the later statements) share one design:
`position: fixed; inset: 0; width: 100%; height: 100vh; z-index:
22; background: #000000; display: none` until opened, with an
inner scroll container (`position: absolute; inset: 0; overflow:
scroll; display: flex; flex-direction: column; align-items:
center`). Media sits at `width: 90%` (portrait variant `30%`) with
`margin-top: 20px`, aspect preserved by a `56.2766%` padding frame
(portrait `18.7234%` for the wide variant). Below: title row at
`width: 90%`, then an info row (`width: 90%; display: flex;
padding: 1vw 0 3vw`) with a main column (`min-width: 25%`) holding
side links ("→ See more", external case-study link) and the
three-column description. A close button (`width: 4vw; height:
4vw; z-index: 30`) with a white cross glyph sized `2.2vw` sits
above everything. Opening locks body scroll; closing restores it
and reloads any embedded player iframe source so video stops.
Modal open/close animation timing was not recorded — toggle display
instantly. Each modal carries two to four invented paragraphs about
the piece plus credits; keep the tone playful and specific.

The footer is a grid (`grid-template-columns: 1fr 1fr 1fr 1fr
1.5fr; margin: 1.2vw 0`) of link lists: studio name, copyright line
with the current year, and a fictional tax identifier written as
words; page links (Studio, Portfolio, Directors, Production,
Wrapped, Contacts); follow links named generically (video channel,
portfolio network, photo feed, social page, pin board, microblog);
contact lines written mid-sentence with example-domain addresses;
design and development credits with invented names; privacy and
cookie links. Footer titles and info use the sizes in section 1;
info links are underlined black.

The newsletter modal is a hidden full-screen red layer (`position:
fixed; inset: 0; z-index: 20; background: --red; display: none;
overflow: scroll; flex-direction: column; justify-content:
space-between`). It opens from a "give me more" trigger (exact
trigger placement not recorded; place it in the footer strip area)
and locks body scroll. Inside: a giant heading "give me more" with
an inline lottie tile (`height: 5.3vw`), a form row (`width: 75%`,
gap `0.7vw`) with black fields (`min-height: 7vw; background:
#000000; color: #ffffff; border: 1px solid #000000; border-radius:
0; padding: 0 0.4vw 0.5vw 1vw; placeholder colour --grey`), an
email field at `width: 63%`, a square custom checkbox (`2vw`
square, black border, black fill when checked) with its label at
`1.5vw/2.4vw`, and a pill submit (`height: 7vw; border-radius:
100%; background: #000000; color: --grey; padding: 0 4vw 0.5vw`).
A speech-bubble card (`width: 45vw; background: --gray-light;
border: 1px solid #000000; border-radius: 1.7vw 1.7vw 1.7vw 0;
padding: 1.05vw 1.05vw 2vw; position: absolute; inset: -3% 0 auto
70%`) overlaps an illustration placeholder. At the modal's foot, a
black strip with red text scrolls rightward ("newsletters" repeated)
at fifteen seconds per loop on desktop, thirty on the later rule —
implement fifteen seconds desktop, thirty below 767px. Success and
error messages exist ("thank you, your submission has been
received" / "something went wrong"); wire them to form state.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| Page load, always | Header dot background | black → yellow → red → #ededed → grey → green → purple → #ededed, hard steps | 650ms, delay 0, infinite | linear | CDP rendered + CSS keyframes |
| Page load, always | Award strip one component transform | translate3d(0,0,0) → translate3d(-100%,0,0) | 50000ms, delay 500ms, infinite | linear | CDP rendered + CSS |
| Page load, always | Award strip two component transform | translate3d(0,0,0) → translate3d(100%,0,0) | 50000ms, delay 500ms, infinite | linear | CDP rendered + CSS |
| Page load, always | Footer slogan strip transform | translate3d(0,0,0) → translate3d(-100%,0,0) | 30000ms, delay 500ms, infinite | linear | CDP rendered + CSS |
| Page load, always | Newsletter strip transform | translate3d(0,0,0) → translate3d(-100%,0,0) | 15000ms desktop / 30000ms mobile, delay 500ms, infinite | linear | CSS measured |
| Hover on strip | Strip component animation-play-state | running → paused (newsletter strip excluded) | instant | n/a | CSS measured |
| Scroll into view, threshold 0.2, rootMargin bottom -50px | Statement word/item opacity | 0 → 1, document-order stagger | 200ms fade, stagger 300ms per item | ease-in-out | JS literal + CSS |
| Mobile menu open/close | Header nav transform | translateY(page offset) → translateY(0) | 300ms | ease-out | CSS measured |
| Mobile menu open/close | Header height | auto → 100dvh | 300ms | ease-out | CSS measured |
| Mobile menu open | Header line opacity | 0 → 1 (close: 200ms with 200ms delay) | 0ms open | ease | CSS measured |
| Carousel slide change | Active dot width | 10px → 25px | 400ms | ease | CSS measured |
| Carousel dot state | Dot background / colour | translucent → solid black | 100ms | not recorded | CSS measured |
| Hover link or work card | Custom cursor glyph | default → hover glyph, display swap | instant | n/a | JS literal |
| Pointer over body | Custom cursor opacity | 0 → 1 | not recorded | not recorded | CSS measured |
| Click trigger word/slide | Project modal display + body overflow | none → block, scroll locked | not recorded (instant toggle) | n/a | JS literal |
| Click close | Project modal + embedded player | block → none, iframe source reloaded, scroll restored | not recorded | n/a | JS literal |
| Click give-me-more / close | Newsletter modal display + body overflow | none → block, scroll locked | not recorded | n/a | JS literal |
| Hover accordion-style column (over-effect) | Column width | 20% → expanded (target not recorded) | 100ms | linear | CSS measured |
| Loading spinner | Spinner rotation / dash | rotate 0 → 360deg | 800ms CSS / 2000ms + 1500ms dash rendered, delay 250ms | linear | CDP rendered + CSS |

Libraries: the reference is built with a visual site builder's
runtime plus jQuery-style handlers and lottie players. Rebuild with
vanilla CSS animations, IntersectionObserver and a small slider
(Embla or Swiper free tier) for the carousel; lottie-web (free) for
the vector tiles. No scroll-jacking or smooth-scroll library is
present; scrolling is native.

Reduced motion: the reference stylesheet declares no
`prefers-reduced-motion` handling — record that honestly. In the
rebuild, add a reduced-motion block that pauses the marquee strips
and dot cycle, shows statement items immediately at full opacity,
and disables the carousel auto-advance if any; this is an
improvement, labelled as such in a comment, not a measured
behaviour.

## Responsive

Breakpoints measured: 1440px and up (large), 991px, 767px, 479px.
At 991px and below, statement words drop to `68px/52px` with
`letter-spacing: -4px`, inline thumbnails to `48px` height, section
headings to `70px/53px`, footer grid to three columns, footer
titles `21px`, info `12px/14px`. At 767px and below: body top margin
removed; mobile header behaviour from section 3 applies; award
strips slow to one hundred / one hundred twenty seconds; carousel
title `60px/50px` then `40px/30px` at 479px; video frames switch
to the portrait crop; modal media `80–90%` wide, portrait variant
`60%`, close button `40px` and hidden in one variant (keep it
visible — a recorded quirk, not a requirement), modal title
`16px/18px`; newsletter fields `min-height: 50px`, `26px/30px`
type, heading `54px/45px`, checkbox `20px`, form width `95%`;
footer grid two columns. Rendered mobile capture at 390px wide
showed no horizontal overflow and no h1 element (the page has no
h1; keep a visually hidden h1 for accessibility and note the
addition).

## What does not exist

No hero headline block, no pricing, no services grid with cards, no
testimonial section, no blog list, no search, no language switcher,
no dark-mode toggle, no cookie banner in the rebuild (the reference
loads a third-party consent widget whose 400ms ease slide-in was
captured and deliberately excluded), no back-to-top button, no
sticky call-to-action bar, no client-logo wall beyond the lottie
tile, and no form other than the newsletter modal. The commented-out
rotating "composer" fade sequence in the reference code is dead
code and must not be built. Pages beyond the homepage (studio,
portfolio, directors, production, wrapped, contacts, manifesto)
are link targets only; do not build them.

## Build

Single-page static build, semantic landmarks: header/nav, main with
labelled sections, footer. Define the palette tokens and type scale
as custom properties first, then components in page order: cursor,
header, strips, statement, carousel, modals, footer, newsletter.
Marquee components must be duplicated exactly twice per strip with
`aria-hidden` on the duplicate. Statement items get the observer
stagger; ensure items already in view on load animate in document
order. Modals share one component with per-project content; trap
focus while open, close on Escape (an addition — reference behaviour
not recorded), and restore scroll and stop video on close. Keep all
placeholder media local and labelled with descriptive alt text.

## Verify

Check at 1440px, 991px, 767px, 479px and 390px widths: no
horizontal overflow; strips loop seamlessly with no jump and pause
on hover (newsletter strip does not); dot cycles colours in hard
steps at 650ms; statement words fade in left-to-right at 300ms
stagger once, twenty percent visible; carousel dots widen 10px to
25px over 400ms; every modal opens, locks scroll, stops its video
on close; newsletter modal opens, validates email, shows success
and error states; custom cursor swaps glyphs over links and is
absent on touch; mobile menu opens to full height over 300ms
ease-out with per-link hover colours intact on desktop; keyboard
focus is visible on all links, triggers and form controls despite
the hidden native cursor; reduced-motion emulation stills the
marquees and shows all statement words immediately.
