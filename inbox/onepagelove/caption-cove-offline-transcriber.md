---
title: Caption Cove — Offline Transcription, One Payment
sourceUrl: https://vid2txt.com/
siteType: Tech & SaaS
author: tole
tags: transcription, offline-app, landing-page, dark, one-page
---

# Caption Cove — Offline Transcription, One Payment

## Role

You are a front-end builder recreating a single-page marketing site for a small,
fictional desktop utility called Caption Cove. The product turns video and audio
files into plain-text transcripts entirely on the user's own computer: drag a
file in, drop it, and a transcript comes out. It is sold once, for one flat
price, with no subscription, no account, no upload, and no usage quota. Build
the page as one self-contained document with inline styles and a small amount
of inline script for entrance and scroll-reveal motion, the FAQ accordion, and
the transcript-example switcher. Everything on the page is fictional placeholder
content written for this replica; do not copy any real product name, person,
price claim, testimonial, or transcript from anywhere else.

## Goal

The page has one job: convince a visitor in a single scroll that transcribing
media can be a boring, local, one-payment utility instead of a metered cloud
service, and get them to press the buy button. The argument runs in a fixed order: sticky navigation, a hero stating the
promise beside a large app icon, four feature claims plus a demo panel, six
use cases, one raw transcript example judged as evidence, six FAQs answering
the practical objections, a playful about section with email sign-up, and a
risk-free closing block with the buy button repeated. The tone is plain-spoken,
slightly wry, and allergic to enterprise language.

## Rules

- One page, one scroll, five anchored sections: Features, Uses, Examples,
  FAQs, About. Navigation links jump to those anchors; there are no other
  pages, no routing, and no client-side page transitions.
- Dark theme only. There is no light mode, no theme toggle, and no
  prefers-color-scheme variant to build.
- All copy is fictional. The brand is Caption Cove, the maker is a fictional
  person named Mara Ellison, contact is hello@captioncove.example, and every
  outbound link points at a captioncove.example address such as
  https://captioncove.example/buy or https://captioncove.example/story.
  Never use a real domain, a real checkout, or a real email address.
- Media are labelled placeholder boxes, never external images or video files.
  The app icon, the demo-video panel, the three small artwork thumbnails in
  the about section, and any portrait or screenshot are flat boxes carrying a
  short centred label such as "App icon placeholder" or "Demo video
  placeholder". Emoji may appear as small inline glyphs in the uses cards and
  footer, as specified below, because they are text, not media.
- The buy button is an anchor to the fictional checkout address. It does not
  open a cart, a modal, a drawer, or an embedded payment frame.
- The email sign-up form is decorative: an email input and a submit button in
  a two-column grid. Submitting it must not send anything anywhere; prevent
  the default submission and show the small success state described in the
  motion table, or simply leave the form inert.
- No cookie banner, no consent dialog, no marketing pop-up, no chat widget,
  no newsletter modal, no exit-intent overlay, and no analytics or tracking
  script of any kind.
- Motion is limited to what the motion table specifies: spring-based entrance
  and scroll reveals, a FAQ accordion, hover fades, and the example switcher.
  No parallax scrolling, no scroll-jacking, no pinned sequences, no marquee,
  no autoplay carousel, and no looping ambient animation.
- Respect reduced-motion preferences: when the visitor prefers reduced
  motion, every element appears in its final state immediately, with no
  translation, scaling, or fading.
- At small widths: single column, full-width cards, no horizontal scrolling.

# Replica Specification

## §1 Palette and type

Measured colours, converted from the source's rgb values, seven in total; use
no other hex values anywhere in the build:

- Near-black warm charcoal `#1F1F1F` — the page background and the darkest
  panel tone. The whole page sits on this; sections are separated by spacing
  and hairlines, not by alternating background bands.
- Warm cream `#EFE9E2` — primary text: the hero headline, section titles,
  card headings, and button labels on dark fills.
- Muted taupe `#B0A291` — secondary text: the hero sub-line, feature and uses
  body copy, FAQ answers, and footer lines. This is the workhorse colour;
  most paragraphs on the page are taupe on charcoal.
- Amber `#F6B658` — the accent. Section standfirsts, the price note under
  each buy button, small highlights, and one filled call-to-action surface
  with dark brown text on it. Use it sparingly so it keeps reading as a
  signal, not a theme.
- Deep indigo `#453EBB` — the transcript-example panel fill and the primary
  buy-button fill family. The example panel is a solid block of this colour
  with cream text, which makes it the single loudest rectangle on the page.
