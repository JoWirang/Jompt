---
title: Wren and Theo — A Winding-Road Wedding
sourceUrl: https://sarahandmatt.wedding/
siteType: Travel & Hotels
author: agot
tags: wedding, one-page, timeline, marquee, editorial
---

# Wren and Theo — A Winding-Road Wedding

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page wedding invitation site from a measured specification. Work in
semantic HTML, modern CSS, and vanilla JavaScript, or in a component framework
that compiles to the same rendered result. Every name, place, date, venue,
restaurant, and sentence in this prompt is fictional. Build the fictional
version exactly as specified; do not import real copy, real photographs, real
logos, or real links from anywhere else. All photography and illustration are
labelled placeholders with descriptive alt text.

## Goal

Produce one long, calm, editorial page for a fictional couple, Wren Alder and
Theo Marlow, marrying on Saturday, 19 September 2027 at five o'clock in the
evening at The Glasshouse Hall, 48 Willow Lane, in the fictional town of
Aldermere. The page must feel like a printed invitation that learned to move:
a blush-pink illustrated hero, a horizontal-feeling story timeline with a
fine tick ruler, a scroll-driven photo strip, a celebration section with
expandable detail rows, a slow text marquee, a travel guide with tabbed
cards, and a deep-green closing act containing the reply and registry
sections, followed by a dark colophon footer. Measured page height at a
1920 by 1000 viewport is about 10095px; at 390 by 844 it is about 8272px with
no horizontal overflow. Match the rhythm, not merely the content: generous
fluid section padding, very large light serif headlines, small confident
sans-serif body text, and colour themes that cross-fade as sections enter.

## Rules

- One page only. In-page anchor navigation to four destinations: The
  Celebration, Travel and Stay, Registry, and Reply. No router, no cart, no
  account system, no search, no blog.
- Fictional content only. Contact links use the reserved example domain, for
  example hello@wrenandtheo.example, and that address must never end a
  sentence. External buttons point to fictional placeholder destinations on
  the same reserved domain.
- No prices are shown anywhere. If a builder ever needs an amount, spell it
  in words; never render a currency symbol or a currency code.
- Media are labelled placeholders: warm duotone blocks or generated abstract
  illustrations carrying a visible caption such as "Placeholder photograph:
  the couple laughing at a market stall". Never hot-link a real photograph.
- Motion is specified in milliseconds with easing in section 8A. Implement
  those values literally. Honour prefers-reduced-motion as described there.
- Colour is theme-driven through CSS custom properties. Switching a section
  theme must animate the custom properties themselves over 300ms, not snap.
- Keep the tick ruler, marquee, and gallery strip decorative for assistive
  technology: aria-hidden on the repeated ornament, real text available once.
- Buttons and links need visible focus rings: a 2px white ring, then a 3px
  action-colour ring, then a 5px clay ring, matching the measured shadow.
- Do not add a countdown timer, a guest-book form, a map embed, a music
  player, or a photo lightbox. None of those exist on the measured page.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and confirmed in
rendered computed styles:

- Blush hero field: #EAC5C0. Its deeper steps are #DEBBB6 and #D1B0AB.
- Page clay background: #FAF7F5, with clay steps #F2EEEA, #EBE5DF, #DCD3CA,
  #BFB2A6, #A19487, #92867A, #83786C, #665C52, #48413A, #2A2622, and the
  near-black footer clay #0D0B0A.
- Slate ink scale: #F0F3F5, #E7EBEE, #DEE3E6, #CCD4D8, #ACB6BB, #8E999E,
  #818A8F, #737C81, #586064, #3E4447, #25282A, and headline ink #0B0C0D.
  Body text is the slate ink at 72 percent opacity over clay, which renders
  as a soft warm grey rather than pure black.
- Gold action colour: #9B7948, hover #8F6F42, pressed #8F7249. Button text
  on gold is clay #FAF7F5.
- Deep green closing theme: background #242B16, tonal step #3D4925, headline
  pale aqua #D0EFF0, body text that aqua at 72 percent, action aqua #83BEC2,
  hover #B2DFE1, pressed #D0EFF0, button text #242B16.
- Footer theme: background #0D0B0A, tonal #2A2622, headline #BFB2A6, body
  #A19487, action gold #9B7948.
- A highlight tint #FFDDCF and an actionable tint #B8D1D9 exist in the token
  set; use them only for tiny accents such as selection colour, never as
  section fields.

