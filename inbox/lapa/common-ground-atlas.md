---
title: Common Ground Atlas
sourceUrl: https://girafe.co/
siteType: Landing Page
author: tole
tags: community, local initiatives, map, carousel, civic
---

# Common Ground Atlas

## Role

You are a front-end builder recreating, from this specification alone, a warm civic landing page for a fictional neighbourhood-initiatives platform called Common Ground Atlas. The page connects people, skills, needs and small local projects: visitors can browse themed pilot groups in an auto-advancing carousel, glance at a map preview with live counts, scan a short list of current needs and offers, and start sharing an initiative of their own. Build it as a single self-contained page with semantic HTML, one stylesheet and a small script for the carousel and the FAQ accordion. Every name, person, place, project and sentence in the finished page must be the fictional copy given here or equally invented copy in the same spirit; do not import real organisations, real people or real addresses.

## Goal

The finished page should feel like a friendly town noticeboard that grew up: soft blush-pink surfaces, deep wine-red primary actions, coral accents, rounded cards, pill buttons, a centred hero with one very large headline, and calm, legible body text. A visitor should understand within seconds that they can (1) discover initiatives near them, (2) join a themed pilot group, and (3) publish a need or an offer in a few minutes. The page is informational and invitational, not a dashboard: no login wall, no pricing, no checkout. Motion is restrained and purposeful — a gentle carousel, quick hover fades, an expanding FAQ — and everything must remain fully usable with motion reduced or scripts disabled.

## Rules

- Fictional content only: the brand is Common Ground Atlas; people, pilots, neighbourhoods and counts are invented. Contact details use `.example` addresses only, for example hello@commonground.example.
- No cookie banner, consent bar, newsletter modal, chat widget, preloader or splash gate of any kind.
- Media are labelled placeholder boxes (a soft tinted rectangle with a centred caption such as "Photo placeholder — pilot group meeting"), never hot-linked images and never empty grey voids without a label.
- Colours come only from the measured palette in §1; do not introduce additional hues. Type is described by character, not by proprietary font names.
- The carousel must pause on hover, on focus within, and via its own Pause/Resume toggle; it must never move while a visitor is reading a card, and it must respect `prefers-reduced-motion` by not auto-advancing at all.
- All interactive elements are real links or buttons with visible focus rings; the FAQ uses buttons with `aria-expanded`; carousel dots are buttons with descriptive labels.
- Nothing on the page may claim real statistics about a real place; counts are presented as part of the fictional scene.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these, at most these seven distinct hex values anywhere in the build):

- Wine red, primary actions and the wide call-to-action band: `#b83b3b`
- Deep wine, hover/pressed state of primary actions: `#8e2a2d`
- Coral, secondary accent, kickers, small highlights: `#ff7979`
- Blush tint, card borders, chips and soft fills: `#f6dfe3`
- Warm off-white card surface: `#fffafc`
- Ink, headings and body text: `#1f2330`
- Muted slate, secondary text and captions: `#5b6172`

Page background is plain white or the warm off-white above; the footer sits on the blush tint family. The "live / in progress" pill on pilot cards is the one place a green may appear in spirit, but to stay inside the measured palette render it as a wine-red pill with white text instead of introducing a new hue. Shadows are soft and warm-neutral: a small card shadow around `0 3px 12px` at low opacity, growing to roughly `0 18px 44px` for the most elevated surfaces.

Type character: a geometric-humanist sans for display headlines (rounded terminals, confident, slightly condensed feel, tight line-height around 1.05–1.15) paired with a neutral humanist sans for body text at 15–17px with line-height near 1.55. The hero headline is fluid, roughly `clamp(36px, 5.6vw, 80px)`. Section headlines sit around `clamp(24px, 3vw, 34px)`. Card titles are about 19–20px semibold. Kickers/eyebrows are 12–13px, uppercase or small-caps feel, letter-spaced, in coral or wine. Small meta text is 12.5–14px in the muted slate. Buttons are 14–15px medium weight. Numbers in the map legend and counts use tabular figures so they do not jitter.

