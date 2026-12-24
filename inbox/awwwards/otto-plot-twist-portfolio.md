---
title: Otto Feld — Architect by Roots, Designer by Choice
sourceUrl: https://quang.studio
siteType: Portfolio
author: tole
tags: portfolio, product-design, playful-editorial, draggable-stickers, scroll-motion
---

# Otto Feld — Architect by Roots, Designer by Choice

## Role

You are a front-end developer building a one-page personal portfolio for Otto Feld, a fictional product designer who trained as an architect and never quite stopped thinking in floor plans. The page is a joke told with a straight face and very large type: a fixed header with a tiny tap-game and a live status card, an entry gate with a percentage counter, a hero made of individually animated letters and draggable skill stickers, a short autobiography, one enormous promise, a five-project work list, a career told as numbered steps, and a footer that teases the visitor for arriving there before making contact. Everything on the page — the person, the employers, the projects, the schedule, the email address — is fictional and invented for this build.

Build one page only. The Home, Work, About and Contact destinations exist as labelled links; do not build those pages. There is no form, no account area, no shop, no blog and no newsletter. The working interactions are: the entry gate, the header show/hide behaviour, the full-screen menu overlay, the status-card stack, the tap-counter game, draggable hero stickers that spring back toward their targets, hover label rolls on buttons, scroll-driven reveals, the work-card row, and the career-step rows. Every image, animation clip and sticker is a labelled placeholder box; fetch no real photography, logos, fonts or media.

## Goal

Recreate the feeling of a designer who treats a portfolio like a playground with excellent typography. The visitor should understand within one screen that this person crossed over from architecture into product design, that they are funny about it, and that the work is one scroll away. Success means: the display type is huge, chunky and confident; the palette is almost entirely black on white with one electric chartreuse accent; mono-spaced labels keep the jokes feeling like annotations on a drawing; motion is springy and physical rather than corporate; and every section earns its scroll with one clear gag or one clear fact, never both competing.

## Rules

- Fictionalise everything: no real person, employer, project, university, city, email address or social handle may appear. Use only the invented names and copy in this specification, and use `.example` addresses for every link or email.
- Measured colours only: use the seven hex values listed in §1 and no others. Do not invent additional hex colours for hovers, borders or placeholders; derive tints from opacity over the listed colours instead.
- Type by character, never by name: a chunky, rounded, slightly cartoonish display face for headlines; a clean neutral grotesque sans for body text; a mono face for labels, buttons and annotations. Do not load or name any proprietary font.
- Media are labelled placeholder boxes: each box carries a short text label saying what would live there, such as "Sticker: product thinking loop" or "Project thumbnail: harbour swap dashboard". Animated clips become looping placeholder boxes with a play glyph and a label.
- No cookie banner, consent dialog, newsletter popup or marketing overlay of any kind. The only gate is the entry counter described below, and it must be dismissible by its Enter button and by keyboard.
- Motion values come from the §8A table. Where the table says "not recorded", choose a sensible value in the same spirit and do not present it as measured. Respect `prefers-reduced-motion` by removing the gate slide, the sticker drift and the letter stagger while keeping content visible.
- Keep the jokes dry. Copy is short, uppercase display lines against small mono annotations. Do not add exclamation marks, emoji or marketing superlatives beyond what is specified.
- The page must work with a keyboard: menu, gate, status cards and work cards are focusable, focus rings are visible in the accent colour, and draggable stickers have a non-drag fallback state that still shows their labels.

# Replica Specification

## §1 Palette and type

The palette is measured and deliberately tiny. Paper white `#fff` is the page ground. Ink black `#000` carries display type, borders and the footer ground. Electric chartreuse `#e6fe7f` is the single accent: primary buttons, the status card highlight, sticker targets and focus rings. Pale chartreuse `#f3ffc5` is the soft tint behind hover states and the secondary button fill. Light neutral `#f5f5f5` fills muted panels, menu-row hover washes and placeholder boxes. Mid neutral `#737373` is the muted-foreground colour for secondary labels, captions and inactive menu rows. Near-black `#171717` is used for card grounds in the status stack and for the deepest placeholder tone. That is the whole palette: seven values, no gradients except opacity fades of black or white over imagery placeholders.

