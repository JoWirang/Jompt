---
title: Noir Evidence Board Portfolio
sourceUrl: https://killianherzer.com
siteType: portfolio
author: tole
tags: portfolio, dark, interactive, evidence-board, freelance
---

# Noir Evidence Board Portfolio

## Role

You are a senior front-end engineer and interaction designer building a single-page personal portfolio for a fictional freelance software engineer. The page is staged as a cinematic detective investigation: a live surveillance feed, an evidence board of project files, a subject profile, an equipment inventory, an invitation into an immersive 3D mode, and a secure-channel contact finale. Everything the visitor sees should feel like classified material being decrypted in real time, while remaining a fast, legible, genuinely useful portfolio underneath the theatre.

## Goal

Recreate the structure, mood, density, and motion language of a dark tech-noir portfolio homepage. A visitor should understand within seconds that the fictional engineer builds products end to end, from back-end systems to web, mobile, and native apps, and is available for new projects. Scrolling should feel like moving through a case file: first the live feed and hero identity, then eight numbered evidence files, then the subject profile with education and field operations, then hard and soft skills presented as an equipment inventory, then a protocol panel inviting the visitor into an interactive 3D version, and finally a contact terminal. Project cards open a decrypted report overlay with mission, technical analysis, intervention, metadata, and links. All copy, names, places, clients, and project titles are fictional inventions written for this build; do not reproduce any real person's identity, biography, clients, or project names.

## Rules

- Build one self-contained page. No external images, fonts, videos, or libraries are required; every visual is CSS, inline SVG, or a labelled placeholder box.
- Use only the measured palette values listed in §1. Do not introduce additional hex colours anywhere.
- Describe type by character only: an elegant high-contrast serif for display headlines, a clean neutral grotesque sans for body text, and a spaced uppercase technical sans for labels, readouts, and terminal text. Never name a proprietary typeface.
- Every photograph, project visual, portrait, and 3D scene is a labelled placeholder box with a short caption such as "Placeholder: project still, forest scene" and a subtle hatch or grid treatment. Never hotlink media.
- Contact details use only `.example` addresses and links, for example `hello@noirfolio.example` and `https://social.example/profile`.
- Do not build a cookie banner, consent dialog, newsletter popup, chat widget, pricing table, blog index, or shop. None of those belong on this page.
- Keep the surveillance decoration non-blocking: HUD readouts, scanlines, corner brackets, and status lights are pointer-transparent and never cover interactive controls.
- Respect `prefers-reduced-motion`: stop looping scans, blinks, rotations, and marquee drift, and show content in its final state.
- All interactive elements are real buttons or links, keyboard reachable, with visible focus rings in the accent colour. The project overlay closes with Escape and returns focus to the card that opened it.
- The language toggle switches the visible interface labels between two fictional language states (labelled FR and EN as plain text) without reloading; body copy may stay in English in both states.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Page background, near-black: `#050505`
- Primary text, pale grey: `#e0e0e0`
- Accent signal red: `#ff2a2a`
- Pure black for inset panels and shadows: `#000000`
- Panel and hairline grey: `#333333`
- Secondary label grey: `#666666`
- Bright white for hover states and key figures: `#ffffff`

Everything else is derived with opacity from these values: faint red grid lines, translucent black overlays, grey borders at reduced alpha, and a soft red glow behind the hero and contact sections. A single green status light may be suggested with opacity and shape only if needed, but prefer keeping status indicators red or white to stay inside the palette. The overall impression is a black room lit by one red signal lamp: deep black ground, pale grey text, thin grey rules, and red reserved for live indicators, evidence numbers, hover states, scan beams, and calls to action.

Typography by character:

- Display serif: elegant, high-contrast, slightly editorial; used for the giant two-line name, section titles, project titles, and the contact question. Tight leading, normal case for sentences, uppercase only for the name.
- Neutral grotesque sans: clean and quiet; used for paragraphs, mission text, and profile prose at a comfortable reading size with generous line height.
- Technical label sans: small, uppercase, widely letter-spaced; used for HUD readouts, evidence numbers, metadata keys, buttons, status lines, and terminal text. This is the voice of the surveillance system and appears on almost every component.
- Scale: the hero name is viewport-filling, roughly one fifth of the viewport width per line on desktop; section titles are large serif; body copy stays near sixteen to eighteen pixels; labels sit near ten to twelve pixels with strong tracking. Numbers such as the file count are oversized serif or technical figures.

