---
title: Embertable — Cookware for Gathered Tables
sourceUrl: https://fromourplace.com/
siteType: Shopping & Retail
author: agot
tags: cookware, ecommerce, video-hero, carousel, warm-minimal
---

# Embertable — Cookware for Gathered Tables

## Role

You are a senior front-end engineer and interaction designer rebuilding a
warm, editorial cookware storefront homepage as a single self-contained page.
You care about exact spacing, calm typography, honest placeholder media, and
motion that is measured rather than decorative. Every number in this brief is
a requirement, not a suggestion: pixel sizes, hex colours, millisecond
timings, and easing curves must be implemented as written. Where this brief
labels a value as rendered, CSS-measured, or JS-measured, keep that label in
your own notes and do not silently upgrade an inference into a fact.

## Goal

Build the homepage for Embertable, a fictional non-toxic cookware brand whose
promise is that one well-made pan can replace a crowded cupboard and bring
people back to the same table. The page must feel like a quiet kitchen in
morning light: warm off-white ground, deep brown-black ink, soft clay and
sage accents, a light serif for headlines, and a plain grotesque sans for
commerce. A visitor should understand the seasonal offer within three
seconds, browse four categories without scrolling far, compare products in a
tabbed carousel, meet one hero appliance in a split feature, and finish with
gift guidance and reassurance about shipping, trials, and returns.

The page is a storefront, not a brochure. Every section either sells, sorts,
or reassures. Keep the hierarchy ruthless: one announcement strip, one
sticky header, one full-bleed video hero, one offer banner, one category
row, one product carousel, one appliance feature, one trust strip, one gift
guide carousel, and one footer. Do not add a blog teaser, a testimonial wall,
a newsletter modal, a chat bubble, or a loyalty pop-up; none of those belong
to this composition.

## Rules

- Fictional identity only. The brand is Embertable. Product names, prices,
  and copy in this brief are invented for the rebuild; do not substitute any
  real brand, person, city, project, or price anywhere in the page, in class
  names, in file names, in alt text, or in comments.
- Prices are written as words in this brief, for example forty-two dollars.
  Render them on the page as ordinary price text in the same word form if
  you have no commerce backend, and never invent a discount percentage that
  contradicts the headline offer.
- All photography and video are labelled placeholders. Use warm gradient
  panels with a centred caption such as "Placeholder: overhead table with
  clay pan and linen" instead of hot-linking or imitating real photography.
  Never depict identifiable people.
- Contact details use the reserved example domain only, for example
  hello@embertable.example and https://embertable.example/help — write them
  as link text or href values, never as a sentence-final token followed by a
  full stop.
- Self-contained output: one page, system-safe font stacks with named
  fallbacks, no external asset paths, no build-step assumptions beyond a
  standard component framework and utility CSS if you choose them.
- Motion honesty: the capture behind this brief was rendered headlessly
  without a live human browser session. States that could not be triggered
  (cart drawer open, search overlay, account menu, checkout) are labelled
  CSS-measured or JS-measured in section 8A and must be built to those
  measured values, not embellished.
- Accessibility is part of the design: visible focus rings in clay, a skip
  link, aria labels on carousel controls, pause behaviour for auto-rotation
  on hover and focus, and a full reduced-motion fallback for every animated
  element listed in section 8A.

# Replica Specification

## §1 Palette and type

Ground and ink:

- Page ground: #fcfaf6 (warm paper white). This is the body background and
  the background behind the category row and product carousel.
- Primary ink: #35312e (soft brown-black). Headlines on light ground, body
  text, header links, prices, and footer text all use it.
- Secondary ink: #595752 for captions, compare-at prices, and helper text.
- Deep panel ink: #34312e for the announcement strip text on its pale band
  and for the trust strip.
- Hairlines and card borders: #cdc7b3, used at 1px, never heavier.
- Pale sand fill: #f5f1e9 for alternating panels, the offer banner, and
  placeholder media backgrounds.
- Deeper sand: #ebe5d4 for hover fills, tab pills, and the gift guide cards.
- Clay accent: #d37556, with a darker pressed state #af5a3c and a soft tint
  #e09d81 for badges, focus rings, and the sale tag.
- Sage accent: #7d836e for the bundles category and secondary badges.
- Slate blue accent: #748ea1 for the appliances category.
- Butter accent: #d3c468, used sparingly for star ratings and small marks.
- Pure white #ffffff is reserved for text over the video hero and for the
  primary button label on ink.

Type system, two families only:

