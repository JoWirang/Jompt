---
title: Habita — Immersive Design Fair
sourceUrl: https://www.dada-montreal.ca/
siteType: Landing Page
author: tole
tags: event, design fair, immersive, schedule, exhibition
---

# Habita — Immersive Design Fair

## Role

You are a senior front-end designer and developer building a single, long, editorial event landing page for a fictional two-day immersive design fair. You care about oversized typography, dense programme listings, playful colour accents on a stark black-and-white ground, and scroll-triggered reveals that feel choreographed rather than decorative. You build the page exactly as specified below, with fictional content throughout, and you do not invent extra sections, prices, or motion values.

## Goal

Recreate the structure, rhythm, and motion character of a two-day design-event homepage: a fixed top navigation, a huge hero announcing the fair and its return date, a manifesto-style introduction set in a former industrial building, a full two-day programme of talks, workshops, and activities, a creative-pairings showcase, long rosters of makers and partners, a newsletter block, a volunteer call, and a compact footer. The page should read like a printed festival programme that happens to scroll — mostly black text on white, interrupted by full-bleed image placeholders and small, saturated colour markers that code each programme category.

## Rules

- All names, brands, people, places, dates, and copy are fictional and supplied in this specification. Do not substitute real organisations or real event details.
- Use only the measured colours listed in §1. Do not introduce additional hues, gradients, or shadows beyond what is described.
- Describe type by character only; do not load or name proprietary typefaces. Use a classic serif for display lines, a neutral grotesque sans for programme data, and a clean humanist sans for small interface text.
- Every photograph or logo is a labelled placeholder box with a short caption describing the intended image. No external image URLs.
- Links use `.example` addresses only, for example `https://tickets.habita.example/` and `hello@habita.example`.
- Motion must follow §8A exactly. Where a value is marked "not recorded", use a plain instant state change rather than inventing a duration.
- Never add a cookie banner, consent dialog, marketing popup, chat widget, or newsletter modal. The newsletter is an inline section only.
- Keep the page a single scrolling document with in-page anchors for Home, Schedule, Partners, and Tickets.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Ink black `#000000` — primary text, rules, and the hero wordmark.
- Paper white `#ffffff` — page ground and reversed text on black blocks.
- Soft charcoal `#2b2b2b` — secondary text, captions, and hairline dividers.
- Signal blue `#0099ff` — the dominant accent: links, category markers, and hover states.
- Leaf green `#3db600` — workshop and activity markers.
- Coral red `#fb4947` — talk and performance markers.
- Violet `#8458f2` — pairing and partner markers.

The ground is overwhelmingly white with black type; colour appears in small doses — dots, tags, underlines, and the occasional full-bleed block — never as large pastel washes. A few further saturated accents exist in the reference imagery, but they are described in words only (magenta, acid yellow) and must not be added as extra swatches.

Typography has three voices. Display lines use a classic old-style serif with tight leading, set very large and often italicised for a single emphasised word. Programme data — times, rooms, names — uses a neutral grotesque sans in regular weight, left-aligned in strict columns. Interface text (navigation, buttons, captions) uses a clean humanist sans at small sizes, roughly 12–18px, with generous letter spacing on uppercase labels. Headlines scale fluidly with viewport width; body copy stays near 16–18px. Uppercase micro-labels ("Principal partner", "Registration required") sit above the content they describe, in charcoal, never bold.

Layout is a wide editorial grid with narrow outer margins. Sections are separated by hairline rules rather than cards or shadows. Corners are square or barely rounded; nothing floats. Image placeholders span the full content width or sit in two- and three-column rows with captions beneath.

## §2 Fixed navigation

A slim fixed bar pinned to the top of the viewport, white with a hairline bottom rule, present from the first pixel of scroll. Left: the wordmark "HABITA" in black serif capitals, linking to the top of the page. Right: four text links — Home, Schedule, Partners, Tickets — in small humanist sans, black, with the Tickets link styled as the single emphasised action (signal-blue text or a black pill with white text). The bar does not shrink, hide, or change background on scroll; its only motion is the link colour transition recorded in §8A. On mobile the links compress into a tighter row; no hamburger menu is specified, because none was verified — keep all four links visible at reduced size.

## §3 Hero

The hero fills the first viewport. At the top, a small uppercase label reads "Principal partner" above a labelled placeholder box for a partner logo. The centre is dominated by the fair name set in enormous black serif capitals, spanning nearly the full width, with the year beside it. Directly beneath, a bold line announces "Back in 2027" in large sans, followed by the fictional venue address in two short lines: "1280 Canal Street West" and "Northbridge, Canada". A short paragraph in serif explains that a landmark former factory becomes, for two days, a ground for installations, encounters, and immersive experiences. A full-bleed placeholder image of the factory interior with a large sculptural installation anchors the bottom of the hero. On load, hero elements rise and fade in a staggered sequence (see §8A); a small rotating geometric mark near the wordmark turns in stepped quarter-turns during the intro.

