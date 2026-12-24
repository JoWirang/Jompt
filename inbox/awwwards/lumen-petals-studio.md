---
title: Lumen Petals — AI-First Creative Studio
sourceUrl: https://dolsten.com
siteType: Agency & Studio
author: tole
tags: agency, ai-studio, video-hero, awards, marquee
---

# Lumen Petals — AI-First Creative Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page agency homepage as a faithful, self-contained replica. The fictional studio is **Lumen Petals**, an AI-first creative studio. Every brand name, client name, award body, person, and project title in this specification is invented for the replica; do not substitute real names. Build the page so a visitor immediately understands three things: this studio makes machine-generated work feel alive, it is heavily awarded, and its work is shown through large moving imagery rather than static thumbnails.

## Goal

Produce one long, scroll-driven homepage with a fixed difference-blend navigation, an oversized floral video hero with a rotating headline, an awards ledger, featured moving work, a recognition wall, a draggable work carousel, a belief statement, a four-card agency-model section, a services accordion, a press marquee, and a contact footer. The page should feel quiet and editorial at rest — pale lilac-silver ground, warm black type, monospace labels — and theatrical in motion: headlines cycle word by word with blur, cards rise with a soft overshoot, images are revealed through a dissolving pixel grid, and a custom cursor chip appears over interactive media.

## Rules

- Single homepage only. Navigation links may point to in-page anchors or inert placeholder routes; do not build sub-pages.
- All imagery and video are labelled placeholder boxes (for example `[Video placeholder: blooming mechanical flower, 16:9]`). Never hotlink external media and never invent image URLs.
- Contact details use `.example` addresses only, for example `hello@lumenpetals.example`. Never use a real domain for email or links.
- Do not add a cookie banner, consent dialog, newsletter popup, chat widget, or any modal that was not specified below. The awards overlay described in §3 is part of the design; nothing else pops up.
- Colours come only from the measured palette in §1. Do not introduce additional hues; tints must be opacity steps of palette colours.
- Type character only: a neutral grotesque sans for display headlines and a monospace for labels, buttons, and small print. Do not name or load proprietary typefaces.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", choose a restrained equivalent and do not present an invented number as measured.
- Respect `prefers-reduced-motion`: stop the marquee, headline cycling, and pixel reveal, and show final states.
- The layout must work at desktop (1440×900), tablet (834 wide), and mobile (390×844) widths. Both desktop and mobile renderings were verified for this specification; neither viewport is desktop-only or mobile-only.

# Replica Specification

## §1 Palette and type

Measured palette — these seven values are the only hex colours allowed anywhere in the build:

| Role | Value | Use |
| --- | --- | --- |
| Silver-lilac | `#e3deea` | Page background, intro and awards ground |
| Pale peach | `#edddd1` | Top of the hero gradient, warm section tint |
| Warm black | `#27231f` | Body text, headings, dark panels |
| Signal orange-red | `#ff4c24` | Sparing accent: loading indicator, tiny markers, focus emphasis |
| Bone | `#efeeec` | Card and panel fills on the lilac ground |
| White | `#fff` | Buttons, cursor chip, text over video, pixel-reveal tiles |
| Near-black overlay | `#131313` | Video darkening layer at partial opacity |

The hero ground is a vertical gradient from pale peach at the top into silver-lilac. Most of the page sits on silver-lilac; selected blocks invert to warm black with white type, marked by a small black square divider. The orange-red is an accent measured in the source styles but used very sparingly — a few pixels at a time, never as a section background.

Typography character:

- Display: a clean grotesque sans, regular weight, tight leading (about 0.9–0.92em), slight negative letter-spacing at the largest sizes. Headline scale steps roughly 104 / 64 / 40 / 32 / 16 px equivalents on a fluid root size that scales with viewport width between a 992 px floor and a 1600 px ceiling on desktop, with equivalent fluid steps at tablet and mobile widths.
- Labels and body small print: a monospace, medium weight, around 12–14 px equivalents, line-height about 1.2–1.3em, letter-spacing near zero. Buttons, nav links, award counts, captions, and the percentage counter all use this monospace voice.
- Paragraphs: monospace at regular size for short copy; larger statement paragraphs switch to the grotesque sans at 32–56 px equivalents with tight leading.
- Eyebrow labels are uppercase monospace, often paired with a small plus-sign marker. Plus signs recur as corner ornaments on cards and section frames — draw them as thin one-pixel crosses, not icons from a library.

Layout system: a 12-column grid on desktop with 2em gutters and 2em page padding, collapsing to 8 columns on tablet and a single stacked column with 1em padding on mobile. Sections are separated by hairline rules and small black square dividers rather than large empty gaps. Corners are mostly square; buttons carry a small radius (about 0.5em) and cards a slightly larger one.

