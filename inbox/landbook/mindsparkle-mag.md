---
title: Inkharbor Review — Design Inspiration, Filed Daily
sourceUrl: https://mindsparklemag.com/
siteType: Art, Culture & Media
author: agot
tags: design magazine, inspiration feed, editorial cards, membership, motion identity
---

# Inkharbor Review — Design Inspiration, Filed Daily

## Role

You are a senior front-end engineer building a single-page editorial magazine homepage for Inkharbor Review, a
fictional daily journal of graphic design, brand identity, packaging, illustration and motion work. Build it
as one self-contained page with semantic landmarks, a fixed header, a large hero story, a latest-posts rail, a
two-column feature band, a sliding strip of further stories, membership dialogs and a newsletter panel. Every
brand, person, studio, project and price-like detail in the copy is invented for this replica; never use a
real studio name, a real product name or a real publication name anywhere in the visible page.

Work desktop-first at a 1920 by 1000 viewport, then prove the same page at 390 by 844 with no horizontal
overflow. The measured mobile first heading is 45.5 pixels and the page is very long on a phone, so vertical
rhythm matters more than squeezing content above the fold. Treat all photography and moving covers as labelled
placeholder boxes with the aspect ratios given below; do not fetch stock imagery, do not hotlink anything, and
do not draw a fake logo image when a wordmark set in type will do.

Motion is part of the identity, not decoration added at the end. A rendered capture recorded 315 animation
events on load and scroll, of which the genuine design events include the ticking asterisk in the wordmark,
the pulsing live dot, the eight-second hero progress bar, lazy-media unblurring, card glow fades, badge slides
and the newsletter panel slide. Cookie-banner transitions were recorded too and are excluded from the design
count. Where a state could not be triggered in capture, this specification labels it CSS-measured or JS-
measured honestly instead of pretending it was observed.

## Goal

The goal is a calm, white, image-led magazine front page that feels curated rather than busy: one oversized
hero story, a short latest list, then large rounded story cards whose covers carry the colour while the chrome
stays black, white and grey with a single acid-lime accent. A reader should understand within seconds that
this is a daily design journal with a free trial tier and a paid membership tier, and should be able to open
the menu, sign in, register, share a story or join the newsletter without leaving the page.

Success means the layout, type scale, card geometry and every timing in the motion table match the
measurements, the dialogs trap focus and close cleanly, the hero cover can be a muted looping placeholder
video box, and reduced-motion visitors still get the full content with the loops stilled. It does not mean
reproducing any real article, any real cover artwork or any real membership checkout; those are explicitly out
of scope and are replaced with fictional copy and inert forms.

## Rules

Use only fictional copy. Invent six story headlines in the same register as a design journal, for example a
glass-cell therapy identity, a connect-the-dots calendar, a keyhole monogram for a jewellery house, a
carabiner letterform, building blocks in motion for a developer community, and a typewriter-grid typeface with
two optical sizes. Attribute them to invented studios such as Studio Varn, Atelier Pell and Northloop Works.
Contact details, where needed, use an address such as hello@inkharbor.example, followed by more sentence text
so the address never ends a sentence.

Never print a currency symbol or currency code. Membership is described in words only, for example a free
trial first and a paid tier afterwards, with no amounts at all. Do not include telephone numbers, postal
addresses of real places, social handles of real accounts, or links to real sites; every link is an in-page
anchor or an inert button. Placeholder media boxes carry a short label such as Cover placeholder, wide crop,
so a reviewer can see the intended crop without any external asset.

Keep the implementation dependency-light: semantic HTML, one stylesheet, and small vanilla scripts for the
menu, dialogs, lazy reveal, strip rotation and newsletter panel. A carousel library and a utility framework
are acceptable equivalents, but the timings must still be the measured ones. Honour prefers-reduced-motion
throughout, keep focus visible, label every icon button, and make sure no animation is required to reach
content that would otherwise stay hidden.

## Replica Specification

The page order is fixed header, hero story, live strip, latest posts, feature band, story slider, membership
invitation, newsletter panel trigger, footer, then the hidden dialog set. The header sits 30 pixels from the
top, spans the full width, and its inner container is capped at 2074 pixels with 77 pixel side padding on wide
screens. The wordmark is set large in the medium sans with a trailing asterisk glyph that ticks around in
thirty-degree steps; beside it sit a pill-shaped menu cluster and a membership call to action.