Define theme tokens exactly as a data-theme system: --theme-bg, --theme-tonal,
--theme-headline, --theme-text, --theme-action, --theme-action-hovered,
--theme-action-pressed, and --theme-btn-text, with values for the default,
green, and footer themes above. The body transitions all seven theme
properties over 300ms ease, which requires registering them with the CSS
@property rule as colour-typed properties in browsers that support it, with a
plain background-color 500ms ease transition on sections as the fallback.

Type system, three families:

- Display serif: a light, high-contrast serif in the Romie manner. Free
  alternative: Cormorant Garamond Light from a public font library, falling
  back to Georgia, serif. Used for the largest headlines at weight 300,
  line-height 1.0, letter-spacing normal. Measured rendered size is 96px at
  a 1920px viewport, from a fluid scale of clamp(44px, 18px + 5.4167vw,
  96px). The colophon headline renders at 64px. Section headlines such as
  "The Celebration", "Travel and Stay", and "Registry" use this voice.
- Text sans: a neutral grotesque in the Instrument Sans manner. Free
  alternative: Instrument Sans itself is openly licensed, or Inter. Body
  copy, navigation, buttons, timeline entries, and card text use it. Body
  size follows clamp(14px, 12px + 0.4167vw, 18px) for large body text, with
  line-height 1.625 for paragraphs and 1.25 for buttons. Timeline headings
  render at 21px weight 500; the timeline section title renders at 32px; the
  date line under the celebration headline renders at 36px; the finer-details
  heading renders at 24px.
- Extended display sans: a wide bold sans in the Spezia Extended manner for
  small uppercase labels, year markers, and marquee words. Free alternative:
  Archivo Expanded or Space Grotesk Bold with letter-spacing 0.08em and
  text-transform uppercase. Use it sparingly, twenty-seven measured usages,
  always short strings.

Layout constants: content container maximum width 1600px; section side
padding clamp(24px, 12px + 2.5vw, 48px); large vertical section padding
clamp(126px, 99.57px + 6.777vw, 208px); medium vertical padding clamp(74px,
56.60px + 4.463vw, 128px); hero bottom padding clamp(43px, 32.5px + 2.1875vw,
64px). Corners are soft: cards and image frames use 16px radius, buttons use
8px radius, the floating navigation pill uses a fully rounded or 12px radius
shell. Overflow-x is clipped on the body at all times.

## §2 Boot curtain and hero

On first load a full-viewport blush #EAC5C0 curtain covers the page with a
centred thin progress track 320px wide and 4px tall, radius 2px, track colour
#D1B0AB, fill colour #586064. The fill width animates in 80ms linear steps as
assets report progress, switching to a 300ms ease-out width transition for
the final completion to 100 percent. The curtain then fades: opacity 1 to 0
over 1200ms ease, visibility visible to hidden with a 0ms linear transition
delayed 1200ms, pointer-events none throughout so it never blocks reading.
This curtain is a loading artefact; keep it, but never let it delay content
beyond the fade, and remove it entirely under reduced motion.

The hero section sits on the blush field #EAC5C0, top padding clamp(48px,
calc(87px - 2.708vw), 74px), bottom padding 64px fluid as above, measured
height about 1456px on desktop. Centred is a large illustrated invitation
card, maximum width 960px on large screens, widening to calc(100% + 4rem)
and bleeding off both edges on small screens. The card placeholder shows an
abstract line illustration of two figures under an arch of leaves, with the
couple names, the date, and the venue set into the artwork as real selectable
text overlaid on the placeholder, not baked into an image. The card fades in:
opacity 0 to 1 over 800ms ease once the curtain lifts. Along the bottom edge
of the hero, a wide illustrated landscape band, 200 percent wide and shifted
left by a quarter on mobile, full width from the small breakpoint up,
settles in with opacity 0 to 1 and transform scale(1.125) to scale(1), both
1000ms ease with a 500ms delay, transform-origin at the bottom centre.

A top navigation bar is absolutely positioned over the hero: wordmark left,
four links right on medium screens and up, hidden below that. Links are the
text sans, no wrap, colour transitioning over 150ms. The final link, Reply,
is a gold pill button: background #9B7948, text #FAF7F5, semibold, padding
16px by 32px, radius 8px, hover background #8F6F42, pressed #8F7249, all
colour changes 150ms cubic-bezier(0.4, 0, 0.2, 1).