- Violet `#8E54E9` — the end stop of the blue-to-violet horizontal gradient
  used on gradient buttons and gradient text accents; the gradient runs from
  a medium blue on the left to this violet on the right. Describe the blue
  end in words as a clear medium blue and do not introduce an eighth hex.
- Pale lavender `#B8B4FF` — small text and badges sitting on the indigo
  panel, and quiet link or meta text that needs to stay legible on indigo
  without going full cream.

Described, not hexed: hairline borders and card surfaces are slightly lighter
charcoal; the buy button carries a hard, unblurred deep-violet shadow offset
straight down, like pressed paper; the email input is mid slate-grey with
white text; the sign-up submit is clear medium blue. Other shadows are soft
and low. Corner radius is consistently 8px; only small badges are pill-shaped.

Type is a three-voice system, specified by character rather than by name:

- Display voice: a heavy slab-serif with chunky, low-contrast letterforms and
  tight, poster-like presence, used for the hero headline and every section
  title. Hero headline 55px on desktop with an 80px line-height, 38px/50px
  on tablet, 32px/42px on mobile, cream, sentence case with a full stop.
  Section titles 48px/48px on desktop, 36px on tablet, 24px/34px on mobile,
  cream, capitalised, centred. The closing guarantee title uses the same
  voice at 48px desktop, 36px tablet, 32px/36px mobile, lowercase.
- Serif voice: an old-style book serif, calm and slightly literary, used for
  the hero sub-line at 31px/51px desktop, 24px/37px tablet, 20px/30px
  mobile, in taupe; for section standfirsts in amber at 36px/36px desktop,
  24px tablet, 18px/22px mobile; and for the about-section statements at
  36px/54px desktop in amber. An italic cut of the same serif appears for
  small asides, including a line rotated minus one degree in the features
  area. Body paragraphs in feature, uses, and FAQ blocks are also set in this
  serif family at around 17–20px with 24–28px line-height, taupe, left
  aligned inside cards.
- Sans voice: a neutral grotesque sans for interface text only — navigation
  links, button labels, badges, form fields, and small meta lines. Sizes
  cluster at 14px for nav and meta, 15–18px for buttons and inputs, weights
  500 for links, 600 for submit and buy labels, 700 for emphasis. Letter
  spacing is effectively zero everywhere; do not add tracking to headings or
  labels. Text alignment is centred for section titles, standfirsts, and the
  hero on narrow screens, and left aligned inside cards and FAQ rows.

Layout: 1190px content cap on desktop, 1000px in the tablet and mobile bands,
centred; gaps of 64px between major blocks, 48/32px between card rows, 24/16px
inside cards. Breakpoints: at most 699px mobile, 700–1300px tablet, 1301px and
above desktop. Stacked flex columns; rows collapse to one column on mobile.

## Navigation bar

A sticky bar pinned to the top of the viewport, full width, charcoal
background matching the page, with a hairline bottom border, sitting above
all section content. Inside, a centred row capped at 1500px with 24px gaps:
on the left, the brand lockup — a small square app-icon placeholder box
followed by the words Caption Cove in the sans voice, linking back to the top
of the page. In the middle or right, five text links in the sans voice at
14px, weight 500, cream: Features, Uses, Examples, FAQs, About, each jumping
to its section anchor. At the far right, the buy button: indigo-to-violet
gradient fill, cream label "Buy Now", 8px radius, compact padding around
8px vertical and 32px horizontal on desktop, and the hard downward violet
offset shadow described in §1. On tablet the same row compresses; on mobile
the bar keeps the brand, the five links in a tighter row or wrapped second
row, and the buy button, with no hamburger menu and no slide-in drawer —
every link stays visible. The bar enters on load by dropping in from above:
it starts transparent and shifted up 32px, then springs into place after a
500ms delay, as detailed in the motion table. It does not shrink, change
colour, or gain a shadow on scroll; sticky and static are its only states.
Hovering a nav link or the buy button fades its opacity slightly; there is
no underline animation and no active-section highlighting to build.

## Hero