- Display serif: a light, high-contrast serif stack such as "Fraunces,
  Georgia, Times New Roman, serif" at weight 300 for hero headlines and
  weight 400 for category names. Hero headline size is 60px on desktop with
  line-height 1.1 and letter-spacing -0.01em; the same headline is 36px on
  a 390px phone. Category names are 28px serif, weight 400.
- Commerce sans: a neutral grotesque stack such as "Inter, Helvetica Neue,
  Helvetica, Arial, sans-serif" for everything else. Base size 16px,
  line-height 1.5. Header links are 16px, uppercase, letter-spacing 0.04em.
  Buttons are 16px uppercase with letter-spacing 0.08em. Eyebrows and sale
  tags are 12px to 13px uppercase with letter-spacing 0.12em. Prices are
  16px sans, weight 500; compare-at prices are 14px in #595752 with a
  strikethrough.
- Never set body copy in the serif, and never set a headline in the sans.
  The contrast between the two families is the brand voice.

Layout constants:

- Desktop reference viewport 1920 by 1000. Content column for the product
  carousel is 1440px wide, centred, which leaves 240px gutters at 1920px.
- Category row: four cards, each 300px wide with a 225px tall image area
  (4:3), separated by 48px gaps, starting at x=288px on the reference
  viewport. Card total height 288px including the name row.
- Header height 65px, sticky, sitting directly under a 40px announcement
  strip. Hero height 680px on desktop. Offer banner height 64px. Appliance
  feature height 720px. Trust strip height 109px.
- Corner radius is restrained: 4px on cards and images, 999px only on tab
  pills and badges. Buttons are rectangular with 2px radius, 184px wide and
  48px tall in the hero.

## §2 Announcement strip

A 40px tall strip across the full width in #f5f1e9 with #34312e text at
13px to 14px. Left side: two quiet text links, "Get twenty dollars" and
"Rewards", starting 48px from the left edge. Centre: an auto-rotating
message carousel with three messages, for example a seasonal sale line, a
featured duo offer written in words, and a gift-card reminder. Right side:
"Stores" and "Support" links ending 48px from the right edge.

The centre carousel crossfades between messages; each slide is a link.
Provide previous and next chevron buttons 8px wide glyphs inside 32px hit
areas, plus dot indicators. Rotation pauses on hover, on focus within, and
when the visitor activates any control, and the region carries an aria
description explaining that rotation can be disabled. The slide opacity
transition is the single most repeated rendered motion on the page and is
specified exactly in section 8A row 1; reuse the same timing for the product
carousel so the whole page shares one crossfade rhythm.

On mobile the left and right link groups disappear and only the rotating
centre message remains, centred, with the chevrons still available.

## §3 Sticky header

A 65px sticky header on #fcfaf6 with a 1px bottom hairline in #cdc7b3 that
appears once the page scrolls. Left: the Embertable wordmark as text, about
116px wide and 30px tall, vertically centred, 48px from the left edge.
Centre: seven uppercase nav links in 16px sans — Seasonal Sale, Cookware,
Bakeware, Appliances, Tableware, Kitchen Tools, Gifts — each 64px tall hit
area, with a small 12px chevron after the links that open a menu. The first
link may carry the clay accent #d37556 to mark the sale. Right: three 32px
icon buttons for search, account, and bag, spaced 16px apart, ending 48px
from the right edge. The bag icon carries a small count badge in clay.

Menu panels, search overlay, and account menu were not triggered during
capture; build them as simple full-width dropdown panels under the header
using the CSS-measured 200ms to 300ms ease transitions in section 8A, and
label them as inferred states in your delivery note. Do not invent mega-menu
photography; text columns on #fcfaf6 with hairline dividers are enough.

On mobile the centre nav collapses to a hamburger at the left, the wordmark
centres, and search and bag remain at the right. The header stays sticky at
56px tall.

## §4 Video hero

Full-bleed hero, 680px tall on desktop, with a muted, looping, autoplaying
placeholder video panel covering the whole area (object-fit cover). The
video has no controls, no poster requirement, and no audio track; provide a
still gradient fallback in #ebe5d4 with the caption "Placeholder: steam
rising from a clay pan on a linen table" for reduced-motion and
data-saver visitors. A soft dark gradient from the left edge keeps white
text legible without a visible box.

