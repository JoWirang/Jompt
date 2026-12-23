---
title: Stillseek — The Creative Sidekick for Visual References
sourceUrl: https://flim.ai/
siteType: Art, Culture & Media
author: agot
tags: film stills search, visual references, moodboards, theme switcher, creative tools
---

# Stillseek — The Creative Sidekick for Visual References

## Role

You are a senior front-end designer and creative developer building a complete, polished one-page marketing site for a fictional visual-reference search platform for storytellers. You care about near-black ink on white, enormous tight display type, small mono labels, five switchable colour themes, a watchful eye mascot, and motion that feels like a film cutting room: quick, confident, and rhythmic. Every company, client, statistic, and contact detail in this specification is fictional placeholder content. Build the experience described here as a self-contained page; do not copy any real company identity, client work, film still, photography, or copy from elsewhere.

## Goal

Create a long scrolling homepage that opens with a compact header, a theme switcher, and a giant wordmark hero with a search bar, proves itself with a brand logo carousel, introduces the library with animated counts, then alternates dark title screens with light feature sections for search, creative tools, and collaborative boards, and closes with a newsletter row and a dense footer. Theme switching, dropdown menus, a mobile menu, an eye mascot that follows the pointer, split-word heading reveals, smooth scrolling, and scroll-triggered entrances must all work. Motion should feel like one system: a dominant in-out curve for script-driven movement, short ease-in-out feedback for controls, and playful eye and cursor details that never block reading.

## Rules

- Use only the fictional brand, clients, themes, and contact details written in this prompt.
- Treat every film still, photograph, logo, and video as a labelled media placeholder with a descriptive caption, an aspect ratio, and a tasteful gradient or pattern fill; never hotlink real film imagery.
- Write all copy in English, in a confident creative voice, with quantities written as words where they read as claims.
- Keep the dominant script easing consistent across movement unless a row in the motion table names a different curve.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order; the theme switcher and search bar must work without a pointer.
- Respect reduced-motion preferences for every animation, including smooth scrolling, split-word reveals, the logo carousel, the eye mascot, and looping video placeholders, which must pause and show posters.
- Do not add a working search index, an account dashboard, a pricing table, a blog index, live chat, a cookie banner, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address hello@stillseek.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Ink is #141414, paper white is #FAFAFA, pure white is #FFFFFF, light grey is #E9E9E9, mid grey is #D9D9D9, muted grey is #737373, dark grid grey is #414149, and cobalt accent is #0440E2. The page ground alternates white feature sections with full-viewport ink title screens carrying white type, and hairline grid rules in light grey structure the light sections.

Five switchable themes recolour accents, the eye mascot, and selected surfaces without changing layout. Festival uses green #21935B, light green #30A81D, orange #FF8400, and yellow #FECC33. Shadow uses greys #EBEBEB, #A7A7A7, #737373, and #2D2D2D. Dream uses pale yellow #FEFFB5, deep blue #060317, dark violet #200736, violet blue #656BFF, red #A30805, and soft tints #F2F0F9, #9D98B3, and #3D3663. Velvet uses dark red #540019, light pink #F7A1E7, pink #EC24C8, red #AF0035, near-black blue #00002F, and pale pink #FFEBF1. Orbit uses cobalt #0440E2 with ink, white, and the grey scale. Switching themes cross-fades accent colours; text contrast must stay readable in every theme.

Typography pairs a bold grotesque sans for display and interface text with a mono face for eyebrows, labels, counts, and buttons. A free pairing in the same spirit is a neutral grotesque with a true monospace; choose licensed or freely available fonts and do not embed proprietary files. Display headings scale fluidly: the jumbo hero wordmark runs from 164px to 380px, first-level display headings from 49px to 160px, second-level from 36px to 120px, and third-level from 36px to 92px, all at weight five hundred, line height eighty-six percent, and letter spacing of negative two hundredths of an em. Rendered capture at a wide desktop viewport measures the large section headings near 150px with 129px line height. Interface text is 14px to 18px, mono labels are 12px uppercase with open tracking, and body copy is 16px. Layout is full-bleed with generous side padding, so title screens feel like cinema title cards.

Script-driven motion uses one dominant curve family: power2.inOut for most entrances, theme changes, and panel movement, power2.out for arrivals that should settle softly, power2.in for exits, and a single power3.inOut for the largest heading movement. Interface feedback in the stylesheet uses ease-in-out at 200ms to 400ms, dropdown movement uses plain ease at 300ms, and the eye mascot uses ease-out at 500ms to 1000ms. Where script and stylesheet values overlap, preserve the rendered timing named in the motion table.

