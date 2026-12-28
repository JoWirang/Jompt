---
title: Milan Vasko
sourceUrl: https://www.yasffiralmeida.com/
siteType: Portfolio
author: agot
tags: developer-portfolio, marquee-works, split-text, dark-mode, oversized-type
---

# Milan Vasko

## Role

You are a front-end developer building a one-page portfolio for a fictional front-end developer named Milan Vasko, who also has a graphic-design background. The page is a single long scroll with four movements: an oversized two-line name hero, an about section led by a huge light serif statement, a selected-works section where each project title runs as an endless horizontal marquee over its cover image, and a full-height contact section that floods with colour when it becomes active, followed by a footer whose giant name also marquees. A slim top bar carries the name, an availability note, a clock-like pair of numbers, a hello link, and a theme toggle, and the whole page supports a light and a dark theme. Build it as one self-contained page with fictional copy throughout; project covers and the portrait are labelled placeholder boxes, never real screenshots or photographs of real people.

## Goal

Recreate the measured experience: light warm off-white background, black ink, a 133px uppercase grotesque name over two lines with a small uppercase role line beneath, then a 100px light serif statement about building playful and efficient websites, two short biography paragraphs, a technologies line, five marquee project rows with 267px uppercase titles in project-specific colours, a contact section that transitions to a saturated orange background with white text when active in the light theme and to a pale lime background with near-black text in the dark theme, and a footer marquee of the name at 128px. Character-split headings rise into place on scroll, marquees loop forever at measured speeds, a round scroll button bounces at 1000ms, and smooth scrolling softens the whole page. The page is about 6191px tall at a 1920 by 1000 viewport.

## Rules

- Use only fictional names, projects, places, and copy. The developer is Milan Vasko, based in a fictional harbour city; the five projects are fictional and named in section 5.
- Every image is a labelled placeholder box. The portrait placeholder and the five project-cover placeholders carry captions saying what they stand in for. Never use a real person's photograph or a real product screenshot.
- No currency symbols, no prices, and no phone numbers anywhere. The contact address, where shown, is hello@milanvasko.example and must never sit at the end of a sentence; the obfuscated form may be written as hello at milanvasko dot example in the footer.
- Social links are inert placeholders labelled with the platform name only; they must not point to real accounts.
- Keep the palette to the measured hex values in section 1, including the project title colours and both contact flood colours.
- Motion must match the motion table in section 8A. Marquees loop indefinitely, the bounce loops at 1000ms, and character reveals use the measured stagger values; do not invent additional loops.
- Both themes must work: light warm off-white with black ink, and dark near-black with warm off-white ink, switched by the theme toggle in the top bar.
- The layout must not overflow horizontally at a 390px-wide mobile viewport, where the hero name measures 50px.

# Replica Specification

## §1 Palette and type

Measured palette:

- Light background: #FAF8F2, a warm off-white derived from the measured background token of fifty degrees hue at thirty-seven percent saturation and ninety-seven percent lightness. Section surfaces also use #F0F0F1, the measured light panel colour.
- Ink: #000000 for hero and statement text, with #0F0F0F as the near-black used for contact text, borders, and the dark panel colour.
- Dark background: #0F0F0F, with dark-theme foreground a warm off-white close to #FAF6EC.
- Contact flood, light theme: #FF4800 saturated orange, with #FFFFFF text and a white border on the round contact button.
- Contact flood, dark theme: #D3E97A pale lime, with #0F0F0F text and a near-black button border.
- Project title colours, measured per row: bright cyan #00DAE9 for the first two projects, warm off-white #F3F2F0 for the third, brick red #C03029 for the fourth, and pale mint-grey #E3ECE9 for the fifth. The off-white and mint titles sit over darker cover placeholders so they remain legible.
- Supporting greys: #E5E7EB for the scroll-button resting background, #9CA3AF for muted icon grey, and #6B7280 family greys for secondary text. The footer marquee name is #FFFFFF over the dark contact and footer ground.

