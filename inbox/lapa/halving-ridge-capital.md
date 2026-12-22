---
title: Halving Ridge Capital
sourceUrl: https://tvp.fund/
siteType: Landing Page
author: tole
tags: venture capital, bitcoin, editorial, marquee, landing page
---

# Halving Ridge Capital

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page marketing site for a fictional venture-capital firm. Work from
this specification alone. Every brand, person, company, quotation, statistic,
date, and line of copy below is invented for the rebuild; do not substitute
real firms, real founders, real portfolio companies, real publications, or
real logos. Where media is required, use clearly labelled placeholder boxes
with the aspect ratios given, never stock photography presented as real
people and never any third-party logo artwork.

## Goal

Produce one long, scroll-driven homepage for **Halving Ridge Capital**, a
fictional early-stage investor that backs founders building on an open,
permissionless monetary network. The page must feel like a printed annual
report that learned to move: warm ivory paper, deep forest ink, one electric
lime accent, oversized serif-tinged display type with a single italic letter
tucked into key words, hairline rules everywhere, oval-cropped imagery, a
stats ticker, giant hover-link rows that preview what sits behind them, a
mosaic of editorial cards, a testimonial carousel, and a quiet newsletter
footer. A visitor should understand within one viewport that this is a
patient, high-conviction, thesis-led fund, and within one scroll that it
publishes research, celebrates its founders, and wants introductions.

## Rules

- One page only. Navigation items are in-page anchors or dead links styled as
  real destinations; do not build sub-pages, a blog, a login, or a checkout.
- No cookie banner, consent wall, chat widget, pop-up, or newsletter modal.
  The only form is the inline footer subscribe field, which validates an
  email address locally and shows an inline confirmation; it sends nothing.
- All contact links use `.example` addresses, for example
  `hello@halvingridge.example` and `https://halvingridge.example/companies`.
  Never link to a real company, publication, or social profile.
- Colour is restricted to the seven measured values in §1. Do not introduce
  additional hues for charts, badges, or hover states; derive tints only by
  opacity over those colours.
- Type is described by character, not by proprietary name. Use a humanist
  grotesque for body and interface text and a warm, slightly old-style
  display face for headlines; both must have true italics, because the italic
  single-letter device is structural, not decorative.
- Motion follows §8A exactly. Durations and easings there are measured;
  anything marked "not recorded" must be implemented as a plain state change
  or left static rather than given an invented timing.
- Respect `prefers-reduced-motion`: disable the ticker, parallax, smooth
  scrolling, and staggered reveals, and show all content in its final state.
- Everything must remain legible and operable with keyboard alone: visible
  focus rings in the lime accent, logical tab order, carousel controls as
  real buttons with text labels, and hover previews that also appear on
  focus.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven values:

- Forest ink `#282f28` — primary text, dark section backgrounds, hairlines
  on light ground, footer ground.
- Warm ivory `#fdf7ea` — page ground, text on dark sections, card faces.
- Signal lime `#d0f174` — the single accent: focus rings, small markers,
  the subscribe button, hover fills on dark rows, the "featured" tag.
- Deep ionian green `#356e5b` — secondary dark ground for one editorial
  band and the oval ring around the approach portrait.
- Weathered stone `#6c6e67` — captions, dates, meta labels, disabled text.
- Pale leaf `#b7e698` — start of the one permitted gradient.
- Soft mint `#9edcba` — end of that gradient, used behind the hero's lower
  edge and inside two mosaic cards, always as a vertical
  pale-leaf-to-soft-mint wash, never as flat text colour.