## §3 Floating pill navigation and theme switching

Once the visitor scrolls past the hero, a fixed pill navigation appears
centred horizontally, offset from the bottom on mobile and presented as a
row on medium screens. It carries the same four destinations. Its entrance
and exit animate opacity 0 to 1 and transform translateX(-50%)
translateY(20px) to translateX(-50%) translateY(0), both 500ms ease,
pointer-events none while hidden. While visible it adopts the current
section theme: background var(--theme-bg), link colour var(--theme-text),
active link colour var(--theme-btn-text) on an action-coloured chip. As the
visitor crosses from the clay sections into the green closing act, the whole
page theme cross-fades: body custom properties over 300ms ease, section
backgrounds over 500ms ease, headline and paragraph colours over 500ms ease.
This is the signature interaction of the page; the pill, the buttons, and the
headlines all change colour together without any layout shift.

Anchor scrolling is smooth in normal motion and instant under reduced
motion. The active destination in the pill updates from scroll position with
a 150ms colour transition, never a jump.

## §4 Our winding road timeline

Section title "Our winding road" at 32px in the text sans, left aligned in
the container, on clay #FAF7F5, top padding the large fluid value, bottom
padding the same. Below it, six story entries in a row on desktop, stacking
on mobile. Each entry has a year label in the extended sans, a 21px medium
heading, a short paragraph, and a small vignette placeholder image with a
48px display size. Fictional entries:

- 2019, "First dates by the harbour": winter markets, hot drinks, and a
  timing that was not quite right yet, though a seed was planted.
- 2021, "Letters across the distance": one moved away to study, the other
  bought a small house, and long calls became the bright spot of hard years.
- 2024, "A weekend in the hills": a reunion trip to reconnect turned into
  the start of everything neither of them expected.
- 2025, "A proposal under string lights": a supposed work trip became a
  surprise proposal at a small hotel, and the answer was yes.
- 2025, "Closing the distance": after months of long drives, two homes
  became one home.
- 2027, "The big day in Aldermere": the town that shaped the story hosts
  everyone they love in one place.

Above or below the entries runs the tick ruler: several hundred one-pixel
vertical ticks, each in an 8px slot, 7px wide hit area, line positioned 3px
from the slot left edge, colour var(--theme-tonal) #DCD3CA. Resting tick
heights cycle through 32px, 48px, and 80px in a gentle wave. As the pointer
moves across the ruler, ticks near the pointer grow toward 80px and settle
back, each height change transitioning over 120ms ease-out. The effect is a
quiet audio-waveform or measuring-ruler shimmer. It is decorative,
aria-hidden, and must not intercept clicks meant for content. On touch
devices the ruler is static at its resting wave. Measured height of the
whole timeline section is about 617px on desktop.

## §5 Scroll-driven gallery strip

Directly after the timeline, a full-bleed gallery section, measured about
958px tall, overflow-x clipped. Inside, a horizontal strip of portrait
placeholder photographs, each with aspect ratio 720 by 1008, rounded 16px,
gap 16px, captions naming the fictional moment. The strip is driven by
scroll position, not time: it uses a CSS view timeline named --gallery on
the section, axis block, with the strip animation gallery-slide linear both,
animation-range cover 0 percent to cover 100 percent, keyframes translateX(0)
to translateX(calc(-1 * var(--strip-overflow, 0px))), where the overflow
custom property is computed in script as strip width minus viewport width.
Rendered capture confirms the animation starts with a nominal 100ms linear
duration because the scroll timeline, not the clock, drives progress. As the
section travels through the viewport the strip glides left exactly enough to
reveal its final frame, then holds. Add a script fallback using
IntersectionObserver plus scroll listener that maps section progress to the
same translateX, for browsers without scroll-driven animations. Under
reduced motion the strip becomes a normally scrollable row with scroll-snap.

## §6 The celebration and finer details

Headline "The Celebration" in the light serif at 96px, followed by a 36px
date line, "Saturday, 19 September 2027", then two schedule rows: half past
four, guests arrive; five o'clock, ceremony begins. Venue line: The
Glasshouse Hall, 48 Willow Lane, Aldermere. A wide placeholder photograph of
the venue interior follows, rounded 16px, with a button beneath linking to a
fictional venue page on the reserved example domain.