Typography. Three voices: a condensed-feeling grotesque display face for the name, project titles, and footer marquee; a light serif for statements and project captions; and a neutral sans for body text and interface labels. In the replica use system stacks that approximate those voices: a grotesque stack for display, Georgia or a similar serif at weight 300 to 400 for statements, and a neutral sans stack for body. Measured sizes at a 1920px-wide viewport, where the fluid unit equals viewport width divided by 1440:

- Hero name: 133.3px, weight 400, uppercase, letter-spacing 3px, line-height 142.7px, over two lines, left edge of the text block near x equals 570px so the name sits right of centre, block width about 780px.
- Role line under the name: small uppercase sans, about 14px to 16px, reading as one line about being a front-end developer based in a fictional harbour city.
- Statement headings: 100px light serif, weight 300, line-height 107px, letter-spacing minus 1px. The about statement block is about 1227px wide starting at the 40px page margin; the selected-works heading spans the full content width.
- Project marquee titles: 266.7px grotesque, weight 500, uppercase, line-height 320px, repeated four times per row with 20px horizontal margins around each repetition.
- Project captions under each row: 18px serif, weight 400, line-height 27px, with the project name on the left and a bracketed number such as (01.) aligned in the same row.
- Footer marquee name: 128px grotesque, uppercase, line-height 128px, colour #FFFFFF, repeated four times.
- Body text: 16px sans, line-height 24px. Small interface text and social links: 14px.
- Top bar text: about 14px, with the name followed by a two-digit year-style mark, a folio label, an availability abbreviation, a pair of clock-like numbers, and a hello link.

Layout tokens: page side padding 24px on small screens, 20px at medium, 40px at large; sections after the first carry a top margin of 32px, rising to 40px at medium widths; content is centred with a maximum width that becomes full width at the widest breakpoint. The hero section starts about 304px from the top of the document at desktop size and is about 392px tall; the about section begins near 1096px and runs about 944px; works begin near 2468px and run about 2627px; contact content begins near 5271px inside a full-height panel; the footer row sits near 5978px.

## §2 Top bar

A slim bar across the top holds, from left to right, the name with a two-digit mark, the word folio, an availability abbreviation in uppercase, a pair of two-digit numbers separated by a space that read like a local clock, a hello link that points to the fictional contact address, and a theme toggle button labelled for assistive technology as "Toggle theme". The bar text is about 14px, black on the light background and warm off-white on the dark background. The availability note must use fictional wording such as "OPEN" or "BOOKING" rather than copying any real status text. The clock-like numbers may be static fictional digits or a live local clock; if live, update once per minute without animation. The theme toggle switches the whole page between light and dark themes instantly for colours, while the contact section keeps its 300ms ease colour transition. There is no separate navigation menu, no hamburger, and no logo image; the name itself is the brand.

## §3 Hero

The hero section contains the two-line uppercase name at 133.3px with 3px letter-spacing, the small uppercase role line beneath it, and a portrait placeholder box. The name block is offset right of centre, starting near x equals 570px on a 1920px viewport, which leaves a wide empty margin on the left that the portrait placeholder partly occupies lower down. The name is split into individual characters for the entrance animation described in section 8A; each character rises from an eighty percent vertical offset into place with a stagger of 30ms per character over 500ms. The role line reads, in fictional form, "Front-end developer based in Port Sable", where Port Sable is an invented harbour city; do not name a real city or country. A round scroll button, 40px or so across, with a light grey #E5E7EB background and a downward chevron, bounces continuously at 1000ms and, when clicked, smooth-scrolls to the about section; in the dark theme it becomes black with a border and white icon, and on hover it inverts. The hero has no call-to-action button, no statistics, and no background image or gradient.

## §4 About

The about section opens with a small label, "About", then the statement heading at 100px light serif: a fictional sentence in the spirit of building and designing custom websites that are both playful and efficient, ending with a small decorative glyph. The statement is character-split and reveals on scroll with the same rising-character treatment as the hero, staggered at 50ms per character group. Below it, two biography paragraphs at 16px with 24px line-height: the first introduces Milan as a front-end developer with a graphic-design background who specialises in visually appealing, functional web experiences with attention to detail; the second adds a curious, travelling personality who experiments with flavours and keeps up with industry trends. All wording must be freshly written fictional copy, not a paraphrase that tracks any real biography sentence by sentence. A portrait placeholder box, portrait format roughly 633 by 811 pixels in natural size, sits within this section with a caption identifying it as a placeholder portrait. The section closes with a line reading "Technologies I am familiar with:" followed by a row or list of fictional-safe generic technology names such as semantic markup, modern style sheets, component frameworks, animation libraries, and build tooling; generic technology category names are fine, but do not reproduce a real person's exact skill list as a claim about them — frame it as the fictional character's list.

