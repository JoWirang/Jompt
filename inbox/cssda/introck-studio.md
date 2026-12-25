---
title: Cobaltfield Studio — Websites People Feel Before They Read Them
sourceUrl: https://introck.studio/
siteType: Agency & Studio
author: agot
tags: dark studio, giant type, char roll, case list, quiz form
---

# Cobaltfield Studio — Websites People Feel Before They Read Them

## Role

You are a senior front-end developer building a dark, confident one-page homepage for a fictional digital studio. You are fluent in semantic HTML, modern CSS, character-split text animation, scroll-triggered reveals, smooth scrolling, and precisely timed hover choreography. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, client, price, or claim that the specification does not describe.

## Goal

Build one long homepage for Cobaltfield Studio, a fictional team that designs, builds, and animates websites. The argument of the page is emotional: people do not love websites, they love the feelings websites evoke, and this studio creates those feelings. The page opens on black with an enormous two-word studio name over a muted looping video placeholder, then argues its case through numbered chapters: feeling as the first step to trust, expertise and services, projects that speak louder than words, a services index, a team manifesto with bracketed letters, and a free-consultation quiz form. Type is huge, colour is almost only black, white, and warm beige, and motion is character rolls, line rises, blur clears, and slow colour flips.

All brand names, client names, people, and copy in this specification are fictional placeholders invented for this build. Every photograph and video is a labelled placeholder box; do not hotlink, embed, or reproduce any real logo, screenshot, or artwork. Budget ranges in the quiz are written in words, never with currency symbols.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The studio is Cobaltfield Studio. The four fictional clients are Ledgerly, Persona Lane, Evomart, and Gass Global. Never write any real company, client, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: the hero film area and every case cover are labelled boxes with a dashed inner border and a caption such as "Placeholder: showreel film" or "Placeholder: project cover". The hero placeholder carries a slow drifting gradient so the page still feels alive; it must not load a video file.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and reduced-motion behaviour.
- Smooth scrolling is part of the feel: wheel input eases the page rather than jumping, but keyboard scrolling, anchor jumps, and reduced-motion visitors keep native behaviour.
- Accessibility: visible focus states on every link, button, and form control; the quiz is fully keyboard operable; menu button carries aria-expanded; Escape closes the menu and returns focus.

# Replica Specification

## §1 Palette and type

Near-monochrome with one warm accent. Black ground, white type, beige light sections, peach for the single warm button.

- Ground black: #000000. Type white: #FFFFFF. Warm beige: #ECDDD2, used as the light-section ground and as the end stop of the service-card hover gradient from #FFFFFF to #ECDDD2.
- Peach accent: #FFD1B1, text colour of the warm button variant on black.
- Mid grey: #CDCDCD for hairlines and secondary labels on light ground. Soft grey: #979797 for muted meta text.
- Translucent whites for glass chips and overlays: white at 30 percent; translucent blacks for scrims: black at 10, 30, and 70 percent. A faint diagonal sheen gradient from grey at 10 percent to dark grey at 10 percent may sit on dark cards.
- Case and service rows invert on hover: ground becomes the white-to-beige gradient, text becomes black, over 500ms.

Type is a neo-grotesque sans for everything except the giant display words, which use a high-contrast display face with tight letter-spacing; both are system stacks in this build, display falling back to a serif-free condensed stack with weight 400. Root font size scales with viewport width on desktop so rem-based sizes breathe; on phones sizes are fixed. Key sizes at desktop: hero studio name 23rem, line-height 130 percent in the specimen sense but visually stacked tight, letter-spacing -0.92rem, with a soft white glow text-shadow (16.782px blur at 15 percent white, 1.007px at 50 percent). On phones the hero name is 7.7rem, letter-spacing -0.308rem, stacked in a column; measured at 390px wide it renders at 80.08px. Chapter headings run 4rem to 4.5rem; section statements 3.5rem to 4.2rem; service names 2.4rem to 2.8rem; body and labels 1.2rem to 1.6rem; small meta 1rem to 1.2rem, often lowercase. Labels in square brackets such as [ I ], [ II ], [ III ] mark chapters, and single bracketed letters [ S ], [ T ], [ U ], [ D ], [ R ] run down the manifesto like a spine. Long runs of the letter I form decorative rules inside statements. Everything is lowercase except sentence starts in body copy and the bracket labels.