"The finer details" at 24px introduces five expandable rows. Each row is a
button with a heading and a plus indicator; expanding animates max-height
from 0 to the content height and opacity from 0 to 1, both 300ms ease;
collapsing reverses it. Only one row needs to be open at a time, but allowing
several open is acceptable if the animation values stay identical. Fictional
rows: weather and attire, suggesting semi-formal dress and an outdoor
courtyard ceremony if the weather is kind; location and parking, recommending
the fictional Willow Lane car park across the street; after-party plans at
bars within walking distance once the reception ends at ten; an adults-only
note written warmly; and a send-off brunch the next morning hosted by family
at a house beside the venue, with bagels and refreshments. A gold Reply
button closes the section. Measured celebration height is about 1610px.

## §7 Marquee and travel guide

The marquee section is aria-hidden ornament: one line of very large serif
text repeating a short fictional phrase such as "Meet us in Aldermere"
separated by a small diamond or leaf glyph, strip width 200 percent,
whitespace nowrap, animation marquee-scroll 60000ms linear infinite,
keyframes translateX(0) to translateX(-50 percent), so the loop is seamless.
Font size follows the 96px fluid scale and colour transitions over 500ms ease
when the theme changes. Measured marquee height is about 552px including its
large bottom padding and margin. Pause the marquee on hover and stop it
entirely under reduced motion, showing a single static line.

Travel and Stay opens with the 96px serif headline and a paragraph explaining
why the fictional county is important to the couple. Three tab buttons, Where to
eat, Where to stay, and What to do, switch a card grid. Tab buttons use the
text sans, medium weight, colour 150ms transitions, active tab filled with
the action colour. Cards are clay-toned, radius 16px, each with a category
label in the extended sans, a name at 21px, and two lines of description.
Nine fictional eating cards mirror the measured density: an Italian dining
room, a restored market food hall, a farm-to-table restaurant, a steakhouse,
a burger spot, a brewpub, a listening lounge, a wine bar and kitchen, and a
speakeasy. Invent equivalent fictional cards for staying and doing: three
hotels, two guesthouses, a riverside walk, a market, a museum, and a garden.
Card background colour transitions over 500ms ease on theme change; card
entrance on tab switch is a 300ms ease opacity fade with no stagger, or a
stagger no larger than 40ms if the builder prefers, labelled as an
enhancement rather than measured behaviour. The travel intro block measures
about 304px and the card block about 995px on desktop.

## §8 Reply, registry, and colophon

The closing act uses the green theme: background #242B16, headline #D0EFF0.
Reply section: 96px serif headline "Let us know if you can make it", a
paragraph asking guests to reply and choose meals by 15 June 2027, and a
large aqua button, background #83BEC2, text #242B16, hover #B2DFE1, pressed
#D0EFF0, colour transitions 150ms cubic-bezier(0.4, 0, 0.2, 1). The button
links to a fictional reply form on the reserved example domain; there is no
embedded form on the page itself. Measured reply height is about 736px.

Registry section, same green theme, headline "Registry" at 96px. Copy states
that presence is the greatest gift, then offers three contribution cards:
a honeymoon fund for a fictional island trip the following month, kitchen
gifts for a couple who love hosting, and household gifts for settling into
the new home. Each card links out to a fictional registry on the reserved
domain. No amounts, no prices, no currency anywhere. Measured registry
height is about 1379px.

Footer uses the footer theme: near-black #0D0B0A field, "Colophon" headline
in the light serif at 64px in #BFB2A6, body text #A19487, links underlined
with a 40 percent opacity underline colour, underline offset 0.33em,
thickness 1px, underline colour transitioning over 200ms. Footer content:
the couple names, the date, the venue line, a credit line for the fictional
designer and illustrator, a type credit naming the three type voices, and a
small repeat of the four anchor links. A final centred line repeats the date
and "five o'clock in the evening".

## §8A Motion Table

Source labels: CDP means rendered Animation events captured from the live
page in a headless browser while loading, hovering, scrolling, and clicking
buttons; CSS means measured stylesheet or inline style values; JS means
string literals found in the shipped script chunks. Rendered easing is what
the browser reported; declared easing is what the stylesheet wrote. Where
they differ, both are given. Library column names the measured approach plus
a free alternative. Every row needs the reduced-motion fallback in the last
column applied literally.

