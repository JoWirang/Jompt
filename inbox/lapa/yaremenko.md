---
title: Roman Kade
sourceUrl: https://yaremenko.design/
siteType: Portfolio
author: agot
tags: portfolio, design lead, scroll driven, preloader, editorial
---

# Roman Kade

## Role

You are a senior front-end engineer and motion designer building a single-page, scroll-driven portfolio for a fictional design lead named Roman Kade, with four project sub-pages. You reproduce the sequence, scale, colour blocking, and choreography described below with entirely fictional names, brands, projects, places, and copy. This reference has no heading elements at all: display text is rendered as styled generic elements and imagery, and the giant name is not document text. Preserve that structure honestly in spirit, but keep the build accessible with visually hidden headings and aria labels, which is an improvement you must not present as measured behaviour. Where a value is not recorded, say so in code comments and choose the simplest behaviour that matches the description.

## Goal

Build an immersive portfolio that opens with a percentage preloader on a cream field, reveals a black hero with two large painted hands reaching toward each other from opposite corners, then scroll-jacks through a giant serif name, an about statement, awards, visual exploration concepts, a philosophy quote, a brand marquee, four numbered projects, and a contact footer with draggable social stickers. The character is poster-like and tactile: cream and black fields, huge serif display type, small uppercase sans labels, sticker badges with white outlines, and saturated project imagery. Motion is long and theatrical, with rendered animation containers running from about one second to eight seconds, all linear in the capture, layered over scroll-pinned section reveals.

## Rules

- Use only fictional names, brands, projects, places, and copy from this specification. No real person, company, product, city, country, award body, or social handle may appear anywhere.
- The contact email is hello@romankade.example and it always sits mid-sentence with words after it, never at the end of a sentence. Social links point to placeholder addresses under romankade.example, written inside link text sentences.
- No prices or currency amounts anywhere. One project screenshot in the reference contains a price inside the depicted artwork; that content is excluded entirely and replaced with a labelled placeholder panel.
- Portraits and people in project imagery are labelled placeholder panels describing the intended photograph; never use a stock face or a generated face. Hands in the hero are painted-style illustrations drawn as inline SVG shapes with white outlines, not photographs.
- Do not reproduce any famous artwork composition by name; describe the hero only as two reaching hands from opposite corners.
- Respect prefers-reduced-motion: skip the preloader count, disable scroll-jacking and pinning, stop the rotating badge and marquee, and present every section in normal document flow. No reduced-motion rules were measured on the reference, so this is a build requirement, not a claim about the original.
- Scroll-jacking must never trap keyboard or touch users: provide a visible way to reach the footer, honour anchor jumps to projects and contacts, and release pinning at the end of each section.
- The preloader must finish on its own, must not block content if scripts fail, and must expose progress to assistive technology as a polite status, not as repeated announcements.

# Replica Specification

## §1 Palette and type

Core fields: black #000000 for the hero and dark sections, cream approximately #f2ead8 for the preloader, badges, and light sections, white #ffffff for outlines and sticker borders, and near-black ink approximately #141414 for text on cream. The cream value is approximated from live observation, because the site colours live in rendered content rather than in the served stylesheet; the served stylesheet belongs to the hosting viewer chrome, whose greys such as #242424 and link blue #0078ff are platform colours and must not be used as the site palette. Project fields: deep navy approximately #10182e with a glowing accent for the first concept image; orange to red gradients approximately #e4572e into #c1272d for two concept panels; a dark blue car panel with red seating approximately #8f1d22 for project one; a pink field approximately #e88bb0 for project two; a pale blue interface field approximately #cfe3f2 for project three; and a green field approximately #1e5c46 with a red banner approximately #b3312c for project four. Award and sticker badges are cream discs with black text and a thin black or white outline.