A dark variant of the same system exists in the measured styles — black ground, white foreground, the same chartreuse primary — but the default presentation is the light one. Build the light theme as the page; a theme toggle is not required and, if added, must reuse exactly these seven values with roles swapped.

Typography has three voices. The display voice is a heavy, rounded, tightly-fitted face with a hand-drawn energy, always uppercase, used for the hero lines, section headlines, menu rows and the footer tease. Its scale is fluid: the hero size clamps from roughly 20px on a narrow phone through about 9vw to a 56px ceiling, stepping up at tablet width to a 72px ceiling and at desktop width to an 80px ceiling with line-height tightening to about 1.05. Section headlines run 40px on mobile, 72px on tablet and 80px on desktop, with generous line-height so stacked lines breathe like signage. The body voice is a neutral grotesque sans at 14–16px for the two autobiography paragraphs and project descriptions. The mono voice does the annotating: bold 12px on mobile rising to 16px on desktop for buttons, labels, step markers and footer links, always with the feeling of a caption typed under a drawing. Letter-spacing stays near zero; the character comes from weight, case and scale contrast, not tracking.

Layout rhythm: a section padding token grows from 0.5rem on small screens to 2rem at tablet width and 3.5rem at desktop width, and nearly every section pads itself by that token. Corners are almost square — a 2px radius on buttons and header tiles, slightly rounder 8px corners only on the status cards. Borders are 1–2px solid ink or muted neutral and are a primary graphic device: work cards, header tiles and menu rows are all outlined boxes on the white ground.

## Entry gate

Before the page, a full-screen ink-black gate covers the viewport. Centred on it, a huge display-type percentage counter in paper white counts from 0 to 100, with tabular numerals so the digits do not jitter. Under the counter, once loading completes, a solid chartreuse pill button labelled "Enter" fades and rises into place. Pressing Enter slides the whole gate up and off the top of the screen, revealing the hero beneath; the gate does not return within the same session. The counter is decorative theatre, not a real progress indicator: it runs on a fixed one-second linear count regardless of asset weight. Keep the gate simple — counter, button, slide — with no logo, no tagline and no skip link. If reduced motion is preferred, the gate fades out instead of sliding, or is skipped entirely.

## Header

The header is fixed to the top of the viewport, transparent over the page, padded by the section token, and layered above everything except the gate and the menu overlay. Left to right it carries: a small square logo placeholder tile; a tap-game tile labelled "Beat a goon" with a counter that starts at 0 and increments with a little pop each time it is tapped; a "Book a meet" pill button in chartreuse; and two square outline tiles at the right — one holding a small icon placeholder, one holding the menu glyph. The header hides by sliding up out of view while the visitor scrolls down and returns when they scroll up, so the giant type is never fighting a toolbar. On hover, the outline tiles fill with ink and their glyphs invert to white.

Hanging from the header area is a status-card stack: a small deck of rounded cards, each showing a time label such as "Until 11AM" and a status line such as "Otto is working". The deck cycles through four fictional states — working, at the gym, running errands, sleeping — chosen by the visitor's local clock, with the current card on top in ink with white text and the others fanned behind it at slight rotations and reduced opacity. Clicking the deck expands it into a vertical stack where every card is readable; clicking again collapses it back into the fan. The cards are playful but the information is real within the fiction: this is the designer's availability, told as a card trick.

## Menu overlay

The menu tile opens a full-screen overlay in ink black that slides down from the top of the viewport, covering the page. Inside, four enormous display-type rows — Home, Work, About, Contact — sit stacked toward the bottom of the screen, each row separated by a hairline border, each with a small icon placeholder at its right end. Rows for destinations other than the current page are muted; the current page row is full white with a chartreuse wash rising behind it. Hovering a row rotates it very slightly, lifts its top padding so the stack breathes, and slides its label from left-aligned to right-aligned across the row. The menu glyph in the header morphs into a close glyph with a quarter-turn rotation. Choosing a row closes the overlay; in this build the destinations are labelled links to `.example` addresses and no second page is built.

