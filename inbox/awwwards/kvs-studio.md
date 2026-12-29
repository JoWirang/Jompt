---
title: Vantor Works — Product Design and Creative Development
sourceUrl: https://www.kvs.services
siteType: Portfolio
author: tole
tags: portfolio, creative-studio, webgl, monospace, dark
---

# Vantor Works — Product Design and Creative Development

## Role

You are a front-end developer building a one-page homepage for Vantor Works, a fictional creative studio that designs and builds digital products for fictional startups and larger fictional companies. The page is a stack of full-height chapters on a black ground: a canvas hero, a featured-work sequence, a large ASCII-text interlude, a client testimonial, a four-person team chapter, and a footer chapter carrying services, client names, social links and a step-by-step contact form styled like a terminal questionnaire. A fixed monospace header frames the whole page.

Every name, person, client, project, place and statement in this prompt is fictional and invented for the build. Do not substitute any real studio, person, client, city or product anywhere. Imagery is labelled placeholder panels only; the three-dimensional and ASCII moments are drawn with canvas or CSS shapes, never embedded media.

## Goal

One self-contained page that feels like a black terminal crossed with a design-studio poster: warm light-grey monospace type at small sizes, hairline structure, curly-brace labels such as {THE WORK WE DO}, and one loud signal-orange reserved for buttons, cursors, selected answers and small punctuation marks. Copy is terse and uppercase in the chrome, sentence case in the longer statements. Motion is measured, not decorative guesswork: text labels scramble into place over 450 ms with a 40 ms stagger, chapter fades run at 500 ms to 1200 ms, a marquee loops at 25000 ms, and small interface changes run at 150 ms to 300 ms, all detailed in §8A. Where a duration is not recorded, do not invent one. Load nothing external and play no audio by default.

## Rules

- Use only the fictional studio name, people, clients, projects and copy written in this prompt.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Tints are those same colours at reduced opacity.
- Type is described by character only. Do not name or load any proprietary font; use a generic monospace stack for almost everything, with a generic sans-serif stack only where a large display line needs it.
- Motion must follow §8A, whose timings come from measured stylesheet values and script literals. Desktop rendered-capture (CDP) timings measured for this build are tabled in §8A; the mobile capture pass did not complete, so mobile-only timings are not recorded, and anything not listed is not recorded and must rest settled — no invented fades, slides, parallax or reveals.
- The sound toggle is a label only in this build: it flips between ON and OFF, starts OFF, and plays nothing. Never autoplay audio.
- Respect reduced-motion preferences: stop the marquee, flicker, pulse and scramble effects, show every label in its final text at once, and remove transitions.
- All links point to in-page anchors or to addresses ending in .example. The contact address, where one is needed, is hello@vantor-works.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: fictional fintech dashboard on a dark ground".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The contact form never sends anything anywhere: completing it shows a local confirmation line only.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Black `#000000` — page ground, header ground, and text on orange fills.
- Warm light grey `#c5c4c2` — primary type, labels, rules and placeholder strokes on black.
- Signal orange `#ff5500` — buttons, the form cursor block, selected answers, degree marks and other small accents; also used at very low opacity as a faint grid veil.
- White `#ffffff` — hover state for links and options, and the strongest emphasis text.
- Pale grey `#f0f0f0` — occasional light panel fill behind dark placeholder linework.
- Dark grey `#2a2a2a` — secondary panel and placeholder fill.
- Mid grey `#444444` — muted numerals, such as the step numbers in the contact form.

Type character: a monospace face carries nearly the whole page — header, labels, buttons, form and footer — mostly uppercase, around 12–14 px with line-height near 1.4 for chrome and near 1.0 for tight stacked lines. Curly braces wrap many labels, for example {SOCIALS} and {THOSE WHO CHOSE US}. Large statement lines stay in the same monospace character but scale up dramatically, stacked in short rows with words spaced across the full width. Body paragraphs in the team chapter are monospace at a readable size with generous leading. Numerals are tabular where counts and coordinates appear. Corner radii are essentially square; the orange buttons are flat rectangles with black semibold text.

