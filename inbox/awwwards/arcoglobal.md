---
title: Kestrel and Beam
sourceUrl: https://arcoglobal.com/
siteType: Real Estate & Architecture
author: agot
tags: millwork, luxury retail interiors, video hero, logo marquee, project collage
---
# Kestrel and Beam

## Role
You are a senior front-end engineer and motion designer building a single-page marketing site for Kestrel and Beam, a fictional global millwork company delivering turnkey luxury retail interiors. Build a refined, production-ready front end with semantic landmarks, keyboard-operable controls, visible focus states, and labelled media placeholders instead of real photography or real brand marks. Every company, client, person, place, project, date, and contact detail in this specification is invented for the build.

## Goal
Recreate the structure and calm, precise rhythm of a luxury fit-out homepage: a full-viewport monochrome workshop video hero with a word-by-word headline reveal, an intro statement, a statistics band, an infinite client wordmark marquee, a numbered expertise list, a scattered selected-works collage, a news carousel, and a black footer with an oversized contact wordmark. The design should feel architectural: white space, hairline rules, one vivid blue accent, restrained type, and slow confident motion.

## Rules
- Use exactly one H1. Keep heading order logical through every section.
- Fictionalize everything, including every client name in the marquee. Contact links use the reserved example domain in mid-sentence positions, for example write to studio@kestrelandbeam.example for new commissions, and never end a sentence directly after that address.
- Do not show currency symbols or currency codes anywhere. This is a services and portfolio page with nothing sold online.
- Use labelled media placeholders, monochrome generated panels, and typographic wordmarks instead of photographs of people, real logos, or real store imagery.
- Never invent a timing. Motion values in the motion table are labelled by source; anything marked not recorded must be a simple state change without a claimed measured duration, or omitted.
- Respect reduced-motion preferences: stop the marquee and video motion, reveal content immediately, and collapse transitions to near-instant.
- Keep interactive targets at least 44px tall, keep the menu dialog focus-managed, and return focus to the menu button on close.
- Preserve two honest quirks as design notes rather than errors to hide: the expertise rows repeat one shared descriptive line, and two small collage tiles may render as solid accent-blue rectangles.

# Replica Specification

## §1 Palette and type
Measured accent token: `--accent: #00aeef`, a vivid sky blue used for the All Works link, small highlights, and the two solid collage tiles. Build tokens: page background `#ffffff`, soft panel `#f4f4f2`, ink `#0a0a0a`, muted text `#5c5c5c`, hairline `#d9d9d6`, footer background `#050505`, footer text `#f5f5f3`, hero overlay `rgba(0,0,0,0.35)`, and placeholder grey `#c9c9c6`. The palette is otherwise monochrome; blue appears rarely enough that a single blue link reads as a deliberate signal.

Typography: an elegant grotesque or lightly condensed sans for display headings at normal weight, line height near 1.1, with generous letter spacing on eyebrow labels. The hero H1 is centred, measured at 32px on small screens and 44px on large screens in the served styles, inside a measure near 392px on mobile and 546px on desktop, positioned in the upper third of the hero. Section headings are large but quiet. Eyebrows are 11px to 12px uppercase with letter spacing near 0.2em. Body copy is 16px to 18px with line height 1.6. Numbers in the statistics band are large, light, and tabular. Buttons are pills with hairline borders; the primary hero button is solid white with dark text, the secondary is outlined.

Layout rhythm: maximum content width near 1440px, side padding 24px on mobile and 64px on desktop, section spacing 96px to 160px. Hairline rules separate expertise rows. The header is a floating white pill, centred, with a maximum width near 536px, 36px radius, backdrop blur near 30px, and a soft shadow. Cards use small radii, near 12px to 20px, so imagery feels architectural rather than playful.

## §2 Header, menu, and intro
On load and reload, an intro plays: a black screen with a giant dark-grey wordmark low in the frame, then the hero video fades in and the H1 reveals word by word. Intro duration is not recorded; implement it briefly, make it skippable, and skip it entirely under reduced motion. Scroll resets to the top on reload.

The sticky header is the floating white pill described above: wordmark on the left linking home, a See Our Works link, and a hamburger button labelled Open menu. Rendered capture shows the header transitioning background, border, colour, opacity, and transform over 300ms as it settles from a raised transparent state to its resting state, with the logo mark filtering over the same period. The hamburger lines are small rounded bars whose colour transitions over 200ms.