| # | Trigger | Element and property | From to | Duration delay stagger | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, assets ready | Boot curtain opacity and visibility | opacity 1 to 0, visibility visible to hidden | 1200ms, visibility delay 1200ms, no stagger | ease / ease, visibility linear | None, fixed overlay | CSS transitions; free alternative is the same CSS, no library needed | Remove curtain instantly | CDP and CSS |
| 2 | Load progress updates | Curtain progress fill width | 0 percent to 100 percent | 80ms steps, final 300ms, no stagger | linear, final ease-out / linear, final ease-out | None | Script-driven width; free alternative requestAnimationFrame | Show full bar, no stepping | CDP and JS |
| 3 | Curtain lifts | Hero invitation card opacity | 0 to 1 | 800ms, delay 0ms | ease / ease | None | CSS transition; free alternative Web Animations API | Visible immediately | CDP and CSS |
| 4 | Curtain lifts | Hero landscape band opacity and transform | opacity 0 to 1, scale 1.125 to 1 | 1000ms, delay 500ms | ease / ease | None | CSS transition; free alternative Web Animations API | Final state immediately | CDP and CSS |
| 5 | Scroll past hero, and back | Floating pill navigation opacity and transform | opacity 0 to 1, translateY 20px to 0 keeping translateX -50 percent | 500ms, delay 0ms | ease / ease | Triggered by scroll position, reverses on return | IntersectionObserver plus CSS; free alternative scroll listener | Appear and disappear instantly | CDP and CSS |
| 6 | Section theme boundary crossed | Body theme custom properties, seven colour tokens | Clay theme values to green or footer values | 300ms, delay 0ms | ease / ease | Driven by which section is in view | CSS @property registration; free alternative transition background-color and color per element | Snap to final theme | CDP and CSS |
| 7 | Section theme boundary crossed | Section background, headline colour, paragraph colour | Clay values to green values | 500ms, delay 0ms | ease / ease | Same scroll trigger as row 6 | CSS transitions; free alternative none needed | Snap | CDP and CSS |
| 8 | Hover, focus, press | Navigation links and gold or aqua buttons, colour and background-color | Resting colour to hover to pressed | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) / cubic-bezier(.4,0,.2,1) | None | Utility transition-colors class; free alternative hand-written CSS | Instant colour change | CDP and CSS |
| 9 | Pointer moves across ruler | Tick ruler line heights, several hundred 1px ticks | Resting 32, 48, or 80px toward 80px near pointer, then back | 120ms per tick, delay 0ms, stagger by pointer distance in script | Not captured in CDP run / ease-out declared | None, pointer only, static on touch | Script height updates plus CSS transition; free alternative canvas redraw | Static resting wave | CSS and JS |
| 10 | Section scrolls through viewport | Gallery strip transform translateX | 0 to negative strip overflow in px | Scroll-driven, nominal 100ms, delay 0ms | linear / linear both, view timeline cover 0 to 100 percent | Progress equals scroll progress through section | CSS scroll-driven animations; free alternative scroll listener mapping progress | Native horizontal scroll row with snap | CDP and CSS |
| 11 | Always, while section exists | Marquee strip transform translateX | 0 to -50 percent, looping | 60000ms, delay 0ms, infinite | linear / linear infinite | Independent of scroll, pause on hover | CSS keyframes; free alternative Web Animations API | Static single line | CDP and CSS |
| 12 | Click detail row button | Accordion panel max-height and opacity | max-height 0 to content height, opacity 0 to 1 | 300ms, delay 0ms | ease / ease, confirmed as JS string literal | None | CSS transition with script height; free alternative grid-template-rows 0fr to 1fr | Open and close instantly | CSS and JS |
| 13 | Click travel tab | Travel card grid opacity | 0 to 1 on panel switch | 300ms, delay 0ms, stagger 0ms measured | ease / ease by family pattern | None | Script panel switch plus CSS; free alternative details elements | Instant switch | JS family pattern |
| 14 | Hover or focus | Footer colophon link underline colour | 40 percent text colour to full text colour | 200ms, delay 0ms | Not captured / default ease declared by omission | None | CSS transition; free alternative none needed | Instant | CSS |
| 15 | Hover | Card and image links, opacity | 1 to 0.7 | 150ms to 500ms depending on element, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) for utility classes / same declared | None | Utility transition-opacity; free alternative hand-written CSS | Instant | CDP and CSS |
| 16 | Anchor link click | Page scroll position | Current section to target section | Browser smooth-scroll duration, delay 0ms | Browser default / smooth declared | The scroll itself | CSS scroll-behavior smooth; free alternative script scrollIntoView | Instant jump | CSS |