The hero is a full-bleed rounded cover with an oversized headline and a circular read-more button that follows
the pointer area; the cover image is pulled up by 32 pixels inside its frame so parallax or crop never shows
an edge. Below it, a black rounded live strip, at most 1300 pixels wide and at least 72 pixels tall, carries a
small label, a pulsing lime dot and rotating headline lines. Latest posts pair a narrow text list with a wide
cover, then the feature band splits sixty-forty, and the slider repeats large cards with a right-hand margin
of 25 pixels.

Cards use a 20 pixel corner radius, covers fill their frames with object-fit cover, headlines clamp to two
lines at eighty-four percent width, and metadata sits in mid grey. A dark badge tab is parked off the right
edge of featured cards and slides in on hover. Tag chips are pale grey pills with 5 by 20 pixel padding and a
120 pixel radius. The overall impression is generous white space, very large headlines, and colour arriving
only inside the covers and the lime accent.

## §1 Palette and type

Palette, measured from the stylesheet: page white #ffffff, ink black #000000, soft black panel #1c1d20, menu
gradient from #262626 to #000000, metadata grey #949494, chip background #f3f3f3 with hover #e3e3e3, hairline
greys #e2e1e5 and #cdcdcd, pale section wash #f7f7f7, acid lime accent #e7ff88, warm yellow #ffe14d and cover-
glow yellow #f6f361. The lime is reserved for the live dot, small highlights and the membership emphasis;
never use it as a large background field, because the covers are meant to supply the colour.

Type is a humanist grotesque in two weights, regular for body and medium for headings and interface, falling
back to Arial and then sans-serif; in the replica use a free grotesque with similar proportions and keep the
same scale. The root font size is 18 pixels with line-height 1.1, stepping down at narrower widths. Display
sizes follow a named scale: 30 pixels at 1.667rem, 40 at 2.222rem, 50 at 2.778rem, 60 at 3rem, 90 at 5rem, 100
at 6.111rem, 115 at 6.389rem, 120 at 6.667rem, 140 at 7.778rem and 200 at 10rem with line-height 1 and letter-
spacing minus 5 pixels; the largest wrapping headline uses 10rem, letter-spacing minus 8 pixels and line-
height 0.95.

Body copy is 16 to 18 pixels, metadata and tag labels are smaller and grey, and menu links inside the overlay
are 2.778rem white on the dark gradient. Headings are optically aligned so the glyph side bearing does not
indent them against the grid; a small script may nudge a heading by its measured bearing, but the layout must
look correct even with scripts disabled. Keep headline wrapping tight, avoid widows in the two-line clamp, and
never letterspace body text.

## §2 Fixed header and menu overlay

The header is fixed, transparent at rest, and hides by translating up 160 pixels when the reader scrolls down,
returning on scroll up; the transition is transform only, 500 milliseconds ease, so it never triggers layout
shift. Inside, the wordmark sits left, the pill menu cluster centres the primary actions, and the membership
button sits right. The menu button shows two 23 pixel by 1 pixel white bars whose transform transitions over
300 milliseconds when the overlay opens.

The menu overlay is a large dark panel, minimum 1156 pixels wide and 617 pixels tall on desktop, fixed 30
pixels from the top and 150 pixels from the left, with 62 by 66 by 62 by 80 pixel padding, a 26 pixel radius
and a gradient from #262626 to #000000. It scales from zero with a 200 millisecond all-property transition
when closed and contains two columns of very large links at 2.778rem; each link has a 48 by 30 pixel arrow
parked at left minus fifty percent that slides in over 300 milliseconds on hover, pushing the label right. On
small screens the panel becomes full-width and scrolls internally.

## §3 Hero story

The hero occupies the first viewport below the header: a wide cover frame with rounded corners, an oversized
headline overlapping or directly beneath it, a category line, and a circular detail button. The cover may be a
muted, looping, inline placeholder video box; in the measured page several covers are real moving files, so
the replica must reserve the same box, label it as a moving-cover placeholder, and never autoplay sound. The
headline arrow glyph starts translated minus 25 by 25 pixels and settles to zero over 300 milliseconds when
the headline is hovered.

