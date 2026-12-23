---
title: Milo Varen — A Career Walked in Dots
sourceUrl: https://www.andreysol.in/
siteType: Portfolio
author: tole
tags: portfolio, timeline, canvas, career, case-study
---

# Milo Varen — A Career Walked in Dots

## Role

You are a senior creative front-end developer and interaction designer building a single-page personal portfolio for a fictional product designer who used to write front-end code. One strong spatial idea, executed precisely; typography and timing do the persuading. Every name, employer, project, date range, and line of copy in this specification is fictional and must be used as written or in the same spirit; do not substitute real people, real companies, or real products.

## Goal

Build a full-viewport, scroll-driven career timeline that the visitor literally walks through. A fixed canvas dot field fills the screen behind everything. As the visitor scrolls (or swipes), the journey advances through nine stops: an introduction, seven chronological work chapters from 2018 to the present, and a contact stop. A persistent heads-up display (HUD) frames the scene: name and contact links at the top, the current chapter's text panel on the left, a stop rail for jumping between chapters, a small progress knob on a track, and a quiet scroll cue. Inside several chapters, project entries open as case sheets — a light, paper-like overlay panel with its own scroll area, a top bar, and a close control — without leaving the page. Calm, exact, a little playful, never noisy.

One long scroll journey, not stacked sections. Canvas and HUD stay fixed; each stop change re-presents the panel with a staggered rise while a large word assembles letter by letter.

## Rules

- One page, one journey. No separate routes are required except a single secondary "Photographs" link in the contact area, which may point to a placeholder.
- The canvas dot field is the background of the whole experience, fixed behind the HUD. It must never block text selection or clicks on HUD controls.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- No stock photography and no external images. Any visual that would be a screenshot, poster, or photograph is a labelled placeholder box (for example, "[Placeholder: project poster, 4:3]") with a flat fill and a hairline border.
- Contact links use placeholder addresses only, in the form hello@milo-varen.example and https://links.milo-varen.example/messages. Never use a real address or domain.
- Colour is used sparingly: near-black, warm off-white, one muted grey, and a single burnt-orange accent reserved for the case-sheet theme and small highlights. Do not introduce additional hues.
- Type does the hierarchy work. Do not add drop shadows, gradients, glassmorphism, or rounded "card" styling beyond the small radii specified.
- Motion must respect a reduced-motion preference: when the visitor prefers reduced motion, disable the looping cues and letter/rise entrances and present each stop's text immediately.
- All interactive elements are real buttons or links, reachable by keyboard, with a visible focus state. The stop rail buttons carry both a year range and a chapter name so they make sense out of visual context.
- Copy tone: plain, first person, specific, slightly dry. Numbers instead of adjectives; no marketing superlatives.

## Replica Specification

### Overall structure

The document is a single scrolling page whose visible scene is fixed. Behind everything sits a full-viewport canvas rendering a field of small dots. Above it, a fixed HUD layer (pointer-events none except on its controls) contains: a top bar, a left text panel, a stop rail, a progress track with a knob, a scroll cue, a hover preview card, and a case-sheet overlay that appears above all of it when a project is opened. The underlying scroll length is long — plan for about 9,500px of scroll travel at a 1440×900 desktop viewport and about 8,900px at 390×844 — divided into nine stops. Scrolling advances the active stop; the rail can also jump directly to any stop, and a "Start at 2018" button on the introduction stop begins the walk.

The nine stops, in order: (1) Hi / Intro, (2) 2018–19 Northloop Studio, (3) 2020–21 Paperplane Works, (4) 2022–23 Harborline, (5) 2023–24 Freelance, (6) 2024–26 Verity Systems, (7) 2026 Atelier Brum, (8) 2026 Tallynest, (9) Now / Contact. Each work chapter follows the same anatomy: chapter heading with employer and years, a role line, one paragraph of narrative, a short list of concrete responsibilities or outcomes, and a "Stack:" line in small mono type. Some chapters embed one or more project entries; activating a project entry opens its case sheet.

## §1 Palette and type