Opening the menu shows a centred white rounded card, not a full-screen overlay: wordmark, nine navigation links — Home, About, Expertise, Projects, Production, Sustainability, Career, News and Journal, Contact — three social placeholder icons, a small copyright line, and a Close Menu button at the lower right. Choosing a link closes the menu. Trap focus while open, close on Escape, and return focus to the hamburger. A small honours badge is fixed at the bottom right of every view as a labelled placeholder, never a real award mark.

## §3 Hero video
The hero fills the viewport with a silent, autoplaying, looping monochrome workshop montage: sparks from metal grinding, a caliper measuring a component, a technician at a control panel, a machine head in close-up, and a masked craftsperson at work. Live pixel sampling over roughly two seconds found about 74.49 percent of sampled pixels changed, with completely different scenes between frames, confirming a playing montage rather than a still. Video duration and loop length are not recorded. In the build, use a labelled monochrome placeholder panel with a slow crossfade between generated workshop-toned frames, or a muted looping video placeholder if available; never use identifiable people. Pause motion under reduced motion and when the hero leaves the viewport. Rendered capture also shows a hero media layer fading opacity over 700ms as it becomes visible, slightly scaled at 1.02.

Centred in the upper third, the single H1 reads: Turning Concepts into Global Retail Success, split across two lines and revealed word by word; reveal timing is not recorded. Beneath it, a capability line lists luxury retail fit-outs, flagship stores, millwork, metalwork, joinery, solid-surface fabrication, project management, and aftersales maintenance, separated by dots. Two buttons follow: Explore Our Expertise as the solid button and SEE OUR WORKS as the outlined button. Keep hero text white with a soft shadow or overlay so it survives the brightest placeholder frame.

## §4 Intro statement and statistics
A quiet white section opens with a small eyebrow naming the discipline, then a large H2 in invented wording: Not just building stores. Building rooms where fine brands come to life. A paragraph explains that for over a decade the fictional company has delivered high-end millwork and turnkey interiors across four continents, followed by a Read More link with the measured underline reveal. Beside or below the copy sits a labelled retail-interior placeholder panel. Content reveals upward on scroll using the measured reveal-up transition: transform over 850ms with the house easing and opacity over 420ms, with a rendered stagger delay of 120ms on a later element.

The statistics band follows in four columns: 12 years of excellence, 250 plus projects delivered, 18 countries, and 4 offices. Office cities are fictional in the build; name four invented studio cities in supporting copy rather than real addresses. Numbers are large and light, labels small and uppercase, separated by hairlines. Do not animate counting unless it can be done without inventing a measured duration; a simple reveal is enough.

## §5 Client marquee
Eyebrow: OUR CLIENTS. Two identical rows of fictional client wordmarks scroll infinitely in the same direction, forming a continuous marquee. Invent about forty plausible luxury-house style names — for example Maison Verre, Alto Gioielli, Casa Lumiere, Nordhaus Atelier, Velour Paris, and similar invented marks — set as typographic wordmarks in varied weights and cases, never as copied logos. The measured marquee animation runs 24000ms linear infinite, confirmed in rendered capture. Duplicate the row content exactly so the loop is seamless, pause on hover and focus-within, mark duplicates aria-hidden, and stop the movement entirely under reduced motion while keeping the names readable in a wrapped list.

## §6 Expertise list
Eyebrow: EXPERTISE. H2: What we do best. Five numbered rows separated by hairlines: 01 Millwork, 02 Metalwork, 03 Solid-Surface Fabrication, 04 Project Management, 05 After Sales. Each row shows the same shared descriptive line about high-end millwork, bespoke retail furniture, displays, and fixtures crafted with precision and fine materials; preserve that repetition, because it is part of the observed page character. Each row ends with a right-arrow link to the expertise destination. Rows reveal upward on scroll with the reveal-up values. Hover may shift the arrow and deepen the row background using the base transition utilities; do not add accordion behaviour, because the rows are static links, not expandable panels.