## §5 Selected works

The works section opens with a small label, "Works", then the 100px serif heading "Selected works". Five project rows follow. Each row is a full-width marquee: the project title in 266.7px uppercase grotesque, repeated four times, scrolling horizontally forever, alternating direction by row, over or beside a cover placeholder box. Under each marquee, a caption row shows the project name in 18px serif on the left and its bracketed number, such as (01.), in the same baseline row; alternate rows offset the caption toward the right half of the page, matching the measured pattern where captions alternate between the left margin and a position near x equals 976px. The five fictional projects, with their measured title colours, are: first, "Marlin" in #00DAE9, number (01.); second, "Cistern" in #00DAE9, number (02.); third, "Vesper" in #F3F2F0, number (03.); fourth, "Inkfield" in #C03029, number (04.), shown as two words in the marquee; fifth, "Slow Kitchen" in #E3ECE9, number (05.). Cover placeholders are landscape boxes with natural sizes in the family of 633 by 435, 633 by 356, 633 by 758 for the one portrait cover, 633 by 435, and 633 by 315 pixels; give each a flat fill dark enough for its title colour and a centred caption such as "Placeholder cover — Marlin". Marquee speeds are measured as duration values derived from content width: rows run at about 52.1 seconds and 54.3 seconds per loop at desktop width, linear and infinite, with alternate rows reversed. Hovering a marquee pauses it. Rows are links in spirit but inert in the replica; clicking must not navigate to a real project.

## §6 Contact

The contact section is a full-viewport-height panel, flex column, content spaced between top and bottom, centred horizontally, with top padding of 32px rising to 64px and then 80px at larger breakpoints. It opens with a small label, "Get in touch", then a short paragraph inviting messages about new technology and pointing to the channels below, then a large round button carrying the text "Do not be shy, say hello" in fictional wording. When the section becomes active as it scrolls into view, its background floods to #FF4800 with #FFFFFF text in the light theme, or to #D3E97A with #0F0F0F text in the dark theme, transitioning background-color and colour over 300ms ease. The round button border follows the text colour: near-black at rest, white on the orange flood, near-black on the lime flood. The button is a mail link to the fictional address hello@milanvasko.example, placed mid-sentence in any surrounding text so the address never ends a sentence. No form fields exist; there is no name, email, or message input anywhere on the page.

## §7 Footer

Below the contact panel, a footer row carries a copyright line in the form of a circled C, the fictional initials, and a two-digit year mark; the obfuscated contact address written as hello at milanvasko dot example; and three social links labelled with platform names in lowercase followed by the capitalised platform name, for example "instagram" over "Instagram" as a two-line hover label. The social links are 14px, transition colour over 150ms with cubic-bezier(0.4, 0, 0.2, 1), and are inert placeholders. The very bottom of the page is a marquee of the full name in 128px uppercase white grotesque over the dark ground, repeated four times, looping linearly and indefinitely like the project marquees. The footer ground is dark in both themes so the white marquee always reads. There is no sitemap, no address block, and no back-to-top link beyond the bouncing scroll button in the hero.

## §8A Motion Table