Layout: full-bleed sections, generous side padding (5rem desktop, 1.5rem phone), hairline rules between rows, a fixed-feeling absolute header over the hero, and a footer that repeats the navigation. The hero is exactly one viewport tall. Sections alternate black and beige; the services index and manifesto sit on black, cases on black with beige hover, the quiz on beige.

## §2 Header, menu, and hero

Header: absolute at the top, full width, z-index 100, pointer-events none except on interactive children. Desktop grid columns roughly 66.6rem, 36.9rem, 20.3rem, then flexible columns; padding 2rem by 5rem. Left: the wordmark "cobaltfield.studio" with an underline that sweeps in on hover over 600ms. Centre: nav list home, free consultation, about studio, our projects, services, contacts, each link with a sweeping underline and colour transition 600ms. Right: language toggle buttons, a live clock showing local time, and the year. All header text transitions colour over 600ms so it can invert over beige sections. On phones the header becomes a flex row, padding 1.2rem by 1.5rem, wordmark left and a Menu button right.

Menu overlay: full-screen black panel, opacity transition 600ms, large lowercase links stacked (home, free consultation, about studio, our projects, services, contacts), social links labelled messaging, photo feed, and portfolio, a language toggle, and the year. Links roll their characters on hover. Escape or the close control dismisses it; body scroll locks while open.

Hero: position relative, height 100vh, overflow hidden, padding 10rem top and 13rem bottom on desktop, 6rem and 3rem on phones. Background: the showreel placeholder, a dark drifting gradient panel with the caption "Placeholder: showreel film", dimmed by a black gradient scrim rising from the bottom. Top row: three value words spread across the width, Interaction, Trust, Result, each rising in on load. Centre-left statement in large type: "People don't love websites. They love the feelings they evoke. We create those feelings." with lines rising and blur clearing. A pill button "Get a decision" with the character-roll hover. Bottom: the giant studio name in two words spread to opposite edges, "cobaltfield" left and "studio" right on desktop, stacked on phones, characters rising from below their masks on load with a 30ms stagger. A preloader veil with the wordmark fades out over 300ms before the hero choreography starts; it must never block content for more than a moment and is skipped entirely for reduced-motion visitors.

## §3 Chapter one: feeling, and chapter two: expertise

Chapter marker [ I ] with the line "Feeling is the first step towards trust". A statement heading: "Our goal is to create websites that are not only appealing, but also help businesses make themselves heard, reveal their potential, and remain memorable." Words rise line by line. Beside or below it, a second statement with key words emphasised by size: "Websites that appeal to emotions, spark interest, and inspire action." A row of three image placeholders in varied aspect ratios drifts at slightly different speeds while scrolling. Hairlines separate the chapter from what follows.

Chapter marker [ II ]: "What we are experts in and what services we can provide". A tag cloud of capability chips: Website from scratch to launch, Visual builder, Classic CMS, Motion design, Creative front-end, Back-end, Creation of a brand book. Chips invert on hover over 500ms. Then a closing line for the chapter, marker [ III ]: "They lead to action because they are designed to be felt, not just viewed." with a pill button "Start working with us" that scrolls to the quiz.

## §4 Cases

Heading block: small label "cases", then the statement "Our projects speak about us better than any words could", with a long run of the letter I as a decorative rule inside the statement. A table-like list with column labels Client, Project, Niche. Four fictional case rows, each a full-width hairline-separated row: Ledgerly, a customer-relationship integration project, niche software services; Persona Lane, a personal-brand marketing project, niche social media agency; Evomart, a gaming-platform project, niche online games; Gass Global, a community platform, niche community. Each row shows the client name large, the project name, the niche, a cover placeholder thumbnail, and a "Go to the site" button with character roll; a secondary social link sits beside two of the rows. Hovering a row floods it with the white-to-beige gradient, text flips to black over 500ms, the thumbnail scales slightly, and the button inverts. Rows reveal on scroll with line rises. A "View all cases" pill button closes the section. Clicking a row is inert in this build except for a pressed state; no external navigation.

Between cases and services, a call-to-action band: marker [ I ], statement "The perfect opportunity to create a web project that will leave behind not just an impression, but a result that can begin today", and a large link "Let's create this together" scrolling to the quiz, its underline sweeping over 600ms.

