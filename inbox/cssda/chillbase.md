---
title: Emberforge Games Studio
sourceUrl: https://chillbase.net
siteType: Agency & Studio
author: tole
tags: game-studio, dark-hero, news-carousel, careers, orange-accent
---

# Emberforge Games Studio

## Role

You are a front-end developer building a one-page homepage for Emberforge, a fictional game development studio. Everything named here is invented: the studio, its flagship city-life game, every news story, vacancy, city, and person. Media is shown as labelled placeholder boxes in the palette colours, never as embedded photography, key art, video, or external assets. Outbound links use .example addresses or in-page anchors, for example hello@emberforge.example and https://emberforge.example/careers. Add no cookie or consent banner, no newsletter, no shop, no account area, and no second page.

Rendered motion was captured in desktop (1440×900) and mobile (390×844) passes; §8A lists only timings measured in that capture. Anything not observed there is marked not recorded and must rest settled rather than being invented.

## Goal

One confident studio homepage in live order: a fixed header with menu; a full-height dark hero carrying an enormous split-letter statement about redefining play; a news carousel of nine update cards; an about statement; a career section spanning ten disciplines; a vacancies list of nineteen open roles with a short preview and a full list; and a compact legal and social footer. The feeling is poster-like and editorial — black and white grounds, one hot orange-red accent, huge condensed headlines, small uppercase labels, and generous vertical space between chapters.

## Rules

- Fictionalise everything: no real studio, game, person, address, or headline may appear.
- Use only the measured palette in §1; do not add extra hues.
- Headlines use a condensed grotesque character with a wider grotesque variant for labels; body text uses a neutral system sans character. Name no proprietary typeface.
- Every image, logo, avatar, and social icon is a labelled placeholder box with its aspect ratio stated.
- Never replicate a cookie banner or consent control.
- Motion timings come only from §8A; unrecorded motion stays still.

# Replica Specification

## §1 Palette and type

Measured colours, seven at most: black #000 for hero and footer grounds and primary text on light sections; white #fff for light grounds and text on dark; charcoal #353436 for raised dark panels and secondary text; dark grey #222 for card surfaces and borders on dark; mid grey #858585 for muted meta text; vivid orange #ff7e00 for accent words, counts, and hover states; hot red-orange #f84707 for the logo mark accent and gradient stops. A red-to-orange gradient built from the last two colours carries headline emphasis and the small angular logo glyph.

Type character: display lines are a tall, condensed grotesque in medium and bold weights, tight leading around 0.75–0.9, uppercase or sentence case at very large fluid sizes. Section labels and vacancy meta use a wider grotesque in small uppercase with letter spacing. Body copy is a neutral grotesque at a fluid 15–18 px. Counts such as the news total and vacancy total are set oversized in the condensed face, often with a trailing plus sign.

Layout grid: wide side offsets on desktop, a multi-column grid with narrow gutters, header height around 88 px on desktop and 70 px in the middle range. Sections breathe with 120–200 px of vertical padding on desktop, stepping down at smaller widths.

## §2 Header and menu

A fixed header sits over the hero: angular logo placeholder box at left, a Menu button, primary links for Main, About, News, Career, and Work with us, a language switcher showing two short codes, and a vacancy count badge. Opening the menu reveals a full overlay listing the same primary links at large size plus ten discipline categories: Development, Art, Marketing, Game Design, Community, Monetisation, Back Office, HR, Infrastructure, and Video Support. The overlay is a plain dark panel with white type and orange hover states; category rows are text only, with no imagery.

## §3 Hero statement

The hero fills at least one viewport height on black. A small studio wordmark placeholder sits above or beside an enormous three-line statement, fictional wording along the lines of “Redefining the ultimate play experience”, split into individual letter spans so letters can rise in sequence. Selected words carry the red-to-orange gradient. Below the statement, a wide key-art placeholder box in a cinematic ratio anchors the section, with a small scroll cue. Letters begin near-invisible before the page is ready, then settle fully opaque; exact rendered sequencing was not recorded in capture, so keep that entrance settled rather than inventing a timing.

## §4 News carousel

A light section headed “News” with the line “Do not miss our latest news” and an oversized count of nine posted items. Nine cards sit in a draggable horizontal carousel, each card holding a key-art placeholder box, the fictional game name as a small label, a date, and a headline. Invent nine headlines about seasonal events, community surveys, customisation updates, radio and street-life features, and character roles. Cards are white with dark text, thin grey borders, and an orange hover underline or arrow. Dragging shows a grab cursor, pressing shows grabbing; slide width is the full carousel width for the featured card rhythm, with neighbouring cards peeking at the edges on wide screens.

## §5 About statement

A dark or light editorial chapter headed “About us” stating, in fictional words, that Emberforge is a game studio creating unforgettable experiences, making the games it loves, and challenging trends rather than following them. Set the statement at large display size across most of the grid, with one gradient-emphasised phrase, a short supporting paragraph, and a “Learn more” text link with an arrow. No statistics row, team grid, or portrait is required in this chapter.