Palette (measured values, seven maximum — use only these):

- Near-black ink and dark ground: #0c0c0d
- Deepest background tone: #0b0b0c
- Warm off-white paper: #f3f3f0
- Warm bone text on dark: #ece9e3
- Pale stage grey for placeholder surfaces: #e3e3de
- Burnt-orange accent (case sheets, small highlights): #e85d00
- Bright orange variant for dark case sheets: #ff730f

Hairlines and dimmed text are ink or bone at reduced opacity (about 16–55%); invent no extra hex. Main scene is dark (near-black ground, bone text); case sheets invert to paper with burnt-orange accent; the side-project sheet uses the dark variant with bright orange and a pale stage. HUD text uses difference blending against the canvas for legibility.

Typography, described by character rather than by name:

- Display and body sans: a grotesque sans with slightly condensed proportions, clean terminals, and a range of weights; used for the big name, chapter headings, and body copy. Headings are medium weight, tight letter-spacing, sentence case.
- Mono: a technical monospace with clear digit shapes, used for labels, year ranges, the stop rail, stack lines, buttons, and small annotations. Mono labels are typically 11–13px, sometimes uppercase with modest tracking for eyebrows, more often sentence case.
- Sizes: body copy 15–16px with generous line-height (about 1.55); secondary text 13–14px; mono labels 11–13px; chapter headings fluid between about 26px and 42px; the introduction name fluid between about 40px and 80px; a large year or word display fluid between about 38px and 60px. Fluid sizes use viewport-relative clamps with the stated minimums and maximums.
- Gutter: fluid, clamp between 16px and 28px based on viewport width. All HUD elements align to this gutter.
- Radii are small and functional: 6px on the preview card and placeholder boxes, 3–4px on small chips, fully round (999px) only on pill-shaped controls and the progress knob, 50% on dots. One large sheet corner treatment may use about 14px. Nothing else is rounded.
- Layout: left panel about a third to two-fifths of desktop width; right side stays open for the dot field and large word. Narrative measure about 42–52 characters.

## Introduction stop

The first stop is a quiet title card over the dot field. Top bar: the name "Milo Varen" at the left (a button that returns to this stop from anywhere), and contact links at the right — Email, Messages, Profile, Photographs — in small mono type. The left panel carries a screen-reader-friendly main heading "Milo Varen, product designer", a lead paragraph, a short note, and a begin control.

Lead copy, in this spirit: "Product designer, ex-front-end developer. I wrote front-end code for about seven years before moving to design." Note copy: "Below are the places I worked, in order, from 2018 to now." Begin control: a button labelled "Start at 2018 ↓", followed by a hint line that reads "or scroll down" on pointer devices and "or swipe up" on touch devices; swap the hint based on hover capability, not screen width alone. A small mouse-shaped scroll cue sits near the bottom with a dot that travels downward inside it on a loop; on touch devices the cue becomes a swipe indicator. The large name assembles letter by letter behind or beside the panel on arrival (see §8A). Nothing else competes: no portrait photo, no badges, no statistics row.

## Chapter: Northloop Studio, 2018–19

Heading: "Northloop Studio, 2018 — 2019". Role line: "Junior front-end developer". Narrative: a small digital agency building websites for clients; the first job in front-end; most sites plain hand-written pages, a few in a component framework; designers handed over layouts and the work was building them faithfully and checking against the design until the page matched the idea; several projects always ran at once, so planning time came early. Responsibility list: built new layouts and kept legacy ones alive; worked directly with the design team; worked with the back-end team; ran several projects in parallel, each with its own deadline; shipped first projects in a component framework. Stack line: "Stack: semantic markup, stylesheet preprocessor, vanilla scripting, a utility library, component framework". This chapter has no case sheet; it is text only, establishing the rhythm before projects appear.

## Chapter: Paperplane Works, 2020–21

