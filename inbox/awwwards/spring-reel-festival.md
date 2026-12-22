---
title: Spring Reel Festival
sourceUrl: https://kinopavasaris.lt/
siteType: Music, Film & Entertainment
author: tole
tags: film festival, cinema, carousel, editorial, tickets
---

# Spring Reel Festival

## Role

You are a front-end developer building a faithful, self-contained recreation of a film-festival homepage: a white, editorial, type-led page whose centrepiece is a full-bleed auto-advancing hero carousel of featured films, followed by a partners strip, a streaming-films rail, a news list, a newsletter block, and a large structured footer. Everything below describes the fictional Spring Reel Festival. All brand names, film titles, people, places, dates, and copy in this specification are invented for the recreation; do not substitute any real festival, film, sponsor, or venue.

## Goal

Produce one responsive homepage that feels like a serious European film festival's front door: restrained black-on-white typography, one coral-pink accent, uppercase micro-labels, thin rules instead of cards and shadows, and a cinematic hero that cycles slowly (fifteen seconds per slide) with a thin progress line showing how long the current slide has left. A visitor should be able to grasp, in order: when the festival runs, which films are being pushed right now, who supports it, what can be streamed at home, the latest news, and how to subscribe — then reach tickets, programme, and contact routes from the header and footer.

## Rules

- Single homepage only. Navigation items are inert links to placeholder routes on a `.example` domain (for example `https://springreel.example/programme`); never link to any real site, and never use a real email address — the only address shown is `hello@springreel.example`.
- No cookie banner, consent bar, age gate, pop-up, chat widget, or newsletter modal is replicated, even though festival sites often carry them. The newsletter is an inline footer block only.
- Media are labelled placeholder boxes, never real photography or posters: each box carries a short caption such as "Placeholder — hero still, wide festival audience shot" so a builder knows what imagery belongs there. Do not hotlink stock photos and do not draw fake film posters with invented artwork beyond flat colour and type.
- Colours come only from the measured palette in §1. Do not introduce extra hues for hover states, badges, or category tags; differentiate with weight, rules, and the one accent.
- Type is described by character only. Use a neutral grotesque sans with tight letter-spacing for headings and labels and a plain humanist sans fallback stack for body text; do not load or name any proprietary typeface.
- Motion timings are exactly those in §8A. Where §8A says "not recorded", either leave the interaction unanimated or use an instant state change — never invent a duration.
- Keep corners square. The measured design uses essentially no border-radius on content blocks (0), with circles reserved for small round controls. No drop shadows on cards; separation is by hairline rules and whitespace.
- Accessibility: the carousel must be pausable by keyboard focus and by its prev/next controls, slides must be reachable without waiting for autoplay, focus outlines must remain visible, and text over hero imagery sits on a darkened area of the placeholder so contrast holds.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, no others):

- Ink black `#181818` — primary text, header and footer rules, button outlines, the active hero progress fill on light slides.
- Paper white `#ffffff` — page background, header background, text on dark hero imagery and on the ink footer band.
- Graphite `#474747` — secondary body text, captions, dates, footer link columns at rest.
- Mid grey `#a7a7a7` — tertiary labels, disabled carousel arrows, placeholder-box captions.
- Pale grey `#efefef` — hairline dividers, placeholder-box fills, the inactive track behind progress lines.
- Coral pink `#fa6f7a` — the single brand accent: festival dates in the header, the active nav underline, small "now showing" markers, and the newsletter submit hover.
- Signal green `#5ce16c` — used sparingly, only for a small availability dot beside "tickets on sale" style status text; nowhere else.

Type character: a compact grotesque sans throughout, uppercase with slightly negative letter-spacing (around -0.03em) for nav items, buttons, and section labels; sentence-case for film titles and news headlines, which are set large and tight. Measured sizes cluster at 13–14px for micro-labels, 16–17px for body and buttons, 20px for lead text, 24px for sub-headings, and 36–40px for section headings, with hero film titles scaling well above that on desktop. Line-height is generous for body copy (about 1.4–1.5) and tight for display titles. Buttons are text-plus-arrow, not filled pills: an uppercase 17px medium-weight label with a long right-pointing arrow glyph after it, the arrow area widening on hover (see §8A).

Layout character: a wide container (the hero progress track caps at a very wide measure with generous side padding on desktop, roughly 104px gutters at full width), full-bleed hero, then content sections separated by large vertical padding (on the order of 64–136px) and hairlines. The grid is a simple twelve-column feel with film/news items in two-to-four columns on desktop collapsing to one column on mobile.