## §7 Selected works collage
Eyebrow: SELECTED WORKS. H2: Selected Works, with an All Works link in accent blue `#00aeef`. The collage is deliberately scattered: a tall placeholder panel, a wide panel, and smaller square panels at varied offsets and sizes, suggesting an editorial pinboard rather than a grid. Two small tiles render as solid accent-blue rectangles; keep them as intentional blue tiles with subtle labels, since observation could not confirm whether they were placeholders or unloaded images. Each project tile carries a fictional project name, city, and year in small captions. Tiles reveal on scroll, and image frames may inset slightly on hover using the measured news-frame timing family only where the motion table allows; otherwise keep hover simple. On mobile the collage becomes a single column with the blue tiles retained.

## §8 Latest news carousel
Eyebrow: LATEST NEWS. H2: The Art of Precision. A carousel of four invented article cards with dates, for example a manufacturing-process feature, a flagship opening story, a collaboration story, and a second flagship story, spanning recent and older years. Each card has a labelled image placeholder frame, a title, a date, and a read-more affordance. Previous and Next buttons sit with the section heading; Next advances the visible pair and enables Previous, which starts disabled. Rendered capture shows the round carousel button opacity transitioning over 150ms. Card image frames transition inset over 220ms, read-more opacity over 220ms, and read-more transform over 260ms with the house easing. An All News link closes the section. Keep the carousel keyboard-operable, announce slide changes politely, and never auto-advance it, because no auto-advance was observed.

## §9 Footer
The footer is black. It opens with a large H2, LET US BUILD YOUR STORE, with an arrow link to contact, followed by a fictional email written mid-sentence, for example write to studio@kestrelandbeam.example for commissions, and a labelled phone placeholder without a real number. Navigation columns follow: Company with About, Expertise, Projects, Production, Sustainability, Career, News and Journal, and Contact; Social Media with three labelled placeholder links; More with Data Privacy and an external studio credit placeholder. A giant oversized contact wordmark in outlined or muted type spans the footer width, with the company wordmark beneath it. The bottom line carries a fictional copyright notice and a designed-and-developed credit placeholder. Link underlines in the footer use the measured 500ms underline reveal. A cookie banner appears on first visit with Accept and Reject; Reject dismisses it and the choice persists across reload.

## §8A Motion Table
Source order: CDP rendered first, then CSS measured, then JS literal, then live impression. The house easing is cubic-bezier(.22,1,.36,1). Unobserved or unmeasured movement is marked not recorded; do not invent a duration for it.

| Movement | Trigger | Element and property | From to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| Client marquee | Always on | Two identical wordmark rows, transform | Start offset to seamless loop point | 24000ms | 0ms | linear | CDP rendered; CSS measured |
| Reveal-up content | Scroll into view | Section content wrapper, transform and opacity | Lowered transparent to resting visible | 850ms transform; 420ms opacity | 0ms, with 120ms rendered on a later element | cubic-bezier(.22,1,.36,1); ease-out for opacity | CDP rendered; CSS measured |
| Header settle | Load and scroll state | Floating pill header, background, border, colour, opacity, transform | Raised transparent to resting pill | 300ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP rendered |
| Logo filter settle | Load | Header logo mark, filter | Dimmed to full | 300ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP rendered |
| Hamburger line colour | Menu state | Menu bars, colour | Resting to active colour | 200ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP rendered; CSS utility |
| Carousel button opacity | Disabled state change | Round previous and next buttons, opacity | Disabled dim to enabled full | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP rendered; CSS measured |
| Hero media fade | Load | Hero media layer, opacity at scale 1.02 | Transparent to visible | 700ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP rendered |
| News card image frame | Hover | Card image frame, inset | Resting inset to tightened inset | 220ms | 0ms | ease | CSS measured |
| News card read-more | Hover or focus | Read-more label, opacity and transform | Hidden offset to visible rest | 220ms opacity; 260ms transform | 0ms | ease; cubic-bezier(.22,1,.36,1) | CSS measured |
| Link underline reveal | Hover or focus | Link underline pseudo-element, transform | ScaleX 0 to ScaleX 1 | 500ms | 0ms | cubic-bezier(.22,1,.36,1) | CSS measured |
| Call-to-action button morph | Hover or focus | Button width, padding, gap, label opacity and transform | Compact to expanded label state | 340ms size and transform; 260ms opacity; 200ms label opacity | 0ms | cubic-bezier(.22,1,.36,1); ease for opacity | CSS measured; button observed live |
| Base transition utilities | State change | Interactive elements | Resting to hover or active | 150ms | 0ms | cubic-bezier(.4,0,.2,1) family | CSS measured |
| Duration utility overrides | State change | Elements with longer utilities | Resting to state | 200ms, 300ms, 700ms | 0ms | cubic-bezier(.4,0,.2,1) family | CSS measured |
| Intro wordmark and headline reveal | Load and reload | Black intro, giant wordmark, H1 words | Black screen to hero with words revealed | Not recorded | Not recorded | Not recorded | Live observation |
| Hero video montage | Always on | Monochrome workshop montage | Scene to scene loop | Not recorded | 0ms | Not applicable | Live observation and pixel sampling |
| Menu card open and close | Menu button | Centred menu card | Hidden to visible card | Not recorded | 0ms | Not recorded | Live observation |
| News carousel advance | Next and Previous buttons | Card track | Current pair to next pair | Not recorded | 0ms | Not recorded | Live observation |
| Page transition | Route change | Whole page content | Previous page held, then swapped | Not recorded | Not recorded | Not recorded | Live observation; slow swap noted |
| Newsletter modal transitions | Modal open | Modal submit and label elements | Hidden to visible | 340ms, 260ms, 220ms, 200ms by part | 0ms | cubic-bezier(.22,1,.36,1); ease | CSS measured only; modal never opened live |