Heading: "Paperplane Works, 2020 — 2021". Role line: "Front-end developer → team lead". Narrative: a creative studio known for experimental, animation-driven websites where every site was an experiment; joined as a junior and a year and a half later led a front-end team of five; worked side by side with designers on complex layouts and a lot of motion, making it feel right and run fast on real devices; five projects in two years, most on tight deadlines. Responsibility list: close partnership with designers on experimental layouts; animation at the core — scroll scenes, transitions, generative graphics; helped designers balance visual impact with usability and speed; profiled rendering so heavy pages stayed smooth; mentored juniors, then led a team of five. Stack line naming a component framework, a meta-framework, a motion library, a vector-animation player, a creative-coding library, a typed language, and a stylesheet preprocessor — all described generically.

Three project entries live in this chapter, each opening a case sheet:

1. "Northgate Mutual — insurance site with online sales, led the front-end team" (2021). Case sheet copy: an insurer's website with two jobs, look nothing like insurance and sell policies online; five developers and very little time; work split by complexity so animated pages and product forms moved in parallel; the team wrote its own form builder, after which form pages came together much faster; card animations drawn in a motion-design tool, played through a vector-animation player, following scroll position; menus run on a motion library; everything profiled, bottlenecks removed one by one.
2. "Fieldnotes Quarterly — digital magazine, a design experiment on every page" (2020). Case sheet copy: a magazine about how a heavy industry goes digital; every page its own experiment, event cards you can drag around, lines of text that never stop running; most motion from a motion library; much of the time went into making it run well on most devices.
3. "Signalhouse — navigation through animated posters, generative graphics" (2021). Case sheet copy: a site for an automated-control-systems maker; visitors navigate through animated posters; scrolling switches the poster, a click carries you into the project with no visible page change; posters drawn in a motion-design tool and brought to the browser with a vector-animation player, tested repeatedly to keep rendering light; inner pages carry generative graphics that react to scrolling and to the cursor.


## Chapter: Harborline, 2022–23

Heading: "Harborline, 2022 — 2023". Role line: "Front-end developer, Fleet desk". Narrative: a taxi and ride-hailing service whose business product lets fleet companies manage drivers, rides, and reports; built dashboards, reports, and forms with the product designer daily; then began proposing changes to tables and hierarchy, not only building them; two-week sprints, daily stand-ups, weekly retros, so everyone knew where the product was going. A team line: "Team: 5 developers · 2 QA · product designer · product manager". Responsibility list: new fleet features in a component framework with a state library; dashboards, ride reports, tables, and charts; multi-step forms, filters, and role-based screens; moved legacy code to the modern framework; estimated tasks and planned sprints with the team; worked with QA on every feature; proposed better hierarchy and table layouts. Stack line described generically.

## Chapter: Freelance, 2023–24

Heading: "Freelance, 2023 — 2024". Role line: "Alder & Pine Ventures: website and admin panel". Narrative: whole projects alone, from first call to deploy; the main one a fund backing early-stage technology companies in a distant region; clients arrived with an idea and left with structure, interface, code, and a content system they could run themselves; server rendering tuned for load speed, a headless content system behind it, so the fund's team adds companies, news, and people without a developer. Responsibility list: public website for the fund; admin panel so the team edits everything themselves; server rendering and load speed; hosting on two cloud platforms; whole cycle alone, from structure to deploy. Stack line described generically.

Two project entries: "Alder & Pine Ventures — venture fund backing early-stage technology" (2023), whose case sheet repeats the fund story from the client's side (what it invests in, its portfolio, a way for founders and investors to get in touch; built with server rendering; content system behind it; the team adds companies, news, and people themselves); and "Lantern Yard — gaming community site with heavy motion" (2024), a smaller entry whose case sheet is brief: a community site for players, built on a component framework with a motion library, poster-like pages and scroll scenes.

## Chapter: Verity Systems, 2024–26

Heading: "Verity Systems, 2024 — 2026". Role line: "Senior front-end developer". Narrative: an identity-verification and anti-fraud platform for businesses worldwide; marketing's special projects, product pages, and the page builder the team now assembles reports from; sat with designers before any of it was built. Responsibility list: planned layout, behaviour, and usability with designers up front; complex visuals into maintainable components, the UI kit kept in sync with the design tool; animation-heavy landing pages that still load fast; led two developers, reviewed their code and UI decisions. Stack line described generically.