## §2 Header, dropdowns, and theme switcher

The header is compact and fixed in spirit: a slim bar near 58px tall holding navigation links labelled Home, Product, Pricing, Teams, and Blog on the left and centre, with Log-in and Sign-up actions on the right. The Product link opens a dropdown listing Database, Search, AI Tools, and Workflow; a Resources link opens a second dropdown. Nav link text and its small icon transition transform and opacity over 200ms with ease-in-out on hover and when active, a behaviour confirmed in rendered capture. Small header buttons change colour and background colour over 300ms linear, and mobile header buttons change colour over 300ms linear.

Dropdown content links move with a transform over 300ms with ease, their arrow icons transition transform and opacity over 300ms with ease, and the dropdown chevron rotates over 300ms with ease. Rendered capture confirms groups of six dropdown links transitioning transform and opacity together at 300ms ease when a menu opens. Menus open on hover and on keyboard focus, close on escape and on focus leaving, and never trap the pointer.

A theme switcher sits near the top of the page as a vertical stack of five labelled rows, each row near 40px tall, naming Festival, Shadow, Dream, Velvet, and Orbit. Selecting a theme recolours the page accents, the eye mascot iris, and selected surfaces. The switcher icon fades with opacity over 200ms with ease-in-out, the switch button changes colour over 200ms with ease-in-out, and its background pill slides with a transform over 200ms with ease-in-out. Theme changes themselves are script-driven over 500ms on power2.inOut so colours melt rather than snap. The switcher is a real radio group with arrow-key movement, and the chosen theme persists for the visit only.

On smaller screens the navigation collapses behind a menu button. Mobile dropdown links rotate their chevrons over 300ms with ease, and the mobile panel lists the same destinations plus Log-in and Sign-up. The menu button carries an expanded state, and the open panel keeps focus inside until closed.

## §3 Hero, eye mascot, search bar, and logo carousel

The hero fills the first viewport. A giant jumbo wordmark for the fictional platform dominates the upper area, with a line reading The Creative Sidekick, a rotating audience line reading Made for Directors, Designers, Agencies, and Art directors in turn, a statement reading Built for Storytellers, and a filled Sign up now button. The audience words swap with script timing: each word enters and leaves over 500ms on power2.inOut, staggered by 100ms when split into words or 50ms when split more finely. Under the copy sits a wide search bar placeholder labelled Search with a keyboard-shortcut hint showing the command key and a slash; focusing it or pressing the shortcut focuses the input, and submitting shows a gentle non-functional notice, since no real index exists on this page. Two square looping video placeholders in one-by-one frames sit within the hero collage, muted, inline, and labelled as moving reference clips; they play only while visible and rest on posters under reduced motion.

An eye mascot watches from the hero. The whole eye transitions transform over 1000ms with ease-out as it leans toward the pointer, its inner scale settles over 500ms with ease-out, the pupil follows over 500ms with ease-out, and the iris changes background colour over 400ms with ease-out when the theme changes. Playful states exist for repeated poking: an annoyed state shakes the inner eye over 100ms infinite and slows the inner scale and pupil to 2000ms ease-out, a furious state shakes over 80ms infinite, and a shocked state flickers a cross mark over 100ms linear infinite alternate, while the cross itself moves over 330ms with ease-out. The eye is decorative, hidden from assistive technology, and rests still under reduced motion or on touch devices. A custom cursor label appears over interactive collage areas, fading with script timing over 200ms, and disappears on leave; the native cursor returns whenever the label is hidden.

Under the hero, a brand strip headed Trusted by the brands shaping culture carries a carousel of fictional client wordmark placeholders. The carousel track moves continuously and pauses on hover, on focus within, and under reduced motion; the carousel container transitions filter over 500ms linear as it warms from muted to full ink on hover. Logos are monochrome labelled placeholders, never real brand marks.

## §4 Library introduction and counts

A long introduction section opens with a mono eyebrow reading What is Stillseek, a display statement reading A new language of visual expression, and a supporting line about building on a complete platform for storytelling. Six library counts follow as large mono figures with labels, written as words in copy: six hundred thousand videos, seven and a half thousand movies, one hundred eighty thousand animations, more than two million stills, eight thousand music videos, one and a half thousand television series, and nine thousand advertisements. Counts count up once when they enter view, using script timing over 800ms on power2.out with a 50ms stagger, and show their final values immediately under reduced motion.