The hero is a two-part composition inside the 1190px cap. On desktop, the
copy block and a large app-icon placeholder sit side by side in a row with a
32px-class gap, vertically centred; on tablet and mobile they stack, copy
first, icon below, both centred. The copy block opens with the display
headline, three short lines in effect: "The easiest app for transcribing
video." in cream slab-serif at the sizes given in §1. Directly under it, the
serif sub-line in taupe: "Drag, drop, and done. A fast, accurate, and
affordable offline transcription app." Under that, the primary buy button —
larger than the nav version, gradient fill, cream "Buy Now" label, hard
violet offset shadow — and immediately beneath it the price note in amber
sans, small: "Only $12 for a limited time!" The price is fictional and must
stay consistent everywhere it appears. A small row of platform glyphs may sit
near the button indicating desktop operating systems, rendered as simple
labelled placeholder squares, not logos. The app-icon placeholder is a large
rounded square, roughly 477px wide on desktop, about 295px on tablet, and
full content width minus page padding on mobile, with a flat indigo-violet
gradient surface and the centred label "App icon placeholder". It is a
picture of the product, not a screenshot of the product in use; do not draw a
fake interface inside it beyond a simple caption-lines motif if desired. The
hero copy block and the icon each rise into place on load from 32px below
with a spring, staggered by about 100–200ms, copy first. There is no hero
background image, no gradient wash behind the hero, no floating shapes, and
no scroll indicator. The section ends with generous space before Features.

## Features

Section title "Features" in the centred display voice, followed by a small
centred aside in the sans voice, taupe: "or watch Caption Cove in action!"
Then four feature blocks in a two-by-two arrangement on desktop — two columns
with 32px gaps inside the 1190px cap — collapsing to one column on mobile.
Each block is a quiet card or borderless text block on the charcoal ground:
a cream heading in the serif or sans voice at about 20–24px, then a taupe
paragraph at 17–18px with a 24–28px line-height. The four fictional claims,
in order: "Focused by design" — the app does one thing, turning media into
text, and refuses every adjacent feature. "Fast local transcription" —
processing happens on the machine, so there are no uploads, no queues, and
no per-minute metering. "Transcribe anything (video and audio)" — list the
common container and audio formats in the copy (mp4, mov, mkv, avi, wav,
mp3, m4a and friends) and state that it writes plain text, subtitle, and
caption files, entirely offline. "Affordable and anti-subscription" — one
payment, unlimited transcriptions, no quotas or hidden fees, and a discount
on future major updates. Between or beneath the blocks sits a short italic
serif aside, rotated minus one degree, taupe, along the lines of "it's so
easy — read on to see how Caption Cove can help you…" The rotation is a
static tilt, not an animation. Below the four blocks, a demo panel: a wide
16:9 placeholder box labelled "Demo video placeholder", dark slate surface,
8px radius, hairline border, soft shadow, capped at the content width. It
does not autoplay, has no controls to build, and clicking it does nothing;
a centred play-triangle glyph may be drawn as part of the label. The whole
features group reveals on scroll: title, aside, blocks, and demo panel fade
and rise 32px with the shared spring, staggered in reading order.

## Uses

Section title "Uses", then the amber serif standfirst centred: "Free the
words trapped inside your recording files." Below, six use-case cards in a
grid: three columns on desktop, two on tablet, one on mobile, 24–32px gaps.
Each card is a slightly lifted charcoal surface with a hairline border, 8px
radius, and padding around 32px vertical and 24px horizontal. Card structure
is identical every time: a heading line pairing a single emoji glyph with a
role name in cream at about 20px — content creators, journalists, students,
business professionals, hearing-impaired viewers, and researchers — followed
by two or three sentences of taupe serif body copy describing the concrete
job: captions and search text for creators; voice memos turned into draft
copy for journalists; lecture recordings turned into editable notes for
students; meetings and webinars turned into searchable text for
professionals; readable transcripts of shows and podcasts for
hearing-impaired viewers; and searchable interview archives for researchers.
Emoji are part of the heading text, one per card, chosen to match the role,
and must not be replaced with icon fonts or images. Cards reveal on scroll
with the shared rise-and-fade spring, staggered left to right, top row
first; the side cards in each row may enter from 32px to the left and right
respectively, matching the measured pattern in the motion table. No card is
a link, none expands, and there is no hover lift beyond a possible slight
opacity change; do not add tilt, glow, or border-colour hover states.

## Examples