This chapter lists six special-project entries as compact links or buttons, each with a one-line descriptor: "Green Ribbon — campaign site with a film"; "The Fraud Games — fraud trends staged as a sporting event"; "How the Trick Works — story of how scammers operate"; "Machine, Friend or Foe — interactive piece on machine ethics"; "Global Fraud Index — research with a ranking"; "The Verity Review — compliance media". Keep them visually lighter: hairline-separated list, name left, descriptor right.

## Chapter: Atelier Brum, 2026 — now

Heading: "Atelier Brum, 2026 — now". Role line: "Product / UI designer". Narrative: a business platform for real-estate investment fund management; from information architecture down to components and the design system — reporting, dense tables, analytics; the screens are under NDA, and the copy says so plainly instead of teasing. Responsibility list: requirements first-hand from the business, turned into design decisions; reporting dashboards, multi-column tables, analytical widgets; design system — components, patterns, visual language; UX reviews of hierarchy, layout, and flows; design critiques, presenting the reasoning in product terms; work in a design tool and mostly in AI-assisted design and coding tools, described generically. Stack line described generically. No case sheet, no placeholder screenshots; the absence is the point.

## Chapter: Tallynest, 2026 — now (side project)

Heading: "Tallynest, 2026 — now". Role line: "Side project, with a friend". Narrative: a net-worth tracker for people with money in several currencies — accounts in different currencies add up to one number; responsible for the design; made the design system that the phone app and the web version are built on. Responsibility list: product decisions and the structure of the app; design system for phone and web; weekly check-in flow — keypad, voice, and screenshots; home, assets, goals, and insights screens; landing page. Stack line described generically.

Its case sheet is the longest, dark variant, structured as a product tour with labelled placeholder screens: introduction (add accounts, update weekly, see one number; phone app main, web follows; flat deep backgrounds, glass only on the floating layer; expanded display numerals); phone sections — Home (the total, change since last check-in, scrubbable chart, goal, accounts), Weekly check-in (one account card at a time; keypad, "Same as before", dictation, bank screenshots), Account (own-currency and main-currency balance, chart, history; debts subtracted, credit cards described as red in words only), Insights (one question per card); web sections — Overview, Assets table grouped by purpose, Goals with forecast, Command palette. Mono captions under each placeholder.

## Contact stop

The final stop returns to quiet. Heading "Contact". The email address hello@milo-varen.example as a large, plain link, then a short list: Messages, Profile, Photographs — each a placeholder link in the form https://links.milo-varen.example/messages, https://links.milo-varen.example/profile, https://links.milo-varen.example/photographs. No contact form, no availability badge, no "let's work together" headline. The dot field settles; the rail shows the final stop active. A small footer line may repeat the name and role in mono type. That is the whole ending.

## Stop rail, progress, and preview card

The rail is a vertical (desktop) list of nine stop buttons fixed at the side of the viewport, each showing a year range and a chapter name in mono type: "Hi / Intro", "2018–19 Northloop Studio", "2020–21 Paperplane Works", "2022–23 Harborline", "2023–24 Freelance", "2024–26 Verity Systems", "2026 Atelier Brum", "2026 Tallynest", "Now / Contact". The active stop is full-opacity; inactive stops are dimmed. Clicking a stop scrolls the journey to that chapter. A thin progress track with a small round knob reflects overall journey progress; the knob moves along the track as the visitor scrolls. A "next" affordance and a small tip label may appear near the bottom indicating the following stop. On desktop, hovering a rail stop or a project entry shows a preview card: a small floating panel, about 340px wide (capped at 26vw), 6px radius, containing a labelled placeholder visual and the stop or project name; it follows the hovered item's position, anchored toward the right side of the scene, and disappears when the pointer leaves. The preview card never intercepts clicks.

## Case sheet overlay