## Hero

The hero is a full-height stage, taller than one screen on desktop — about one and a half viewport heights with a sticky inner screen — so the headline can assemble while the visitor begins to scroll. The headline is four stacked display lines, each letter its own element: "ARCHITECT BY ROOTS." then "PRODUCT DESIGNER BY CHOICE." then "VIBE-CODER BY FORCE." then the name, "OTTO FELD", as the final line. Letters arrive with a staggered rise and settle, and individual letters react to the pointer: hovering a letter scales it up to twice its size with a small random tilt, then it relaxes back when the pointer leaves. On mobile the hero stage keeps a tall 9:16 proportion and the lines are left-aligned against the section padding; on desktop the block centres itself in the stage.

Scattered over and around the headline are seven skill stickers: Product Thinking, Interaction, Applied AI, 3D Play, Product Design, Motion and Brand. Each sticker is a small animated-loop placeholder box with its label, paired with a faint target marker showing its home position. Stickers drift gently on their own — a slow float with a slight rotation — and can be grabbed and dragged anywhere on the stage; while dragged a sticker scales up a little, and on release it springs back toward its target with a physical overshoot. The stickers are the hero's toys: they must never obscure the headline's readability at rest, and on touch devices a tap gives the same scale-and-tilt pop without requiring a drag.

## About — the plot twist

The second section is a tall scroll passage, roughly two viewport heights, with a sticky inner screen. Its headline assembles word by word as it enters: "WHO KNEW MY CAREER WOULD TAKE A PLOT TWIST?" A small mono label, "ABOUT ME", sits above two short body paragraphs. The first explains, in the fictional voice, that Otto completed architecture studies at a school of architecture in a river capital intending to design buildings, then started his career as a product designer instead, and still uses the studio training — structure, proportion, how people move through a space — on screens. The second states the mission plainly: understand what people actually need, then make the interface feel effortless rather than merely look polished. Below the paragraphs, a wide pill button repeats its label three times in a slow marquee — "Go deep into Otto · Go deep into Otto · Go deep into Otto" — and links to the About destination. Words in the headline start muted and fill to full ink as scroll progress passes them, so reading the sentence is tied to scrolling through it.

## The bridge statement

A single full-screen statement section, centred, with nothing else competing: "LET ME BUILD A MAGICAL BRIDGE CONNECTING YOUR BUSINESS → END-USERS." set in the display face, word by word, with the arrow as a graphic element between the two halves of the sentence. The words reveal in sequence as the section scrolls into view and the whole block holds still for a beat before releasing. No button, no image, no caption. This is the page's one moment of pure typography as persuasion, and its emptiness is the point.

## Work — the undo life

The work section is headed "MY CTRL+Z LIFE" in display type, a joke about a career built on undoing. On desktop the section is a sticky full-height stage: the five project cards sit in a horizontal row of large square outlined cards, each about a quarter of the viewport width, and vertical scrolling slides the row sideways past the visitor. Each card is a placeholder thumbnail filling the square, with a caption block overlaid: a small muted kicker, the project name in bold mono, and a muted category line. The five fictional projects, in order, are: 01 "My Proudest Child" — Harbour Swap, product design for a token-exchange dashboard; 02 "The Second-Born Star" — Pasta Pool, a playful savings-pool app; 03 Fern Fund, product design for a climate micro-investing tool; 04 Housing Notes, UX research for a rental-listing service; 05 Fruit Atlas, a motion piece mapping market stalls. The first two cards carry their joke kickers instead of plain numbers. Cards have a 2px ink border, square corners, and their thumbnail placeholder scales slightly on hover while the caption stays put. At the end of the row, and again as a full-width band beneath it, sits a giant outline button labelled "VIEW ALL WORK" whose label rolls over on hover to "LET'S GO →". On mobile and tablet the horizontal stage is replaced by a simple vertical stack of the same five cards, full width, revealed with a rise-and-fade as each enters the viewport.