## §2 Fixed header

A fixed header row over the chapters, black ground, monospace uppercase, warm light grey. At the left, a compact geometric wordmark placeholder for the fictional studio, linking back to the top. Next, a three-line stacked note reading "{Premium design and / development partner. / Delivering excellence}". Next, a two-line location label reading "{Northport/}" over "{Fictionland}". At the right, a sound control labelled {SOUND} with ON and OFF options side by side; the active option is signal orange, the inactive one warm light grey, and the control starts on OFF and plays nothing. An orange block labelled "Contact" sits at the far right on wide screens and scrolls to the contact chapter. On narrow screens the header compresses to three columns — wordmark, centred location label, and a MENU button — and the stacked note and Contact block disappear. MENU opens a full-screen black overlay with large uppercase links to Work, Studio and Contact plus the .example contact address; choosing a link or pressing Escape closes it, and the button label becomes CLOSE while open. The overlay's open and close timing is not recorded, so it appears and disappears without invented animation. Header items brighten toward white on hover using the measured interface transition in §8A, and brace labels scramble into place as specified there.

## §3 Canvas hero

The first chapter fills the viewport on black. Behind everything sits a full-bleed canvas placeholder: a dark three-dimensional-looking arrangement of geometric blocks and a large fictional letterform, drawn with flat shapes in dark grey, warm light grey linework and a single orange accent, labelled discreetly "Placeholder: interactive 3D studio mark". It must never block reading or clicking, and under reduced motion it is a still composition.

Over the canvas, a statement is set in large monospace rows, words spread across the width with overflow masks so each word can rise into place: "{Every solution is crafted with / purpose, ensuring exceptional / quality and result}". The rise timing is not recorded, so with scripting disabled or reduced motion the statement is simply present and readable. Beneath it, small stacked lines repeat the studio shorthand "{VW}", the tagline "{Premium design and development partner, delivering excellence}", and fictional coordinates "48.1000° N, 17.2000° E" with the degree marks in signal orange. One orange rectangular button with black semibold text, labelled "Hold the motion", pauses the canvas drift when pressed and changes its label to "Resume the motion"; pressing it again resumes. Whether the canvas reacts to pointer movement beyond this is not recorded, so add no invented pointer physics.

## §4 Featured work

The second chapter presents six fictional projects as a stacking sequence: each project panel is full-height, and as the visitor scrolls the next panel covers the previous one, so the chapter feels like a deck of large cards. A small brace label reads {FEATURED WORK}. Each panel carries a large labelled placeholder image area, the project title in braces, a row of tool tags in braces, a year, a role line, a client line, and two short paragraphs. Project panels cross-fade as they take over, using the measured project fade in §8A; the scroll distance per project is not recorded, so keep the stacking simple and robust rather than inventing a precise scrub distance.

The six fictional projects, in order:

1. {LEDGERLY} — tags {FIGMA} {HTML/CSS} {REACT} {TYPESCRIPT}; year 2024; role "Lead product designer"; client "Ledgerly Systems". Paragraphs: a fictional finance tool that simplifies document and invoice handling for small businesses, and a browser companion that pulls uploads from the visitor's existing workflow instead of forcing a separate login.
2. {NORTHBANK} — tags {FIGMA} {PHOTOSHOP} {ILLUSTRATOR} {MIRO}; year 2024; role "Design partner"; client "Northbank Group". Paragraphs: a fictional banking dashboard rebuilt around one clear daily balance, and a design system that let the client's team ship new screens without waiting on the studio.
3. {Petal} — tags {FIGMA} {ILLUSTRATOR} {JITTER} {MIRO}; year 2023; role "Brand and product design"; client "Petal Health". Paragraphs: a fictional wellbeing app with a calm booking flow, and a visual identity built from one orange dot and generous black space.
4. {CHAPTERLY} — tags {FIGMA} {PHOTOSHOP} {MIRO} {FIGJAM}; year 2023; role "Product design"; client "Chapterly Media". Paragraphs: a fictional reading platform whose chapter view keeps one idea on screen at a time, and an editor that made long-form publishing feel like writing in a notebook.
5. {TEAMFIELD} — tags {FIGMA} {PHOTOSHOP} {ILLUSTRATOR} {FIGJAM}; year 2022; role "Design and frontend"; client "Teamfield Ltd". Paragraphs: a fictional hiring tool that replaced spreadsheet shortlists with one shared board, and a component library the client still uses.
6. {SOLOFIT} — tags {FIGMA} {PHOTOSHOP} {ILLUSTRATOR} {FIGJAM}; year 2023; role "Creative development"; client "Solofit Spaces". Paragraphs: a fictional service turning underused city rooms into bookable private training spaces, and a ground-up redesign of its website and app around a clear booking flow.

Each placeholder panel is labelled with the project name and a short description of the fictional screen it stands for. No project opens a detail page in this build; panels are informational, and any link on a panel points to the contact chapter.

## §5 ASCII interlude

Between work and testimonial sits a full-height interlude on black: three enormous stacked lines reading "WHAT IF THIS", "IS THE SIGN" and "TO COLLABORATE", rendered as ASCII-style character art — the letterforms built from dense monospace glyphs in warm light grey at reduced opacity, with a screen-blend feel over the black ground. A canvas may draw the glyph field; a static preformatted block with the same character texture is an acceptable fallback, and it is what reduced-motion and no-script visitors get. The glyph field's ripple behaviour and timing are not recorded, so keep any pointer response subtle and unanimated rather than inventing ripple speeds. The whole interlude is one large link to the contact chapter, with an accessible label naming that destination, since the ASCII lines themselves are decorative.

## §6 Testimonial and team

The testimonial chapter is mostly black space with one long client quote set in large uppercase monospace rows, words spaced across the width: a fictional client saying, in invented words, that they had no idea the problem was this complex, did not expect it to be solved this elegantly, and that what the studio built goes beyond getting it done — it is a mindset, a level of care and execution that truly stands out. Beneath the quote, brace labels read {STRAIGHT FROM THE CLIENT}, then the fictional attribution "{MARA LINDQVIST}" and "{MANAGING DIRECTOR, LEDGERLY APPLICATIONS}". Words brighten as the pointer passes over them; that highlight timing is not recorded, so make it instant. A faint orange grid veil at very low opacity, built from the signal orange at reduced opacity on a 6 px grid, breathes over this chapter using the measured pixel-breathe timing in §8A.

The team chapter introduces four fictional people. A row of four brace-labelled buttons — {ANNA VOROS}, {TOMAS REIN}, {PRIYA NAIR} and {LEO MARSH} — selects whose portrait placeholder and biography are shown; the selected name is signal orange, the others warm light grey. Switching cross-fades the portrait and text using the measured fade in §8A. Each biography is set in narrow monospace columns of short lines. The four fictional biographies, in substance: Anna leads product design with a focus on structure, clarity and performance, across fictional AI tools, software platforms and scalable digital systems; Tomas leads full-stack engineering with a focus on system architecture and long-term performance, building products that are as stable as they are sophisticated; Priya, as creative developer, crafts immersive digital experiences through storytelling, turning environments into memorable narratives; Leo, as creative developer, is a master of ideas and optimisation, turning complex digital experiences into seamless journeys that are as elegant as they are performant. Portrait areas are labelled placeholder panels, never photographs.

## §7 Footer, services and contact form