## §2 Fixed navigation and custom cursor

A fixed top bar, about 5.5em tall, spans the full width and uses `mix-blend-mode: difference` with white content so it inverts over pale and dark sections alike. Left: two monospace links, "Awards" and "Work". Centre: the studio wordmark, "Lumen Petals & Co", in the grotesque sans. Right: "About" and "Contact". The bar's inner wrapper sits at roughly 80% opacity. On desktop the link row begins translated up out of view and settles in after load; the exact settle timing is not recorded, so use a calm ease-out and do not claim a measured value. On mobile only the centred wordmark and a down-arrow button remain visible.

A custom cursor chip follows the pointer on desktop: a small white rectangle with warm-black monospace text such as "Watch", "Learn more", or "Scroll down", depending on what is hovered. It is hidden by default (opacity 0, pointer-events none) and fades in over elements marked as cursor targets; it hides again while a video player is active. The fade is measured at 200 ms with the default ease (see §8A). The native cursor is not removed globally; the chip is an accompaniment, positioned offset from the pointer. On touch devices the chip never appears.

A page-load percentage counter in small monospace type sits centred over the hero during the opening seconds on desktop, counting from 0% to 100%. It is part of the intro choreography in §3 and disappears before scrolling unlocks. On mobile the counter is not shown.

## §3 Hero — floral video and rotating headline

The first viewport is a full-height stage. Behind everything, an oversized square floral video placeholder — a blooming, mechanically petalled flower rendered as a labelled placeholder box — is centred, taller than the viewport (about 125vh, nudged up by roughly 7.5vh), over the peach-to-lilac gradient. A still poster placeholder covers it until playback begins, then fades out (300 ms, ease-out; §8A). When the first clip ends, a second clip takes over seamlessly with no visible cut; implement this as two stacked placeholder layers crossfading at the loop point, or a single looping placeholder if only one asset is supplied.

Centred over the flower is the headline lockup in white grotesque type at the largest scale. Line one is static: "We make AI". Line two is a rotating slot, one phrase tall, overflow hidden, cycling through: "come alive", "beautiful", "emotional", "larger than life", "engaging", "drive business", "entertaining", and back to "come alive". Each phrase enters character by character: characters start transparent, dropped 10 px, blurred by 10 px, then resolve in random order over 800 ms with a 30 ms per-character stagger and a power2-out ease. The outgoing phrase slides up and fades over 800 ms with a power2-in-out ease after a 1500 ms hold; the incoming phrase rises from below over 800 ms, overlapping the exit by 700 ms. The first phrase waits about 1000 ms on desktop (about 3000 ms on mobile) before its character reveal. The cycle starts when the hero is in view and plays through the list once per trigger, not as an infinite loop. A small monospace "Scroll down" prompt with a down arrow sits below the lockup.

Intro choreography on desktop: scroll is locked for the first five seconds while the counter runs 0→100 over 5000 ms with a power2-out ease, then scrolling unlocks and smooth scrolling takes over (lerp about 0.15). Do not lock scroll on tablet or mobile, and never lock it when reduced motion is preferred. The counter is a loader artifact for measurement purposes; reproduce the effect but keep it skippable by any scroll or key press after the first second — the replica should not trap the visitor.

## §4 Awards ledger and overlay

Directly under the hero, a compact awards strip on the lilac ground. A heading pair reads "Awards & Recognitions" beside a monospace "More awards" button. Below, a ledger of award rows in a 12-column grid: each row gives a count, an invented award body, and a breakdown in uppercase monospace — for example "73 North Show Pencils — 3 Grand Prix, 34 Gold, 24 Silver, 12 Bronze", "34 Graphite Pencils — 6 Yellows, 11 Graphites, 17 Woods", "74 Beacon Awards — 12 Grand Prix, 27 Golds, 25 Silvers, 10 Bronzes", and several smaller rows in the same pattern. Hairlines separate rows; counts are tabular and left-aligned so the column reads like an account book.

On desktop, hovering a row reveals a small image placeholder floating at the row's right side: it fades in and un-blurs from 4 px to 0 over 300 ms with a power2-out ease, and reverses on mouse-leave with the same timing. "More awards" opens a full overlay panel listing the complete ledger (nine groups) with a "Close" control; the overlay open/close timing is not recorded. The overlay is the only modal on the page. It must be keyboard-dismissible and return focus to the button that opened it.

## §5 Intro statement and featured work

