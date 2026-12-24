---
title: Plusally Creative Studio
sourceUrl: https://www.playmaker.studio/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, dark, motion, branding
---

# Plusally Creative Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page
creative-studio homepage as a faithful, self-contained replica. Treat this
document as the complete brief. The fictional studio is called Plusally. Every
name, project, address, person, and line of copy below is invented for the
replica and should be used exactly as written. Build one long, dark, editorial
scrolling page whose personality comes from three things: very large quiet
typography on a near-black navy field, a set of three huge soft circular forms
that drift behind the whole page and briefly become plus signs as the visitor
scrolls, and restrained, slow, expo-like reveals. Nothing on the page should
feel like a template, a dashboard, or a sales funnel. It should feel like a
small confident studio that lets the work and the whitespace do the talking.

## Goal

Produce a homepage that introduces Plusally as a branding, creative-direction,
and web-design studio, shows five selected projects, lists nine services in a
numbered index, mentions a shared community space, and ends with a large
contact footer. The visitor journey is: a brief percentage loader, a typographic
hero, a fast-cycling image reel, a manifesto statement, selected work, a client
logo marquee, the services index, a shared-space feature, and the footer. The
page must work as a single scroll with a full-screen menu overlay, a custom
cursor treatment on fine-pointer devices, scroll-linked background forms, and
hover states on every link and card. No checkout, no form, no account, and no
search exist on this page.

## Rules

- Use only the fictional copy, names, and contact details in this document.
  The contact email is hello@plusally.example and every placeholder link points
  to a fragment on the same page or to a `.example` address.
- Media is represented by clearly labelled placeholder boxes, for example
  `[Placeholder: project film — harbour festival identity]`. Never hotlink or
  invent a real photograph, logo, or film still.
- Colours are limited to the measured palette in §1. Do not introduce extra
  brand colours; the only saturated accent is the measured signal yellow.
- Type is described by character, not by proprietary name: a neutral grotesque
  sans for everything, with a mono face reserved for tiny labels if needed.
- Do not build any cookie, consent, privacy, newsletter, chat, or marketing
  popup. None of those belong in the replica.
- Motion timings must follow §8A exactly. Where a timing is marked
  "not recorded", choose a quiet default and do not present it as measured.
- Respect reduced-motion preferences: stop the reel cycling, the marquee, the
  idle drift, and the scroll morph, and show final states immediately.
- Keep the page usable with a keyboard: the menu button, menu links, cards, and
  footer links are real focusable elements with a visible focus ring in the
  signal yellow.

# Replica Specification

## §1 Palette and type

Measured palette, six values, used for everything:

- Page navy `#0e151d` — the dominant background of the whole page, the loader,
  the menu overlay, and the footer. The page is dark from top to bottom; there
  is no light section.
- White `#fff` — primary text, hairlines at low opacity, logo placeholders,
  and the filled state of outline buttons.
- Signal yellow `#ffff1f` — the single accent. Use it sparingly: the plus mark
  in the logo, small index numbers on hover, the focus ring, a thin progress
  detail in the loader, and tiny highlights. Never use it as a section
  background.
- Lifted navy `#101821` — the base fill of the three background orbs, so they
  read as a barely lighter tone against the page navy, with a soft radial rim
  light toward the lower left and a fine grain over the surface.
- Panel navy `#151d27` — slightly raised surfaces such as the menu panel edge
  and card media wells before their placeholder content loads.
- Muted grey `#8a9099` — secondary text: captions, addresses, legal lines, and
  inactive index numbers.

Hairlines are white at roughly 12–20 percent opacity. Client logos sit at about
30 percent opacity until hovered. Placeholder media wells may use a slightly
varied navy gradient, but must stay inside the palette above.