Section title "Examples", amber serif standfirst centred: "Real Caption Cove
transcriptions, no editing, no formatting." The centrepiece is one large
indigo panel, solid deep indigo fill, 8px radius, hairline border in a
lighter indigo, inside the content cap. At the top of the panel, a badge row:
two small pale-lavender-on-indigo badges in the sans voice, one reading
"Duration: 30s" with a small film glyph, one reading "Transcription time:
2s" with a small stopwatch glyph. Below the badges, the transcript itself: a
scrollable text region about 360px tall on desktop and about 352px on
mobile, overflow auto, cream serif or sans text at 17–18px with comfortable
line-height, containing one long fictional raw transcript — for example a
breathless fictional toy advertisement read at speed, with its repetitions
and small recognition errors left in, because the point is that the output
is unedited. The transcript must be invented for this replica; do not
reproduce any real advertisement, speech, or broadcast text. A thin custom
scrollbar is acceptable but not required; the region must scroll with wheel,
touch, and keyboard. If an example switcher is built, it is three small
text buttons above the panel that swap the badge values and transcript text
between three fictional examples with the spring variant transition in the
motion table; a single static example is also acceptable, since the measured
page presents one transcript at a time. Under the panel, a small centred
taupe line: "Raw transcripts made with Caption Cove, errors and all." The
panel enters on scroll scaling up from 0.85 while rising 32px and fading in,
on the heavier spring specified in the motion table — it is the one element
that scales, which is why it feels like the exhibit being placed on the
table. Nothing in this section links out, downloads a file, or plays audio.

## FAQs

Section title "FAQs", then six question rows stacked in a single column
inside the content cap, separated by hairline dividers, with 32–48px of
vertical rhythm. Each row is a button-like header — the question in cream at
about 20px, left aligned, with a small circular minus or plus glyph at the
right edge — above an answer paragraph in taupe at 17–18px. The six
fictional questions and the substance of their answers: What is the refund
policy? If it does not transcribe, the maker will fix it or refund the
purchase in full. What languages does it transcribe? English for now, more
if people ask. Which operating systems does it run on? Current desktop
systems, with others possible if demand appears. What data does it collect?
Exactly zero; transcripts are generated and stored locally. How do upgrades
work? Existing customers get half off future major versions. Is there a free
trial? No; the demo and examples above are the trial, and anyone for whom
price is a barrier can write to hello@captioncove.example. Rows behave as an
accordion: clicking a header expands or collapses its answer with the
spring specified in the motion table, and the glyph flips between plus and
minus. Answers may start expanded, as the measured page renders the answer
text in the document; if they start collapsed, the first row starts open.
Only one behaviour matters: the toggle is smooth, the text never jumps, and
keyboard focus can reach every header. Below the rows, a centred closing
block: a cream heading "Still have questions?", a taupe sentence inviting
the visitor to reach out, and a "Contact Us" button in the gradient style
linking to https://captioncove.example/contact. The FAQ group reveals on
scroll with the shared rise-and-fade spring.

## About and email sign-up

Section title "About". Two large amber serif statements, centred, 36px/54px
on desktop: first that Caption Cove was dreamed up and largely coded with
the help of an AI assistant, and second that the logo, icons, and artwork
were AI-generated too — keep the claim generic and fictional, naming no real
tool or company. Between or beside the statements, three small artwork
thumbnail placeholders in a row, each a flat box labelled "Artwork
placeholder", roughly square, 8px radius. Then a taupe paragraph crediting
the fictional maker, Mara Ellison, with exploration and human curation, and
promising the longer story soon. Under it, the email sign-up form: a grid of
one flexible column plus a max-content column with a 15px gap, capped at the
content width. The email input has a slate-grey fill, white 18px sans text,
15px padding, 8px radius, and the placeholder "Email". The submit button is
medium blue, white semibold 18px sans label "Sign Up", 15px padding, 8px
radius. On mobile the form keeps its two columns with 10px padding and 16px
text rather than stacking. Submitting shows the success state from the
motion table — a circular check badge scaling in — and sends nothing. The
about block reveals on scroll with the shared spring; the artwork thumbnails
may scale in from 0.75 as specified in the motion table.

## Closing guarantee and footer

A centred closing block with large vertical padding, around 64px vertical
and wide horizontal padding on desktop, 32px by 24px on mobile. The display
title in lowercase cream slab-serif: "try it 100% risk-free". One taupe
serif sentence under it: if Caption Cove does not work for you, you do not
pay. Then the buy button again, gradient fill, cream "Buy Now", hard violet
offset shadow, linking to https://captioncove.example/buy, with the amber
price note repeated directly beneath: "Only $12 for a limited time!" The
footer is two short centred lines in small taupe sans, each pairing a glyph
with a phrase: a heart line about being made with care in a fictional hill
town, and a coffee-and-robot line about what powered the work. No footer
link columns, no social icons row, no legal small print beyond those two
lines, and no back-to-top button. The closing block reveals on scroll with
the shared rise-and-fade spring, and the page simply ends.