## §5 Services index

Marker [ S ] and the heading "Services", then marker [ T ] with "what we are experts in and what services we can provide". Five service cards in a stacked list, each a hairline row with a large lowercase name, an option list, and a round arrow button: project from scratch to launch (Landing, corporate website, online store); Web design, user interface and experience (Website, online store, app, Interface); development (Classic CMS, visual builder, front-end, back-end); branding (Logo, Packaging, Corporate identity); graphics (motion, other) with a sub-list Presentations, Creatives, commercial offers, Social Media. Card padding 2.5rem by 1.6rem. Hover floods the card with the white-to-beige gradient (opacity 500ms), text and arrow flip to black (colour 500ms), option items stagger their colour flip. The arrow button is the black variant and inverts to white text on the light flood. Under the list, a wide pill button "discuss project details" scrolls to the quiz. On phones cards stack with options wrapping two per row.

## §6 Manifesto and foundation statement

Marker [ U ]: "We are a team" followed by a long decorative I-rule and "that trustworthy" as printed, keeping the slightly unpolished grammar of a team writing in a second language. Marker [ I ]: "Behind each of our projects is a team that works not just for the sake of it, but to give you more than just a result." Marker [ N ]: "We dive deep, look for solutions, and care about your project as if it were our own." Marker [ D ]: "And it is important to us that you will feel after working with us." with I-rules woven through. Marker [ T ]: "That is why our websites work, and cooperation with us means confidence in every step." Marker [ R ]: "this deserves attention". Each statement reveals with word rises and blur clearing; the bracket letters sit in a left rail.

Foundation statement in large type: "You are looking for reliable contractors who don't need to prove that they can handle even the most difficult projects. And we are looking for those who will gain this experience together with us. We are the foundation that will support projects that will not be forgotten. We are the Cobaltfield team, which grows stronger with every project." A portrait placeholder of the team sits beside the final lines, captioned "Placeholder: team photograph".

## §7 Free-consultation quiz and footer

Quiz section on beige, marker [ o ]: heading "free consultation on creating a website", marker [ c ] with the note "This is our honest step to ensure that you fully understand our approach and vision for your project before you decide to entrust us with your budget." Five numbered steps, one visible at a time with a progress indicator: [ 01 ] "How should we address you?" text input; [ 02 ] "What is the approximate budget?" four radio options written in words: three to five thousand, five to ten thousand, ten to twenty thousand, twenty thousand and more; [ 03 ] "Your contact phone number:" with the hint that the team will reply in a messaging app; [ 04 ] "Your messaging number:" marked optional; [ 05 ] "Would you like to tell us something?" marked optional, textarea. Back and next buttons; the next button fades to disabled opacity 400ms when the current step is invalid. Radio and select options transition colour and background over 400ms; text inputs transition border colour over 500ms. Final button "discuss project details" shows an in-page thank-you state; nothing is sent anywhere. Under the form: "No time to wait for feedback? Write to us:" with three contact links labelled messaging, photo feed, and portfolio.

Footer on black: wordmark, nav list repeated (home, free consultation, about studio, our projects, services, contacts), social links, language toggle, and the year line. Footer links sweep underlines over 600ms and fade on hover over 600ms. A giant outlined studio name may close the page at low opacity, cropped by the bottom edge.

## §8A Motion Table