The introduction continues into a database story headed Find your influences at the large display size, with a paragraph about diving into a complete visual library curated to surface the references that shape creative direction, and a Learn more link. A slider of still placeholders moves through the section, each frame labelled with a fictional scene description and aspect ratio; slider dots change background colour and colour over 100ms. Headings in this section reveal by split words: words rise and fade over 700ms on power2.out with a 50ms stagger, triggered once on entry. The whole page scrolls smoothly with an eased scroll layer that yields to native scrolling under reduced motion, on touch devices, and whenever the visitor uses keyboard scrolling.

## §5 Platform, search, and creative tools

A platform story pairs a 32px bold heading reading Search Beautifully, Create Purposefully with a paragraph for those who sketch with references, speak in moodboards, and shape ideas frame by frame, closing with a pricing link. Beside it, a search interface placeholder shows a query row, filter pills, and a grid of still placeholders that reshuffle with script timing: cards move over 500ms on power2.inOut with a stagger amount of 200ms across the grid when a filter pill is selected. Filter pills are real buttons with pressed states.

A full-viewport ink title screen follows, headed AI Tools in mono, then Tools to Unlock Creativity at the large display size in white, with a line reading Trained for style, tuned for creators. The title screen heading reveals over 1000ms on power3.inOut as it enters, and the screen itself is a scroll-triggered pin-free moment: content settles, then releases into the next light section without hijacking scroll.

The creative tools section pairs a 32px bold heading reading Generate and Edit with a paragraph about transforming ideas into artistic visions and a Check it out link. Below, three capability rows read Combine ideas, Create a magic board, and Preset, each with a labelled before-and-after placeholder pair. Hovering a pair cross-fades the after state over 500ms on power2.inOut; on touch, tapping toggles it. A small set of floating still cards drifts and occasionally rotates a full turn with script timing: each drift runs at a per-card duration between 500ms and 1000ms with a random delay up to 2000ms, refreshed on a 2500ms interval, and an occasional card rotates over its drift duration. Drifting stops under reduced motion and when the section leaves view.

## §6 Workflow, boards, newsletter, and footer

A second ink title screen headed Workflow in mono, then Shape Ideas Together at the large display size, with a line about accelerating projects and collaborating from one place, mirrors the earlier title screen timing. The workflow section pairs a 32px bold heading reading Save, Collaborate and Share with a paragraph about collecting loved images in boards and sharing them with a team, clients, or the world, plus a Learn more link. Three board cards labelled Save, Collaborate, and Share hold still placeholders; an eye-shaped clip reveal opens over each card on hover through a two-step script timeline of 500ms per step, widening an ellipse clip from flat to round, and closes on leave. Cards are keyboard focusable and reveal on focus as well.

A closing band repeats the audience line, Made for Directors, Designers, Agencies, and Art directors, with Built for Storytellers, then a newsletter row with an email input and a subscribe button. Submitting runs a script transition over 500ms on power2.inOut: the button dims to half opacity while pending, then a thank-you message replaces the form, or an error message appears if the address is invalid. Nothing is sent anywhere; the demo resolves locally. The input wrapper, success, and error states all share that 500ms timing.

The footer is dense and mono-labelled. Columns list Product destinations Database, Search engine, and Workflow; audiences such as Teams, Advertising, Music video, Fashion, Director treatment, and Video games; resources such as Moodboard, Visual reference tool, Film stills, and Movie scene finder; and company links Pricing, Blog, Privacy Policy, and Terms and conditions. Social marks for two fictional channels sit as monochrome placeholders, and a copyright line names the fictional platform with the year written as a word. Footer links use the 200ms ease-in-out nav feedback. An accordion pattern exists for small screens and frequently asked questions: rows expand with grid-template-rows over 400ms with ease-in-out, their icon wrappers change colour and background colour over 400ms with ease-in-out, and their icons rotate over 400ms with ease-in-out. Toggle pills and checkboxes share the same 400ms ease-in-out timing for their sliding knobs and check marks.