A thin progress bar under the hero fills over 8000 milliseconds linear, forwards, signalling the rotation to
the next hero story; capture recorded this bar twice. The detail button scales from rest with a 300
millisecond transition and, on hover, its transition is unset so it can track the pointer without lag, centred
with a minus fifty percent translate. Keep the hero headline readable over any cover by placing it on white or
on a soft dark gradient, never directly on a busy placeholder.

## §4 Live strip and latest posts

The live strip is a black bar, maximum 1300 pixels wide, minimum 72 pixels tall, 20 pixel radius, with a label
separated by a #262626 hairline, a 7 pixel lime dot and one visible headline line at a time. Lines fade and
rise 6 pixels over 350 milliseconds ease when they become active; the dot pulses opacity from 1 to 0.25 and
back over 1600 milliseconds ease-in-out infinite. Capture recorded both the dot pulse and the line crossfade,
so these timings are rendered values, not guesses.

Latest posts open with a section heading and a see-more link, then a list where each row pairs a headline,
category tags and a small cover. A sixty-forty feature band follows: the wide cell carries the lead story and
the narrow cell the secondary story, each with a blurred yellow glow disc behind the cover that fades in on
hover. The glow is a 50 percent height ellipse, blur 4.75em, background #f6f361, parked below the frame; it
fades in over 650 milliseconds ease and out over 650 milliseconds ease-out, an asymmetry capture confirmed on
twenty card glows.

## §5 Story cards and slider

Story cards repeat through a horizontal slider and a grid: cover on top with 20 pixel radius, headline clamped
to two lines, grey metadata, tag chips and a small circular author avatar, 43 pixels across, offset 10 pixels
from the bottom-left, with a 5 pixel translucent white ring. The whole card transitions over 1000
milliseconds, the cover over 500 milliseconds, and the avatar over 200 milliseconds ease. On hover a bottom
gradient link layer fades in over 650 milliseconds ease while its inner row rises from a minus thirty-five
percent margin over 500 milliseconds.

Featured cards carry the dark badge tab: background #1c1d20, padding 22 by 28 pixels, left corners rounded at
50 pixels, parked at right minus 108 pixels and sliding to right zero on hover over 1000 milliseconds ease;
inside cards the tab is smaller, 15 by 20 pixel padding, parked at minus 98 pixels, minimum height 60 pixels.
A load-more button below the grid is a 100 pixel radius outline pill with 14 by 42 pixel padding,
transitioning background, colour and opacity over 200 milliseconds ease, with a spinning indicator only while
loading.

## §6 Membership, dialogs and forms

Membership is explained in one panel with two routes: a free trial for behind-the-scenes material and a paid
tier for maximum visibility, described in words with no amounts. Ten dialogs share one pattern: sign in,
register, reset password, verify email, cancel subscription, update password, choose a plan and share. Each
dialog is centred, fades with its panel translating from minus 50 pixels over 300 milliseconds ease-out, and
contains stacked fields with 10 pixel radius inputs, a primary button and a secondary text link.

Forms must be inert but complete: labels above fields, inline error area in a pale red alert box, a terms
checkbox and a newsletter checkbox on registration, and a share dialog with copy-link field. Focus moves into
the dialog on open, returns to the trigger on close, Escape closes, and the page behind does not scroll. The
cookie banner, if included at all, is a small bottom bar whose 200 millisecond ease-out slide is a consent
artefact and is not part of the design motion count.

## §7 Newsletter panel and footer

The newsletter panel is a left-side drawer, width the smaller of 560 pixels and the full viewport, parked at
translateX minus one hundred and one percent with visibility hidden. Opening slides it to zero over 360
milliseconds cubic-bezier(0.22, 0.61, 0.36, 1); closing reverses the slide and delays the visibility change by
the same 360 milliseconds so the panel stays painted while it leaves. Capture recorded the opening slide at
exactly 360 milliseconds with that curve. Inside are a headline, a short promise, one email field, a subscribe
button and small print.