## §2 Header and navigation

A white header bar sits at the top, sticky in behaviour: it can slide away and return as a white bar (the measured stylesheet defines a translated-up hidden state for the sticky white header, and header transform transitions were observed in rendered capture — see §8A). Left: the festival wordmark as plain bold uppercase text, "SPRING REEL", with a small coral-pink square or dot as the only logo device, rendered as a labelled placeholder box if a graphic mark is preferred. Centre or right, desktop: primary nav in uppercase 14–17px — Festival, Programme, Tickets, Films Online, Projects, For Business, News, Contacts — plus a language toggle "EN / LT" style pair rendered fictionally as "EN / FR", a search icon button, and a "Sign in" text button. Above or beside the nav, a slim utility line carries the festival dates in coral pink, for example "March 6–18", and quick links "Tickets", "Shop", "For partners". On mobile the nav collapses behind a "Menu" button; opening it reveals a full-height white panel listing the same items stacked large, with social links (text labels only: Facebook, Instagram, TikTok, YouTube, LinkedIn) and the language toggle at the foot of the panel. The mobile menu panel's open/close timing was not recorded; make it appear without invented animation or with an instant toggle. A sign-in form exists in the original structure (email, password, social sign-in buttons, register and forgot-password sub-states) — replicate it only as a static, non-functional panel reachable from "Sign in", with fictional labels and a `.example` form action; it must not actually authenticate anyone.

## §3 Hero carousel

The hero is a full-viewport-width carousel of four featured-film slides, auto-advancing every 15000ms, not pausable on hover (measured autoplay configuration disables hover-pause), with drag/swipe disabled in the measured configuration — navigation is by the progress segments and prev/next arrows only. Each slide: a full-bleed placeholder still (labelled, e.g. "Placeholder — hero still for The Glass Orchard, orchard at dusk"), a small uppercase kicker such as "In cinemas from December 11" or "Festival tickets now on sale", a very large uppercase film title (fictional examples: "The Glass Orchard", "Clubhouse Kids", "A Gift Unwrapped in Spring", "You Will See Everything"), and one arrow-button labelled "More" in white. Slide change is a crossfade: the outgoing slide fades out over 1000ms linear while the incoming slide fades in (fade-in duration not separately recorded; the measured configuration names a fade-in effect paired with the 1000ms fade-out). Along the bottom of the hero, inset by the page gutters, sits a row of thin progress segments, one per slide: each segment is a 2px-high track in translucent white, and the active segment fills left-to-right over exactly 15000ms linear, synchronised with autoplay, restarting on each slide change. Clicking a segment jumps to that slide. Prev/next arrow buttons (chevron glyphs) sit at the hero's lower corners on mobile capture and were the only generic click targets exercised; on desktop they may be omitted in favour of the segments, but keep them on touch layouts. Because autoplay does not pause on hover, provide a visible pause control for accessibility even though it is an addition; label it plainly. Hero text must remain legible over any placeholder tone: place a soft dark gradient or a solid ink panel behind the title block rather than relying on the image.

## §4 Partners strip

Below the hero, a section headed "Partners" in large uppercase type, with sub-labels such as "Main partner", "Partly funded by", and "Media partners" in micro-label style. Partner logos are a row/grid of labelled placeholder boxes ("Placeholder — partner logo, monochrome") in ink on white, evenly spaced, no colour logos. An arrow-button "All partners" closes the section. On smaller screens the logo grid wraps to two columns and the "All partners" button remains visible under the grid. No marquee or auto-scroll: the strip is static; any logo hover effect timing is not recorded, so keep logos static or use an instant opacity change only.

## §5 Films online rail

A section headed "Films Online" (streaming catalogue) with an arrow-button "Full programme". Present a horizontal rail or grid of film entries: each entry is a portrait placeholder poster box with a fictional title, director name (invented), year, and a small status line such as "Available until March 18" with the signal-green dot when tickets/streaming are on sale. Entries are separated by hairlines, not cards. If implemented as a carousel rail, prev/next arrows flank it and a thin progress track under the rail shows position (the measured design has a 2px track with an ink fill whose width reflects progress); rail slide timing is not recorded, so move the rail instantly or by native scroll-snap without invented easing. Category or city filter dropdowns exist in the wider site structure (selects for city, cinema, time); on the homepage keep at most one simple select labelled "City" with fictional options, non-functional beyond changing its own value.

## §6 News list

