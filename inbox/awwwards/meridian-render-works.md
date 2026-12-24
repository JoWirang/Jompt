---
title: Meridian Render Works
sourceUrl: https://arqui9.com/
siteType: Agency & Studio
author: tole
tags: architecture, visualisation, agency, portfolio, motion
---

# Meridian Render Works

## Role

You are a front-end developer and motion designer rebuilding, from this specification alone, the homepage of a fictional award-winning 3D creative agency specialising in architectural visualisation, film, animation and immersive media. Build a single self-contained page that feels cinematic, precise and quietly confident: full-bleed architectural imagery, very large grotesque headlines, tiny mono labels, generous black-and-white contrast, and scroll-driven reveals that never fight the reader. Every image and video in the original is replaced here by a labelled placeholder box; do not hotlink, fetch or invent external media. All copy below is fictional placeholder copy written for this replica — use it as supplied, or keep its length, rhythm and tone if you adapt it.

## Goal

The page must sell one idea in the first viewport — "Visualising this world and the next" — and then prove it in order: who the studio is, what it offers (rendering, film, immersive work), how it works (a four-step process), the impact and numbers behind it, who it collaborates with, selected case studies, a client testimonial, and a large closing statement with contact details in the footer. A visitor should be able to scan the whole story by scrolling, open a full-screen menu at any moment, and reach a contact call to action from the header, the menu and the footer. Motion is part of the product being sold, so reveals, line-by-line headline rises, image clip reveals, counters and hover states must feel deliberate and measured, using only the timings recorded in §8A.

## Rules

- Build one homepage only. Navigation links (Work, Services, Studio, Contact) may point to in-page anchors or to placeholder routes on a `.example` domain; they must not navigate to any real site.
- Never replicate a cookie banner, consent popup, age gate or newsletter modal. None is part of this design.
- Media are labelled placeholder boxes only: a neutral panel with a small mono caption such as "Placeholder — hero architectural film, dusk skyline" and, where the original uses video, a subtle play affordance and a slow scale or pan so the box still feels alive. No external image, video or font files.
- Colours: use only the measured palette in §1. Do not introduce accent colours beyond the single measured blue, and use that blue sparingly (focus states and small interactive details), because the visible design is essentially monochrome.
- Type: describe and approximate the type character (§1); do not load or name any proprietary typeface. A system neo-grotesque sans stack plus a system mono stack is correct.
- Email and external links use `.example` addresses only, for example hello@meridian.example and https://social.example/meridian. Never use a real domain for fictional links.
- Respect `prefers-reduced-motion`: disable scrubbed parallax, line rises and counters, and show all content in its final state.
- Everything must remain usable with JavaScript disabled: content visible, menu links reachable, no element permanently hidden waiting for an animation trigger.
- Do not invent timings. Where §8A says "not recorded", choose a tasteful value in the same family as the recorded ones and do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette (homepage HTML plus its own linked stylesheets only; at most seven values are listed, everything else is described in words):

- Paper white `#fff` — primary light background and light text on dark sections.
- Ink black `#000` — primary dark background, body text on light sections, footer ground.
- Mid grey `#d9d9d9` — hairlines, dividers, muted placeholder fills.
- Pale grey `#ededed` — secondary light section ground and card fills.
- Light grey `#e0e0e0` — borders and disabled or secondary surfaces.
- Signal blue `#146ef5` — measured brand swatch; in the visible page it is essentially absent, so reserve it for focus rings and tiny interactive accents only.

Between these sit translucent overlays described in words only: half-strength black scrims over hero imagery so white type stays legible, faint white hairlines on dark sections, and soft black shadows at roughly ten percent opacity under raised cards. Sections alternate light, dark, inverted and grey themes; the theme flips are hard cuts at section boundaries, not gradients. There is no gradient brand wash anywhere — contrast comes from photography (here, placeholder tone) against flat black or white.