Type by character. Display face: a warm text serif with bracketed serifs,
moderate contrast, and a calligraphic italic; used at large sizes with tight
leading (roughly 0.95–1.05) and slight negative tracking. Body face: a
neutral humanist sans with open apertures, used at 16–18px with 1.5 leading
for paragraphs and 13–14px uppercase, letter-spaced, for eyebrow labels.
Measured size steps to reproduce the rhythm: display lines around 54px,
48px, 40px, and 30px on desktop, scaling down fluidly; a giant footer word
around 120px; stat numerals around 30px; card titles 24–30px; body 16px;
meta 14px. Weights: light and book weights for large display lines, regular
for body, semibold only for eyebrow labels and buttons. The signature device:
in navigation words and section titles, exactly one letter — usually the
first "o" — is set in the display italic, slightly larger, so "Companies"
reads with an italic o. Apply it consistently to Contact, Founders,
Companies, Jobs, Philosophy, and the giant row labels; never italicise a
whole word in navigation.

Geometry: corners are mostly square. Radius appears only as full ovals
(50% radius, aspect ratio roughly 77/104 for portrait ovals and 357/236 for
landscape ovals), pill buttons (fully rounded), and one soft 16px radius on
the newsletter field. Hairlines are 1px, forest at full strength on ivory,
ivory at roughly half strength on forest. Layout gutters are generous:
about 40px on desktop, 15–20px on mobile, with a maximum content width near
1440px. Sections breathe with 96–160px of vertical padding on desktop.

## Header and navigation

A fixed header, transparent over the hero, gaining an ivory ground with a
hairline bottom border once the page scrolls. Left: the wordmark "Halving
Ridge" in the display face with the italic-o device absent (the wordmark
stays roman), plus a small lime square marker. Centre/right on desktop: a
single row of text links — Contact, Founders, Companies, Jobs, Philosophy,
Team, Perspectives, Press — each with its italic letter, 15px, forest ink,
and an underline that draws in from the left on hover (see §8A). Far right:
a pill button, 69×43px, forest outline, containing two short horizontal
lines; it is the menu button at every viewport width, not only on mobile.
Activating it opens a full-screen ivory overlay: the same eight destinations
set very large in the display face, staggered in, with social links
(LinkedIn, X, Telegram, Discord — all pointing at `.example` addresses)
along the bottom and a "close" text button top-right. The overlay traps
focus, closes on Escape, and returns focus to the menu button. A custom
cursor ring follows the pointer on fine-pointer devices only: a 20px circle,
mix-blend difference, pointer-events none, hidden on touch.

## Hero

Full-viewport ivory hero. Eyebrow at top-left: "EARLY-STAGE · OPEN MONEY ·
EST. 2016" in stone, uppercase, letter-spaced. The headline occupies the
lower two-thirds, left-aligned, display face, roughly 54–72px, three lines:
"We help open-network founders build enduring brands at the dawn of a new
monetary order." The word "open" carries the italic o. Behind the headline's
right side sits a tall oval placeholder (aspect 77/104) washed with the
pale-leaf-to-soft-mint gradient and labelled "Hero portrait placeholder";
a second, smaller oval overlaps its lower-left edge. A fine grain/noise
overlay sits over the whole hero at low opacity. Bottom edge: a hairline
rule, a scroll hint ("Scroll" with a short vertical line), and the first
giant hover-link row begins immediately below the fold line so the page
invites scrolling. Headline lines reveal with a masked rise on load;
the ovals fade and settle (timings in §8A).

## Giant hover-link rows

Three full-width rows, each a single link with a hairline top border,
padding roughly 40px vertical, label in display type at 48–64px uppercase:
"COMPANIES", "FOUNDERS", "Perspectives". Each row previews its destination
on hover or keyboard focus:

- Companies: a horizontal marquee of fictional portfolio wordmarks —
  "Northbeam Relay", "Cinder Vault", "Atlas Pay", "Fernholt", "Quiet
  Ledger", "Bastion Keys" — set as plain text wordmarks in the body face,
  scrolling continuously behind/beside the label at reduced opacity.
- Founders: a row of three small oval portrait placeholders with invented
  names beneath ("Mara Ellison", "Jonas Feld", "Priya Anand").
- Perspectives: a stacked list of category words — INSIGHTS, WHITEPAPERS,
  PODCASTS, FOUNDERS, PRESS, NEWS — in 14px uppercase, sliding up in
  sequence.