Geometry: cards have an 18px corner radius and a 1px blush border; the wide call-to-action band has a 22px radius; buttons, pills, chips and carousel dots are fully rounded (999px). Avatar and icon wells are circles. Content column is centred with generous side padding; the hero text block caps near 1040px wide, and the overall page measure stays near 1280px.

## §2 Header

A slim top bar on white: at left, a simple wordmark — a small coral circle containing a white location-pin glyph, followed by "Common Ground Atlas" in the display sans. Centre or right, a plain text navigation: Home, The Map, Field Notes, Media Library, Who We Are. At the far right, a language selector showing a flag-free label "EN" with a caret (opening a small menu listing English, Français, Deutsch, Español as inert fictional options), a quiet "Sign in" text link, and a wine-red pill button "Share an initiative". On narrow screens the navigation collapses behind a menu button; the sign-in link and share button remain reachable. Header links fade opacity on hover (see §8A); there is no mega-menu, no search field and no announcement bar.

## §3 Hero

Centred hero on white with soft blush radial washes at the edges. A single very large headline, for example: "Turn your skills, ideas and spare evenings into concrete local initiatives". Beneath it a one-sentence lead in muted slate: "Discover initiatives to join near you, or share your own and what it needs to get going." Then two pill buttons side by side: a filled wine-red primary "Discover initiatives" and an outlined secondary "Share an initiative". Under the buttons, one reassuring muted line: "An initiative, a meeting, a piece of advice to pass on… you do not need to know where to start." The hero is text-only: no hero photograph, no video, no illustration competing with the headline. Vertical rhythm is airy — roughly 16px gaps inside the hero block, with much larger space above and below the section.

## §4 Pilot groups carousel

Section head: a kicker with a small coral dot, "Pilots in progress", then the headline "Groups to join, support or move forward", a muted explanatory sentence ("Each pilot gathers people and projects around a theme. You join from its own page, after seeing what it is looking for."), and at the right an outlined pill link "See all pilots".

Below, a carousel of five pilot cards. On desktop two cards are visible side by side in a scroll-snap track; on mobile one card fills the width and the track is swiped by hand. Each card: a 16:10 labelled photo placeholder at top with a small "In progress" pill overlaid at its corner; a theme label in wine small text (for example "Education & Youth"); the pilot title as a linked heading; a two-to-three-line description; a "The pilot is looking for:" line followed by one or two concrete needs; a host row with a circular avatar placeholder, a fictional host name, a role line such as "Community host" or "Matchmaker", and a meta line such as "12 followers" or "9 followers · 1 project launched"; finally a wine pill button "View the pilot and take part".

Invent five pilots in this spirit: a doctoral researchers' circle in a fictional district, language practice through tabletop role-playing games, a regenerative-landscapes community, a sport-and-employment meetup in a named fictional quarter, and a heritage-and-music discovery group. Hosts are fictional people with ordinary first names and roles; needs are concrete ("Players who want to practise a language", "A room to play in", "Employers willing to meet participants", "Videographers", "Suggestions for meeting places").

Carousel controls: round previous/next arrow buttons flanking the track, a row of dots beneath (one per position, the active dot filled wine), and a small Pause/Resume toggle with a pause/play glyph. The carousel auto-advances one step every 5000ms, pauses on hover and on focus within, stays quiet for a while after any manual interaction, and announces position changes politely to assistive technology ("Pilot 2 of 5: …"). With reduced motion, autoplay is off and the toggle reflects that. Without scripts, the track is simply a horizontally scrollable row of all five cards.

## §5 Map preview and needs board

Section head: headline "Discover the initiatives" and a muted sentence explaining that the map shows pilots, initiatives and local organisations near you, with what each is looking for or offering right now.

Two-column layout on desktop. Left column: a large rounded map placeholder box (labelled "Map placeholder — pins for pilots, initiatives and organisations") wrapped in a link, with a pill call-to-action overlaid at its lower corner reading "Open the map →". Beneath it, a legend row with three coloured dot markers and counts in the fictional scene: "Pilots 4", "Initiatives 54", "Organisations 2".