Reduced-motion fallback: the measured stylesheet collapses call-to-action transitions to 0.01ms, removes news-card transitions, forces reveal-up content to full opacity with no transform and no transition, and forces scroll-reveal words visible. The build must additionally stop the marquee, freeze the hero montage on one frame, skip the intro, and show all content without scroll reveals.

Library guidance: plain CSS transitions, a small IntersectionObserver for reveal-up, and CSS keyframes for the marquee are sufficient; no animation library is required. If a library is preferred, use a free one only for scroll reveals and keep every measured duration above unchanged. Scrolling is free with no snap lock; do not add scroll-jacking. Note the observed single-page-app quirk that scroll position can persist across route changes; in this single-page build, simply keep anchor navigation smooth and predictable.

## Responsive
At 390px wide, rendered capture measured the H1 at 32px with no horizontal overflow; preserve that. The header pill spans the width minus 48px, the hero capability line wraps, and hero buttons stack or shrink without clipping. Statistics become two columns, expertise rows stack number above title, the works collage becomes one column with blue tiles retained, news cards show one at a time, and footer columns stack above the giant wordmark, which scales down without overflowing. At tablet widths, statistics may use four columns, the collage two columns, and news two cards. The marquee keeps its 24000ms loop at every width. Touch targets stay at least 44px, and hover effects gain focus equivalents.

## What does not exist
There is no shop, cart, checkout, price list, booking system, account sign-in, live chat, or messaging widget on this homepage, and no currency appears anywhere. There are no accordions; expertise rows are static. There is no auto-advancing news carousel and no newsletter form in the footer, even though modal styles exist in the stylesheet; do not build a newsletter modal as a homepage feature. Project filters, maps, application forms, and document downloads belong to sub-pages and are out of scope for this homepage build. Hover styling beyond the measured transitions was not clearly captured, so keep additional hover feedback minimal and honest.

## Build
Build one self-contained page with semantic sections in the order specified: header and menu, hero, intro statement, statistics, client marquee, expertise, selected works, latest news, footer, plus the intro overlay, honours badge placeholder, and cookie banner. Use invented copy and fictional client wordmarks throughout, labelled placeholders for imagery, and the example-domain contact pattern shown in the rules. Implement the motion table exactly where a duration is given, and keep not-recorded movements simple. Ensure content is visible and complete with scripting partially disabled: marquee names wrapped, expertise rows listed, collage stacked, news cards readable.

## Verify
Check exactly one H1 and logical heading order. Confirm the intro plays once, can be skipped, and is skipped under reduced motion. Open and close the menu by button, Escape, and link choice, confirming focus management. Confirm the marquee loops seamlessly at 24000ms, pauses on hover, and stops under reduced motion. Scroll each section and confirm reveal-up uses 850ms transform and 420ms opacity. Advance the news carousel and confirm Previous enables only after moving forward. Reject cookies, reload, and confirm the banner stays dismissed and scroll resets to the top. Resize to 390px wide and confirm no horizontal overflow and an H1 near 32px. Finally, search the finished page for currency symbols, real brand names, and real contact details; there must be none.