## §8A Motion Table

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nav link hover or active | Link text transform | Resting to shifted | 200ms | ease-in-out | None | CSS transition, or WAAPI | Instant change | CDP rendered |
| Nav link hover or active | Link icon transform and opacity | Hidden to shown | 200ms | ease-in-out | None | CSS transition, or WAAPI | Instant show | CDP rendered |
| Theme switcher interaction | Switcher icon opacity | Dim to full | 200ms | ease-in-out | None | CSS transition, or WAAPI | Instant change | CDP rendered |
| Theme switcher interaction | Switch button colour and background pill transform | Resting to selected | 200ms | ease-in-out | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Theme selection | Page accent colours and surfaces | Previous theme to new theme | 500ms | power2.inOut | None | GSAP, or WAAPI | Instant recolour | JS-literal |
| Dropdown open | Content links transform and opacity, group of six | Lowered and transparent to resting | 300ms | ease | None | CSS transition, or WAAPI | Instant show | CDP rendered |
| Dropdown open | Chevron rotate | Level to rotated | 300ms | ease | None | CSS transition, or WAAPI | Instant rotate | CDP rendered |
| Dropdown link hover | Arrow icon transform and opacity | Hidden to shown | 300ms | ease | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Header button hover | Button colour and background colour | Resting to highlighted | 300ms | linear | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Pointer moves near hero | Eye transform lean | Centred to leaning | 1000ms | ease-out | None | CSS transition, or WAAPI | Eye rests still | CDP rendered |
| Pointer moves near hero | Eye inner scale and pupil transform | Resting to following | 500ms | ease-out | None | CSS transition, or WAAPI | Eye rests still | CDP rendered |
| Theme selection | Eye iris background colour | Previous accent to new accent | 400ms | ease-out | None | CSS transition, or WAAPI | Instant recolour | CSS-measured |
| Repeated eye poking | Annoyed eye shake | Side to side | 100ms, infinite | Not stated | None | CSS keyframes, or WAAPI | No shake | CSS-measured |
| Repeated eye poking | Furious eye shake | Side to side, faster | 80ms, infinite | Not stated | None | CSS keyframes, or WAAPI | No shake | CSS-measured |
| Eye shocked state | Cross mark flicker | Visible to hidden and back | 100ms, infinite alternate | linear | None | CSS keyframes, or WAAPI | Static cross | CSS-measured |
| Eye state change | Cross mark transform | Resting to shown | 330ms | ease-out | None | CSS transition, or WAAPI | Instant show | CSS-measured |
| Hero audience rotation | Audience word swap, split words | Outgoing word to incoming word | 500ms, stagger 50ms to 100ms | power2.inOut | None | GSAP with SplitText, or WAAPI | Words swap instantly | JS-literal |
| Collage area hover | Custom cursor label opacity | Hidden to shown and back | 200ms | Not stated | None | GSAP, or WAAPI | Native cursor only | JS-literal |
| Logo carousel hover | Carousel filter | Muted to full ink | 500ms | linear | Carousel pauses on hover | CSS transition, or WAAPI | Track rests, full ink | CSS-measured |
| Counts enter view | Library count figures | Zero to final value | 800ms, stagger 50ms | power2.out | Once on entry | GSAP with ScrollTrigger, or IntersectionObserver plus WAAPI | Final values shown | JS-literal |
| Heading enters view | Split-word heading reveal | Words lowered and transparent to resting | 700ms, stagger 50ms | power2.out | Once on entry | GSAP with SplitText and ScrollTrigger, or WAAPI | Instant show | JS-literal |
| Filter pill selection | Still grid reshuffle | Previous arrangement to new arrangement | 500ms, stagger amount 200ms | power2.inOut | None | GSAP with Flip, or WAAPI | Instant rearrangement | JS-literal |
| Title screen enters view | Large title heading reveal | Lowered and transparent to resting | 1000ms | power3.inOut | Once on entry, no pinning | GSAP with ScrollTrigger, or WAAPI | Instant show | JS-literal |
| Capability pair hover or focus | Before and after cross-fade | Before state to after state | 500ms | power2.inOut | None | GSAP, or WAAPI | Instant swap | JS-literal |
| Floating cards idle | Card drift and occasional full rotation | Resting to drifted | 500ms to 1000ms per card, random delay up to 2000ms, refreshed every 2500ms | Not stated | Pauses off-screen | GSAP, or WAAPI | Cards rest still | JS-literal |
| Board card hover or focus | Ellipse clip reveal, two steps | Flat ellipse to round ellipse | 500ms per step | Not stated | None | GSAP timeline, or WAAPI | Instant reveal | JS-literal |
| Newsletter submit | Form to pending to success or error | Form to message | 500ms | power2.inOut | None | GSAP, or WAAPI | Instant swap | JS-literal |
| Accordion toggle | Row grid-template-rows and icon | Closed to open | 400ms | ease-in-out | None | CSS transition, or WAAPI | Instant open | CSS-measured |
| Toggle or checkbox change | Knob and check mark transform and background | Off to on | 400ms | ease-in-out | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Slider dot change | Dot background colour and colour | Inactive to active | 100ms | Not stated | None | CSS transition, or WAAPI | Instant change | CSS-measured |
| Page scroll | Smooth scroll easing layer | Native steps to eased glide | Continuous while scrolling | power2.inOut family | Whole page, yields to keyboard and touch | Lenis, or native scrolling | Native scrolling | JS-literal |