On touch devices the preview content is simply shown statically under the
label; nothing essential may depend on hover. Row background fills with
forest and text flips to ivory on hover/focus, with the lime marker dot
appearing at the left.

## Editorial mosaic

A masonry-like grid of cards on ivory, two to three columns on desktop,
mixing five card types, each with a category eyebrow, a title in display
type, and a date or meta line in stone:

1. Company card: oval landscape placeholder (357/236), title "Northbeam
   Relay", one invented sentence: "Routing infrastructure that lets small
   merchants settle in seconds, anywhere on earth."
2. Whitepaper card: forest ground, ivory text, title "The Emerging
   Open-Money Venture Landscape", eyebrow "WHITEPAPERS BY HALVING RIDGE".
3. Press card: lime "featured" tag, title "Open-network startup deals
   climbed again in 2025", meta "PRESS · 3 Apr 2026".
4. Podcast card: title "Money after borders: a conversation with our
   managing partner", meta "PODCASTS · 12 Sep 2025", small circular play
   placeholder.
5. Founder card: oval portrait placeholder, name "Mara Ellison", quote
   "Solve the problem directly in front of you."

Cards lift their image opacity from slightly muted to full on hover and the
title underline draws in; the whole card is one link to a `.example`
address. Include at least eight cards so the mosaic feels abundant, reusing
the five types with different invented titles, dates in 2023–2026, and the
gradient wash on two of them. One wide card spans two columns and repeats a
short announcement line as a slow marquee inside itself: "Cinder Vault
joins the Halving Ridge portfolio —" repeated; this is decorative and must
be aria-hidden with the same text available once to assistive technology.

## Stats ticker

A forest band, ivory text, containing an endlessly scrolling horizontal
ticker of five statistics, duplicated enough times to loop seamlessly:
"50+ years of combined network experience", "39+ founders backed", "4+
research papers published", "$16M+ invested across three funds", "2016 —
backing open money since our first cheque". Numerals in display type around
30px, descriptions in 14px sans, separated by lime dots. The ticker pauses
on hover and under reduced motion becomes a static wrapped row. The exact
loop duration was not recorded; choose a slow, even pace and keep it
constant rather than easing.

## Companies section

Ivory ground. Eyebrow "COMPANIES". Headline, display face, 48px: "Backing
the best builders in open money". Paragraph, maximum width about 640px:
"Dedicated to this ecosystem since our first fund, Halving Ridge invests
with high conviction in a concentrated portfolio. We are proud of the
companies below — and we are still looking for the next ones." A text link
"Learn more" with an animated underline. Below, a grid of twelve fictional
portfolio wordmarks as text only (no logo artwork), each in its own cell
with hairline dividers, name plus a one-word sector label ("payments",
"custody", "infrastructure", "mining", "wallets", "compliance"). Cells fill
forest with ivory text on hover/focus. Two founder quotations flank the
grid on desktop: invented quotes attributed to "Lena Pratt, co-founder,
Fernholt" and "Tomas Reyes, co-founder, Atlas Pay", each two or three
sentences praising the fund's patience and technical depth, set in display
italic at 24px with an oval portrait placeholder beside each.

## Approach and worldview

Split section. Left column: eyebrow "APPROACH", headline "We back
trailblazers reshaping how value moves." and a link "Our investment thesis".
Right column: eyebrow "WORLDVIEW", headline "Where people and ideas come
first." and a paragraph about a shared vision for a fairer monetary system,
plus a link "Our philosophy". Between or beneath them, a large landscape
oval placeholder (357/236) ringed with a 1px ionian-green border and inner
padding, labelled "Team at work placeholder". This is the one section that
may sit on the deep ionian-green ground with ivory text; keep lime reserved
for the eyebrow markers so the band feels calm rather than loud.

## Testimonial carousel