An intro section on silver-lilac with generous top padding (about 6em). Eyebrow: "Featured work". A large statement in grotesque type: "We are an AI-first creative studio for brands, artists and our very own creations." Followed by a monospace paragraph explaining that the studio is not a special department or a deck capability — it concepts, codes, crafts, and deploys with AI at the core — with three invented proof points (a real-versus-machine tennis match, custom tech helping a blind commentator call a game, an alien story told without a camera). Keep the tone plain and confident; two short paragraphs maximum.

Below the statement, the first featured project as a full-width video placeholder with a play affordance, a monospace timecode readout ("00:00 / 00:00"), and a caption row: project title in grotesque type, category in monospace ("Brand experience"), and a "Learn more" cursor target. The video player chrome — dark overlay, play/pause glyph, timeline, caption bar — fades as a unit over 600 ms with a strong ease-out curve when playback starts or the pointer leaves; the timeline handle moves with a 150 ms ease-in-out transition. Placeholder and loading layers crossfade at 300 ms linear. These player details matter: reproduce the chrome as labelled placeholder elements even though no real video plays.

## §6 Recognition wall

A second awards block, headed "Awards & Recognitions" again, this time as prose honours rather than counts: a rotating award-logo slot (logos cycle vertically with the same 800 ms blur-and-rise pattern as the hero phrases, 1500 ms hold, 700 ms overlap), a line claiming "#1 Most awarded Creative Director in the world" set as stacked grotesque lines, and a monospace list of invented honours — a screen-innovation medal, a short-documentary medal, "37× Lion Festival awards | 2× Grand Prix", "Museum of Modern Craft | Work in permanent collection", and an "Agency Press" link. A "Show more awards" button expands the full ledger inline. Logo placeholders are small labelled boxes in a one-line-high overflow-hidden slot; never draw real award logos.

## §7 Work carousel

Heading "Work" with a short grotesque intro: "From AI-sparked live action to fully generated worlds and avatars, we craft creative across the entire new media spectrum." Then a horizontal carousel of project cards, each a video placeholder with caption row (title, category, "Learn more"). Three invented projects are enough for the replica — for example a beverage-brand tennis campaign, a satellite-connectivity film, and a design-software launch — each labelled as a placeholder. Slides per view: 1 below 768 px, 2 from 768 px, 3 from 992 px, with 20 px gaps, drag/swipe enabled, no looping. Previous/next arrow buttons sit above the track; the disabled arrow drops to 40% opacity and stops receiving pointer events. Slide movement speed is 300 ms. Arrow buttons carry a 500 ms transition with a slight overshoot curve on their outline/opacity states (measured on mobile; §8A). The carousel track overflows visibly so the next card peeks in from the right edge on desktop. A "Show all work" button closes the section. Card captions shift subtly on hover with a 300 ms strong ease-out transform transition.

## §8 Belief statement and agency model

A belief block: eyebrow "Our belief", then the statement "AI is just a tool. Until it falls into the right hands." in large grotesque type, followed by two monospace paragraphs arguing that AI has no intuition or taste, has never built a culture or taken a real risk, and becomes something more in the right hands — it comes alive. Above or beside the statement, a wordmark lockup stacks the studio name with the words "Makers / Content / Experiences / Activation" and a small floral placeholder.

The agency-model section ("AI agency model") presents four cards: "AI Creator Network", "AI Production Department", "Scale Up Systems", and "Business Effectiveness", each with a floral image placeholder and a short monospace paragraph. On desktop the card list slides in from the right (starting offset about 10vw, transparent) over 1400 ms with a back-out overshoot ease when the section reaches 40% of the viewport, and each card rises 60 px while fading in over 1200 ms with the same overshoot, staggered by 250 ms. Each card image is revealed through a 7×7 pixel grid: white tiles cover the image, then dissolve in random order, each tile fading over 600 ms with a 10 ms stagger and power2-out ease, triggered when the card reaches 75% of the viewport, once only. On mobile the cards stack, the slide-in does not run, and images are simply visible (the pixel reveal may still run once). Plus-sign ornaments mark the card corners.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the motion exists but no trustworthy duration was observed — do not invent one. Loader and spinner artifacts are excluded from the genuine counts below; the page-load counter and video loading layers are reproduced as design elements but are not counted as genuine motion evidence.