Opening a project entry raises a case sheet above the scene: a dimming shade over the whole viewport (a button, so clicking the shade closes the sheet), and a sheet panel with a top bar showing the word "Case" and a "Close ✕" button, and a scrollable content area below. The sheet is paper-toned (or dark for the side-project case), with its own heading, role line, narrative, stack line, and labelled placeholder boxes for visuals. The sheet scrolls independently; the journey behind it does not move. Closing returns focus to the project entry that opened it. The sheet entrance is a clip-path reveal combined with the content rising (see §8A); do not use a generic fade-and-scale modal treatment. Only one sheet is open at a time.

## §8A Motion Table

Evidence priority used here: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. Anything not observed is marked "not recorded" — do not invent timings for it.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load / stop change | Panel heading, lead, note, begin block | Rise: opacity 0→1, translateY 12px→0, staggered per element | 600ms | 280ms, 360ms, 440ms by element order | cubic-bezier(.2,.7,.1,1) |
| Stop change | Large name / word letters | Each letter rises from translateY 110% inside a clipped line, staggered per letter | 700ms | about 300–580ms across letters, roughly 35ms steps | cubic-bezier(.2,.9,.25,1.12) |
| Idle, introduction | Scroll-cue dot | Travels downward inside the mouse outline, fading in then out, looping | 1500ms | 0ms | cubic-bezier(.5,0,.2,1) |
| Idle, introduction | Begin hint arrow | Gentle vertical nudge, translateY 0→3px→0, looping | 1600ms | 0ms | ease-in-out |
| HUD ready state | Rail, panel furniture, cue | Opacity fade-in once the scene is ready | 900ms | 0ms | ease |
| Hover on stop / project | Preview card | Opacity 0→1 with a slight transform settle, origin at right edge | opacity 250ms, transform 350ms | 0ms | cubic-bezier(.2,.8,.2,1) for transform |
| Case sheet open | Sheet panel | Clip-path reveal sweeping the sheet into view | 950ms | 0ms | cubic-bezier(.2,.8,.2,1) |
| Case sheet open | Sheet inner content | Transform settle with a slight overshoot, plus opacity | transform 1050ms, opacity 450ms | 140ms | cubic-bezier(.2,.9,.25,1.06) for transform |
| Case sheet open | Sheet secondary block | Rise into place | transform 700ms, opacity 500ms | 300ms | cubic-bezier(.2,.7,.1,1) |
| Case sheet close | Sheet and shade | Transform retreat, then visibility flips after the retreat | 550ms, visibility delayed 550ms | 0ms | cubic-bezier(.2,.8,.2,1) |
| Case content blocks | Cards inside sheet | Rise with blur clearing: opacity 0→1, blur 6px→0, translateY 14px→0 | 700ms | 0ms | cubic-bezier(.2,.7,.1,1) |
| Scroll | Progress knob | Transform follows journey progress; short smoothing transition | 200ms | 0ms | ease |
| Hover / state changes | Links, rail labels, small controls | Opacity or colour cross-fade | 150–400ms depending on element (250ms and 400ms are the common values) | 0ms, occasionally 80–100ms stagger | ease |
| Panel swap between stops | Outgoing / incoming panel text | Opacity cross-fade with a small transform, visibility delayed until fade ends | opacity 300ms, transform 500ms | 0ms, or 80ms for the incoming block | cubic-bezier(.2,.7,.1,1) |
| Scroll through journey | Canvas dot field | Dots rearrange / drift between stop formations | not recorded | not recorded | not recorded |
| Drag on magazine cards (inside case description) | Event cards | Draggable cards described in copy only | not recorded | not recorded | not recorded |

The letter stagger and panel rise replay on every stop change. Loops run only on the introduction stop. A brief minimal loading indicator may precede the HUD fade-in. Reduced motion disables all entrances and loops.

## Responsive

Desktop evidence is at 1440×900; mobile evidence is at 390×844 with touch. Layout is governed by aspect ratio and height (threshold around 6:5), with adjustments near widths 1199/899/799/720/699/599/439/399px and heights 520–1099px. Exact intermediate behaviour was not recorded; test at both evidence sizes plus one short-wide laptop size.