The close button is a 32 pixel circle at half opacity, transitioning opacity and background over 150
milliseconds ease to full opacity on hover. The footer is quiet: wordmark, a few columns of section links, a
newsletter prompt and legal lines in grey. A promotional ticker may run above the footer with text travelling
right to left over 16000 milliseconds linear infinite and blinking opacity over 1000 milliseconds step-end;
drifting cover thumbnails rise through a 50 pixel bar with per-item duration and delay custom properties,
masked at the bottom edge. Both are decorative and must still under reduced motion.

## §8A Motion Table

Each row names its source. CDP means the timing was recorded as a rendered animation event during capture; CSS
means it was measured in the stylesheet but the state was not triggered in capture; JS would mean a script
literal, and this page needed no JS timing literals because its scripts handle lazy media and heading
alignment rather than tweening. Rendered easing is recorded beside declared easing where capture reported
linear for a declared curve, which happens when the browser reports the keyframe timing rather than the
shorthand curve.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|
| Page load | wordmark asterisk, transform rotate | 0deg to 360deg in 30deg ticks with holds | 12000ms duration, 0ms delay, infinite | declared cubic-bezier(0.65, 0, 0.35, 1); rendered linear in capture | none; runs in place | CSS keyframes; free alternative is the same keyframes with no library | animation none under reduced motion | CDP |
| Page load | live-strip dot, opacity | 1 to 0.25 to 1 | 1600ms duration, infinite | declared ease-in-out; rendered linear in capture | none | CSS keyframes; no library needed | hold opacity 1 | CDP |
| Hero rotation | hero progress bar, transform scaleX | 0 to 1, forwards | 8000ms duration, 0ms delay | linear | none; resets on story change | CSS keyframes or requestAnimationFrame; free alternative is a CSS animation | show a static full bar and do not auto-rotate | CDP |
| Scroll into view | lazy cover, filter blur and transform scale and opacity | blur 24px and scale 1.06 to blur 0 and scale 1 | filter 500ms, transform 500ms, opacity 1000ms, stagger by load order | ease | triggered once when the cover nears the viewport | IntersectionObserver plus CSS transitions; free alternative is native lazy loading with the same classes | no blur and no scale; fade only or appear instantly | CDP |
| Hover card | cover glow disc, opacity | 0 to 1 on hover, 1 to 0 on leave | 650ms in, 650ms out, 0ms delay | ease in, ease-out out | none | CSS transition; no library needed | glow appears instantly without fade | CDP |
| Hover card | bottom link layer and inner row, opacity and margin | hidden to visible, row margin minus 35 percent to 0 | 650ms layer, 500ms row | ease | none | CSS transition; no library needed | layer visible on focus without motion | CDP |
| Hover featured card | badge tab, right offset | minus 108px to 0, inside cards minus 98px to 0 | 1000ms duration | ease | none | CSS transition; no library needed | tab shown in place | CDP |
| Scroll down then up | fixed header, transform translateY | 0 to minus 160px and back | 500ms duration | ease | direction-aware; hides on down, returns on up | scroll listener plus CSS transition; free alternative is a small vanilla listener | header stays visible | CSS |
| Hover headline | headline arrow, transform translate | minus 25px, 25px to 0, 0 | 300ms duration | ease by default timing | none | CSS transition; no library needed | arrow shown in place | CSS |
| Hover tag chip | chip background | #f3f3f3 to #e3e3e3 | 300ms duration | ease | none | CSS transition; no library needed | instant colour change | CSS |
| Open menu | menu overlay, transform scale and position | scale 0 parked up-left to scale 1 in place | 200ms duration | ease by default timing | none; page scroll locked while open | CSS class toggle; free alternative is a dialog element | overlay appears without scaling | CSS |
| Hover menu link | link arrow, left offset | minus 50 percent to in place | 300ms duration | ease by default timing | none | CSS transition; no library needed | arrow visible without slide | CSS |
| Strip rotation | live-strip headline line, opacity and translateY | opacity 0 and 6px down to opacity 1 and 0 | 350ms duration, lines rotate on a timer | ease | none | timer plus CSS transition; free alternative is setInterval with class toggles | show the first line statically | CDP |
| Open newsletter | drawer panel, transform translateX and visibility | minus 101 percent hidden to 0 visible; close delays visibility 360ms | 360ms duration | cubic-bezier(0.22, 0.61, 0.36, 1), visibility linear | none; page scroll locked while open | CSS class toggle; free alternative is a dialog element | panel appears and disappears instantly | CDP |
| Open dialog | dialog panel, transform translateY and opacity | minus 50px and transparent to 0 and opaque | 300ms duration | ease-out | none | CSS transition with a dialog element; free alternative is native dialog styling | panel appears instantly | CSS |
| Hover avatar or share icon | avatar and icon buttons, transform scale | rest to slightly enlarged | 200ms duration | ease for avatar, default timing for icons | none | CSS transition; no library needed | no scaling | CSS |
| Promo ticker | ticker text, transform translateX and opacity | 100vw to minus 100 percent, blink 1 to 0.2 | 16000ms travel infinite, 1000ms blink infinite | linear travel, step-end blink | none | CSS keyframes; no library needed | ticker static and fully opaque | CSS |
| Promo drift | drifting thumbnails, transform translateY and opacity | below the bar to above the bar, per-item custom duration and delay | variable duration and delay from custom properties, infinite | linear | none | CSS keyframes with custom properties; no library needed | drift layer hidden entirely | CSS |