Type: a high-contrast serif display face for the giant name, section statements, and the philosophy quote, set in uppercase for the name with tight leading so the name spans the full viewport width; a grotesque sans for uppercase labels, body statements, project metadata, and footer text, with wide letter spacing on small labels. Body statements are set in uppercase sans at large sizes, roughly 28 to 44 pixels on desktop, with the philosophy quote mixing a huge serif passage with smaller sans. Numbers are part of the design: concept rows carry codes such as 1.0 and ranges such as 1762 to 24, projects carry numbers 001 to 004, and the years-of-experience figure is a giant numeral with a plus sign. That numeral was not present as document text and its exact value is not recorded; render a fictional figure of twelve plus and do not claim it matches the reference. There is no h1 anywhere; the name, statements, and project titles are styled generic elements, with visually hidden headings added only for accessibility.

Layout: full-viewport pinned scenes in sequence, oversized elements cropped by the viewport edges, small labels pinned to corners, portrait and badge elements overlapping section boundaries, and project panels that fill most of the screen with metadata in the corners. Breakpoints in the served viewer stylesheet are at 768 pixels and 1024 pixels, but those belong to the platform chrome; site layout at mobile widths is not recorded beyond a rendered capture at 390 pixels wide showing no horizontal overflow and no h1. Design mobile as stacked full-width scenes with the name wrapping to two lines.

## Preloader

The experience begins on an empty cream field. A faint percentage counter appears and climbs; a value of thirty-five percent was seen in one early frame, and the full sequence is not recorded. Total waiting time before the hero appeared was about nine seconds in live observation, which is wall-clock loading time, not a measured animation duration, and must not be hard-coded as a nine-second timer. Build the counter from real asset progress where possible, easing the displayed number toward actual progress, then fade or wipe the cream field away to reveal the hero. Rendered capture shows nineteen animation containers starting at load with durations of 1, 1300, 1500, 1800, 2100, 2300, 3400, 4500, 5400, 5800, 6000, 6100, 6100, 6100, and 8000, 8000, 8000 milliseconds, plus one 8000 millisecond container delayed by 6100 milliseconds, all linear; these belong to the opening choreography and early scenes, and which visual element each container drives is not recorded. The three 1 millisecond containers are effectively instant state sets. Reproduce the feel with layered scene animations in that duration family rather than inventing a single loader timing.

## Hero

Black field. Two large painted-style hands with white sticker outlines reach toward each other from opposite corners, fingers nearly touching near the centre, echoing a classical reaching-hands motif without naming it. A circular cream badge sits centre-low, ringed with the repeated words "Keep scrolling" around a pointing-hand icon, rotating slowly and continuously; its rotation period is not recorded. In a sampled-pixel comparison over about three and a half seconds, eighty of 18432 sampled pixels changed, about 0.43 percent, consistent with slow badge rotation and minor drift, not with video. There is no video element. Top bar: a monogram logo at left reading "RK" with a copyright mark, menu items labelled Folio and Contacts, and a circular menu button at right. The menu items and button were not operated in live observation, so their destinations are build decisions: Folio scrolls to the projects, Contacts scrolls to the footer, and the circular button opens a simple overlay with the same two destinations plus social placeholder links. Social links also appear near the hero as small sticker chips. On scroll, the hands move and expand as the scene pins and hands over to the name scene; exact transforms are not recorded.

## Name and intro scene

The giant serif name "ROMAN KADE" fills the viewport width, with a copyright mark, followed by an uppercase sans statement, fictionalised: "A designer focused on creative and product digital design, based in the fictional city of Varnwick." A label "Years experience" pairs with the giant fictional numeral twelve plus. The scene reveals through the scroll-jacked pin sequence; per-element timings are not recorded beyond the rendered container durations listed in the preloader section. Keep the name as display text in a generic element with an aria label, not as a heading.

## About scene

Label: "A few words about". Statement in uppercase sans, fictionalised: "I advocate detailed execution and proper user experience, because both matter equally when making better products. I am a type lover, and really fond of minimalist design." A small dark portrait placeholder panel, labelled as a portrait of the designer in a grey shirt, sits low and to the right, overlapped by the awards badge described next. Reveal is scroll-driven; timings not recorded per element.

## Awards scene

Label: "A few awards and recognition". Two lines, fictionalised: "Design Annual: honourable mention, twice, and mobile excellence" and "Interface Review: design of the week". A circular cream sticker badge labelled "Reel", with a small running figure, overlaps the portrait area. The badge was not clicked in live observation and whether it opens a video is not recorded; build it as a button that opens a labelled placeholder panel stating that showreel media is a placeholder, with no autoplay and no external media. Do not present any real award body name.