## §4 Manifesto introduction

Below the hero, a question-style heading asks "What is Habita?" followed by the answer in very large serif: "An experience to inhabit. A place to feel, imagine, and share." A second display line, "Let us provoke a change.", introduces a paragraph explaining that the fair gathers designers, makers, architects, and brands around immersive installations conceived as experiences to live through. A portrait placeholder with the caption "Spokesperson — Mara Ellison" sits to one side. A closing paragraph in serif describes the event as a collective breath, a suspended moment where creative minds and engaged voices meet. Four oversized verbs — Feel, Imagine, Share, Inhabit — appear later in the page as a typographic interlude, each on its own line in huge serif, alternating black and one accent colour, revealing one after another on scroll.

## §5 Two-day programme

The schedule is the densest part of the page and must feel like a printed timetable. A large heading gives the day and date — "Thursday, 1 October 2026" — with the fair name repeated as a running label. Entries are grouped under category headings, each with a colour-coded marker: Immersive Route (blue), Talks (coral red), Workshops (green), Activities (violet). Each entry is a row with strict columns: time range in grotesque sans (for example "12:00 – 19:00"), title in serif or medium sans, room or location in charcoal ("Atrium", "Hall A300"), and a one- or two-line description naming fictional presenters. Representative fictional entries include: a design-dialogue talk "Is the kitchen still a kitchen?" presented by a fictional appliance brand with two studios and a chef moderator; a creative-lab bouquet workshop led by a fictional florist, flagged with an asterisk and the note "Registration required"; walk-in flash tattoos from 12:00 to 17:00; a twenty-minute skateboard performance on a concrete sculpture at 13:00 and 14:00; a musical listening session; an aperitivo hour with a rosé spritz offered at a booth; a sweet break offered by a fictional paint brand; and an early-evening gathering, "5 to 7, presented by Studio Northwind × Atelier Forma", held inside an installation. The second day, "Friday, 2 October 2026", runs 09:00–17:00 and repeats the same column structure with its own talks (a bilingual panel on taste, a session on self-marketing beyond the portfolio), a live artwork created in public, and the same early-evening gathering to close. Rows are separated by hairlines; hovering a row shifts its title colour toward signal blue. No filtering, tabs, or accordions — the whole programme is visible in one continuous scroll, and both days are fully expanded at all widths.

## §6 Creative pairings

A section headed "Creative Pairings" explains, in one paragraph, that emerging practices and established studios are matched to produce immersive installations and first-time collaborations. One pairing is featured in depth: to mark forty years of a fictional fittings brand, a fictional studio draws on the brand archive to imagine an installation tracing its evolution, illustrated with a wide placeholder image. Below, a long two-column list pairs makers with studios in the format "Brand / Studio" — roughly twenty fictional pairings, each a single line in grotesque sans with a violet marker, for example "Northwind Kitchens / Atelier Forma", "Lumen Works / June Park", "Concrete & Co / Studio Bricolage", "Paperplane Lighting / Theo Marchand". The list is typographic, not card-based; no logos, no thumbnails in the list itself.

## §7 Rosters of makers and partners

Two roster sections present names as dense typographic columns. "Makers, Manufacturers and Retailers" groups fictional names under role labels — Makers, Retailers, Woven Collection — with perhaps forty names in three columns of small sans text. A second, larger partner roster groups names under headings such as Suppliers, Lodging, Conference Partner, Food Partner, Creators, Principal Partner, Mission Support, and Media, again as plain text columns with charcoal group labels. A short line notes the fair sits "at the crossing of exhibition, installation, and collective experience", followed by a handful of highlighted names. These rosters are intentionally exhaustive and unadorned; do not convert them into logo grids or carousels.

## §8 Newsletter, volunteers, and footer