Sources are labelled by trust order: CDP rendered values first, then CSS measured declarations, then JS literals. Where a rendered value disagrees with a declared value, both are recorded and the rendered or computed value governs the build.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load and continuous | Project and footer marquees, transform translateX | 0 to minus fifty percent of track width, looping | About 52134ms and 54267ms per loop depending on row, delay 0ms, infinite iterations, alternate rows reversed | linear | Runs regardless of scroll; pauses on hover | A marquee component; free alternative is a duplicated track with a CSS keyframe translating minus fifty percent | Marquee held still, first repetition fully visible | CDP rendered for the animation; computed style for duration |
| 2 | Page load and continuous | Round scroll button, transform translateY | Resting position to raised position and back | 1000ms, delay 0ms, infinite | linear as rendered; keyframes follow the standard bounce curve | None | Plain CSS keyframes | Button static, no bounce | CDP rendered |
| 3 | Contact section becomes active on scroll | Contact panel, background-color and colour | Light panel to #FF4800 with #FFFFFF text, or dark panel to #D3E97A with #0F0F0F text | 300ms, delay 0ms | ease | Triggered by scroll position entering the contact section | Plain CSS transition plus an intersection observer; no library needed | Colour change instant | CDP rendered and CSS measured, agreeing |
| 4 | Hover on social links | Footer social links, colour | Resting colour to hover colour | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS transition | Instant | CDP rendered |
| 5 | Hover on plain links | Unclassed links, colour | Resting colour to hover colour | 400ms, delay 0ms | linear | None | Plain CSS transition | Instant | CDP rendered and CSS measured, agreeing |
| 6 | Page load | Hero name characters, transform translateY and opacity | Eighty percent vertical offset and transparent to natural position and opaque | 500ms per character, stagger 30ms per character | Library ease, power family | None; runs on load | An animation library of the GSAP family with a character-splitting helper; free alternative is splitting characters in script and transitioning each with a per-character delay | Name shown complete with no rise | JS literal |
| 7 | Scroll into view | Statement heading characters, transform and opacity | Fifty to eighty percent vertical offset to natural position | 500ms, stagger 50ms | power1.inOut in one measured tween; none for scrubbed variants | Scroll-triggered, plays once when the heading enters | GSAP-family library with scroll-trigger plugin; free alternative is an IntersectionObserver adding a class with staggered CSS transitions | Heading shown complete | JS literal |
| 8 | Scroll through page | Scrubbed decorative elements, transform | Offset positions tied to scroll progress | 1500ms timeline scrubbed by scroll, and 800ms variants | none, linear with scroll | Directly tied to scroll position | GSAP-family scroll trigger; free alternative is a scroll listener mapping progress to transform | Elements rest in final position | JS literal |
| 9 | Hover on project rows and buttons | Interactive elements, transform | Resting to hover offset or scale | 250ms to 400ms variants, with 300ms the most common | power1.out, power3.in for exits, elastic.out(1, 0.3) for one playful element | None | GSAP-family tweens; free alternative is CSS transitions with cubic-bezier approximations | Instant state change | JS literal |
| 10 | Page load | Entrance fades for interface elements | Transparent to opaque | 1000ms for the longest entrance, 300ms for small elements | elastic.out(1, 0.3) on the playful element, power1.out elsewhere | None | GSAP-family library; free alternative is CSS keyframe fades | Elements visible immediately | JS literal |
| 11 | Continuous scrolling | Whole page, scroll position smoothing | Native scroll to eased scroll | Continuous; smoothing factor from the smooth-scroll library defaults | Library easing | Applies to all vertical scrolling | A smooth-scroll library of the Lenis family; free alternative is native scrolling with scroll-behavior set to smooth for anchor jumps only | Native scrolling, no smoothing | JS literal, library presence measured |
| 12 | Theme toggle | Page colours outside the contact panel | Light tokens to dark tokens | Instant for most surfaces; contact panel keeps its 300ms ease from row 3 | ease where transitioned | None | Plain CSS custom-property swap | Instant | CSS measured |

Notes on disagreements and exclusions. The rendered marquee animation events reported a duration of 0ms, which is a reporting artefact for animations whose duration is set from measured content width; the computed style at desktop width gives 52.1344 seconds and 54.2669 seconds per loop, and those computed values govern the build. Marquee speed settings of 100 and 400 were measured as component inputs for different rows; in the replica, choose per-row durations that land near the computed 52 to 54 second loops at desktop width and scale with track width so the visual speed stays constant. A loading bar whose width transitioned over 300ms ease-in-out fired many times during load; it is a loading artefact, excluded from the genuine motion count, and must not be replicated as a design element, although a brief loading state may exist invisibly. Pulse, accordion, and enter-exit keyframes exist in the stylesheet for components not present on this page and are not replicated. No prefers-reduced-motion block was measured in the reference stylesheet; the fallbacks above are specified by this brief and must be implemented regardless. Character splitting must keep the full heading text accessible to assistive technology as a single label.