## Career — numbered steps

The career section headline asks "HOW I SURVIVE AFTER SAYING "BYE" TO ARCHITECTURE." in stacked display lines, with a mono "ABOUT ME" label and a "LET'S GO →" link nearby. Below, the career is a list of step rows separated by hairlines that draw themselves in from the left as each row arrives. Each row has a mono step marker and a sentence built from mixed-weight fragments — muted connective words against bold facts. Step 1: came to Northlight Studio as UI/UX design lead, from 2017 to 2022. Step 2: entered Brickworks Lab as product design lead, from 2022 to 2024. Step 3: landed at Harbour Labs as product design lead, from 2024 to present. Then the jokes: an "EXTRA STEP" row inviting the visitor to check a professional-profile link, and a "FUTURE STEP" row reading "It depends on you". Hovering a row slides its sentence fragments and reveals a duplicate line beneath, like the row is being re-typeset. Years are set large and tabular so the timeline reads at a glance.

## Footer

The footer inverts the page: ink-black ground, paper-white type, generous padding. Its headline is the tease, in two display lines: "YOU REACHED THE FOOTER." and, as an underlined button, "WHEN WILL YOU REACH ME?" — pressing it copies or opens the fictional email address `hello@ottofeld.example`. The headline block rises and fades in as the footer enters. Below, a mono link row: Home · About · Work · Contact, then the email address, then four social labels — X, LinkedIn, Dribbble, Behance — all pointing at `.example` addresses, each letter of the social labels popping to double size with a random tilt on hover, echoing the hero letters. At the very bottom, a huge outlined wordmark placeholder spans the full width, cropped by the footer's edge, fading in last. No copyright line, no legal links, no back-to-top button; the wordmark is the full stop.

## §8A Motion Table

Evidence priority: rendered capture first, then measured styles, then script literals, then impression. Durations below are milliseconds; "not recorded" means the value was not observed in evidence and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Entry-gate counter | Counts 0 → 100, tabular numerals | 1000 ms | linear | script literal |
| Counter completes | Enter button | Fades in, rises 8px | 500 ms | cubic-bezier(0.22, 1, 0.36, 1) | script literal |
| Enter pressed | Entry gate | Slides up off-screen (translateY −100%) | 900 ms | cubic-bezier(0.76, 0, 0.24, 1) | script literal |
| Scroll down / up | Fixed header | Slides up out of view / returns | 700 ms | ease-in-out | script literal |
| Menu tile pressed | Menu overlay | Slides down from top (translateY −100% → 0) | 600 ms | cubic-bezier(0.76, 0, 0.24, 1) | script literal |
| Menu tile pressed | Menu / close glyph | Fades with ±90° rotation swap | 200 ms | ease-out | rendered capture |
| Hover | Menu row | Rotates 4°, top padding grows, wash scales up | 400 ms | cubic-bezier(0.76, 0, 0.24, 1) | script literal |
| Hover / active | Menu row label | Slides left-aligned → right-aligned | 600 ms | cubic-bezier(0.76, 0, 0.24, 1) | script literal |
| Click | Status-card deck | Expands to stack / collapses to fan, cards re-fan with rotation | 500 ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Hover | Button label | Rolls up, duplicate label rolls in (translateY ±100%, opacity swap) | 300 ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Hover | Header outline tiles | Fill to ink, glyph inverts via filter | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered capture |
| Hover | Colour-changing controls | Colour / background transition | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered capture |
| Load / scroll | Hero headline block | Fades in, rises 30px | 600 ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Hover | Hero / footer letters | Scale to 2× with random tilt between −8° and 8° | 200 ms | cubic-bezier(0.22, 1, 0.36, 1) | script literal |
| Idle | Skill stickers | Gentle float and drift rotation, looping | not recorded | ease-in-out | measured keyframes |
| Drag release | Skill sticker | Springs back toward target marker | not recorded (spring, stiffness 400, damping 25) | spring | script literal |
| Press | Skill sticker | Scales to 1.1× while held | not recorded | not recorded | script literal |
| Scroll into view | Work stack (mobile), footer headline | Fade in, rise 40px, once, −100px viewport margin | 700 ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Scroll into view | Footer wordmark | Fade in after 300 ms delay | 700 ms | cubic-bezier(0.22, 1, 0.36, 1) | rendered capture |
| Scroll into view | Career row hairlines | ScaleX 0 → 1 from left origin | 800 ms | cubic-bezier(0.22, 1, 0.36, 1) | script literal |
| Scroll progress | About headline words | Muted → ink fill tied to scroll position | not recorded (scroll-linked) | not recorded | script structure |
| Scroll progress | Desktop work row | Horizontal slide tied to vertical scroll in sticky stage | not recorded (scroll-linked) | not recorded | script structure |
| Always | Spinner utility | 360° rotation loop, where a loading glyph is shown | 1000 ms | linear | measured style |