## Responsive

Breakpoints cluster at 1650, 1600, 1440, 1400, 1366, 1350 and 1340 pixels for the root size and container,
then 991, 768, 767 and 667 pixels for layout. The header container padding of 77 pixels shrinks, display sizes
step down, the sixty-forty band stacks, the slider shows one card with a peek of the next, and the menu
overlay becomes full-width. A phone-only hero cover may replace the desktop cover below 768 pixels; it is
hidden and never loaded above that width.

At 390 by 844 the first heading measures 45.5 pixels, the document width equals the viewport width with no
horizontal overflow, and the page scrolls to roughly thirty thousand pixels because every story stacks. Keep
tap targets at least 44 pixels, keep the badge tab from causing overflow by clipping card overflow, and hide
the cookie banner while a dialog is open on phones so it never covers dialog buttons. Test with the newsletter
drawer open at phone width: it must cover the full width and close without leaving a horizontal scrollbar.

## What does not exist

There is no real checkout, no real account system, no working search index, no comment thread, no author
profile page and no article body page in this replica; story links are inert anchors. There is no dark mode
toggle, no language switcher, no infinite-scroll feed beyond the load-more button state, and no video player
chrome on the moving covers. Prices, telephone numbers and real social accounts do not exist here either, by
design.

Do not invent a pricing table with amounts, a map, a team page with real-sounding biographies, or
testimonials. If a section is not described above, it is not part of the page. The loader screen, skeleton
sweep and spinner exist only as loading states and must never block content once the page is ready; the
skeleton sweep is a 1400 millisecond ease-in-out background sweep that is removed entirely under reduced
motion.

## Build

Build in this order: document landmarks and copy, palette and type scale, header and overlay, hero with
progress bar, live strip, latest and feature band, cards and slider, dialogs, newsletter drawer, footer and
ticker. Add the lazy-reveal observer last so content is visible without it, then the strip rotation timer,
then focus management for dialogs and the drawer. Keep every timing as a named custom property or a literal
matching the table, and keep the glow, badge and link-layer hovers purely in CSS.

Placeholder covers are boxes with a label, the correct aspect ratio and a flat tint drawn from the palette;
moving covers are the same box with a small play-free motion label. The wordmark is type plus an asterisk
glyph, the avatars are initial discs, and icons are inline SVG strokes. Nothing on the page may request an
external font, image, script or stylesheet at runtime in the finished replica.

## Verify

Verify at 1920 by 1000 and 390 by 844: no horizontal overflow, first heading near 45.5 pixels on the phone,
header hides and returns on scroll, asterisk ticks, dot pulses, hero bar fills in eight seconds, card glow
fades in and out at 650 milliseconds with the ease asymmetry, badge slides over one second, drawer slides in
360 milliseconds with the specified curve, dialogs open and close with focus returned, and the strip rotates
lines at 350 milliseconds.

Then verify with reduced motion emulated: asterisk and dot still, ticker static, drift hidden, skeleton flat,
drawer and dialogs instant, and all content reachable. Check keyboard order through header, hero, cards,
dialogs and drawer; check that every placeholder is labelled; check that no currency symbol, telephone number,
real brand name or external link appears anywhere; and check that the page works with scripts disabled except
for the explicitly interactive states.