## Visual exploration scene

Label: "Visual exploration, concepts 19 to 22", with a "Playground" link to a concepts page whose interior is not recorded. Four numbered concept rows: 1.0 with range 1762 to 24, 2.0 with range 2463 to 31, 3.0 with range 3521 to 78, and 4.0 with range 4342 to 93, each row carrying one symbol from a set including a four-point star, a down arrow, an asterisk-like mark, and a right arrow. Imagery: a dark blue panel of a hand reaching toward a glowing object, and two orange-red gradient panels, one a circular gradient and one poster-like with small text. Rows reveal in sequence under scroll; stagger values are not recorded. The playground page itself is built as a simple grid of the four concepts with the same imagery placeholders.

## Philosophy scene

Label: "The philosophy". Statement: "My idea of great product design combines a user-centred approach with a strong and appealing visual language." Then a large serif quotation, fictionalised in wording while keeping the sentiment: society is familiar with bad design better than good, which is why people often prefer bad design to good; everything new begins by frightening, and the old is comforting. Set the quote huge, mixing uppercase and lowercase serif as a poster, with generous line spacing. No attribution is shown; do not add a real author name.

## Brands scene

Label: "Issue 002, some brands I had the pleasure to design for". A scrolling marquee of fictional brand names separated by slashes: five short fictional wordmarks in large type: VANTIA, CORVELLO, JADE TABLE, PANEL FEST, CHORUS CUP. Marquee speed and direction are not recorded; use a slow continuous horizontal loop that pauses under reduced motion and on hover. These names must not resemble real car, restaurant, convention, or broadcast brands beyond generic words.

## Selected work

Four projects, each a full-screen panel with a number, a category, a title link, and a large labelled imagery placeholder. Project 001, category Corporate, title Vantia: a dark blue luxury car rear three-quarter view over red seating, placeholder panel. Project 002, category Gym and sports project, title Formfit: a person in pink gym clothing on a pink field, placeholder panel with no face. Project 003, category Document service, title Paperline: a pale blue document-service interface mock built from CSS panels. Project 004, category Modern restaurant, title Jade Table: a green restaurant web page mock with a red banner, built from CSS panels. Each title links to its project sub-page. Panels reveal through the pinned scroll sequence; hover behaviour was not tested live and is not recorded, so keep hover feedback minimal, a slight image scale with a duration you choose and label as a build decision, or none at all. Prefer none, to avoid inventing motion.

## Project sub-page pattern

Verified from the first project page; the other three were not opened, so apply the same pattern and mark their interiors as not recorded. Title pattern: "Roman Kade, Design Lead and Digital Designer, Vantia". No h1; the visual heading reads "VANTIA 001 PROJECT" with category "Corporate". A hero imagery placeholder shows the car on a city street. Counter rows repeat the concept codes 1.0 with range 1762 to 24 and 2.0 with range 2463 to 31. Description, fictionalised and summarised: in 2017 he and colleagues were tasked with developing the official website for a fictional car dealer centre in Varnwick, aiming for an outstanding online experience for car enthusiasts and prospective buyers, presenting the latest models, features, and pricing options in words only, with iconic branding, dynamic visuals, an intuitive interface for exploring models and comparing specifications, test-drive booking, and interactive features such as three-hundred-and-sixty-degree views and a virtual showroom. Scrolling reveals further screenshot placeholder panels: a banner with two car models, the car with red seating, and a close-up of a red car headlamp. The page ends with "Next project" and "Discover more" areas linking onward. No price figures appear in any panel; the depicted site artwork is a placeholder with generic bars instead of text.

## Contact footer

Headline in uppercase sans: "I am here to help you turn your brief into something brilliant", followed by "Just drop me a line" and the email hello@romankade.example placed mid-sentence with following words, for example inside the sentence "Write to hello@romankade.example and tell me about the brief." A copyright line reads "2026, all rights reserved" with the year as numerals. Five social sticker links, labelled by network type only and pointing under romankade.example, are styled as draggable stickers with a small "Drag me" label. Dragging was not operated in live observation, so drag physics, bounds, and snap behaviour are not recorded; implement pointer dragging within the footer with a gentle spring return, or, if that risks trapping scroll on touch, implement dragging only with a mouse pointer and keep the links fully usable by keyboard. The stickers must remain links first and toys second.