Copy block starts 48px from the left, headline baseline around y=299px on
the reference viewport: a 60px light serif headline in white, two lines,
676px maximum width, announcing the seasonal saving in words and a
percentage. Under it, one sans paragraph at 18px, white at 90 percent
opacity, maximum 520px wide, promising non-toxic cookware and multifunction
appliances as gifts. Under that, two buttons side by side, each 184px by
48px: a solid white button with #35312e label "Shop the sale" and an
outlined white button with white label "Shop gifts", 12px apart, their top
edge near y=559px.

The hero must not shift layout while the video loads: reserve the full
680px with aspect handling from the first paint. On mobile the hero is
about 520px tall, headline 36px, copy padded 20px, buttons stacked full
width with 12px gap.

## §5 Offer banner and category row

Directly under the hero, a 64px banner in #f5f1e9 with a single centred
link at 20px sans: a featured set offer with its price and compare-at value
written in words, for example "Seasonal offer: the titanium set, four
hundred forty-nine dollars, a seven hundred seventy-eight dollar value".
The whole banner is one link; hover darkens the ground to #ebe5d4 over
200ms ease.

Below it, the category row on #fcfaf6: four cards labelled Cookware,
Appliances, Bakeware, and Bundles. Each card is a link containing a 300px
by 225px placeholder image panel (warm gradient plus caption naming the
category), a small clay "Seasonal offer" tag above the name, and the
category name in 28px serif #35312e. Cards sit at x=288, 636, 984, and
1332px on the reference viewport. Hover lifts the image scale from 1 to
1.03 over 300ms ease and deepens the tag to #af5a3c; the name itself does
not move. Focus shows a 2px clay outline offset by 4px.

On mobile the row becomes a two-column grid with 16px gutters, image aspect
4:3 preserved, names at 20px serif. It must never become a horizontal
scroll strip; all four categories stay visible without swiping.

## §6 Product carousel with tabs

A section on #fcfaf6, content column 1440px centred, vertical padding 64px
desktop and 40px mobile, total height about 865px on desktop. Header row:
two tab labels in 28px serif, "Best deals" and "Seasonal sets", the active
tab in #35312e with a 2px clay underline, the inactive tab in #595752; at
the right end a "View all" text link in 16px sans with a right arrow.

Under the tabs, a carousel of product cards. Each card: a square-ish
placeholder image panel on #f5f1e9, a sale badge in clay at the top-left of
the image, product name in 18px sans weight 500, a one-line descriptor in
14px #595752, price in words at 16px weight 500 beside a struck-through
compare-at price in words, a row of five butter #d3c468 stars with a review
count, and a full-width add button 44px tall in #35312e with white label
that lightens to #595752 on hover over 150ms ease-out. Colour swatches, if
shown, are 16px circles with 1px #cdc7b3 borders; the selected swatch gets
a 2px #35312e ring.

Carousel behaviour: previous and next round buttons 44px at the section
edges, dot or progress indication under the track, keyboard arrows when the
track is focused, and slide changes that crossfade and translate using the
600ms cubic-bezier(0.25, 1, 0.5, 1) rendered timing from section 8A row 1.
Switching tabs swaps the card set with the same crossfade; it must not
reload the page or reset scroll position. Cards per view: four on desktop,
two on tablet, one and a peek of the next on mobile.

Product data is fictional: invent eight products across the two tabs with
names like "Ember Pan Duo", "Hearth Oven Mini", "Clay Baker Set", and
"Gather Bundle", each priced in words between forty and five hundred
dollars with a higher compare-at value. Never copy a real product name or
price.

## §7 Appliance feature, trust strip, gift guides, footer

Appliance feature: a 720px split section. Right half is a placeholder image
panel 912px wide and 720px tall starting at x=1008px, captioned as a
terracotta countertop grill on a matching stand. Left half is copy on
#fcfaf6 padded 48px: an eyebrow "Limited release" in 12px uppercase clay, a
60px light serif headline in #35312e introducing the electric grill, one
18px paragraph about all-electric searing with one-dial control and no fuel
to buy, and one solid ink button 184px by 48px labelled "Pre-order". The
headline top sits near y=2350px on the reference page, which is a useful
check that earlier sections have the right heights.

Trust strip: 109px tall, three centred items separated by hairlines —
free shipping over a threshold written in words, a one-hundred-day trial,
and free returns — each with a small line icon, 16px uppercase label, and
no paragraph. Ground #f5f1e9, ink #34312e.