## §8A Motion Table

Evidence and counting note: rendered capture recorded desktop genuine 10 events from 12 raw events and mobile genuine 18 events from 24 raw events, after excluding one cancelled 10000ms placeholder animation per viewport and the cancellation notices themselves; the mobile surplus is eight short icon fill transitions of 100ms and about 5ms from the hover pass. The rendered capture proves the load-time appear group and the example panel, with the stiffness-200 springs baked to a 600ms rendered duration and the heavier example-panel spring baked to 780ms; the scroll-reveal group below rests on measured initial states and script spring literals, because those reveals did not register as rendered animation events during the capture scroll. Durations below are
spring parameters and delays measured from the page's own animation
definitions, not fixed millisecond durations, because a spring settles when
its physics settle; where a value could not be measured it is written as
not recorded rather than invented. Loader, spinner, and consent artefacts
are excluded from every genuine count. There is no cookie banner on the
measured page and none may be built.

| Trigger | Element | Effect | Timing (measured) |
| --- | --- | --- | --- |
| Page load | Sticky navigation bar | Fades in from opacity 0.001 while dropping from 32px above its resting place, under a 500px perspective | Spring, stiffness 200, damping 30, mass 1, delay 500ms, rendered duration 600ms |
| Page load | Hero copy block | Fades in from opacity 0.001 while rising from 32px below, under a 1200px perspective | Spring, stiffness 200, damping 30, mass 1, delay 100–200ms depending on breakpoint |
| Page load | Hero app-icon placeholder | Fades in from opacity 0.001 while rising from 32px below, 1200px perspective | Spring, stiffness 200, damping 30, mass 1, delay 0–100ms |
| Page load | Demo-video panel | Fades in while rising from 32px below, 1200px perspective | Spring, stiffness 200, damping 30, mass 1, delay 500ms, rendered duration 600ms |
| Scroll into view | Section titles, standfirsts, feature blocks, FAQ rows, about statements, closing block | Each starts at opacity 0, shifted 32px down, and springs to full opacity at its resting place; siblings stagger by delay | Spring, stiffness 200, damping 30, mass 1, delays staggered 0ms, 100ms, 200ms, 300ms, 400ms, 500ms, 600ms, 700ms across a group |
| Scroll into view | Uses cards at row edges | Edge cards start at opacity 0 shifted 32px left or right and spring horizontally into place; middle cards rise from below | Spring, stiffness 200, damping 30, mass 1, delays staggered 200–700ms |
| Scroll into view | Artwork thumbnails and small badges | Start at opacity 0 scaled to 0.75 and spring to full size | Spring, stiffness 200, damping 30, mass 1, delay per position in group; exact per-item delay not recorded |
| Scroll into view | Transcript-example panel | Starts at opacity 0, scaled to 0.85, shifted 32px down, and springs to full size and place | Heavier spring, stiffness 400, damping 30, mass 2, delay 300ms, rendered duration 780ms |
| Click | FAQ row header | Answer expands or collapses; plus/minus glyph flips; neighbouring rows move smoothly rather than jumping | Spring, stiffness 500, damping 60, mass 1, nominal duration 300ms, ease curve 0.44, 0, 0.56, 1 |
| Click | Example switcher buttons, if built | Badge values and transcript text swap between examples with a variant crossfade | Spring, stiffness 500, damping 60, mass 1, nominal duration 300ms, ease curve 0.44, 0, 0.56, 1 |
| Hover | Navigation links, buy buttons, contact button | Opacity fades slightly, to about 0.8 on filled buttons | Ease transition, 300ms, measured on the sign-up submit; nav-link hover timing not recorded, use the same 300ms |
| Hover | Sign-up submit button | Opacity fades to 0.8 | Ease transition, 300ms |
| Submit | Email sign-up form | Circular check badge scales from 0 to 1 in place of the form; a small spinner may rotate during the brief pending state | Check scale 300ms; spinner one full 360-degree rotation per 2000ms, repeating, only while pending |
| Static | Italic aside in Features | Permanent minus-one-degree tilt | No animation; do not animate the rotation |
| Scroll | Transcript text region | Native scrolling inside its fixed-height box | No custom easing; scrollbar behaviour not recorded |
| Any | Everything else | No parallax, no marquee, no looping ambient motion, no page transition | Not recorded, because it does not exist |