Sources are labelled per row. "CDP rendered" means the animation was recorded running in a real browser engine during capture, with its rendered duration and delay. "CSS measured" means the timing was read from stylesheet declarations. "JS literal" means the value was read from script constants. Where the rendered record and the stylesheet disagree, both are stated and the rendered duration wins. The original build drives most motion from a JavaScript animation library with scroll triggers and a smooth-scroll layer; those tweens run on requestAnimationFrame and do not appear as browser animation events, so their rows are labelled JS literal with the exact constants read from the bundles, while the CSS colour and opacity transitions around them were recorded rendered. Every row can be built with plain CSS, the Web Animations API, and IntersectionObserver; the free alternative column names the library equivalent if preferred. Reduced-motion behaviour for every row is governed by the global rule at the end of this section unless a row says otherwise.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load, after preloader | Preloader veil, opacity | opacity 1 to 0, then removed | 300ms | ease | Plays once, never blocks | CSS transition; alternative: none needed | CDP rendered |
| 2 | Page load | Hero studio name characters, transform | translateY 200 percent inside masks to 0 | 800ms, stagger 30ms per character | power3.out equivalent cubic-bezier(0.22, 1, 0.36, 1) | Plays once after veil | Web Animations API with split text; alternative: GSAP, which is free | JS literal |
| 3 | Page load | Hero value words and statement lines, transform and filter | translateY 100 percent, blur 15px to rest | 800ms, stagger 100ms, delay 600ms for the value row | power3.out | Plays once | IntersectionObserver plus Web Animations API; alternative: GSAP ScrollTrigger, which is free | JS literal |
| 4 | Scroll into view | Chapter statements, words and lines, transform and filter | translateY 100 percent, blur 15px, opacity 0 to rest | 800ms, stagger 50ms to 100ms, random order variant for tag clouds | power3.out | Scroll-triggered at 85 percent viewport, once | IntersectionObserver; alternative: GSAP ScrollTrigger | JS literal |
| 5 | Scroll into view | Image placeholders and case thumbnails, clip and scale | scale 1.15 and clipped inset to rest | 1000ms, stagger 0ms | power2.out equivalent cubic-bezier(0.33, 1, 0.68, 1) | Scroll-triggered, once; slight parallax drift after | CSS transition plus scroll listener; alternative: GSAP ScrollTrigger | JS literal |
| 6 | Hover | Pill button characters, transform | character roll translateY 0 to minus 150 percent, duplicate below | 500ms, stagger 50ms per character, reverses on leave | power4.out equivalent cubic-bezier(0.16, 1, 0.3, 1) | Not scroll linked | Web Animations API; alternative: GSAP timeline | JS literal |
| 7 | Hover | Pill button fill layers, transform | two pseudo-element layers sweep up in sequence | 600ms each, second delayed 200ms; delays swap on hover | cubic-bezier(0.4, 0, 0.2, 1) | Not scroll linked | CSS transition | CSS measured |
| 8 | Hover | Case rows and service cards, colour and background | white text on black to black text on white-to-beige gradient | 500ms colour, 500ms gradient opacity | ease | Not scroll linked; also flips as rows pass viewport centre on touch | CSS transition | CDP rendered, dozens of events |
| 9 | Hover | Nav, footer, and wordmark underlines, transform | scaleX 0 to 1, origin left | 600ms | ease | Not scroll linked | CSS transition | CSS measured |
| 10 | Scroll | Header text colour over beige sections | white to black and back | 600ms | ease | Driven by section under header | CSS transition plus IntersectionObserver; alternative: none needed | CSS measured |
| 11 | Menu toggle | Menu overlay, opacity; links rise | opacity 0 to 1; links translateY 40px to 0 | overlay 600ms; links 800ms stagger 50ms | ease overlay; power3.out links | Locks body scroll while open | CSS transition plus Web Animations API; alternative: GSAP | CSS measured and JS literal |
| 12 | Quiz step change | Step panels, opacity and transform | outgoing fade and slide left, incoming from right | 400ms | power2.inOut equivalent cubic-bezier(0.65, 0, 0.35, 1) | Not scroll linked | Web Animations API; alternative: GSAP | JS literal |
| 13 | Quiz interaction | Radio options, inputs, next button | option colour and background flip; input border colour; button disabled fade | options 400ms, inputs 500ms, button 400ms | ease | Not scroll linked | CSS transition | CSS measured |
| 14 | Continuous scroll | Smooth-scroll layer | wheel delta eased into page position | continuous, lerp about 0.1 per frame | exponential ease-out | Whole page; disabled for keyboard and reduced motion | Hand-written lerp loop; alternative: Lenis, which is free | JS literal pattern |
| 15 | Scroll | Hero placeholder drift and chapter image parallax | translateY offset proportional to scroll | continuous, scrubbed | linear scrub | Scroll-linked, clamped | Scroll listener with transform; alternative: GSAP ScrollTrigger scrub | JS literal pattern |
| 16 | Hover | Case row button label and arrow | label opacity and arrow translate | 500ms | ease | Not scroll linked | CSS transition | CSS measured |