Two easing families do almost all the work: the soft overshoot-free settle of cubic-bezier(0.22, 1, 0.36, 1) for content, and the harder curtain curve cubic-bezier(0.76, 0, 0.24, 1) for the gate and menu. Springs appear only where the visitor's hand is involved — the stickers. Keep that division: curtains are timed, toys are physical.

## Responsive

Breakpoints are measured at 768px and 1280px. Below 768px: section padding is 0.5rem, the hero stage is a tall 9:16 block with centred lines, display type sits at its smallest clamp, header tiles are 32px squares, the status deck docks to the bottom-right, and the work section is a vertical card stack. Between 768px and 1280px: padding grows to 2rem, header tiles become 48px, the hero stage stretches to one and a half viewport heights with a sticky inner screen, section headlines step up to 72px, and the work cards remain a vertical stack with wider gutters. At 1280px and above: padding reaches 3.5rem, headlines reach 80px, the work section becomes the sticky horizontal row of quarter-viewport square cards, and the status deck docks to the bottom-left. The menu overlay and entry gate are full-viewport at every size. Both viewports were captured rendered — desktop 1440×900 with a page height of about 11,467px and mobile 390×844 at about 6,809px — so the stacked mobile work list, the left-aligned mobile hero and the centred desktop hero are observed behaviour, not inference.

## What does not exist

No second built page: Work, About and Contact are labelled links only. No contact form, booking calendar or payment flow behind "Book a meet" — it is a labelled link. No real project case studies, client logos or testimonials. No blog, newsletter signup, cookie or consent banner, chat widget or analytics prompt. No theme toggle requirement, no language switcher, no search. No footer legal row. Anything not described above should not be added, however conventional it would be on another portfolio.

## Build

Build a single self-contained page with semantic landmarks: header, main with five sections, footer. Implement the gate, menu overlay, status deck and sticker drag as small self-contained components with the timings in §8A; scroll-linked effects (about word fill, desktop work row, sticky stages) should be driven by scroll progress with passive listeners or an intersection observer, never by hijacking the scrollbar. Placeholder boxes carry visible labels and an aspect ratio matching their slot: square for work cards and stickers, wide for the footer wordmark. All links use `.example` addresses. Keep the seven-colour palette as the only colour tokens in the stylesheet. The page must remain fully readable with JavaScript disabled: gate hidden, headline letters visible, stickers resting on their targets, work cards stacked.

## Verify

Check, in order: the gate counts and dismisses, and does not reappear in the same session; the header hides on scroll down and returns on scroll up within 700 ms; the menu overlay slides in 600 ms and every row is keyboard reachable; the status deck expands and collapses in 500 ms and shows the state matching the local clock; each sticker drags, scales while held, and springs back to its target; hero letters pop to double size on hover without shifting layout; the about headline fills word by word with scroll; on desktop the work row slides horizontally inside its sticky stage and on mobile the same five cards stack vertically; career hairlines draw in over 800 ms; the footer tease, email link and social labels are present with `.example` addresses; only the seven §1 hex values appear anywhere in the build; no real name, employer, project or address from any source site appears in the page; and with reduced motion enabled, no slide, drift or stagger plays while all content stays visible.