Texture and surface treatment: a faint film-grain noise overlay at very low opacity sits above the background but below content; a fine red-tinted grid appears inside the immersive panel; project imagery is desaturated with raised contrast; panels are flat black with one-pixel grey borders and square or barely rounded corners; corner brackets frame the viewport like a camera viewfinder. Nothing is glossy, pastel, or soft-shadowed in a friendly way — depth comes from glow, scanlines, and layered translucency.

## §2 Boot sequence and surveillance HUD

The page opens with a brief initialisation overlay styled as a signal-acquisition screen: lines such as "INITIALIZING...", "SAT_LINK: SEARCHING...", "ENCRYPTED", a frequency readout, "SIGNAL TRACING..." and a percentage counter climbing to one hundred. It clears quickly and never blocks content for more than a moment; if scripting is unavailable the content is simply visible. Treat the exact boot timing as decorative.

After boot, a fixed HUD frames the viewport: camera label and a red recording indicator with a running timecode in one corner, sensitivity and language readouts nearby, coordinates and a secure-grid label in another corner, mouse position coordinates that update as the pointer moves, and a slim top bar carrying a live-feed label, an analyser status, a diagnostic status, and an immersive-mode entry. A vertical scanline drifts down the screen on a slow loop. A custom cursor, a small ring with a rotating arc, replaces the default pointer on fine-pointer devices and grows over interactive elements; it is disabled on touch devices. A language toggle with two stacked options sits at the top right. A floating badge near the bottom right advertises the immersive version with a small rotating wireframe cube, a pulsing dot, and a barcode strip; hovering lifts it slightly.

## §3 Hero: live feed identity

The first full screen is the identity reveal. A giant serif name in two stacked uppercase lines dominates the left or centre, preceded by a small technical line such as "TOP SECRET // CASE #2026" and followed by the role line "Software engineer, freelance." with the final word picked out in red. Beneath it, a short sentence in mixed serif and sans explains the offer: from back-end systems to apps, products are led from idea to launch, and the engineer is available for new projects, with the availability phrase highlighted. Two social links sit below as small bordered chips with placeholder glyphs.

Around the name, floating evidence fragments are pinned like items on a board: a location card with coordinates, a portrait placeholder box labelled as a subject photograph, a code-snippet card reading like a terminal log with lines such as ">> analyzing logic...", ">> bug eliminated", ">> system optimized", and small stamped labels. A soft red radial glow breathes behind the composition. The hero content settles in with staggered rises and fades on load; exact entrance timing beyond the measured values in §8A is not recorded, so keep it brisk and understated.

## §4 Evidence board: project slider

The second screen is the evidence board. A header row carries "EVIDENCE BOARD", a sector label, a scanning status, and a view toggle switching between slider and list modes, plus previous and next arrows in slider mode. Below, eight project files are presented as tall vertical strips in a horizontal slider on desktop: each strip shows a desaturated placeholder visual, a category label such as "3D experience", "Portfolio", "Showcase site", or "Interactive experience", the stamp "EVIDENCE #01" through "EVIDENCE #08", a large serif fictional project title, and the prompt "[ CLICK TO DECRYPT ]". Hovering a strip widens it and brightens its image while neighbours compress; dragging or using the arrows moves the strip row. A thin red scan beam sweeps the board, and a drag hint pulses gently until first interaction.

The eight fictional files, in order, cover: an immersive narrative forest experience about digital pollution; a photographer's portfolio redesign; a playful 3D vehicle-assembly greeting experience; a lively bar showcase site with an interactive menu; a hand-gesture controlled futuristic interface; a 3D hex-grid strategy game; a dual web-and-3D detective-office portfolio; and a collection of absurd verification mini-games. Titles are invented, short, and evocative, for example "Sylva", "M. Arden", "Greetings 2026", "Salut", "G.E.S.T.U.R.E.", "Zenith", "The Office", and "HUMAN?" style wordplay is welcome but must be original.

In list mode, and always on small screens, the same eight files become an archive list headed "EVIDENCE ARCHIVE" with a large "08 FILES" figure; each row shows number, title, category, and decrypt prompt, with a thumbnail placeholder that reveals on hover on desktop. A restricted-access notice explains that the full interactive 3D version is best experienced on a computer.

## §5 Decrypted project report overlay