## §6 Career disciplines

A chapter headed “Career” with the statement that the team is multifaceted and works across ten categories. List the ten disciplines from §2 as large rows or pills with index numbers, each row separated by a hairline. Hovering a row shifts its label slightly and turns it orange, using the measured transform and colour transitions in §8A. No application form appears here.

## §7 Vacancies and footer

A “Vacancies” chapter with an oversized “19” and “Position open” label, an “All positions” link, and role rows. Show a preview of six roles — support agent, head of workplace, 3D animator, CGI artist, video editor, community manager — each with a fictional location label such as “Harbour City, +5” where relevant and a “More info” link. A fuller list of nineteen invented roles follows in the same row format, covering concept art, engineering, design, production, marketing, and operations. Rows are hairline-separated, title left, location and link right.

The footer is compact and dark: terms, end-user licence, and privacy links for the fictional studio and game, an archive link, a fictional street address in an invented city, and placeholder boxes for three social icons. A large vacancy count with a plus sign may repeat above the legal row. Nothing else belongs in the footer.

## §8A Motion Table

Measured in rendered desktop (1440×900) and mobile (390×844) capture passes. Only observed timings are listed; unobserved motion is not recorded and stays still.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll into view | Section labels, titles, news carousel and controls, about text and link, vacancy controls, list and stats, footer logo, address and social list | Reveal: opacity and transform transition, 100 ms delay | 800 ms | cubic-bezier(.25,.25,0,1) | CDP, desktop and mobile |
| Page load | Header bar container | Transform transition, 100 ms delay | 650 ms | cubic-bezier(.33,1,.68,1) | CDP, desktop and mobile |
| Observed state change | News card date label | Colour transition | 250 ms | ease | CDP, desktop and mobile |
| Observed state change | News card background layer | Opacity transition | 250 ms | ease | CDP, desktop and mobile |
| Hover / menu interaction (desktop) | Header dropdown toggle icon | Transform transition | 300 ms | cubic-bezier(.25,.25,0,1) | CDP, desktop |
| Hover / menu interaction (desktop) | Header dropdown toggle text and icon | Opacity transition | 300 ms | ease | CDP, desktop |
| Hover / menu interaction (desktop) | Header control surface | Background-colour transition | 300 ms | ease | CDP, desktop |
| Menu open (mobile) | Mobile navigation panel | Opacity and visibility transition | 250 ms | ease | CDP, mobile |
| Vacancies list appearance | Vacancy list items (six observed) | Web animation; animated property not recorded in capture payload | 200 ms | ease-out | CDP, desktop and mobile |
| Looping | Marquee track | Continuous scroll loop, infinite iterations | 21540 ms desktop; 7240 ms mobile | linear | WAAPI snapshot in capture, desktop and mobile |
| Page load | Hero split letters | Rise/fade sequencing | not recorded | not recorded | Not observed in capture |
| Carousel drag | News slide track | Drag translation and cursor change | not recorded | not recorded | Not observed in capture |
| Hover | Discipline rows and underlined links | Shift / underline sweep | not recorded | not recorded | Not observed in capture |

## Responsive

Breakpoints measured at 1366 px, 1199 px, and 767 px. At 1366 px side offsets and hero padding step down and the grid loses columns. At 1199 px the header shortens, hero type scales with viewport width, and news cards widen. At 767 px offsets shrink to a narrow margin, the grid collapses to a few columns, the menu becomes the primary navigation, hero statement stacks in fewer, larger lines, carousel cards take most of the screen width, vacancy rows stack title above location and link, and footer links wrap. Touch dragging on the carousel must not block vertical page scroll.

## What does not exist

No cookie or consent banner, no newsletter signup, no shop or pricing, no blog index beyond the nine news cards, no team or portrait grid, no testimonials, no statistics counters beyond the news and vacancy counts, no search, no chat widget, no audio, no autoplaying video, and no second page. Do not invent rendered animation timings to fill the gaps marked not recorded.

## Build

Build one self-contained page with semantic landmarks: header, main with hero, news, about, career, and vacancies sections, and footer. Implement the menu overlay, draggable carousel, and letter-split hero with small vanilla scripts; keep every placeholder box labelled with its intended media and ratio. Links point to in-page anchors or .example addresses only. Respect reduced-motion preferences by settling all letters and fades immediately.

## Verify

Check that the header menu opens and closes, the hero statement is legible at desktop and 390 px widths, nine news cards drag without trapping vertical scroll, ten disciplines and nineteen vacancies are present, the footer legal row wraps cleanly, no real brand or person is named, no consent banner exists, only the seven palette colours appear, and every animation timing matches §8A exactly with unrecorded motion left still.