Right column: a stacked list of three need/offer rows. Each row is a white card with a small kind chip ("Need" in wine tint, or "Offer" in coral tint), a linked one-line title describing the need or offer, the owning pilot's name in muted small text, a way-to-help label (for example "A place or equipment"), and a small wine pill button: "I can help" on needs, "I'm interested" on offers. Under the list, a text link "All needs and offers →". On mobile the map stacks above the list; the legend wraps.

## §6 Share call-to-action band

A full-width wine-red band with 22px radius and white text, laid out as a flex row: left, the headline "Are you carrying an initiative, or do you have a need?" with a supporting sentence ("Describe it in a few minutes with the assistant: it then appears on the map for neighbours to find."); right, a white pill button with wine text, "Share an initiative". On narrow screens the button drops below the text and stretches comfortably. This is the page's single loudest element; keep everything else quieter than it.

## §7 About cards and FAQ

Section head: kicker "Common Ground Atlas in brief", headline "What to know before you start", and a right-aligned link "All frequently asked questions →". Below, a four-card grid (four across on desktop, two on tablet, one on mobile). Each card has a small circular icon well, a short title and two lines of text. Fictional card themes: "Free" (discovering, sharing and contacting a host costs nothing), "Your details stay private" (no email or phone is displayed; messages pass through the platform), "Pilots led by matchmakers" (each pilot has a host who welcomes participants and keeps the theme alive), and "An assistant hosted nearby" (the helper tool runs on infrastructure in the same country, stated generically without naming real vendors).

Then the FAQ: headline "Frequently asked questions" and an accordion of four questions, each a full-width button row with a chevron, expanding to a short multi-paragraph answer with occasional bullet lists. Questions in spirit: "What is Common Ground Atlas?", "Who is it for, and why?", "How does it work in practice?", "What role do public bodies and partners play?". Only one answer needs to be open at a time is not required; opening one may close the others or not — choose the calmer behaviour and keep it consistent. Expansion animates height over 200ms (see §8A); content must be reachable by keyboard and readable with scripts off (answers present in the document, not injected).

## §8 Footer

Footer on the blush-tinted background. Top row: the wordmark with a one-line mission sentence ("Connect your talents, your needs and your projects across the neighbourhood."), a Navigation column repeating the header links, and a Contact column with a fictional `.example` email, a clearly fictional street address, and a text link "The Field Guide (PDF)". Bottom row: a copyright line with the fictional brand and year, then legal text links "Terms of use" and "Privacy policy". Social icons, if present, are small circular wells with simple glyphs that shift background and lift slightly on hover. No newsletter form, no app-store badges, no payment marks.

## §8A Motion Table

Evidence basis, stated honestly: timings below come from measured stylesheet transitions and script literals on the source page, reconciled against rendered-animation capture where available. Anything not measured is written as "not recorded" and must not be invented. Consent-bar, loader, spinner and other artifact animations are excluded from this table and from the build entirely.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Autoplay timer | Pilot carousel track | Advance one card step (scroll-snap settle) | every 5000ms; settle duration not recorded | not recorded |
| Hover / focus | Primary and secondary pill buttons | Background and text colour shift | 150ms | ease (default) |
| Hover | Carousel arrow buttons and dots | Background / dot fill shift | 150ms | ease (default) |
| Layout change | Carousel track | Height adjustment when slide heights differ | 200ms | ease (default) |
| Hover | Header text links and sign-in link | Opacity fade | 250ms | ease |
| Hover | Footer social wells | Background, colour and slight lift | 150ms | ease |
| Hover | Footer menu and legal links | Colour shift | 150ms | ease |
| Click | FAQ question button | Answer panel expands/collapses (max-height) | 200ms | ease |
| Click | "Bubble" info chips (if used) | Border, background, shadow and lift | 180ms | ease |
| Hover | Navigation and text links | Underline sweep (pseudo-element transform) | 400ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Scroll | Fixed mini wordmark | Fades/slides in once the page is scrolled | 1000ms | ease |
| Click (mobile) | Menu button | Full-screen menu fades in; open/close glyphs cross-fade | 400ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Hover / press | Mobile menu button | Opacity shift | 250ms | ease |
| Scroll into view | Section content | Reveal animation | not recorded | not recorded |
| Page load | Hero headline and buttons | Entrance animation | not recorded | not recorded |
| Hover | Pilot card | Card lift / shadow growth | not recorded | not recorded |
| Hover | Map placeholder | Overlay call-to-action emphasis | not recorded | not recorded |