Clicking any evidence file opens a full-screen terminal overlay headed "TOP SECRET // DECRYPTED" with a close control labelled "CLOSE FILE [ESC]". The report contains: the evidence number and category; the project title in large serif; a metadata grid with year, context, client (fictional), and duration; tag chips and a stack list written generically, such as "component framework, 3D library, animation library, state store"; a wide placeholder visual for the project still; and three prose blocks labelled mission report, technical analysis, and intervention, each two to four sentences of invented but plausible detail. A credits line and a useful-links row with `.example` links close the report, plus a strip of additional evidence thumbnails. The overlay scrolls internally, traps focus while open, and animates in with a quick fade and rise; the precise open duration is not recorded beyond the general transition values in §8A.

## §6 Subject profile: biography, education, field operations

The profile screen is headed "SUBJECT PROFILE" with a case-file number, a freelance status, the fictional name in serif, a recording indicator, a face-match percentage readout, class and experience-level fields, and two language rows. A portrait placeholder box sits beside the text, framed with corner brackets and a scanning line. An alert panel announces "OPEN FOR PROJECTS" with contract and remote-ready notes and a breathing warning mark with a ripple ring.

A competence report paragraph summarises the engineer: leading a product from idea to launch with technical rigour, from back-end to apps, with attention to visual impact when the project calls for it. Below, two ledgers run in parallel. The academic log lists two fictional qualifications with year ranges, degree level, and specialism. Field operations lists four entries: direct client projects as a freelancer, a multi-year studio role, internships, and a total runtime of years programming. Each row is a bordered strip with bracketed organisation label, dates, role, and a hover shift. History rows brighten and nudge on hover.

## §7 Equipment inventory, immersive protocol, and contact terminal

The skills screen is an "EQUIPMENT INVENTORY" split into hard skills and soft skills. Hard skills are a grid of fourteen bordered chips naming generic capabilities rather than products: component frameworks, typed JavaScript, server frameworks, 3D and shader work, content management, native mobile, databases, animation systems, utility styling, and similar. Soft skills are six chips: problem solving, critical thinking, autonomy, curiosity, collaboration, creativity. A "DANGER: HIGH" stamp adds humour. Chips invert to red borders and white text on hover.

Next, an immersive protocol panel, hidden on narrow screens, invites the visitor into the 3D version: a rotating wireframe cube with orbiting rings over a faint red grid, a serif title stating the portfolio also exists in 3D, a sentence about spatial navigation and real-time rendering, a launch button, and a status strip reading online, engine, and render mode in generic terms. A scanline sweeps the panel on a loop and the cube rotation speeds up on hover.

The finale is the contact terminal. A huge serif marquee behind the content drifts slowly with the words "INITIATE PROTOCOL // START TRANSMISSION //". In front: a channel-open label, the question "Shall we build something together?" in large serif, the `.example` email address as a prominent link, and a bordered initiate-contact button with a scanning highlight. A secure-line confirmation, social chips, and a copyright line with the fictional name and year close the page. A footer trigger with a pulsing dot sits at the very bottom.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then script literals. Durations below are the measured values; anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load, continuous | Ambient red glow blobs | Slow organic drift and scale, one reversed | 20000 ms and 25000 ms, infinite | Linear wrapper; keyframed path |
| Page load, continuous | Cursor arcs | Two counter-rotating arcs around the custom cursor | 1500 ms and 2000 ms, infinite | Linear |
| Page load, continuous | Radar circle in HUD | Full rotation sweep | 2000 ms, infinite | Linear |
| Page load, continuous | Live dot | Blink between faint and full opacity, alternating | 500 ms, infinite alternate | Linear |
| Page load, continuous | Full-screen scanner line | Travels from above the viewport to below it | 8000 ms, infinite | Linear |
| Page load, continuous | Floating 3D badge cube | Wireframe cube rotates on a tilted axis | 10000 ms, infinite | Linear |
| Page load, continuous | Badge status dot | Pulse scale and opacity | 2000 ms, infinite | Ease-in-out keyframes |
| Page load, continuous | Evidence board scan beam | Red beam sweeps vertically with glow | 3000 ms, infinite | Ease-in-out |
| Page load, continuous | Slider drag hint | Container opacity breathes | 2000 ms, infinite | Ease-in-out |
| Page load, continuous | Status stripe background | Diagonal stripes scroll | 10000 ms, infinite | Linear |
| Page load, continuous | Status dot | Blink with slight scale | 1000 ms, infinite | Cubic-bezier(0.4, 0, 0.6, 1) keyframes |
| Page load, continuous | Dashed scan path | Stroke dash offset marches | 3000 ms, infinite | Linear |
| Page load, continuous | Alert mark and ripple | Warning mark breathes red; ring expands and fades | 2000 ms, infinite | Ease-in-out keyframes |
| Page load, continuous | Immersive panel scanline | Sweeps down and back | 6000 ms, infinite | Ease-in-out |
| Page load, continuous | Immersive cube and orbit rings | Cube rotates; two rings orbit, one reversed | 12000 ms; 20000 ms and 15000 ms, infinite | Linear |
| Page load, continuous | Immersive live dot | Glow pulse | 2000 ms, infinite | Ease-in-out |
| Page load, continuous | Contact status light | Opacity pulse | 2000 ms, infinite | Linear |
| Small screens, continuous | Advisory scanline and dot | Sweep and blink in the mobile advisory bar | 4000 ms and 1500 ms, infinite | Linear |
| Hover | Project strip | Widens while neighbours compress; image brightens | 300 ms | Cubic-bezier(0.19, 1, 0.22, 1) for size |
| Hover | Buttons, chips, links, rows | Colour, border, background, and transform shifts | 300 ms typical; 200 ms to 600 ms range observed | Mostly ease; badge lift uses cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Floating 3D badge | Lifts upward slightly | 300 ms | Cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Immersive cube | Rotation period shortens while hovered | 5000 ms while hovered | Linear |
| Scroll | Section content | Staggered fade and rise reveals driven by script | not recorded | Script literals include 350 ms to 1000 ms tweens with 50 ms to 100 ms staggers; per-element mapping not recorded |
| Click | Evidence file | Report overlay opens; close returns focus | not recorded | General 300 ms transitions observed |
| Click | Slider/list toggle and arrows | Board switches layout or advances strips | not recorded | Size transitions at 300 ms observed |
| Pointer move | HUD coordinates and custom cursor | Readouts and cursor follow the pointer | not recorded | Cursor fade-in measured at 300 ms ease-out |
| Load | Boot initialisation overlay | Counter climbs, then overlay clears | not recorded | Decorative only |