A "News" section with an arrow-button "All news". Three news items in a row on desktop, stacked on mobile. Each item: a wide placeholder image box, a micro-label row with category and date (fictional, e.g. "Films · December 16"), a headline in 20–24px grotesque (invented, e.g. "Before the holidays, cinemas welcome one of the year's most open-hearted dramas"), and the whole item is a link to a `.example` article route. Dates and categories sit in graphite; headlines in ink; hover may shift headline colour to coral pink — colour transitions of 200ms ease-in-out were observed on links generally (see §8A), so that hover may use 200ms ease-in-out. No excerpt paragraphs on the homepage list; headline and date only, matching the measured sparse list.

## §7 Newsletter and footer

A newsletter block inside a 1px ink border with generous internal padding (about 48px): left, a heading such as "Festival news lands in your inbox first" with one line of graphite supporting text about privacy; right, an email input and an arrow submit button. The form is decorative: submitting shows an inline fictional confirmation line ("Thank you for subscribing") without any network call; validation message timing is not recorded. Below, the footer: large vertical padding (about 64px), columns of uppercase links grouped as Festival (About, Films, Programme, Tickets, More), Distribution (fictional country names are fine as plain text links to `.example` routes), and Organisation (Contacts, Privacy policy, Code of conduct, Support us), plus a "Follow us" row of text social links and a contact line `hello@springreel.example`. The footer bottom row carries a fictional copyright line, "© 2026 Spring Reel Festival". Footer link hover uses the same 200ms ease-in-out colour transition as other links. A back-to-top control is not part of the measured homepage; do not add one.

## §8A Motion Table

Evidence basis, stated honestly: rendered animation capture succeeded on the mobile viewport (390×844) and recorded genuine motion; the desktop capture (1440×900) timed out on page load and recorded zero events, so desktop-specific motion below rests on measured stylesheet and script values, not on desktop rendered capture. No consent, spinner, or preloader animations are included in the counts or rows below; none were observed among the genuine events, and no consent control was clicked during capture. The dominant rendered event type was a 200ms ease-in-out outline-width transition firing across many links and controls during hover/focus traversal; it is listed once as a global micro-transition rather than per element.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Autoplay timer | Hero carousel slide | Advance to next slide every 15000ms; hover does not pause | 15000ms interval | n/a | Script literal + rendered progress |
| Slide change | Outgoing hero slide | Fade out | 1000ms | linear | Rendered capture (5 starts) |
| Slide change | Incoming hero slide | Fade in | not recorded | not recorded | Named in script config only |
| Slide becomes active | Active progress segment fill | Width 0% → 100% | 15000ms | linear | Rendered capture (3 starts) + stylesheet keyframes |
| Hover | Arrow-button label | Right padding grows (36px → 50px), arrow widens (24px → 38px) | 200ms | ease-in-out | Rendered capture + stylesheet |
| Hover / focus | Links and controls generally | Colour, opacity, background, filter, transform micro-transitions | 200ms | ease-in-out | Rendered capture (multiple) |
| Hover / focus | Assorted elements | Outline-width micro-transition | 200ms (also 400ms and 600ms variants observed) | ease-in-out | Rendered capture (dominant event) |
| Scroll | Sticky white header | Transform slide up/down between hidden and shown states | 200ms | ease-in-out | Rendered capture (header transform) + stylesheet |
| Click | Hero prev / next chevrons | Go to previous / next slide with the same crossfade | 1000ms fade-out | linear | Click targets exercised in capture |
| Click | Progress segment | Jump to that slide; progress fill restarts | 15000ms fill | linear | Stylesheet + script config |
| Open / close | Mobile menu panel | Panel appears / disappears | not recorded | not recorded | Structure only |
| Open / close | Sign-in panel and its sub-states | Panel and form states swap | not recorded | not recorded | Structure only |
| Submit | Newsletter form | Inline confirmation replaces form text | not recorded | not recorded | Structure only |
| Scroll into view | Section headings, news items, partner logos | No entrance animation specified | not recorded | not recorded | None observed |
| Hover | Partner logos, news images | No zoom or lift specified | not recorded | not recorded | None observed |

General transition character from the measured stylesheet: 200ms ease-in-out is the house micro-transition (the most common value by far), with 400ms and 600ms ease-in-out used for larger state changes, and 250ms/500ms ease-out appearing in form-control styling. If a builder needs a duration for a state change not listed above, the honest choice is an instant change; do not borrow 200ms for unlisted effects and present it as measured.

## Responsive