Ivory ground, centred. One large quotation at a time in display type,
30–40px, with the speaker's name and fictional company beneath, and a
counter "1 / 3". Three invented testimonials rotate: from "Ana Kessler,
co-founder, Quiet Ledger", "David Osei, co-founder, Bastion Keys", and
"Ruth Lindqvist, co-founder, Cinder Vault", each praising conviction,
boardroom candour, and long-term alignment in different words. Previous and
next are text buttons with hairline underlines; slides cross-fade (opacity
only, no sliding track). Auto-advance, if implemented at all, must pause on
hover, focus, and reduced motion; its interval was not recorded, so manual
controls alone are an acceptable faithful choice.

## Closing call to action

Forest ground, ivory text, generous padding. Headline, display face, 54px:
"A world of opportunity." Second line, italic o device applied: "Connect
with us." A pill button in lime with forest text, "Start a conversation",
linking to `hello@halvingridge.example`. Beside it, the eight navigation
destinations repeated as a quiet two-column list.

## Footer

Forest ground continuing from the call to action, separated by an ivory
hairline at half opacity. Top row: the giant word "Halving Ridge" at
roughly 120px display type, ivory, partially cropped by the viewport edge
on mobile. Middle row: navigation links (Founders, Companies, Jobs,
Philosophy, Team, Perspectives), social links (LinkedIn, X, Telegram,
Discord — `.example` targets), and the newsletter block: label "Subscribe
to our newsletter", an email input with 16px radius and ivory outline, and
a lime pill "SUBSCRIBE" button. Submitting a valid address replaces the
form with "Thank you — please check your inbox to confirm."; an invalid
address shows an inline error in lime. Bottom row, 13px stone-on-forest:
"© 2026 Halving Ridge Capital, L.L.C.", "Privacy Policy", "Terms &
Services", both `.example` links.

## §8A Motion Table

Reconciled from rendered capture first, then measured stylesheet values,
then script literals. Anything not observed is marked "not recorded" and
must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero headline lines | Masked rise from below, opacity 0→1 | 600ms | Linear at effect level; lines staggered with delays of 50ms, 100ms, 150ms, 200ms, 250ms, 300ms |
| Page load | Hero ovals and portrait placeholders | Fade and settle into place | 500ms | Linear |
| Page load | Hero bottom bar / scroll hint | Fade in | 250ms | Linear |
| Page load | Letter-level display accents | Opacity fade-in, forwards fill | 1500ms | Ease-in-out; per-letter delays 400ms, 500ms, 600ms, 700ms |
| Scroll into view | Section headlines and blocks | Rise and fade | 800ms | Ease-in-out family; exact curve not recorded |
| Scroll into view | Stats ticker items (mobile) | Rise from below, origin bottom | 690ms | Not recorded |
| Scroll into view | Hairline rules | Scale/fade in | 800ms | Not recorded |
| Hover / focus | Nav and text-link underlines | 1px rule scales in from left | 820ms desktop (920ms once) | Not recorded |
| Hover / focus | Card images | Opacity muted→full | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Portfolio cells, row fills | Background and text colour swap | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Menu button lines | Lines shift/expand | 300ms | Not recorded |
| Pointer move | Custom cursor ring | Follows pointer, blend difference | 230ms | Not recorded |
| Continuous | Stats ticker and wordmark marquee | Constant horizontal loop | Not recorded | Linear; pause on hover |
| Continuous | Grain/noise overlay | Subtle opacity flicker | 200ms steps observed on mobile | Not recorded |
| Click | Menu button | Full-screen overlay opens, links stagger in | 300–600ms range observed | Exact per-link timing not recorded |
| Click | Carousel prev/next | Slide cross-fade, opacity only | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Whole page | Smooth scrolling with inertia | 1600ms | Exponential-out curve, min(1, 1.001 − 2^(−10t)) |
| Any | Disabled carousel button | Opacity to 20% | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |

Notes: no bounce, spring overshoot, or rotation was observed anywhere; keep
all movement in the fade/rise/draw family. Parallax depth, if any, was not
recorded — do not add scroll-jacking or pinned sequences. The marquee loop
period and carousel auto-advance interval were not recorded.

## Responsive