The final chapter is the footer and contact chapter combined, on black, monospace, uppercase, warm light grey. A grid of brace-labelled blocks includes: {THE WORK WE DO} followed by a stacked service list — {WEB DESIGN}, {DIGITAL PRODUCT DESIGN}, {CONVERSION RATE OPTIMISATION}, {MOTION & INTERACTION DESIGN}, {FRONTEND DEVELOPMENT}, {BACKEND DEVELOPMENT}, {WEB APPS}, {NATIVE APPS}, {BROWSER EXTENSIONS}, {AI APPS} and {AI AGENTS}; one wide orange button with black semibold text reading "CREATE WHAT OTHERS WON'T DARE TO", which opens the contact form below; {THOSE WHO CHOSE US} followed by a stacked fictional client list — {Ledgerly}, {Northbank}, {Petal}, {Chapterly}, {Teamfield}, {Solofit}, {Harbourly}, {Fintra}, {Loopwork}, {Meridian}, {Atlas Spatial} and {Designfield}; the fictional legal line {VANTOR WORKS STUDIO LTD}; the location {NORTHPORT, FICTIONLAND}; and {SOCIALS} with short links labelled LKDN, YT and IG pointing to .example addresses. A marquee strip may repeat the studio name and tagline along one edge, looping with the measured marquee timing in §8A; it pauses under reduced motion.

The contact form opens as a terminal questionnaire under the heading "LET'S PARTNER... PLEASE FOLLOW THE STEPS BELOW". Steps appear one at a time, each numbered in mid grey, each answered before the next is revealed: what the studio can do for you (select one or more from the service list); budget currency, then budget range; expected impact on the business from 1 to 10; your name; company name; email; project details; and where you heard about the studio (select one or more). Text steps show a blinking orange cursor block — the measured pulse in §8A — and a "PRESS ENTER ↵" hint; pressing Enter or the hint advances. Selectable options appear with the measured option-appear timing and staggered delays in §8A, turn white on hover, and turn signal orange and bold when selected. A final orange "SEND REQUEST" button completes the form locally and replaces it with confirmation lines including "REQUEST SUBMITTED" in white; nothing is transmitted, stored or emailed. A CLOSE control dismisses the form and returns focus to the orange button that opened it. Validation is gentle: an empty text step simply does not advance, with no error banners.

## §8A Motion Table

Timings below are measured stylesheet values and script literals, confirmed and extended by a desktop CDP rendered capture (1440×900). The mobile capture pass did not complete, so mobile-only timings are not recorded. Anything not listed is not recorded.

CDP-measured rows from the desktop capture (genuine events only; preloader background-colour transitions and a canceled flicker event were excluded as loader/canceled artifacts):

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page shown (CDP) | Orange grid veil (pixel-transition) | Opacity breathe, looping | 2800 ms | 0 ms | ease-in-out (per-keyframe) |
| Page shown (CDP) | Marquee track | Horizontal loop | 25000 ms | 0 ms | linear |
| Enter prompt appears (CDP) | Enter-trigger label and its text block | Opacity and transform rise | 1200 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Label appears / hover | Brace labels and orange button text | Character scramble into final text | 450 ms | 40 ms stagger per line | not recorded |
| Chapter or panel enters | Fade-up blocks | Opacity and rise | 1200 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Team member switches | Portrait and biography | Opacity cross-fade | 600 ms | 0 ms | ease-in-out |
| Project panel takes over | Featured-work panels | Opacity and transform fade | 500 ms | 0 ms | cubic-bezier(0.2, 1, 0.3, 1) |
| Form step opens | Selectable options | Fade and slide in from 8 px left | 180 ms | 320 ms plus 90 ms per option | not recorded |
| Form step active | Orange cursor block | Opacity pulse, looping | 800 ms | 0 ms | not recorded |
| Form busy state | Loading bar | Slide across, looping | 1500 ms | 0 ms | linear |
| Testimonial chapter shown | Orange grid veil | Opacity breathe, looping | 2800 ms | 0 ms | ease-in-out |
| Flicker text shown | Flicker label | Opacity flicker, alternating | 100 ms | 0 ms | not recorded |
| Footer shown | Marquee strip | Horizontal loop | 25000 ms | 0 ms | linear |
| Footer shown, narrow variant | Marquee strip | Horizontal loop, faster variant | 18000 ms | 0 ms | linear |
| Hover / state change | Links, options and buttons | Colour and background-colour change | 300 ms | 0 ms | not recorded |
| Hover / state change | Small interface elements | Opacity change | 200 ms or 250 ms | 0 ms | not recorded |
| Hover / state change | Default interface transition | Measured stylesheet value | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page loads | Hero statement words | Rise from overflow masks | not recorded | not recorded | not recorded |
| Scroll | Chapter stacking and canvas drift | Panels cover previous chapter | not recorded | not recorded | not recorded |
| Menu button | Menu overlay | Open and close | not recorded | not recorded | not recorded |
| Sound toggle | ON / OFF options | Active option recolours | not recorded | not recorded | not recorded |