Gift guide carousel: a section about 804px tall headed "Seasonal gift
guides" in 28px serif, with four guide cards by budget band, each band
written in words such as "Under fifty dollars" and "Over two hundred
dollars", repeated as carousel slides so the track can loop. Cards use
#ebe5d4 grounds, placeholder image panels, and the same 600ms crossfade.
Honest caveat: this region and the footer rendered only partially during
headless capture because of lazy loading, so their exact internal layout is
reconstructed from the visible headings and standard storefront structure,
not from a complete rendered pass. Build them cleanly and do not claim
pixel parity for them.

Footer: ink #35312e text on #f5f1e9, four link columns (Shop, Help,
Company, Visit), a short brand line, an email field with a rectangular
subscribe button, and a bottom row with copyright for Embertable, privacy
and terms links, and the contact address hello@embertable.example as a
mailto link. Social links are text labels, not icon fonts. The footer must
not contain a chat widget, a consent banner replica, or any third-party
badge.

## §8A Motion Table

Source labels: CDP means rendered and recorded during headless capture;
CSS means measured in the stylesheet but not triggered on screen; JS means
measured as a literal in script. Rendered easing wins over declared easing
where they differ.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Announcement and product carousel slides, auto-rotate and arrow or dot activation | opacity 0 to 1 on the incoming slide, outgoing slide fades as the track settles | 600ms, delay 0ms, no stagger; recorded 64 times across both carousels | cubic-bezier(0.25, 1, 0.5, 1) rendered | CDP |
| 2 | Placeholder media panels, image load completion | opacity 0 to 1 | 350ms, delay 0ms | linear rendered, although the keyframes only define opacity stops; implement linear to match the render | CDP |
| 3 | Hero video, page load | muted autoplay loop, no fade, no controls | continuous loop, starts immediately | none | CDP |
| 4 | Header links, buttons, banner hover and focus | colour and background crossfade | 150ms for button states, 200ms for banner and nav, 300ms for card image scale 1 to 1.03 | ease-out at 150ms, ease at 200ms and 300ms | CSS |
| 5 | Dropdown panels and overlays, menu or search activation (not triggered in capture) | opacity 0 to 1 with a 4px downward settle | 250ms, delay 0ms | ease | CSS |
| 6 | Announcement marquee variant, continuous | transform translateX(0) to translateX(-100 percent) | 10000ms, infinite, delay 0ms | linear | CSS |
| 7 | Bag count badge, item added | transform scale(0) to scale(1.4) at 60 percent to scale(1) | 500ms, one iteration | ease | CSS |
| 8 | Bag badge radar rings, item added | expanding ring opacity 1 to 0, three rings | 1600ms each, delays 0ms, 280ms, 560ms, infinite while the badge is new | ease-out | CSS |
| 9 | Skeleton shine sweep, loading cards | background-position to 200 percent | 3000ms, infinite | linear | CSS |
| 10 | Progress lengthen bar, timed offer | width 0 to 100 percent | 8000ms, forwards fill | linear | CSS |
| 11 | Generic fade-in utility, section reveal | opacity 0 to 1 | 1000ms, delay 0ms | ease (declared default) | CSS |
| 12 | Opacity micro-transitions on icons and tags | opacity crossfade | 200ms, some at 300ms | cubic-bezier(0.12, 0.67, 0.53, 1) on the measured subset, ease elsewhere | CSS |
| 13 | Script-driven reveal and carousel helpers | opacity and transform set by script | literals of 400ms, 500ms, and 800ms found; no stagger literal and no easing array found | not stated in script; use ease-out as the free choice and note it | JS |
| 14 | Scroll-triggered section reveals | opacity 0 to 1, translateY(16px) to 0 | 600ms, delay 0ms, stagger 0ms because no stagger was measured | cubic-bezier(0.25, 1, 0.5, 1) to match row 1 | JS |

Excluded from the genuine count: pulsing skeleton placeholders at 2000ms,
a bottom notice dialog zoom at 250ms linear, and two 500ms ease fades
belonging to embedded third-party frames. Those are loading, consent, or
embed artefacts; do not rebuild them as brand motion. Genuine rendered
events: 67 of 77 recorded.

Library note: the measured behaviour is consistent with a lightweight
carousel library plus intersection-observer reveals. A free alternative
with identical timings is a hand-rolled track using CSS transitions for row
1 and an IntersectionObserver for row 14; no animation framework is
required. Reduced motion: disable auto-rotation, marquee, shine, radar,
and the video autoplay (show the still placeholder), set every transition
and animation duration to 0.01ms or none, and make carousel changes
instant. The stylesheet contains one reduced-motion block; honour it as a
global kill switch rather than a per-component tweak.

## Responsive