Measured breakpoints in the homepage stylesheet cluster at 767px (mobile), 990–1023px (small tablet / large-phone landscape), 1279–1280px (small desktop), and 1439px and above (wide desktop), with additional fine-tuning queries at larger widths. Behaviour to implement: at desktop widths the header shows full nav, hero title is at display size, progress segments inset by wide gutters, news is three columns, partners form a wide row. At tablet widths (inferred from breakpoints, not directly captured — tablet rendering was not observed) nav items compress or drop to the menu button, news goes to two columns, and hero gutters narrow. At mobile widths (390px, directly captured) the header shows wordmark, language toggle, and Menu button; hero title scales down but stays uppercase and large; progress segments span nearly the full width with small side insets; prev/next chevrons are present; partners wrap two-up; news stacks in one column; the newsletter block stacks heading above form; footer columns stack. Desktop rendered capture failed (load timeout, zero events), so desktop motion claims rest on stylesheet/script measurement plus mobile rendered evidence; mobile layout and motion are the directly observed baseline. Touch drag on the hero is disabled in the measured configuration; keep segment and chevron navigation as the touch path, and ensure tap targets are at least 40px tall even though the progress track itself is 2px.

## What does not exist

- No cookie/consent banner, privacy pop-up, or age verification in the recreation.
- No real festival name, film titles, director or actor names, sponsor logos, venue names, or photography; everything is fictional or a labelled placeholder.
- No ticket purchase flow, seat map, cart, checkout, or prices; "Tickets" is a nav link to a `.example` route only.
- No working accounts: sign-in/register/forgot-password panels are static mock states with no authentication, no social login, and no stored data.
- No search results page; the search button may open a simple input overlay with no backend, or be inert.
- No video player, trailer embed, or streaming playback; "Films Online" entries are catalogue listings only.
- No comments, ratings, reviews, or social feed embeds.
- No dark mode toggle, language versions beyond the decorative EN/FR toggle, or personalisation.
- No entrance/scroll-reveal animation system; sections are present on load.
- No back-to-top button, sticky buy bar, or floating action button.

## Build

Build as a single static page (semantic HTML, one stylesheet, small vanilla script) with no framework requirement. Structure: header with utility line and nav, mobile menu panel, sign-in panel (hidden by default), main containing hero carousel section, partners section, films-online section, news section, newsletter block, then footer. The carousel script needs only: an index, a 15000ms timer that advances and restarts the active progress fill (CSS animation of width 0→100% over 15000ms linear, restarted by re-adding a class), crossfade classes for outgoing/incoming slides (1000ms linear fade-out), segment click and chevron click handlers that reset the timer, and a pause toggle for accessibility that also pauses the progress animation. Respect `prefers-reduced-motion` by disabling autoplay and crossfades (the measured stylesheet includes a reduced-motion query). Placeholder boxes: pale grey fill, 1px hairline border in pale grey or graphite at low emphasis, centred caption in 13px mid grey naming the intended imagery. Keep all interactive elements keyboard-focusable with a visible focus outline; the outline micro-transition (200ms ease-in-out) may be applied to match the measured feel. Forms use `action="https://springreel.example/subscribe"` style placeholder targets and are intercepted to show inline fictional confirmations. Do not load external fonts, icon fonts, analytics, or third-party embeds; arrows and chevrons are inline SVG or text glyphs drawn in ink/white.

## Verify

- Header block present with fictional title, exact source URL, canonical site type, author, and at most five plain tags.
- Only the seven palette colours appear anywhere in the build; search the stylesheet for hex values and confirm the set matches §1 exactly.
- Hero advances every 15000ms, progress fill matches that duration, crossfade fade-out is 1000ms linear, hover does not pause autoplay, pause control works, segments and chevrons navigate and reset the timer.
- Arrow-buttons widen on hover over 200ms ease-in-out; link colour hovers are 200ms ease-in-out; no other invented animation durations exist in the code.
- At 390px width: menu button opens the panel, hero chevrons work, news stacks, newsletter stacks, footer stacks, no horizontal scroll.
- At desktop width: full nav visible, three-column news, wide hero gutters, partners in a row.
- No real brand, film, person, sponsor, or venue names; no real email addresses; every link is a `.example` route or in-page anchor; every image is a labelled placeholder box.
- No cookie banner, modal newsletter, chat widget, or back-to-top control present.
- Keyboard-only pass: nav, carousel controls, segments, forms, and footer links all reachable with visible focus; reduced-motion setting stops autoplay.