- Wide viewports: left panel, open right side for the dot field and large word, vertical rail, hover preview card enabled, "or scroll down" hint, mouse cue.
- Tall or narrow viewports (phones): the panel moves to the lower portion of the screen, the rail compresses (year ranges may shorten or the rail becomes a compact bottom/side strip), the preview card is disabled (no hover), the hint reads "or swipe up", and the cue becomes a swipe indicator. Chapter headings and the large word scale down via the fluid clamps; body text stays at 15–16px and never below 13px for narrative.
- Short viewports: secondary notes and the project descriptor line may be hidden to protect the panel's fit; the heading, role, and begin/next controls always remain.
- The case sheet becomes near-full-screen on phones, with its top bar and close control always visible and its content scrolling beneath.
- Touch targets for rail stops and project entries are at least 44px tall on touch devices, even if the visible mono label is small.
- The scroll journey length scales with viewport height so each stop still gets a comfortable scroll distance; do not hard-code pixel scroll positions per chapter.

## What does not exist

- No hero portrait, avatar, or photograph of the person.
- No statistics band, client-logo wall, testimonial, award list, or skill-percentage bars.
- No blog, no article index, no newsletter signup, no contact form.
- No dark/light mode toggle; the dark scene and paper case sheets are fixed.
- No cookie or consent banner, no chat widget, no social feed embed.
- No footer sitemap; the contact stop is the ending.
- No separate project pages; cases exist only as overlay sheets.
- No sound, no video autoplay, no cursor replacement or custom cursor trail.
- No pricing, services menu, or "hire me" call-to-action button anywhere.

## Build

Single page; framework choice is yours. Structure: a fixed canvas layer rendering the dot field (a few hundred dots, positions interpolated between per-stop formations as scroll progress changes; keep it cheap — no per-frame layout work, respect device pixel ratio with a cap, and pause when the tab is hidden); a fixed HUD layer with top bar, panel, rail, progress track, cue, and preview card; a tall scroll spacer that defines the journey length; and a case-sheet overlay component. Map scroll progress to the active stop with thresholds, and animate panel content on stop change using the §8A timings. Rail clicks smooth-scroll to the corresponding stop position. Project entries open the case sheet; shade click, close button, and the Escape key close it; focus is trapped in the sheet while open and returned on close. All copy, names, and dates are the fictional ones in this specification. Placeholder visuals are labelled boxes with the pale stage fill and hairline borders — never hotlink or generate imagery. Contact and outbound links use the .example placeholder addresses given above.

The page should feel instant; there are no large assets. Introduction and chapter text must be present in the document even with scripting disabled.

## Verify

- Load at 1440×900: introduction stop shows name, lead, note, "Start at 2018 ↓", scroll hint, mouse cue, top bar, and rail with nine stops; letters of the large name rise in sequence; panel text rises with the 280/360/440ms stagger.
- Scroll slowly through the whole journey: nine stops activate in order, rail highlighting follows, progress knob travels the track, each chapter's panel replays its rise, and no stop's text overflows the panel at 1440×900 or at a short-wide size such as 1280×640.
- Click each rail stop: the journey jumps to that chapter and the panel updates.
- Open every project entry: case sheet reveals with the clip-path sweep, content settles with the slight overshoot, shade click and Close ✕ and Escape all close it, focus returns to the entry, and the dark variant sheet is used only for the side-project case.
- Hover rail stops and project entries on desktop: preview card fades/slides in within about 250–350ms and never blocks clicks; on touch devices no preview appears and the hint reads "or swipe up".
- Load at 390×844: panel sits low, rail is compact with 44px targets, case sheet is near-full-screen, nothing is cut off horizontally.
- Reduced motion: no loops or entrances, content immediate. Keyboard only: all controls reachable with visible focus. Colour audit: only the seven hex values appear. Copy audit: no real names or domains; .example links only; labelled placeholders only.