Breakpoints measured in the stylesheet cluster at 750px, 768px, 950px,
1024px, 1200px, 1280px, and 1440px, with a wide-screen step near 1900px.
Implement these behaviours:

- At 1440px and below, the 1440px content column gains 48px side padding;
  category cards shrink proportionally but keep the 4:3 image aspect.
- At 1200px and below, category cards go two per row if four would fall
  under 220px each; the appliance feature image narrows before it stacks.
- At 950px and below, the appliance feature stacks image first, copy second,
  headline 44px; trust strip items wrap to one per line with hairlines
  between.
- At 768px and below, header nav collapses to a hamburger, hero headline
  steps down toward 36px, carousel shows two cards, tab labels shrink to
  22px serif.
- At 390px wide, verified by a mobile capture pass: no horizontal overflow
  (scroll width equals 390px), hero headline 36px, page height roughly
  3121px, announcement centre message only, category grid two columns,
  product carousel one card plus a peek, buttons full width, footer columns
  stacked with the email field first.
- Touch targets never go under 44px on coarse pointers, including carousel
  dots, which keep a small visual dot inside a 44px hit area.

## What does not exist

- No live chat bubble, no consent or cookie banner as designed content, no
  exit-intent modal, no countdown timer with flipping digits, no spinning
  prize wheel, and no third-party review widget.
- No blog, recipe index, store locator map, loyalty dashboard, or account
  page in this build; those are link labels only.
- No dark mode. The warm paper ground is the only theme.
- No parallax scrolling, no scroll-jacking, no horizontal scroll sections,
  and no cursor follower. Motion is crossfades, one marquee variant, badge
  feedback, and loading shimmer only.
- No real photography, no real product names, no real prices, and no people
  in imagery. Placeholder panels with captions replace every image.
- The gift guide interior and footer columns are reconstructed, not
  verified pixel for pixel, because lazy loading left them partially
  rendered during capture; the same applies to menu, search, cart, and
  account states, which are CSS-measured inferences.

## Build

Build one page with semantic landmarks: announcement region, header with
nav, main with labelled sections, and footer. Use a component framework or
plain templates; utility CSS is welcome but the hex values, sizes, and
timings above are the contract, not the utility class names. Reserve space
for every media panel with aspect-ratio so nothing shifts on load. The hero
video element needs autoplay, muted, loop, and playsinline attributes, a
labelled placeholder source, and a still fallback shown when reduced motion
is preferred or when the video cannot play.

Carousel implementation: a track with transform-based movement, slides
marked up as a list, previous and next buttons with aria labels, dots as
buttons with aria-current on the active slide, auto-rotation that pauses on
hover, focus, and after any manual activation, and the 600ms
cubic-bezier(0.25, 1, 0.5, 1) timing on slide opacity. Tabs use the tablist
pattern with arrow-key movement. The bag badge pop and radar run only when
the count changes. Form fields have visible labels, not placeholder-only
labels. Focus order follows visual order; the skip link is first.

Performance budget: no webfont is mandatory; if you self-host the serif and
sans, subset them and use font-display swap with metric-compatible
fallbacks so headlines do not jump. Keep total script small enough that the
hero text paints before any carousel code runs.

## Verify

- At 1920 by 1000: announcement 40px, header 65px, hero 680px with the
  headline at 60px serif starting 48px from the left, banner 64px, four
  category cards 300px wide at the specified x positions, product column
  1440px centred, appliance feature 720px with the image starting at
  x=1008px, trust strip 109px.
- Carousel slide change measures 600ms with cubic-bezier(0.25, 1, 0.5, 1);
  placeholder fade measures 350ms linear; button hover 150ms ease-out;
  badge pop 500ms ease through scale 1.4 at 60 percent; radar rings 1600ms
  ease-out at 0ms, 280ms, and 560ms delays.
- At 390 by 844: no horizontal overflow, hero headline 36px, announcement
  shows only the centre message, categories form a two-column grid, and
  every touch target is at least 44px.
- Keyboard only: skip link, header, hero buttons, category cards, tabs,
  carousel controls, and footer are reachable in order with a visible clay
  focus ring, and auto-rotation stops when focus enters a carousel.
- Reduced motion: video does not autoplay, marquee and shine stop, carousel
  changes are instant, and no content is hidden behind an animation that
  never runs.
- Text sweep: the fictional brand is Embertable everywhere, prices are
  written in words, contact links use the example domain without a trailing
  full stop after the address, and no real brand, person, city, project, or
  price appears anywhere including comments and alt text.