Rendered capture summary: desktop 56 raw events (34 started, 22 canceled), of which 22 started events are genuine after excluding 12 loading-layer transitions; mobile 40 raw events (23 started, 17 canceled), of which 15 started events are genuine after excluding 8 loading-layer transitions. No consent or popup control was clicked in either viewport; the click and gate target lists were empty.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | Custom cursor chip, hover over cursor target | Opacity fade in/out | 200 ms | ease | Rendered, desktop, repeated |
| 2 | Press marquee list, in view | Horizontal translate to −100%, infinite | ≈24187 ms desktop, 25750 ms mobile per loop | linear | Rendered; duration derives from list width at 75 px/s desktop, 40 px/s mobile |
| 3 | Video placeholder layer, playback start | Opacity + visibility crossfade | 300 ms | linear | Rendered, both viewports |
| 4 | Carousel arrow button state change | Opacity / outline transition | 500 ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Rendered, mobile |
| 5 | Hero poster placeholder, first frame playing | Opacity fade out, then removed | 300 ms | power1-out | Script literal |
| 6 | Page-load counter, desktop load | 0% → 100% count | 5000 ms | power2-out | Script literal (loader artifact) |
| 7 | Scroll unlock after intro, desktop | Lock released | at 5000 ms | — | Script literal |
| 8 | Smooth scrolling, desktop | Lerp-based smoothing | lerp 0.15 continuous | — | Script literal |
| 9 | Hero phrase characters, cycle step | Fade in, rise 10 px, blur 10 px → 0, random stagger 30 ms | 800 ms per character | power2-out | Script literal |
| 10 | Hero phrase exit / entry | Slide up fade out / rise from below, 1500 ms hold, 700 ms overlap | 800 ms each | power2-in-out / power2-out | Script literal |
| 11 | Award-logo slot cycle | Blur-and-rise swap, 1500 ms hold, 700 ms overlap | 800 ms each | power2-out / power2-in-out | Script literal |
| 12 | Awards row hover image, desktop | Opacity fade, blur 4 px → 0 (reverse on leave) | 300 ms | power2-out | Script literal |
| 13 | Card image pixel reveal, scroll into view | 7×7 white tiles dissolve, random, 10 ms stagger | 600 ms per tile | power2-out | Script literal |
| 14 | Agency-model list entrance, desktop | Slide from 10vw offset, fade in | 1400 ms | back-out (1.7) | Script literal |
| 15 | Agency-model cards entrance, desktop | Rise 60 px, fade in, 250 ms stagger | 1200 ms | back-out (1.7) | Script literal |
| 16 | Services accordion open/close | Grid-row expansion; plus icon rotates 45° | 600 ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| 17 | Video player interface chrome | Fade + 1em rise when playing/idle | 600 ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| 18 | Video timeline handle | Transform follow | 150 ms | ease-in-out | Measured stylesheet |
| 19 | Button hover background | Scale to 0.95 | not recorded | not recorded | Measured stylesheet (transform only) |
| 20 | Icon button hover track | Background/track slide | 300 ms | cubic-bezier(0.509, 0.188, 0.041, 0.989) | Measured stylesheet |
| 21 | Work caption hover | Transform shift | 300 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |
| 22 | Press row hover | Background colour change | 300 ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet |
| 23 | Carousel slide movement | Horizontal slide | 300 ms | not recorded | Script literal |
| 24 | Navigation settle-in after load, desktop | Link row drops into place | not recorded | not recorded | Measured stylesheet (start state only) |
| 25 | Awards overlay open/close | Panel show/hide | not recorded | not recorded | Observed structure only |

Marquee behaviour detail: the list is duplicated once for a seamless loop, animation pauses when the marquee is off-screen, and the loop duration is computed from list width divided by speed (75 px/s desktop, 40 px/s at or below 768 px), which is why the rendered loop durations above differ by viewport. The underlying keyframe is a simple translate from 0 to −100% on the X axis, linear, infinite.

## §9 Services accordion

Heading "Services". Seven accordion rows, each a grotesque title with a plus icon at the right and a monospace paragraph revealed on open: "Brand Campaigns", "AI Film & Imagery", "Brand & AI Strategy", "Earned Media Activations", "Digital Design & Platforms", "Creator Content & Social Campaigns", and "AI Automation & Innovation". Write one or two invented sentences per service in the same plain register. Opening animates the panel height via grid-template-rows from 0fr to 1fr over 600 ms with the strong ease-out curve in §8A, and the plus icon rotates 45 degrees over the same 600 ms so it reads as a close cross. Only one row needs to be open at a time; rows are buttons with proper expanded state for assistive technology. Hairlines separate rows; the open panel text sits at about 80% opacity.

## §10 Press marquee and contact footer

A press marquee band: a horizontally scrolling row of press-logo placeholder boxes and short headlines, duplicated for a seamless loop, pausing off-screen, moving at the speeds in §8A. Items are separated by generous right padding (about 7em) and vertically centred. Below it, press rows in a six-column grid on a translucent white fill, each row a year, an outlet placeholder name, and a headline; hovering a row shifts its background colour over 300 ms with the strong ease-out curve.