Type character: headlines and body share a clean neo-grotesque sans with tight letter-spacing, regular-to-medium weights, and very large display sizes (the hero statement and the closing statement are the largest elements on the page, set across multiple lines with a tight line-height near 1.0–1.1). Body copy is a comfortable 1rem–1.25rem with line-height around 1.4. Eyebrows, subtitles, statistics labels, the clock in the header and footer microcopy use a mono face, often uppercase, small (around 0.75rem), with a small filled dot before section subtitles. Buttons pair a text label with a small circular icon and an underline or line element that animates on hover. Numbers in the results section are set large in the sans, with a "+" suffix and a two-line mono caption beneath.

Layout system: a twelve-column grid with consistent side margins, full-bleed media that breaks the margin, and sections separated by large vertical padding. Content columns are often offset — a headline starting at column three, a paragraph pushed to the right half — so the page feels editorial rather than centred. Hairline rules separate list rows in services, process and footer.

## §2 Header and full-screen menu

A fixed header sits over the hero. Left: a compact wordmark placeholder ("Meridian" set in the sans, with a small geometric mark). Centre or right: a mono location-and-clock readout in the form "ldn — 22:32:14 — GMT +0", updating every second, which quietly signals an international studio. Right: a "menu" button in mono lowercase. The header text is white over the hero and must remain legible over light sections (invert or add a scrim as sections pass beneath; the exact mechanism is not recorded).

Activating "menu" opens a full-screen dark overlay. It contains four very large navigation links — Work, Services, Studio, Contact — each row revealing with a staggered rise, a background visual placeholder that changes per hovered item on desktop, the studio email (hello@meridian.example) in mono, and a close control. The overlay covers the viewport, locks body scroll while open, returns focus to the menu button on close, and closes on Escape. The open/close timing is recorded in §8A as part of the header/menu family; if a value is not recorded there, use the recorded 600 ms class of easing rather than inventing a new one.

A "Skip to main content" link is the first focusable element.

## §3 Hero

The hero is a full-viewport cinematic panel: a labelled placeholder box for an architectural film or render (dusk skyline, towers with lit windows, slow drift), darkened by a scrim. Over it, bottom-left or lower-third, the headline "Visualising this world and the next" rises line by line on load. A small mono subtitle with a dot may sit above it. Bottom edge: a "Scroll down" cue with a small animated indicator, repeated as an accessible label ("Scroll down to next section"). The hero media scales slightly on load (background-scale entrance) and the headline, subtitle, navigation and scroll cue fade or rise in a short choreographed sequence — see §8A for the recorded header sequence values. Nothing in the hero is a carousel; it is one statement, one image, one cue.

## §4 Who we are — introduction

First light section. A mono eyebrow with dot: "Who we are". Then a very large statement paragraph, indented on its first line, in the form: "Meridian is an award-winning 3D creative agency dedicated to bringing visual concepts to life in this world and the next." Below, a supporting paragraph: "We envision and create tomorrow's future now, providing media solutions and visualisations for the world's leading architectural practices, brands, agencies and startups." A pill or line button labelled "Explore services" with a circular arrow icon follows. The statement reveals line by line on scroll; the button reveals as a unit. Keep the section mostly white space — the scale of the type is the design.

## §5 Services

Eyebrow: "Our services". Three large service rows or stacked blocks, each with a big headline, a short paragraph and a visual placeholder:

1. "Architectural Rendering and CGI" — "Specialising in creating visually engaging representations of reality for the architectural field and beyond."
2. "Film & Animation" — "We create cinematic films and animations that tell compelling architectural stories through dynamic visuals and impactful narratives."
3. "Immersive Experiences" — "We craft immersive experiences that bring architectural visions to life through interactive VR, AR and real-time 3D environments."

Rows are separated by hairlines, numbers or mono indices may precede each title, and hovering a row on desktop shifts or reveals its visual placeholder (clip or scale). An "Explore services" button closes the section. On mobile the three blocks stack, visual above text.