Typography: one neutral grotesque sans with tight tracking (about -0.01em) for
headings and body alike. Headings are medium weight, never bold-black, with
line-height near 1.05–1.2. Body copy is 0.9375rem to 1.125rem at line-height
1.4–1.5. Small labels, the "EST — 2019" line, index numbers, and footer meta
are 0.625rem to 0.875rem, sometimes uppercase with slight positive tracking.
Display sizes step through roughly 1.75rem, 2.25rem, 2.75rem, and 3.5rem, with
the hero and footer contact lines scaling fluidly with viewport width. The
overall impression is Swiss-editorial: left-aligned, ragged right, generous
margins, and numbers treated as graphic elements.

Layout constants measured from the page: side gutter about 9.0625vw on desktop,
navigation gutter about 3.8125vw, and vertical section padding about 7.5rem.
At tablet widths the gutter tightens to 5vw with 6rem section padding; on small
phones the gutter is 1.25rem and section padding is 5rem. Corners are almost
square everywhere; pills (100px radius) appear only on outline buttons and the
custom cursor ring, and circles only on the orbs, the logo mark, and hover
discs inside buttons.

## §2 Loader

On first load a full-screen page-navy sheet covers everything. Centred low-left
or centre-frame sits a large percentage counter that starts at "000" with a
separate "%" sign, counting up to 100 as assets settle, above the line
"Branding, Creative Direction and Web Design Studio" and a small
"EST — 2019" label. The counter is tabular so its width never jumps. When the
count completes, the sheet fades and lifts away to reveal the hero already in
place; the exact loader duration is not recorded, so keep the whole sequence
under roughly two seconds and never block scrolling longer than that. The
loader must not reappear on in-page navigation. With reduced motion, skip the
count and show the hero immediately.

## §3 Navigation and full-screen menu

A fixed top bar spans the width inside the navigation gutter. Left: the Plusally
wordmark with a small plus sign formed from three overlapping circles, the plus
picked out in signal yellow. Centre, on wide screens only: two short columns of
quiet text — the studio descriptor "Branding, Creative Direction and Web Design
Studio" and contact details "hello@plusally.example" over a fictional phone
number. Right: a menu button made of three thin horizontal lines. The bar itself
is transparent; text is white and stays legible over every section.

