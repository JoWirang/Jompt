---
title: Northlight Cinema Conservatory
sourceUrl: https://lfs.org.uk
siteType: Landing Page
author: tole
tags: education, cinema, courses, editorial, conservatory
---

# Northlight Cinema Conservatory

## Role
You are a front-end builder recreating a bold editorial homepage for a fictional postgraduate cinema conservatory. Build one self-contained page with semantic HTML, CSS, and small vanilla JavaScript interactions. Every name, person, course title, date, and sentence below is fictional; do not substitute real institutions or real people.


Evidence note: homepage structure, palette, and type character below come from the homepage markup and its own linked stylesheets and scripts, measured directly. Motion in §8A was additionally confirmed by rendered capture at desktop and mobile viewports; anything not measured is labelled "not recorded" rather than invented.

## Goal
Present a conservatory that trains directors, writers, producers, and marketers for moving-image work. The page should feel like a printed programme crossed with a screening room: huge condensed type, off-white paper fields, black media blocks, one assertive red accent, and dense index-like lists. A visitor should grasp the offer in seconds, scan five master's programmes, see a featured student work, read recent stories, meet notable graduates, and find an application call to action.

## Rules
- Use only the measured hex values listed in §1; describe every other colour in words.
- All imagery is a labelled placeholder box (for example "Placeholder: rehearsal still, 16:9"); never hotlink or invent image URLs.
- Links use `.example` addresses only, such as `https://northlight.example/courses`; email uses `hello@northlight.example`.
- Never add a cookie banner, consent modal, newsletter popup, chat widget, or age gate.
- Type is described by character only; do not name proprietary typefaces.
- Keep motion to the measured rows in §8A; anything unlisted stays still or is marked not recorded.

# Replica Specification

## §1 Palette and type
Measured palette (maximum seven): paper off-white `#f4f3eb`, warm grey `#dbdad7`, near-black warm ink `#1c1717`, pure black `#000`, white `#fff`, signal red hover `#da2525`, and deep oxblood `#782525`. The primary red accent itself is a saturated signal red described in words; use the measured red hover value only where a hover state is needed. Grey card fields, hairline borders, and muted captions are described in words (warm light grey, mid warm grey) rather than extra hex values.

Type character: a semi-condensed grotesque sans for body and labels, a heavier semi-condensed weight for subheads and buttons, and an extra-black condensed sans for display headlines, course titles, and oversized index numerals. Headlines are tight, uppercase or sentence case with very small line-height (around 0.9–1.0), slight negative tracking, and large scale jumps between display, section, and caption sizes. Captions and tags are small, uppercase, letter-spaced. Body copy is compact and left-aligned; nothing is centred except media overlays.

Layout character: a strict multi-column grid with narrow gutters, full-bleed colour bands alternating paper, grey, black, and red, square corners everywhere, thin rules between rows, and media that bleeds to column edges. Spacing steps are generous and regular, roughly 1rem, 2rem, 3rem, 4rem, and 6rem.

## Header and navigation
A slim top bar carries the fictional wordmark "Northlight" at left in heavy condensed type. Primary items: "Programmes", "Study here", "About", plus "Search" and "Menu" buttons at right. Programme items reveal a submenu listing five master's degrees and short courses; "Study here" reveals applying, facilities, city life, funding, and ask-a-student links; "About" reveals news, history, graduates, and student works. The full menu overlay is a black panel with four grouped link columns, an application notice strip, and footer links for outreach, staff, careers, contact, short-course arm, mailing list, governance, and social channels. Submenu backgrounds swap a large placeholder media panel per item. Keep the header sticky; on scroll it condenses but stays legible over media.

## Hero
A full-viewport black hero with a looping muted background placeholder labelled "Placeholder: hero moving-image loop, full bleed". Over it, a small eyebrow line names the fictional conservatory, then the display headline "Find your voice in cinema" in extra-black condensed type at poster scale. Beneath, a red announcement band spans the grid: "Applications are open for the MA Directing spring intake" with an "Apply now" action and a right-pointing arrow; a small placeholder thumbnail sits inside the band. A video overlay state includes a progress bar, title meta row, mute indicator bars, and a "Hide overlay" control.

## Programmes carousel
Section heading "Programmes" with the line "Training the next generation of storytellers" and Previous / Next controls. A horizontal carousel of course cards, each with a 4:5 placeholder still, programme title in condensed black type, and a hover state that lifts the media and reveals an arrow cursor label. Fictional programmes: MA Directing, MA Screenwriting, MA Cinema Marketing, MA International Cinema Business, and MA Producing. Cards repeat in a loop so the rail feels endless; dragging or arrow buttons move one card at a time.

## Featured work spotlight
A black band labelled "Work spotlight" featuring one fictional student piece, "The Cartographer of Small Hours", with a wide placeholder still, a two-sentence synopsis about a night-shift mapmaker who redraws a coastal town from memory, and a play-style button. Meta rows list director (fictional name), year, and runtime in caption type.