Breakpoints measured in the stylesheet cluster around 400px, 420px, 480px,
500px, 640px, 768px, 890px, 1024px, 1200px, 1280px, and 1440px, with
rem-based steps near 25rem, 30rem, 48rem, and 64rem doing most of the work.
Desktop (1440×900) and mobile (390×844) were both rendered and observed;
tablet behaviour is inferred from those breakpoints and was not directly
rendered, so treat the mid-range rules below as breakpoint-inferred.

- Desktop ≥1024px: eight-link header row plus menu button; hero headline
  left with ovals right; mosaic three columns; companies grid four columns;
  approach/worldview side by side; footer wordmark full width.
- Tablet 640–1023px (inferred): header links reduce to Contact, Companies,
  Founders, Perspectives plus the menu button; mosaic two columns; companies
  grid three columns; approach columns stack with the oval between them.
- Mobile <640px: header shows wordmark and menu button only; hero headline
  around 34–40px with one oval above it; giant rows keep full-width labels
  at 34px with previews shown statically beneath; mosaic single column;
  stats ticker still scrolls but with smaller numerals; companies grid two
  columns; testimonial text 24px centred; footer stacks, giant word cropped
  at the edge, newsletter field full width. Page height on mobile is
  comparable to desktop — do not hide sections to shorten it; stack them.

## What does not exist

- No pricing, plans, checkout, cart, or payment of any kind.
- No login, account area, investor portal, or gated documents.
- No search, filtering, sorting, or pagination; the portfolio grid is fixed.
- No blog index, article pages, or comment system — editorial cards are
  teasers linking to `.example` addresses only.
- No real logos, photographs, maps, charts, or data visualisations; every
  image is a labelled placeholder and every wordmark is plain text.
- No cookie banner, consent dialog, chat bubble, or pop-up.
- No dark-mode toggle; the forest/ivory alternation is the design.
- No video, audio player, or embedded social feed; the podcast card's play
  mark is decorative.

## Build

Build as a single static page with semantic landmarks: header, nav, main
with labelled sections, footer. Use CSS custom properties for the seven
colours and the type scale; fluid display sizes with clamp() between the
mobile and desktop values above. Implement reveals with an
IntersectionObserver adding a class once, transitions exactly as §8A, and a
requestAnimationFrame smooth-scroll only if it can be disabled cleanly for
reduced motion and keyboard users — native scrolling with
`scroll-behavior: smooth` under a no-preference media query is acceptable.
The ticker and marquee are duplicated lists translated with a linear
keyframe loop, aria-hidden on the duplicates. The carousel is three figures
with opacity transitions and real buttons updating the "1 / 3" counter. The
menu overlay is a dialog element or an equivalent focus-trapped region.
Placeholder media are divs with the gradient wash or stone fill, the correct
aspect ratio, oval radius where specified, and a visible caption naming the
placeholder. No external fonts, images, scripts, or network requests; system
serif and sans stacks chosen to match the character descriptions in §1.

## Verify

- Palette audit: search the built CSS for hex values; only the seven §1
  values appear, and no other colour notation introduces a new hue.
- Copy audit: every name, company, quote, date, and statistic matches this
  specification's invented content; all links are `.example` or in-page
  anchors; no real brand, person, publication, or logo appears anywhere.
- Motion audit: trigger each §8A row and confirm duration and easing in
  devtools; confirm nothing marked "not recorded" was given a decorative
  invented animation, and that reduced-motion disables ticker, reveals, and
  smooth scrolling while leaving all content visible.
- Responsive audit: check 1440×900, 390×844, and one inferred tablet width
  near 768px; confirm no horizontal scroll, the giant footer word crops
  rather than wraps, and hover-only previews are reachable by focus and
  visible statically on touch.
- Keyboard audit: tab through header, overlay (open, Escape, focus return),
  giant rows, cards, carousel, and newsletter; focus ring visible at every
  stop; carousel counter updates; form error and success states announce
  politely.
- Contrast audit: ivory on forest and forest on ivory pass for body text;
  lime is never used for small text on ivory; stone meta text stays at
  14px or larger.