## §8A Motion Table

| # | Trigger | Element/property | From → to | Duration/delay/stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Preloader percentage counter on cream field | empty cream → counter climbing, thirty-five percent seen → hero revealed after about 9000 ms wall-clock | total wait about 9000, sequence not recorded | not recorded | live |
| 2 | Page load | Animation container, element not recorded | opening choreography state | 1300 / 0 | linear | CDP rendered |
| 3 | Page load | Animation container, element not recorded | opening choreography state | 6000 / 0 | linear | CDP rendered |
| 4 | Page load | Animation container, instant state set | state A → state B | 1 / 0 | linear | CDP rendered |
| 5 | Page load | Animation container, element not recorded | opening choreography state | 8000 / 0 | linear | CDP rendered |
| 6 | Page load | Animation container, element not recorded | opening choreography state | 2100 / 0 | linear | CDP rendered |
| 7 | Page load | Animation container, element not recorded | opening choreography state | 1800 / 0 | linear | CDP rendered |
| 8 | Page load | Animation container, element not recorded | opening choreography state | 2300 / 0 | linear | CDP rendered |
| 9 | Page load | Animation container, element not recorded | opening choreography state | 5400 / 0 | linear | CDP rendered |
| 10 | Page load | Animation container, element not recorded | opening choreography state | 1500 / 0 | linear | CDP rendered |
| 11 | Page load | Animation container, instant state set | state A → state B | 1 / 0 | linear | CDP rendered |
| 12 | Page load | Animation container, element not recorded | opening choreography state | 8000 / 0 | linear | CDP rendered |
| 13 | Page load | Animation container, element not recorded | opening choreography state | 4500 / 0 | linear | CDP rendered |
| 14 | Page load | Animation container, element not recorded | opening choreography state | 5800 / 0 | linear | CDP rendered |
| 15 | Page load | Animation container, element not recorded | opening choreography state | 6100 / 0 | linear | CDP rendered |
| 16 | Page load | Animation container, element not recorded | opening choreography state | 6100 / 0 | linear | CDP rendered |
| 17 | Page load | Animation container, element not recorded | opening choreography state | 3400 / 0 | linear | CDP rendered |
| 18 | Page load | Animation container, element not recorded | opening choreography state | 6100 / 0 | linear | CDP rendered |
| 19 | Page load, chained | Animation container, second phase | phase one end → phase two | 8000 / delay 6100 | linear | CDP rendered |
| 20 | Page load | Animation container, instant state set | state A → state B | 1 / 0 | linear | CDP rendered |
| 21 | Continuous | Keep scrolling circular badge, rotation | 0 degrees → 360 degrees, repeating | period not recorded | not recorded | live |
| 22 | Idle hero | Hero scene sampled pixels | eighty of 18432 sampled pixels changed over about 3460 ms, about 0.43 percent | no video loop | none | live |
| 23 | Scroll | Pinned scene sequence, section reveals | scene pinned → next scene revealed, about twelve page-scrolls through the page | per-scene values not recorded | not recorded | live |
| 24 | Scroll | Hero hands, move and expand | resting reach → expanded as name scene enters | not recorded | not recorded | live |
| 25 | Scroll | Giant name and intro statement reveal | hidden or offset → full width display | not recorded | not recorded | live |
| 26 | Scroll | About, awards, concepts, philosophy scenes | each scene advances under scroll-jacking | not recorded | not recorded | live |
| 27 | Continuous | Brand marquee, horizontal scroll | names translate sideways in a loop | speed not recorded | not recorded | live |
| 28 | Click | Project title link to sub-page | home → project page, title changes | navigation, no timing recorded | none | live |
| 29 | Scroll on sub-page | Project screenshot panels reveal | hidden → shown over two page-scrolls | not recorded | not recorded | live |
| 30 | Pointer drag | Footer social stickers labelled Drag me | resting → dragged | not operated, not recorded | not recorded | live |
| 31 | Click | Reel badge | resting → unknown, not operated | not recorded | not recorded | live |