The newsletter block is headed "Newsletter" with a short invitation to stay connected to the experience, promising occasional letters about what is being imagined, prepared, and announced. An inline email field and a black submit button sit on one line; the form posts nowhere and shows no popup. The volunteers block invites readers to write to `volunteers@habita.example` or complete a short inline form, with a "Become a volunteer" button. The footer repeats the dates "1 & 2 October 2026", a contact line `hello@habita.example`, links labelled Privacy Policy and Terms of Use pointing to `.example` addresses, a rights line "All rights reserved to Habita Northbridge", and a credits line "Credits: Studio Demande". The footer is black text on white with a hairline top rule, mirroring the navigation.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Delay / notes |
|---|---|---|---|---|---|
| Page load | Hero headline, date line, address, intro paragraph | Rise and fade in, staggered | 900ms transform, 600ms opacity | cubic-bezier(0.22, 1, 0.36, 1) transform; ease opacity | Delays step 150ms, 270ms, 390ms, 510ms across the sequence |
| Page load | Small geometric mark beside wordmark | Stepped quarter-turn rotation, three alternate swings | 800ms per swing, 3 iterations, alternate | cubic-bezier(0.45, 0, 0.55, 1) | Paired left/right marks swing in opposition |
| Page load | Intro overlay letters / stepped reveal | Opacity steps at thirds of the timeline | 2400ms, 1 iteration, forwards | linear | Keyframe offsets at 0%, 33.333%, 66.667%, 100% |
| Page load | Secondary hero blocks | Rise and fade | 700ms | cubic-bezier(0.22, 1, 0.36, 1) | Largest single group of load animations |
| Page load | Wide feature block | Slow rise and fade | 2200ms | cubic-bezier(0.22, 1, 0.36, 1) | Single long entrance; a 1200ms variant appears with 250ms delay |
| Scroll into view | Section headings, programme rows, roster columns | Rise and fade reveal | 400ms (dominant), some 1200ms, 600ms, 900ms | Spring-like linear() curve with slight overshoot on desktop; cubic-bezier(0.22, 1, 0.36, 1) and ease-out also recorded | Reveals fire once as each block enters; no parallax recorded |
| Scroll into view | Category markers and small tags | Fade / scale settle | 260ms | ease-in | Short utility transitions |
| Hover | Navigation and text links | Colour change toward signal blue | 200ms colour; 250ms colour/background variants | ease | Measured in stylesheet; hover pass confirmed link targets |
| Hover | Image placeholders and cards | Opacity shift | 400ms–600ms opacity | ease | Measured stylesheet values; exact per-image mapping not recorded |
| Hover | Programme rows | Title colour shift | not recorded | not recorded | Apply the 250ms link colour transition as the closest measured value |
| Click | Buttons (newsletter, volunteer, tickets) | No distinct press animation verified | not recorded | not recorded | Instant state change only |
| Idle / loop | Ambient looping animation | None verified | not recorded | not recorded | Do not add marquees or infinite loops |
| Mobile load | Hero and section reveals | Same rise-and-fade family, fewer simultaneous elements | 400ms, 700ms, 800ms, 900ms, 2400ms intro | cubic-bezier(0.22, 1, 0.36, 1); ease-out dominant | Intro stepped reveal and rotating mark also present on mobile |

Reduced-motion handling was not recorded; still honour `prefers-reduced-motion` by disabling rises and rotations.

## Responsive

Breakpoints measured in the stylesheet cluster around 810px and 1440px, with an intermediate band between roughly 810px and 1199px. Desktop page height is very long (a full programme plus rosters); mobile height grows further as columns stack. At mobile width (390px): the hero wordmark scales down but stays full-width, programme rows stack time above title above description while keeping hairline separators, pairing and roster lists collapse to a single column, and the newsletter field and button stack vertically. Both desktop (1440×900) and mobile (390×844) captures succeeded with genuine animation events in each, so the motion table applies to both; exact mobile column counts for the rosters were not separately verified, so single-column stacking is the safe reading. The fixed navigation remains visible at both widths.

## What does not exist

- No cookie or consent banner, and no marketing popup — never add one.
- No ticket prices, cart, or checkout; the Tickets link points to a `.example` address only.
- No speaker headshot grid, no countdown timer, no map embed, no video hero.
- No filtering, search, tabs, or accordions in the programme; both days are always fully visible.
- No dark mode, no language switcher in the specification, and no social feed embeds.
- No infinite marquee, parallax scrolling, or cursor-following effects were verified.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script for scroll reveals using IntersectionObserver). Structure: fixed header nav; main with hero, manifesto, programme (two day sections), pairings, rosters, newsletter, volunteers; footer. Use CSS custom properties for the seven palette colours. Reveal elements start translated down and transparent, then transition to rest with the durations and easings in §8A, staggered where specified. The rotating mark is a simple geometric SVG animated with the recorded 800ms alternate swing; the intro stepped reveal uses the 2400ms linear keyframes with thirds offsets. Placeholder boxes are bordered divs with centred captions describing each intended image or logo. All links use `.example` domains. Keep total JavaScript minimal and dependency-free.

## Verify

- Header, hero, manifesto, both programme days, pairings, rosters, newsletter, volunteers, and footer all render in order at 1440×900 and 390×844 with no horizontal scroll.
- Only the seven §1 colours appear; searching the stylesheet for hex values returns no others.
- Load sequence shows staggered rise-and-fade at 150/270/390/510ms delays, the 800ms alternate rotating mark, and the 2400ms stepped intro.
- Scrolling reveals programme rows and roster columns once each, predominantly at 400ms with the overshoot curve on desktop.
- Link hover colour transitions measure 200–250ms; no element animates with a duration absent from §8A.
- No cookie banner, popup, modal, or real brand, person, place, or price appears anywhere; every email and link uses `.example`.
- With reduced motion enabled, content is fully visible without animation.