Notes on honesty: a sonar keyframe, scale 1 to 3 with opacity 0.1 to 0, is
defined in the stylesheet but no element on the measured page uses it, so it
is not a row above and must not be built. Script chunks contain no numeric
duration, ease-array, or stagger literals; every JS-side value is a CSS
transition string such as background-color 0.5s ease, color 0.5s ease,
opacity 0.2s ease, and max-height 0.3s ease with opacity 0.3s ease. Do not
invent a spring library. Interrupted pill and link transitions render with
shortened remaining durations in capture, for example 76ms, 110ms, 186ms, and
470ms partial values; those are interruptions of the 500ms and 150ms rows,
not separate timings.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and
1536px minimum-width queries, plus a maximum-width 479px query. Behaviour:

- Below 768px the top navigation links hide; the floating pill becomes a
  vertical stack anchored near the bottom, still centred, still 500ms ease.
- The hero card bleeds wider than the viewport below 640px at calc(100% +
  4rem); the landscape band is 200 percent wide shifted left 25 percent,
  returning to full width and no shift at 640px and up.
- Timeline entries stack vertically with the tick ruler shortened; the
  ruler keeps 8px slots and 120ms ease-out but ignores pointer movement.
- Gallery placeholders keep the 720 by 1008 ratio; the strip overflow value
  grows, so the same scroll progress produces a longer glide.
- Serif headlines follow the fluid clamp down to 44px; the first section
  title renders near 22px at 390px width. Travel cards go from three columns
  to one. Accordion rows keep 300ms ease at every width.
- Verified at 390 by 844: scroll width equals inner width at 390px, no
  horizontal overflow, page height about 8272px, body background #FAF7F5.

## What does not exist

No countdown, no embedded reply form, no guest login, no map, no directions
widget, no music or audio player, no video anywhere on the page, no photo
lightbox, no comments, no social feed, no newsletter signup, no cookie
banner in the measured markup, no prices, no shopping cart, no language
switcher, no dark-mode toggle (the green and footer themes are scroll-driven,
not user-selected), and no working sonar pulse despite the unused keyframe.
The registry and reply actions leave the page to fictional external
destinations. The marquee and tick ruler carry no information.

## Build

Build as a single static page. Suggested structure: header with top
navigation, main containing hero, timeline, gallery, celebration, marquee,
travel, reply, and registry sections in that order, then footer. Define the
palette and theme tokens first, register the seven theme properties with
@property, then components. Compute the gallery overflow in script on load
and resize and write it to --strip-overflow. Use IntersectionObserver with a
root margin near the viewport centre to set the active theme and the active
pill destination. Generate the tick ruler in script: one slot every 8px
across the container, resting heights from a sine wave mapped to 32px, 48px,
and 80px, pointermove raising nearby ticks. All placeholder media are local
generated blocks or inline SVG illustrations with captions; no external
image requests. Fonts: load the three free alternatives with font-display
swap. Total script should stay small; no animation library is required, and
adding one is a deviation unless it reproduces the exact millisecond and
easing values in section 8A.

## Verify

- Load the page: curtain fades over 1200ms, hero card fades 800ms, landscape
  band settles 1000ms after a 500ms delay, and content is readable even if
  scripts fail.
- Scroll slowly through every section: pill appears and hides over 500ms,
  theme colours cross-fade over 300ms on tokens and 500ms on sections, the
  gallery strip glides exactly to its last frame, and the marquee loops
  seamlessly every 60000ms.
- Hover every link and button: colour changes take 150ms with
  cubic-bezier(0.4, 0, 0.2, 1); focus rings show the three-layer shadow.
- Move the pointer across the tick ruler: heights ease over 120ms ease-out
  with no layout shift; on touch the ruler is still.
- Open and close each detail row: 300ms ease both ways, keyboard operable,
  aria-expanded correct.
- Switch travel tabs: panels change with a 300ms fade and no content jump.
- Resize to 390 by 844: no horizontal scrollbar, pill stacked, headlines at
  fluid sizes, page height near 8272px.
- Enable reduced motion: curtain gone, marquee static, gallery manually
  scrollable, all transitions instant, anchor jumps instant.
- Search the built files: fictional names only, example-domain links only,
  no currency symbols or codes, no real venue, town, restaurant, or person
  names, and every image is a labelled placeholder.