Reduced-motion rule: under `prefers-reduced-motion: reduce`, carousel autoplay is disabled, transitions collapse to none, and smooth scrolling becomes instant. The carousel also pauses while hovered, while focus is inside it, for a quiet period after manual navigation, and whenever its Pause toggle is engaged; a polite live region announces the current pilot after a short delay rather than on every tick.

## Responsive

Measured breakpoints cluster around 1260px, 1024px, 980px, 900px, 768px, 720px and 560px; the carousel's own mobile behaviour switches at 720px. Verified from stylesheet rules, not from a live device lab: above roughly 980px the map and needs board sit side by side and the about grid is four across; between about 720px and 980px the about grid drops to two across and section heads stack their side links below the headline; at and below 720px the carousel shows one card at a time with hand swiping, the header navigation collapses behind a menu button, the call-to-action band stacks, and the footer columns stack. Hero type is fluid via clamp, so no separate mobile headline size is needed. Exact behaviour at intermediate widths (for example whether two carousel cards or one-and-a-peek show near 900px) was not verified live; choose the calmer option — one full card plus a hint of the next — and keep tap targets at least 44px.

## What does not exist

- No cookie or consent banner, and no consent settings panel.
- No preloader, splash screen, age gate or intro animation sequence.
- No pricing table, checkout, donation widget or payment marks.
- No real map tiles, geolocation prompt or address search field; the map is a labelled placeholder that links onward.
- No user accounts area, dashboard, notifications or messaging interface on this page; "Sign in" is a plain link.
- No blog feed, news list, testimonials carousel, partner logo wall or press mentions.
- No video player, audio, canvas scene or WebGL element.
- No newsletter signup form and no pop-up of any kind.
- No dark-mode toggle; the page is light only.

## Build

Build one page: semantic landmarks (`header`, `main`, `section` with labelled headings, `footer`), the sections in the order §2–§8, one stylesheet using the §1 palette and geometry, and one small script implementing (a) the carousel — scroll-snap track, dots, arrows, Pause/Resume toggle, 5000ms autoplay with hover/focus/manual quiet periods and reduced-motion respect, polite live announcements — and (b) the FAQ accordion with `aria-expanded` and 200ms height animation. Placeholder media are tinted boxes with centred labels and the aspect ratios stated (pilot photos 16:10, map roughly 5:3, avatars circular). All copy is the fictional copy specified here; links point to `#` fragments or `.example` addresses. The page must read correctly with scripts disabled: all five pilot cards scrollable, all FAQ answers present, all links reachable.

## Verify

- Header check: title, source, type, author and at most five tags are present and well-formed.
- Palette check: search the build for hex values; only the seven §1 values appear.
- Copy check: no real brand, person, organisation, address or non-`.example` contact detail anywhere; the fictional brand is used consistently.
- Carousel check: autoplay advances every 5000ms, pauses on hover, on focus within and via the toggle, stays quiet after manual use, and does not autoplay under reduced motion; dots and arrows are labelled buttons.
- Motion check: every duration in the build matches a §8A row; rows marked "not recorded" have no invented timing — either no animation or an obviously neutral one flagged in a comment.
- Responsive check: at 1440×900, 1024×768, 768×1024 and 390×844 there is no horizontal scroll, the carousel shows two cards then one, the map stacks above the needs list, and tap targets stay comfortable.
- Accessibility check: full keyboard traversal with visible focus, FAQ buttons expose expanded state, carousel position is announced politely, and colour contrast of wine on white and white on wine passes for large text and buttons.
- Absence check: none of the "What does not exist" items appear, including any consent or cookie UI.