Use a spring integrator so stiffness, damping, and mass mean what the table
says; do not substitute fixed-duration tweens for the reveals. Reveal each
element once on first entering the viewport, never replaying on scroll back.
Unrevealed elements must not be focusable, and with scripting disabled
everything is visible in its final state.

## Responsive

Three bands, two breakpoints. Desktop is 1301px and wider: 1190px content
cap, hero in a row, features two by two, uses three across, display headline
55px, section titles 48px, transcript region about 360px tall. Tablet is
700–1300px: 1000px content cap, hero copy and icon still composed but
narrower, icon about 295px wide, headline 38px/50px, section titles 36px,
uses two across, features may stay two across until space runs out. Mobile
is at most 699px: 1000px cap effectively becomes full width with roughly
24px page padding, everything stacks in one column, headline 32px/42px,
hero sub-line 20px/30px, section titles 24px/34px, standfirsts 18px/22px,
icon full content width, feature and uses cards full width, demo panel full
width, transcript region about 352px tall, FAQ rows full width, sign-up form
keeps its two columns with 10px padding and 16px text, closing block padding
32px by 24px. The sticky navigation remains visible and usable in every
band without a hamburger menu. Nothing may overflow horizontally in any
band; long words in the transcript wrap, and the badge row wraps under the
panel title if needed. Touch targets for nav links, FAQ headers, and buttons
stay at least 40px tall on mobile.

## What does not exist

No light mode or theme toggle. No hamburger menu, drawer, or mega-menu. No
search, no account system, no login, no dashboard. No pricing table or plan
comparison — there is one price, stated twice. No testimonials, logos row,
ratings, or social proof of any kind. No blog, changelog, documentation, or
support pages. No cart, checkout frame, or payment form on the page. No
cookie banner, consent dialog, marketing pop-up, chat widget, or newsletter
modal. No autoplay video, carousel, marquee, parallax, pinned scroll
sequence, or ambient looping animation. No footer link columns and no legal
small print. If it is not described in this specification, do not build it.

## Build

Build one HTML document with inline CSS in the head and inline script at the
end of the body; no build step, no framework requirement, and no external
assets of any kind — no webfonts, no image files, no icon fonts, no CDN
scripts. Use local font stacks chosen to match the three voices in §1: a
heavy slab-serif stack for display, an old-style serif stack for the serif
voice, and a neutral system sans stack for interface text. Structure the
body as a sticky header, a main element containing the hero, features, uses,
examples, FAQs, and about sections in that order, the closing guarantee
section, and a footer. Give each section the anchor id its nav link targets.
Use semantic elements: nav for the bar, section for each block, article or
li for cards, button for FAQ headers and any example switcher, form with a
labelled email input for sign-up. Implement reveals with an intersection
observer feeding a small spring integrator that animates opacity and
transform only; set will-change on revealing elements and remove it when
settled. Implement the FAQ accordion by animating the answer container
height with the specified spring, toggling aria-expanded on the header.
Implement the example switcher, if built, by swapping text content and
badge values with the specified variant spring. Prevent the sign-up form
from submitting anywhere; show the check-badge success state instead. All
placeholder media are divs with centred labels and the surfaces described in
§1. Every link points at a captioncove.example address; the only email
address anywhere is hello@captioncove.example.

## Verify

Single document, no external requests, charcoal throughout, cream and taupe
text, amber only as accent, indigo panel loudest, at most the seven §1 hex
values in the stylesheet. The sticky nav
shows brand, five section links, and the buy button at desktop, tablet, and
mobile widths, and each link lands on its section. The hero headline,
sub-line, buy button, amber price note, and large icon placeholder are all
present, and the price matches the closing block exactly. Features shows
four claims, the tilted italic aside, and the demo placeholder. Uses shows
six emoji-headed cards. Examples shows the indigo panel, both badges, a
scrollable fictional transcript, and the errors-and-all line. FAQs shows six
working accordion rows and the contact block. About shows both amber
statements, three artwork placeholders, the maker credit, and the sign-up
form, and submitting the form sends nothing and shows the check state. On
load, the nav drops in after its delay and the hero rises; on scroll, each
group reveals once with the staggered spring, edge uses cards slide in
sideways, thumbnails scale up, and the transcript panel scales from 0.85 on
its heavier spring. Hovering buttons fades them over 300ms. With reduced
motion preferred, everything is simply present. At 390px wide nothing
scrolls horizontally, the form keeps two columns, and every control is
tappable. No real brand, person, domain, transcript, or price from outside
this specification appears anywhere in the document.