Activating the menu button opens a full-screen navy overlay. The three lines
animate into a close glyph. Inside the overlay, five oversized numbered links
stack vertically — "01 Home", "02 About", "03 Work", "04 Studio", "05 Contact" —
each number small and muted, each word very large. Beneath or beside them sit
the contact block (email, phone, fictional studio address "14 Lantern Yard,
Unit 3, Northport"), social links labelled "Instagram", "LinkedIn", and
"Spotify" pointing to `.example` addresses, and a slow logo marquee along the
bottom edge of the overlay. Hovering a menu link slides an arrow "→" in from
the left and shifts the word slightly right. Pressing Escape or the close glyph
closes the overlay and returns focus to the menu button. Menu open and close
timings are listed in §8A; the overlay background itself cross-fades rather
than sliding.

## §4 Hero

The hero occupies the first viewport. A small "EST — 2019" label sits near the
top, and a vertical social rail runs down one edge with the rotated labels
"Insta.", "LinkedIn.", and "Spotify." plus the studio handle
"plusally.example". The headline is set in three stacked lines at display size:
"Branding, Creative Direction" / "and Web Design Studio", with a short
supporting line "Plusally — your creative partners in Northport." A thin scroll
indicator arrow near the bottom bobs gently (see §8A) to invite scrolling.
Behind the text, the three background orbs begin their diagonal arrangement:
three huge circles overlapping down a 45-degree diagonal on the left side of
the frame, each roughly 21vw across on desktop and up to 46vw on small screens,
filled with lifted navy, grain, and a soft lower-left rim light. They sit
behind all content, ignore pointer events, and fade in to half opacity shortly
after load. Hero text reveals line by line with a soft blur-and-rise settle;
on desktop the entering letters briefly split into red and blue fringes before
resolving to crisp white, while on mobile the same reveal is a plain fade.

## §5 Image reel

Directly under the hero, a full-bleed 16:9 reel cycles through nineteen still
frames of studio work. Each frame is a labelled placeholder box, for example
`[Placeholder: reel frame 01 — poster wall]`, `[Placeholder: reel frame 02 —
packaging shelf]`, and so on through frame 19. The reel advances one frame
every 500ms with a hard cut — no cross-fade — giving a stop-motion flicker.
It only plays while at least a quarter of it is on screen, pauses when scrolled
away, and holds the current frame rather than skipping if the next frame is not
ready. The reel is decorative: it carries no caption, no controls, and is hidden
from assistive technology. Under reduced motion it shows the first frame only.

## §6 Manifesto statement

A wide statement section follows, set at large size across most of the gutter
width: "We exist to work alongside our clients and our neighbourhood. Through
branding, creative direction and web design, we help people understand their
challenges, shape their ideas and move forward." The words reveal progressively
as the section scrolls through the viewport — a scrubbed effect in which words
start dim and blurred with a faint colour fringe and settle to full white, so
reading pace is tied to scroll pace. Under the statement sits an outline pill
button "About us →". The button has a white hairline border; on hover a white
disc grows from inside it, the text turns navy, and the arrow nudges right.

## §7 Selected work

Five project cards in an asymmetric editorial grid: alternating widths, some
full-row, some paired, with generous vertical gaps and no card chrome — the
media well itself is the card. Three cards carry looping muted films, two carry
stills; every well is a labelled placeholder, for example
`[Placeholder: project film — Lantern Festival identity]`. Each card shows a
large project title and a one-line description beneath the media, with an arrow
"→" at the right edge:

1. "Lantern Festival" — "Asking how, why and what if, on the banks of the river."
2. "Northbeam" — "Positioning three much-loved internet brands."
3. "Safehands" — "Reimagining workplace accreditation for real people."
4. "Harbour & Co" — "Moving business owners forward with purpose."
5. "Fjordline" — "Finding the right people to make tomorrow better."

Media wells use a 16:9 or taller portrait ratio depending on the row, with
square corners. On hover, the media scales very slightly inside its well, the
title arrow slides, and a small circular "View" cursor label follows the
pointer over the card on fine-pointer devices. Cards reveal on scroll with a
rise-and-fade. After the grid, an outline pill button reads "View more work →".

## §8 Client logo marquee

A single-row marquee of eight client logo placeholders, each a labelled box such
as `[Placeholder: client logo 1]`, set in white at about 30 percent opacity.
The set is repeated enough to span the screen and then doubled so the loop is
seamless, travelling left at a constant speed over a 40-second linear cycle.
Hovering the marquee eases it to a stop; leaving resumes it. The marquee has a
small section label "Clients" for assistive technology and is otherwise silent.

## §9 Services index

A heading "Our services" introduces a numbered index of nine rows separated by
hairline dividers. Each row shows the service name at large size on the left, a
muted two-digit number and a "/" separator on the right:

01 Brand Strategy / 02 Brand Identity / 03 Employer Branding /
04 Event Branding / 05 Creative Direction / 06 Campaigns & Content /
07 Video & Animation / 08 UX Design / 09 Web Design & Development.

Rows reveal in sequence as the index scrolls into view, each row's text and
divider fading with a slight stagger. On hover, the row's number turns signal
yellow, the name shifts a few pixels right, and the divider brightens. The rows
are not links; they are an index, not a menu. An outline pill button below
reads "Find out more →".

## §10 Shared space feature

A two-part feature for the studio's shared community space. One side is a large
placeholder image well, `[Placeholder: shared studio space — long table and
plants]`, possibly with two smaller wells stacked beside it. The other side
carries a small label "Half & Hall", a heading "Turning our studio into a space
we can share with the community", a short paragraph of invented copy about
evening talks, desk days, and neighbourhood groups using the room, and an
outline pill button "Find out more →". The image well reveals with the same
rise-and-fade as the work cards.

## §11 Footer

The footer is the largest typographic moment after the hero. A label "Contact
us" precedes the email address "hello@plusally.example" set at display size as
a mail link, with the fictional phone number beneath it. Columns below carry:
page links "About", "Work", "Studio", "Contact"; social links "Instagram",
"LinkedIn", "Spotify" to `.example` addresses; and the fictional address
"14 Lantern Yard, Unit 3, Northport". A second slow marquee of the eight client
logo placeholders runs near the bottom at low opacity. The legal line reads
"Company registered in England & Wales number 00000000" and
"© 2019 – 2026 Plusally Creative Studio LLP", in muted grey at small size,
followed by quiet text links "Privacy" and "Cookies" that point to fragments —
these are plain footer links only; no banner or settings dialog is built. By
the time the footer arrives, the three background orbs have travelled across
the page and re-formed their opening diagonal arrangement at the bottom right.

## §12 Background orbs and custom cursor

The three orbs are fixed behind the content for the entire page. One scrubbed
timeline, tied to overall page scroll with a smoothing factor of 1.2, moves
them along three lanes: the first runs along the top edge and down the right
side, the second crosses out to the right and back underneath it — the single
crossover — and the third keeps to the bottom, before all three re-form the
opening diagonal at the bottom right. Mid-scroll, staggered by orb, each circle
morphs into a plus sign, turns a half-turn while morphing back into a circle,
the rim light handing over to a straight linear light during the plus phase.
Between scrolls the orbs idle-drift a few pixels on slow yoyo loops so they
never sit dead still. On fine-pointer devices a custom cursor replaces the
default over interactive areas: a small dot with a trailing ring that expands
over cards to show the word "View", and shrinks over plain links. Touch devices
never see the custom cursor.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then
script literals. Anything not observed is "not recorded" and must not be
invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Background orb layer, on load | Fade to 0.5 opacity after a 400ms delay | 1600ms | power2.out | Script literal |
| Orbs, page scroll | Three lanes across the page, scrub smoothing 1.2, positions tied to scroll fraction | scroll-linked | sine.inOut per leg | Script literal |
| Orb shape, mid-scroll | Circle morphs to plus sign, staggered 0.04 of page scroll per orb | 0.2 of page scroll | sine.inOut | Script literal |
| Orb shape, later scroll | Plus morphs back to circle | 0.2 of page scroll | sine.inOut | Script literal |
| Orb rotation, mid-scroll | Half-turn (180 degrees) during the morph | 0.54 of page scroll | sine.inOut | Script literal |
| Orb idle drift | Small x/y yoyo drift, per-orb periods 9000ms, 11500ms, 14000ms | 9000–14000ms | sine.inOut | Script literal |
| Orb idle breathing | Scale to 1.04 yoyo, periods 7000ms, 8700ms, 10400ms, delays 0/1000/2000ms | 7000–10400ms | sine.inOut | Script literal |
| Image reel, in view | Hard-cut frame advance, 19 frames, fade 0ms | 500ms per frame | none (cut) | Measured attribute |
| Work card media, reveal/hover | Transform settle inside the well | 1100ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Custom cursor ring | Transform following the pointer | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Custom cursor dot | Opacity/transform follow | 200ms | ease | Rendered capture |
| Services rows, scroll reveal | Opacity fade per row and divider, staggered | 400ms | ease | Rendered capture |
| Outline buttons, hover | Background, border, and text colour swap | 300–350ms | ease | Rendered capture + stylesheet |
| Menu button lines | Transform into close glyph | 350ms | cubic-bezier(0.16, 1, 0.3, 1) | Stylesheet |
| Generic links, hover | Colour and background change | 300ms | ease | Rendered capture |
| Logo marquee | Seamless leftward loop, eases to stop on hover | 40000ms | linear | Stylesheet |
| Scroll indicator arrow | Gentle vertical bob, infinite | 2200ms | cubic-bezier(0.65, 0, 0.35, 1) | Stylesheet |
| Hero and statement text reveal | Blur, colour-fringe split, and rise settling to white; mobile is fade only | 600–1100ms range observed across reveals | power2.out / expo.out | Script literals |
| Manifesto statement, scroll | Word-by-word scrubbed settle, scrub smoothing 0.6–0.8 | scroll-linked | none (scrub) | Script literal |
| Reveal stagger, grouped items | Per-item offset 40–100ms | 40–100ms | power2.out | Script literals |
| Loader percentage count | Count 000 to 100, then sheet fades | not recorded | not recorded | — |
| Menu overlay open/close | Background cross-fade, links stagger in | not recorded | not recorded | — |
| Page transition sheet | Navy sheet fades in and out between pages | not recorded | not recorded | — |

## Responsive

Breakpoints measured in the stylesheet are 991px, 767px, and 479px. Above
991px the full desktop composition applies: 9.0625vw gutters, centre nav text
columns, vertical social rail, asymmetric work grid, and orbs at about 21vw.
Between 768px and 991px gutters tighten to 5vw, section padding drops to 6rem,
and the work grid simplifies toward one card per row. At 767px and below the
centre nav columns and social rail disappear, leaving wordmark and menu button;
gutters become 1.25rem, section padding 5rem, display type steps down, the
services rows keep name-left number-right but at smaller sizes, and the orbs
grow to about 46vw so the diagonal still reads. The hero text reveal drops the
blur and colour fringe on small screens and becomes a plain fade, and the
custom cursor is disabled for coarse pointers. The reel stays 16:9 full-bleed
at every width. Both desktop (1440×900) and mobile (390×844) renderings were
captured successfully with no timeout, so these behaviours are observed rather
than assumed; intermediate widths between the breakpoints were not separately
verified.

## What does not exist

- No cookie or consent banner, settings dialog, or privacy popup of any kind.
- No newsletter signup, chat widget, marketing popup, or exit-intent overlay.
- No pricing table, checkout, cart, account, login, or search.
- No blog index, article pages, team grid, testimonial carousel, or FAQ.
- No light-mode section; the page is navy from loader to footer.
- No real photography, real client logos, or real project films — placeholders
  only, as specified.
- No contact form; contact is the email link and phone number in the footer.

## Build

Build as a single self-contained page with semantic landmarks: header for the
fixed nav, main containing hero, reel, statement, work, marquee, services, and
shared-space sections in that order, and footer last. The menu overlay is a
separate full-screen layer toggled by the menu button, with focus trapped while
open. Implement the orbs as three fixed, pointer-transparent, aria-hidden
elements behind the content, driven by one scroll-scrubbed timeline; a
scroll-driven animation or a small script both work, but the morph between
circle and plus must interpolate smoothly rather than swapping shapes. The reel
is a stack of nineteen placeholder frames advanced on a 500ms interval gated by
an intersection observer at 25 percent visibility. The marquee duplicates its
logo set once for a seamless -50 percent loop and pauses on hover. Reveals use
an intersection observer with the durations in §8A; the statement scrub maps
scroll progress to per-word opacity and blur. All placeholder media are boxes
with visible labels and the correct aspect ratios, so layout never shifts when
real assets would load. Keep total custom script modest and dependency-light;
no framework is required.

## Verify

- Loader shows "000%" counting up, then reveals the hero once, and never blocks
  scrolling afterwards.
- Menu button opens the overlay with five numbered links; Escape and the close
  glyph dismiss it and restore focus.
- Hero, reel, statement, five work cards, marquee, nine service rows, shared
  space, and footer all appear in order on one navy page.
- Reel advances every 500ms only while visible, hard cuts, and freezes under
  reduced motion.
- Orbs start as a left diagonal, travel with scroll, become plus signs
  mid-page, and re-form at the bottom right; idle drift continues between
  scrolls.
- Services rows reveal staggered at 400ms; work media settles at 1100ms with
  the specified cubic-bezier; marquee loops in 40 seconds and pauses on hover.
- Palette contains only the six measured values; yellow appears only as a small
  accent.
- At 390px wide there is no horizontal scroll, no custom cursor, and no centre
  nav text; at 1440px the full composition holds.
- Keyboard-only pass reaches every link and button with a visible yellow focus
  ring, and no banner, popup, or dialog interrupts the page.