Rendered capture confirms the stylesheet timings for nav feedback at 200ms ease-in-out, dropdown groups at 300ms ease, and the eye at 1000ms and 500ms ease-out. Script-driven movement runs on a request-animation-frame timeline and does not appear as discrete rendered animation events, so those rows are labelled by their script literals: durations cluster at 100ms, 200ms, 500ms, 700ms, 800ms, and 1000ms, easing is dominated by power2.inOut with power2.out for arrivals, and staggers run from 20ms to 300ms with 50ms most common. Preserve those clusters rather than inventing new curves.

## Responsive

At wide desktop widths the jumbo wordmark approaches its 380px ceiling, large section headings measure near 150px, title screens fill the viewport height, and feature sections pair 32px bold headings with placeholder grids. Below tablet widths the fluid display scale takes over, heading sizes follow the viewport formulas in the palette section, and grids drop from four columns to two. On mobile the hero wordmark and headings follow the lower ends of their fluid ranges, the navigation collapses behind the menu button, the theme switcher becomes a horizontal row of five compact pills, the search bar stays full width with its shortcut hint hidden, board and capability cards stack, and footer columns become accordion rows. The rendered mobile pass at a 390px viewport shows no horizontal overflow. Tap targets stay at least 44px tall, the eye mascot rests still on touch, smooth scrolling yields to native touch scrolling, and looping video placeholders keep their square frames.

## What does not exist

There is no working search index, no account dashboard, no pricing table, no checkout, no blog index, no live chat, no cookie banner, no real film still, no real client logo, and no social feed. The search bar, filter grid, capability pairs, and newsletter form are local demonstrations that never send data anywhere. Themes recolour accents only; they never change layout, copy, or imagery. The eye mascot and custom cursor are decorative and never required to operate the page. The only looping motion is the logo carousel while not hovered, the muted square video placeholders while visible, the floating card drift while its section is on screen, and the eye shake states after repeated poking.

## Build

Build one self-contained page with semantic landmarks: a header with navigation, dropdowns, and account actions; a theme switcher as a radio group; a main column in the order hero with eye and search bar, logo carousel, library introduction with counts, platform and search story, ink title screen, creative tools, ink title screen, workflow boards, audience band with newsletter, then a dense footer. Define the palette, five theme accent sets, and fluid type scale as design tokens. Implement script motion with a timeline library and scroll triggers, or with WAAPI and an intersection observer as the free alternative, keeping the duration and stagger clusters from the motion table. Split headings into words only for reveal, restoring plain text for assistive technology. Use labelled placeholder blocks with aspect ratios and gradient fills for every still, logo, board, and video poster. Keep all copy fictional, write quantities as words, and keep the fictional contact address hello@stillseek.example out of sentence-final position wherever it appears.

## Verify

Switch through all five themes and confirm accents melt over 500ms while text stays readable and the eye iris follows over 400ms. Open each dropdown by hover and keyboard and confirm the six-link group moves over 300ms with ease and escape closes it. Move the pointer around the hero and confirm the eye leans over 1000ms with pupil follow at 500ms, then poke it repeatedly to see the annoyed and furious shakes. Scroll the full page and confirm split-word headings rise over 700ms with a 50ms stagger, counts finish near 800ms, title screens reveal over 1000ms without pinning, and nothing replays on the way back up. Submit the newsletter with a valid and an invalid address and confirm the 500ms pending, success, and error states. Resize to a 390px viewport and confirm stacked cards, compact theme pills, accordion footer, and no horizontal overflow. Finally, sweep the page for any real brand name, currency symbol, sentence-final example address, or unlabelled media, enable reduced motion and confirm smooth scrolling, drift, carousel, eye, and video all rest, and confirm every interactive element is reachable and visibly focused by keyboard.