Stylesheet note: the only served stylesheet is the hosting viewer chrome, with one hundred and seventy-four transitions and fourteen animations for toolbars, menus, carts, share popups, password screens, and form widgets, durations mostly 100 to 500 milliseconds with ease, ease-in, ease-out, ease-in-out, linear, and cubic-bezier(0.56, 0.86, 0.59, 1) for a few button transforms, plus keyframes for spin, preloader rotation at 1300 milliseconds linear, shake at 500 milliseconds, and dot indicators at 2400 milliseconds in steps. None of those selectors appear in the served document, none of that chrome was visible in live observation, and none of it is site motion: do not build a toolbar, cart, share popup, password screen, or form widget from those values. The site motion evidence is the rendered container durations above plus live observation. Script evidence: the served document is a shell that loads one viewer script; no duration, ease array, stagger, stiffness, or damping literals for the site design were found in the fetched script, and no source map was available. Library guidance: reproduce the choreography with GSAP and ScrollTrigger pinning, which is free, or with CSS scroll-driven animations plus IntersectionObserver where pinning can be approximated; the badge rotation and marquee are plain CSS keyframe loops with periods you choose and label as build decisions.

## Responsive

Rendered capture at 390 pixels wide shows scroll width equal to viewport width, no horizontal overflow, and no h1. Beyond that, mobile layout is not recorded. Design for small screens as follows: the preloader counter stays centred on cream; hero hands scale to cover the corners without covering the badge; the name wraps to two lines at full width; statements drop to about 22 to 28 pixels; concept rows stack code, range, and symbol; project panels become full-width with metadata above imagery; footer stickers wrap into two rows and dragging is disabled for touch pointers so scrolling is never captured. Keep every scene reachable by ordinary scrolling if pinning is disabled, and test that the footer can be reached by keyboard alone.

## What does not exist

No heading elements in the served document and no h1 on the home page or the verified project page. No video element, no canvas, and no image elements in the served shell; all imagery is rendered by script. No prices, shop, cart, checkout, or booking flow on the site itself. No contact form was observed and none should be added. No telephone number. The displayed email had no verified mail link behind it in observation; the fictional build uses a mid-sentence placeholder address instead. No toolbar, cart sidebar, share popup, password screen, or form widget is part of the design, despite those styles existing in the hosting viewer stylesheet. The menu items, playground page, three of the four project pages, social destinations, reel badge behaviour, and sticker dragging were not operated or opened; their interiors and physics are not recorded. The exact years-of-experience numeral and the preloader percentage sequence are not recorded.

## Build

Build a scroll-driven single page plus four project pages and a playground page. Structure each scene as a full-viewport section; use GSAP ScrollTrigger or an equivalent free pinning approach to advance scenes, with a no-script and reduced-motion fallback that stacks scenes in order. Draw the hands, badge ring text, running figure, and symbols as inline SVG. Build project imagery from labelled placeholder panels and CSS interface mocks. Implement the preloader from real progress with a maximum wait so the hero always appears. Implement the marquee and badge as CSS loops. Keep display text in generic elements with aria labels and visually hidden headings for accessibility, matching the reference structure without copying its accessibility gaps. Use only fictional names and placeholder addresses throughout.

## Verify

Load the page and confirm a cream preloader with a climbing counter that resolves to the black hero without a hard-coded nine-second wait. Confirm the badge rotates slowly and that an idle five-second watch shows no video-like motion. Scroll through the whole page and confirm the scene order: hero, name, about, awards, concepts, philosophy, brands, four projects, footer, with pinning that always releases. Open project 001 and confirm the visual heading, counter rows, description, screenshot panels, and next-project area, with no price figures anywhere. Check the footer email sits mid-sentence, stickers are keyboard-usable links, and dragging never blocks touch scrolling. Resize to 390 by 844 and confirm no horizontal overflow and a two-line name. Enable reduced motion and confirm no preloader count, no pinning, no badge rotation, and no marquee movement. Search the build for any real name, brand, city, country, award body, currency symbol, or non-placeholder address and confirm zero matches.