## §6 Process

Eyebrow: "Process". Headline: "A creative process that evolves and integrates with various fields to deliver unique results". Then four numbered steps in a grid or sticky stacked list:

- 01 Vision — "Nothing is created without vision. The further the vision, the greater the aim. We partner with clients to push boundaries and explore new possibilities, connecting diverse ideas and creative disciplines."
- 02 Exploration — "In any creative field, projects build on past legacies. With over a decade of experience, we have worked globally with diverse cultures and styles."
- 03 Execution — "This phase requires precision, leveraging technology for accuracy and quality, guided by technical and creative directors so results meet high standards."
- 04 Creative cohesiveness — "The product blends disciplines, contributing to a creative journey. Every interaction inspires us, fulfilling the brief, rooted in vision and exploration."

Each step has a large numeral, a headline and body copy; steps reveal in stagger on scroll, and on desktop the section may pin or scrub subtly — only implement scrubbing where §8A records it, otherwise use simple in-view reveals.

## §7 Impact, results and collaborators

Impact block (dark or inverted theme): eyebrow "Our Impact", headline "We envision realities, move worlds and create the future", paragraph "We believe in the power of visual storytelling to shape perceptions and enhance the beauty of the built environment. This is not just a studio; it is a catalyst for design innovation.", and an "Explore services" button. A wide visual placeholder accompanies it.

Results block: eyebrow "Our Results", headline "Creating an impact with the results to back it", then six statistics in a grid, each a large number with "+" suffix, a hairline and a two-line mono caption: 900+ Projects completed; 2800+ Visuals created; 50+ Client competitions won; 10+ Awards and nominations; 40+ Countries worked in; 12+ Years in action. Numbers count up when the section enters the viewport (timing in §8A; if not recorded, count over roughly the recorded 1200 ms family and land exactly on the final value).

Collaborators block: eyebrow "Who we are", indented statement "Our valued collaborators and friends over the last decade.", paragraph about long relationships with luxury brands, prize-winning architects and leading global practices, a grid of sixteen client-logo placeholder boxes (labelled "Logo placeholder 01" … "16", monochrome, equal height), and a "See studio" button.

## §8 Case studies, testimonial and closing

Case studies: eyebrow "Case Studies", an "Explore Projects" button, and a slider or stacked list of four projects. Each project is a large visual placeholder (labelled with its fictional title), a big title, and a mono category line:

- "Northgate Exchange" — "The urban underground — promotional video"
- "Palmera Mansions" — "Luxury residences — lifestyle films and CGI"
- "Harbour Design District" — "Landmark commercial development — lifestyle film and CGI"
- "The Meridian Tower" — "Marketing imagery for a landmark tower"

Titles may repeat as a marquee or scramble-text effect on hover or in view (a scramble effect is part of the recorded motion vocabulary). Provide previous/next controls and a drag affordance labelled "Drag" on desktop; on mobile, swipe or simple stacking. Slides must be keyboard reachable and must not auto-advance so fast that text cannot be read.

Testimonial: eyebrow "What our clients have to say", one large quote — "They are proactive, design focused and really genuinely partner in the design process." — attributed in mono to a fictional name and role, for example "Alexandra Reed, Director — Studio North, Dubai", plus an "Explore our work" button.

Closing: a dark full-width panel with the statement "VISUALISING THIS WORLD AND THE NEXT" set huge in uppercase across lines, and a "Discover More" cue. This is the visual rhyme with the hero; keep it typographic, no extra imagery required beyond an optional dark placeholder texture.

## §8A Motion Table