No consent, cookie, or popup control was clicked or hovered during observation, and no such element is part of this specification.

## Responsive

Desktop at 1440 by 900 shows the full HUD frame, the horizontal evidence slider with hover-widening strips, the immersive protocol panel, and multi-column profile ledgers. Around 1024 pixels the floating fragments tighten and the profile stacks into one column. At 900 pixels and below the immersive panel is removed entirely, the evidence board becomes the archive list, and the advisory bar appears. At 768 and 600 pixels the hero name scales down but stays two lines, HUD readouts reduce to the essentials, the language toggle remains reachable, skill chips wrap two per row, and the contact question wraps without overflow. Mobile at 390 by 844 keeps the boot overlay, scanner, status blinks, archive list, profile, inventory, and contact terminal; the custom cursor and hover-widening are disabled, tap targets stay at least forty-four pixels, and nothing scrolls horizontally. Page height grows substantially on mobile because every ledger and list stacks, which is expected.

## What does not exist

There is no cookie or consent banner, no newsletter form, no pricing, no checkout, no blog, no comments, no search, no account system, and no real contact form — contact is a single email link and button. There are no real photographs, videos, client logos, testimonials, awards wall, or map. The 3D mode itself is not built; only its invitation panel and floating badge exist. No real person's name, biography, employers, schools, clients, project titles, or location appear anywhere; every identity detail is fictional, and every address uses `.example`.

## Build

Build a single page with semantic sections in this order: boot overlay, fixed HUD, hero, evidence board, subject profile, equipment inventory, immersive protocol, contact terminal, footer trigger, and the project report overlay. Keep all styling in one stylesheet using the seven palette values as custom properties, and all behaviour in one script: boot counter, timecode, pointer coordinates, custom cursor, language toggle label swap, slider drag and arrows, slider/list toggle, overlay open and close with focus management, and scroll reveals with an intersection observer. Placeholder boxes carry visible labels and a subtle grid so the layout reads correctly with no media at all. Ensure the page is fully legible with scripting disabled: content visible, overlay content reachable as a section or hidden without trapping the reader.

## Verify

Check at 1440 by 900 and 390 by 844 that: the hero name, role, availability line, and social chips are visible without scrolling; all eight evidence files appear in both slider and list modes with correct numbering; each file opens the report overlay and Escape closes it returning focus; the profile ledgers, fourteen hard-skill chips, and six soft-skill chips render; the immersive panel shows on desktop and is absent on mobile; the contact email uses `.example`; only the seven listed hex values appear in the stylesheet; no real names or places appear anywhere; looping motion matches the §8A durations and stops under reduced-motion; and there is no horizontal scrolling, cookie banner, or popup at either size.