## Responsive

Measured breakpoints include 480px, 640px, 768px, 1024px, 1200px, 1400px, 1600px, 1920px, and wider fluid steps, with the fluid type unit defined as viewport width divided by 1440 so display sizes scale smoothly between breakpoints. Statement headings use the fluid size at desktop and step down to 30px at small widths. At a 390px-wide mobile viewport the hero name measures 50px, the page shows no horizontal overflow, and the document height is about 4324px. On mobile, side padding is 24px, the name block loses its rightward offset and aligns to the margin, the portrait placeholder spans the content width, project marquee titles scale down with the fluid unit while keeping their four repetitions and loop, caption rows keep name and number on one baseline, and the contact panel remains full height with 32px top padding. The top bar compresses: keep the name, availability note, hello link, and theme toggle visible, and allow the folio label and clock numbers to drop if space is tight, but never let the bar wrap into two rows or overflow. Footer marquee type scales from 48px at small widths through 72px at medium to 128px at large, matching the measured step pattern.

## What does not exist

- No navigation menu, hamburger, or sitemap; the top bar and theme toggle are the only chrome.
- No contact form, input field, or newsletter signup anywhere.
- No prices, services list with rates, or booking calendar.
- No blog, article list, testimonials, client logos, or awards section.
- No project detail pages in the replica; rows are inert.
- No real photograph, real screenshot, or real social account link.
- No map, street address, or phone number.
- No cookie banner or consent dialog as a designed element.
- No video, audio, or animated gradient background.
- No statistics counters or skill percentage bars.

## Build

Build one static page with a top bar, hero, about, works, contact, and footer sections in that order. Use CSS custom properties for both themes and swap them with a data attribute toggled by the theme button, persisting the choice only in memory. Split the hero name and statement headings into character spans in script, preserving an accessible label on each heading, and animate them with a GSAP-family library or with staggered CSS transitions using the durations and staggers in section 8A. Implement each marquee as a track containing the title repeated four times, duplicated once for a seamless minus-fifty-percent loop, with per-row direction and a duration near the computed 52 to 54 seconds at desktop width, pausing on hover. Add smooth scrolling with a Lenis-family library or fall back to native scrolling; honour reduced motion by disabling smoothing, marquees, bounce, and character rises. Use an intersection observer to add the active class to the contact panel for the colour flood and to trigger statement reveals. Placeholder boxes carry flat fills and centred captions. No external fonts, images, or network assets are required; system stacks keep the page self-contained, and the fictional contact address appears only as hello@milanvasko.example in a mail link and in obfuscated footer form.

## Verify

- Load at 1920 by 1000 in the light theme: warm off-white background, 133px two-line uppercase name offset right of centre, role line beneath, bouncing round scroll button, and a page height near 6191px.
- Watch the hero characters rise with a 30ms stagger over 500ms each, and the statement heading reveal on scroll with a 50ms stagger.
- Confirm five project marquees loop linearly and indefinitely at roughly 52 to 54 seconds per cycle, alternate rows reversed, pausing on hover, with title colours #00DAE9, #00DAE9, #F3F2F0, #C03029, and #E3ECE9 and captions numbered (01.) to (05.).
- Scroll into the contact section: the background floods to #FF4800 with white text over 300ms ease in the light theme; toggle the theme and confirm the dark flood is #D3E97A with near-black text and the rest of the page inverts to the dark tokens.
- Hover the footer social links: colour transitions over 150ms with cubic-bezier(0.4, 0, 0.2, 1); the footer name marquee runs at 128px white over the dark ground.
- Resize to 390px wide: hero name about 50px, no horizontal overflow, top bar on one row, contact panel still full height.
- Enable reduced motion: marquees hold still, the scroll button stops bouncing, characters appear in place, and scrolling is native.
- Search the finished page for any real name, real place, currency symbol, phone number, or non-example email address; there must be none, and every image area must be a labelled placeholder box.