Global reduced-motion rule: inside a prefers-reduced-motion reduce block, the preloader is skipped, characters and lines appear in final position with no rise and no blur, parallax and smooth scrolling are disabled so the page scrolls natively, hover floods and underlines become instant or 1ms, the menu appears without fade, and quiz steps swap instantly. Nothing moves continuously, and no content depends on animation to become visible.

Timing census behind the table, for the builder's intuition: CSS transitions cluster at 600ms for chrome (header, menu, underlines, button fill), 500ms for content floods and inputs, and 400ms for quiz controls. JavaScript tweens cluster at 800ms power3.out for text reveals, 500ms power4.out for character rolls, and 1000ms power2.out for image entrances, with staggers of 30, 50, and 100ms. If a new micro-interaction is needed, reach for 500ms ease first and justify anything longer.

Honest capture caveats: this specification was assembled from fetched HTML, CSS, and JavaScript bundles plus a headless browser capture with scripted scrolling and hovering, not from a live manual browsing session. The capture recorded 84 animation events in the scroll pass and 29 in the hover pass, almost all genuine 500ms colour transitions from case and service rows inverting; one 300ms preloader fade in each pass is an artefact of loading and is listed only so the builder can reproduce the veil. Library-driven tweens run on requestAnimationFrame and produce no browser animation events, so rows 2 to 6, 12, 14, and 15 carry exact constants read from the bundles rather than rendered timings. Mobile behaviour is partly read from media queries (the single 768px breakpoint) and partly from a 390px capture pass, where the hero name measured 80.08px with no horizontal overflow and the page measured about ten thousand pixels tall.

## Responsive

One breakpoint governs the layout: 768px. At and above it, desktop paddings, the header grid, the two-word hero name spread edge to edge, and rem scaling with viewport width apply. Below it, side padding drops to 1.5rem, the header becomes wordmark plus Menu button, the hero name stacks at 7.7rem, chapter statements shrink to about 2.4rem, case rows stack client over project over niche with the thumbnail full width, service options wrap, the manifesto rail letters move inline before each statement, and the quiz steps go full width with large tap targets. Hover floods remain available on touch as tap states, and rows also invert as they cross the viewport centre so the effect is not hover-only. Nothing may cause horizontal overflow at 390px; the giant name, I-rules, and bracket labels must wrap or crop inside their sections.

## What does not exist

- No pricing table, packages, or checkout; the quiz budget step is the only money-adjacent element and it is written in words.
- No blog, news, careers page, or team member profiles beyond the manifesto.
- No client logos; case rows are typographic with placeholder covers.
- No chat widget, cookie banner in this build, newsletter form, or account area.
- No autoplay sound, no real video file, no external links that leave the page except inert placeholder anchors.
- No light-mode toggle; black and beige sections are fixed by design.

## Build

Build one HTML file. Structure: preloader veil, header, menu overlay, main with hero, chapter one, chapter two, cases, call-to-action band, services, manifesto, foundation statement, and quiz, then footer. Split hero name, button labels, and statement lines into character or line spans in JavaScript, preserving accessible text via aria-label on the parent and aria-hidden on the spans. Reveals use one IntersectionObserver; character rolls use the Web Animations API with play and reverse on hover. Smooth scrolling is a small lerp loop that yields to keyboard, anchors, and reduced motion. The quiz is a five-step state machine with validation gating the next button and an in-page thank-you state. The header clock updates once per second. Keep all copy fictional, all media labelled placeholders, and the file fully functional offline with no console errors.

## Verify

- Open the file offline: no network requests, no console errors, content visible with scripting disabled.
- Load: veil fades in 300ms, hero characters rise with 30ms stagger, value words follow after 600ms.
- Hover every pill button: characters roll over 500ms with 50ms stagger and reverse on leave; fill layers sweep with the 200ms delay swap.
- Scroll: statements rise and unblur at 800ms, images settle from scale 1.15, header colour flips over beige at 600ms.
- Hover case rows and service cards: gradient flood and text flip complete in 500ms.
- Run the quiz end to end with keyboard only, including optional steps and the thank-you state.
- Check 390px width: no horizontal overflow, hero name near 80px, menu opens and closes with Escape.
- Enable reduced motion: no veil, no rises, native scrolling, instant floods.
- Search the file for real-world names and currency symbols: none outside the source line in the header.