## Stories and open day
A paper section with three story cards: each has a placeholder image, date caption, category tag on a grey chip, and a headline. Fictional headlines cover a graduate spotlight, an awards-shortlist celebration, and an open-day invitation ("Visit the conservatory in the heart of the city", with a fictional date and time). Hovering a card fades a dark gradient over the media and swaps the visible tags.

## Graduates strip
A heading "Our graduates" followed by a sentence noting graduates work across many countries, then a horizontal strip of six fictional graduate portraits as placeholder boxes with names beneath; hovering a portrait reveals the name in white over the image. A closing row links to "All graduates" and "Student works".

## Who we are
An off-white section headed "Who we are" with a short manifesto paragraph: a long-established dedicated cinema conservatory, two buildings, around three hundred students, conservatoire-style training, dozens of nationalities, not-for-profit. Present the numbers as oversized condensed numerals in a stat row.

## Mailing list and footer
A red or black closing band: "Stay in touch — news, screenings, and industry conversations" with an email field and subscribe button using `hello@northlight.example` as the contact address. The footer repeats grouped links (programmes, study, about, contact), social links as text, partner institutions as fictional names, and a copyright line for the fictional conservatory. No consent banner appears anywhere.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover / focus | Links, nav items, Search and Menu buttons | Colour, background-colour, padding-left, opacity, transform, and icon stroke change | 300ms | ease | rendered capture, desktop |
| Menu / submenu open | Submenu panel, full menu overlay, menu section links | Opacity fade; link colour, background-colour, and padding-left change | 300ms | ease | rendered capture, desktop and mobile |
| Search open | Search form | Clip-path reveal | 300ms | ease | rendered capture, desktop |
| Menu toggle | Toggle icon bars | Transform and background-colour change | 300ms | ease | rendered capture, desktop and mobile |
| Load | Hero announcement band | Opacity fade in | 300ms | ease | rendered capture, desktop |
| Hover | Story-card media, title, and hover tags | Media bottom offset, title transform and colour, and tag transform and opacity change | 300ms | ease | rendered capture, desktop |
| Hover | Story-card media overlay | Dark gradient fades in | 800ms | ease | rendered capture, desktop |
| Hover | Programme-card title wrap | Bottom offset change | 300ms | ease | rendered capture, desktop and mobile |
| Hover | Featured-story arrow, graduate portrait hover label | Arrow colour and background-colour change; label opacity fade | 300ms | ease | rendered capture, mobile |
| Playing state | Video mute indicator bars | Bars scale vertically, staggered delays of 100ms, 300ms, 200ms, 400ms, 100ms | 800ms, infinite | ease-in-out | rendered capture, desktop and mobile |
| Carousel advance | Carousel viewport and selected slide | Slide transition | 300ms | ease | rendered capture, desktop |
| Carousel advance | Testimonial info panel | Panel transition with 300ms delay | 800ms | ease | rendered capture, desktop |
| Scroll into view | Headline and card reveals beyond the rows above | Rise and fade | not recorded | not recorded | unobserved |
| Playback | Video progress bar fill | Width advances | not recorded | not recorded | unobserved in rendered capture |

## Responsive
Breakpoints measured in the stylesheet cluster around 37.5em, 56.25em, 75em, 93.75em, and 112.5em, with the main layout switch at 56.25em. Below that, the header collapses to wordmark plus Search and Menu, the hero headline scales down but stays poster-like, programme cards become a swipeable single-card rail, story cards stack, graduate portraits scroll horizontally, and stat numerals wrap two per row. At 390×844 nothing overlaps, the announcement band stacks its thumbnail above the text, and tap targets stay at least 44px. Above 75em the grid gains wider margins and display type grows again.

## What does not exist
No cookie or consent banner, no popup or modal marketing, no chat widget, no pricing table, no shopping cart, no login wall, no comments, no autoplaying sound, and no real institution, person, or programme names anywhere. There is no light/dark theme toggle and no language switcher in this specification.

## Build
Build a single page: sticky header with submenu and menu overlay, hero with announcement band, programmes carousel, spotlight band, stories, graduates strip, who-we-are stats, mailing-list band, and footer. Use CSS custom properties for the seven measured hex values and the 300ms / 800ms timing tokens. Implement the carousel and menu with small vanilla JavaScript; respect `prefers-reduced-motion` by disabling the mute-bar loop and gradient fades. All media are labelled placeholder boxes with fixed aspect ratios so layout never shifts.

## Verify
Check at 1440×900 and 390×844: headline hierarchy, red announcement band, five programme cards reachable by arrows and swipe, spotlight synopsis legible, three story cards, six graduate placeholders, stat row, and footer groups. Confirm hover states run at 300ms, the story gradient at 800ms, and no consent banner, popup, real brand word, proprietary font name, or non-`.example` link appears anywhere.