Evidence priority used for this table: rendered capture first (desktop and mobile both captured successfully, page heights roughly 14.8k and 14.2k px), then measured stylesheet values, then script literals, then live impression. Rendered durations observed were exactly 200, 300 (desktop only), 600, 800, 1000, 1200 and 1400 ms, with easings cubic-bezier(0.77, 0, 0.175, 1), cubic-bezier(0, 0.67, 0, 1), cubic-bezier(0, 0, 0.67, 1) and plain ease. Anything not observed is written as "not recorded" and no duration has been invented. Loader, spinner and consent artefacts are excluded from the genuine counts reported to the coordinator; they are not part of the design and must not be rebuilt.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Hero / section transform reveals, on load and in view | Rise / slide transform (split lines where applicable) | 1200 ms (63 desktop, 66 mobile rendered events) | cubic-bezier(0.77, 0, 0.175, 1) | rendered capture |
| Case-study visual / background, in view and on slide change | Clip-path reveal paired with opacity | 1400 ms each (43 desktop, 45 mobile clip events, matched opacity events) | clip cubic-bezier(0.77, 0, 0.175, 1); opacity cubic-bezier(0, 0.67, 0, 1) | rendered capture |
| Quote / header-family opacity, sequenced | Fade in, delayed | 1000 ms opacity with 400 ms delay (23 desktop, 24 mobile rendered events); 200 ms opacity for the fast variant (54 / 55 events) | cubic-bezier(0, 0, 0.67, 1) | rendered capture |
| Menu / interactive pop elements | Transform with slight overshoot | 600 ms | cubic-bezier(0.68, -0.55, 0.27, 1.55) | measured stylesheet transition |
| Section headlines, in view | Line rise / fade | 1200 ms and 800 ms variants | named "easeOut" and "inOutQuart" families in script literals | script literal |
| Body blocks, in view | Fade / rise | 600 ms most common; 800 ms secondary | "easeOut" | script literal |
| Buttons, in view and hover | Reveal as unit; icon/line shift on hover | 600 ms reveal; hover micro-shifts 200–400 ms | "easeOut"; stylesheet opacity 200 ms | script literal + measured stylesheet |
| Stagger groups (process, stats, menu rows) | Children reveal in sequence | stagger 100–200 ms per child; one 20 ms char stagger | "easeOut" | script literal |
| Scramble text (eyebrows/titles) | Character scramble settling to final text | 1000–1600 ms family | "easeOut" / "inOutQuart" | script literal |
| Image clip reveals, in view | Clip-path inset opens with opacity | 1400 ms | cubic-bezier(0.77, 0, 0.175, 1); opacity cubic-bezier(0, 0.67, 0, 1) | measured stylesheet transition |
| Slider transitions | Slide / fade between case studies and impact backgrounds | 600 ms opacity (44 desktop, 46 mobile rendered events); 800 ms transform on slide visuals (43 / 45 events) | ease; transform cubic-bezier(0.77, 0, 0.175, 1) | rendered capture |
| Custom cursor dot (desktop only) | Filter change on hover state | 300 ms (6 desktop events; not observed on mobile) | ease | rendered capture |
| Scroll behaviour | Smooth scrolling with inertia; some sections scrubbed | lerp 0.1; scrub values 1 / true recorded | n/a | script literal |
| Counters (results) | Count up to final value | not recorded as a distinct value; use the 1200 ms family | "easeOut" | not recorded |
| Clock (header) | Second-by-second text update | 1000 ms interval | n/a | live impression |
| Loader / spinner | Excluded artefact — do not rebuild | 800 ms linear infinite spin exists in stylesheet for a loader only | linear | measured, excluded |

General motion character: long, confident easings dominate — 600 ms, 800 ms and 1200 ms are the recurring durations, with 200 ms reserved for micro-interactions (opacity, colour, border) and 1400 ms for the largest clip/background moves. The signature curve is a strong ease-in-out of the cubic-bezier(0.77, 0, 0.175, 1) family; script-driven tweens name the same feel "inOutQuart" for big moves and "easeOut" for everyday reveals. Nothing bounces except small interactive elements on the recorded overshoot curve. Parallax speeds recorded in script literals sit in the 0.3–0.8 range; apply them only to media placeholders, never to text.