The footer is a contact block on the lilac ground: eyebrow "PR & New business", the grotesque line "Let's make something special.", and the email `hello@lumenpetals.example` as a large monospace link. Beside it, an "Artist fund" note: the studio supports AI creativity everywhere; send a concept and it might be funded, with the same `.example` address. A "scroll to top" control with an up arrow, an "Agency Press" link, the year "2025", the studio name "Lumen Petals & Co", and a "Privacy Statement" link close the page in small monospace type. No social icon row, no newsletter form, no map.

## Responsive

- Desktop (992 px and up): 12-column grid, 2em page padding, fluid root size scaling toward a 1600 px design width. Fixed difference-blend nav with all links, custom cursor chip, page-load counter with five-second scroll lock, awards hover images, agency-model slide-and-rise entrance, three carousel slides per view. Page height is long — roughly thirteen to fourteen viewport heights of stacked sections.
- Tablet (768–991 px): 8-column grid, 1.5em padding, fluid root size toward an 834 px design width. No scroll lock, no counter, no cursor chip, no awards hover image. Two carousel slides per view. Agency-model cards in two columns without the slide-in entrance.
- Mobile (below 768 px, verified at 390×844): single column, 1em padding, fluid root size toward a 400 px design width. Centred wordmark and down-arrow only in the nav. Hero headline scales down but keeps the rotating slot; first-phrase delay lengthens to about 3000 ms. Awards ledger rows stack count above breakdown. One carousel slide per view with swipe. Services accordion full width. Marquee slows to 40 px/s. Both viewports rendered successfully for this specification, so implement both fully; do not ship a desktop-only or mobile-only page.

## What does not exist

- No cookie or consent banner, and no popup of any kind besides the awards overlay in §4.
- No pricing table, no checkout, no account or login, no search.
- No blog index or article cards; "Agency Press" is a single link, not a feed.
- No team grid with headshots; people appear only as invented credit lines.
- No client logo wall beyond the award-logo slot and press marquee placeholders.
- No dark-mode toggle; dark blocks are fixed design sections.
- No form fields anywhere — contact is an email link only.
- No footer sitemap columns; the footer is the contact block in §10 only.

## Build

Build a single static page (semantic HTML, one stylesheet, one script; a small component framework is acceptable if the output stays a single page). Structure the document as: fixed nav, cursor chip, hero, awards ledger, intro with featured work, recognition wall, work carousel, belief, agency model, services accordion, press marquee and rows, contact footer, awards overlay. Use CSS custom properties for the seven palette colours and the fluid type scale. Implement the rotating headline and logo slot with a small timeline helper (character splitting, random stagger, blur filter) or plain script; implement scroll triggers with an intersection observer at the thresholds named above (80% for headline/logo cycles, 75% for pixel reveal, 40% for the agency-model entrance). Smooth scrolling on desktop only, disabled for touch and reduced motion. The carousel needs drag/swipe, arrow buttons with disabled states, and the breakpoints in §7; a hand-rolled track transform is fine. All media are labelled placeholder boxes with aspect ratios preserved (hero flower square, work cards 16:9, card florals square). Keep total script small; no external fonts, no external media, no analytics.

## Verify

- Palette audit: search the built files for hex values; only the seven §1 values appear, and the orange-red is used sparingly.
- Headline cycle: phrases rotate in order with blur-character entry, 1500 ms holds, and no layout shift in the slot.
- Intro: on desktop the counter runs once, scroll unlocks at five seconds or on first interaction, and mobile never locks.
- Cursor chip: appears over video and "Learn more" targets with the right label, fades at 200 ms, hides during playback and on touch.
- Awards: hover image fades/un-blurs at 300 ms on desktop; overlay opens, closes with Escape, and returns focus.
- Carousel: 1/2/3 slides per view at the named breakpoints, arrows disable at the ends, drag works, slide speed 300 ms.
- Agency model: list and cards enter with the overshoot timings on desktop; pixel tiles dissolve once per card and are removed afterwards.
- Accordion: 600 ms expansion, plus rotates 45 degrees, one row open at a time, keyboard operable.
- Marquee: seamless loop, pauses off-screen, slower on mobile, stopped under reduced motion.
- Responsive: check 1440×900, 834 wide, and 390×844; no horizontal scroll except the intentional carousel peek and marquee.
- Hygiene: every email and link uses `.example` or an in-page anchor; no real brand, client, award-body, or person names anywhere; no consent banner or popup beyond the awards overlay.