## Responsive

Responsive behaviour was not verified in rendered capture for this build, so treat the following as layout intent drawn from the measured stylesheet breakpoints, not as verified viewport behaviour. The stylesheet switches layout around 640 px, 768 px, 1024 px, 1280 px and 1536 px widths. Intent: on wide screens the header shows wordmark, stacked note, location, sound control and orange Contact block in one row, the footer blocks sit in a multi-column grid, and statement lines span the full width; below roughly 1024 px the Contact block and parts of the header note drop away; below roughly 768 px the header becomes the three-column wordmark / location / MENU arrangement, the footer grid collapses to one column, form steps stack with smaller type, and the ASCII interlude scales down to fit the width without horizontal scrolling. Interpolate sensibly between these widths with fluid type, and do not claim a specific breakpoint behaviour beyond collapsing the header and footer before they collide. The page must never scroll horizontally at any width.

## What does not exist

- No project detail pages, case-study articles, blog, pricing page, careers page or account area.
- No real studio, person, client, city, product or social profile anywhere in the build.
- No consent or cookie banner, popup, newsletter prompt, award badge or chat widget.
- No embedded photographs, video, audio, maps, 3D model files or external fonts — labelled placeholder panels and canvas-drawn shapes only.
- No working sound, no form submission to any server, and no analytics.
- No invented animation durations beyond §8A, and no parallax or scroll-jacking beyond the simple chapter stacking.

## Build

Build one self-contained page with inline styles and script, no external requests. Structure: fixed header; menu overlay; main element holding hero, featured-work, ASCII interlude, testimonial, team and footer/contact chapters in that order; contact form inside the final chapter, hidden until opened. Chapters are real headings in document order so the page reads sensibly with scripting disabled, in which case every chapter stacks vertically, all form steps are visible as a plain form, and the canvas areas show their labelled placeholders. Every control is a real button or link with a visible focus outline in signal orange. Scramble labels must expose their final text to assistive technology at all times. Placeholder panels are dark-grey or pale-grey boxes with warm-grey hairline borders and a centred monospace label. The sound toggle starts OFF, is labelled for assistive technology, and never loads audio.

## Verify

- Palette contains only the seven measured hex values; no proprietary font is named or loaded; all links are anchors or .example addresses.
- Scramble labels settle at 450 ms with 40 ms stagger; fades run at 500 ms, 600 ms and 1200 ms as tabled; marquee loops at 25000 ms; no other animation durations appear anywhere.
- Header collapses to wordmark, location and MENU on narrow screens; menu opens, closes on Escape, and returns focus.
- Six fictional projects stack in order with titles, tags, years, roles, clients and paragraphs intact; team switcher shows all four fictional people.
- Contact form advances step by step, requires each answer before revealing the next, and ends with a local "REQUEST SUBMITTED" confirmation without any network request.
- No banner, badge, popup or chat widget exists; sound stays off and silent; reduced motion stills the marquee, flicker, pulse and scramble.