## Responsive

Breakpoints measured in the linked stylesheets cluster at 991 px, 767 px and 479 px, with min-width rules at 768 px and 992 px. Below roughly 992 px: multi-column grids collapse toward two then one column, the process steps and statistics stack (statistics two-up on small screens, then one-up if cramped), service visuals move above their text, the case-study slider becomes swipeable full-width slides, and display type scales down while keeping its tight leading. The header keeps wordmark, clock (which may shorten) and menu button; the full-screen menu remains the primary navigation at every size. Touch targets stay at least 44 px. Horizontal scrolling must never occur; full-bleed media is clipped by its section. Hover-only effects (menu background swap, service visual reveal, scramble on hover) must have a tap or in-view equivalent, or simply not be required to understand the content. Viewport-specific capture limits, if any, are stated honestly in the coordinator report; this specification itself is written from the homepage markup and its own linked stylesheets plus rendered capture where available.

## What does not exist

- No cookie or consent banner, popup, age gate or newsletter modal — never add one.
- No pricing table, checkout, cart or product grid; this is a studio portfolio homepage.
- No blog index, article cards or news list on the homepage.
- No contact form fields on the homepage itself; contact is a call to action and footer details (a form may exist on a separate contact route, out of scope here).
- No real client logos, real project photography or real film — placeholders only.
- No social feed embeds, maps, chat widgets or third-party iframes.
- No light/dark mode toggle for the visitor; section themes are fixed by design.
- No search box.
- No breadcrumbs, pagination or filter bar on the homepage case-study block.

## Build

Build a single page with semantic landmarks: skip link, header with nav and menu overlay, main with one section per §3–§8 block, and a footer. Footer contents: "Discover More" link columns — Home, Work, Services, Studio, Contact Us; "Join the conversation" — Instagram, LinkedIn, YouTube, Behance (all pointing to https://social.example/ routes); "More Details" — "Contact us at", a fictional phone number in international format, hello@meridian.example, and a fictional studio address (for example "1 Example House, High Street, Exampletown, EX1 1AA, United Kingdom"); a "Contact Us" button; and a bottom row with "© 2024 Meridian Render Works. All rights reserved.", a Privacy Policy link (https://meridian.example/privacy) and a small "Site by Studio Example" credit. Use CSS custom properties for the §1 palette, the twelve-column grid, and the recorded easing curves. Implement motion with IntersectionObserver plus CSS transitions, or a small tween helper, honouring §8A values; split headlines into lines or words only with accessible text preserved (aria-label on the heading, aria-hidden on the split pieces). The clock updates once per second and pauses when the tab is hidden. The slider supports drag, buttons and keyboard arrows, announces slide changes politely, and never traps focus. All placeholder boxes carry visible mono captions and an appropriate role or aria-label so the page makes sense without imagery.

## Verify

- First viewport: hero placeholder, headline, header with clock and menu, scroll cue — all legible, no overlap at 1440×900 and 390×844.
- Menu opens full-screen, traps focus while open, closes on Escape and on link activation, and returns focus to the menu button.
- Every section in §4–§8 is present in order, with its eyebrow, headline, copy and button; statistics land exactly on 900+, 2800+, 50+, 10+, 40+, 12+.
- Motion timings match §8A where recorded; nothing animates that §8A does not describe, and reduced-motion shows final states immediately.
- Palette check: only the §1 hex values appear; type is a system sans/mono pairing with no external font requests.
- No external requests at all: no hotlinked media, fonts, scripts or trackers; every link is an anchor or a `.example` address.
- Keyboard-only pass: skip link, menu, buttons, slider controls and footer links are all reachable with a visible focus ring in the measured blue.
- No cookie banner or popup appears at any point, on load, scroll, hover or click.
- Text remains readable when placeholder boxes are removed entirely — the page is a typographic design first.
