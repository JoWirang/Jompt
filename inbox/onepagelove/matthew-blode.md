---
title: Silas Fenwick — Zero to One Beneath a Turning Sky
sourceUrl: https://blode.co/
siteType: Portfolio
author: agot
tags: portfolio, founder, scroll-sky, timeline, serif
---

# Silas Fenwick — Zero to One Beneath a Turning Sky

## Role

You are a senior front-end engineer building the one-page personal portfolio of fictional founder and technical director Silas Fenwick. Reproduce the layout, type, colour, and motion in this specification exactly; every person, company, place, date, figure, and sentence is invented English. Pixel, hex, millisecond, and easing values are exact where stated. Motion rows labelled CDP rendered were recorded in a headless browser at 1920 by 1000 pixels with scripted scrolling and hovering; rows labelled CSS measured or JS literal were read from the served code and were not all triggered during capture. No live human browsing session is claimed.

## Goal

Build a single scrolling page that feels like standing outside from dawn to night while reading a founder's career. A fixed full-viewport sky scene sits behind everything: four stacked gradient skies (dawn, day, dusk, night), a large soft sun, a crescent moon, and a star field. As the visitor scrolls, the skies crossfade, the sun travels and warms, the moon rises, and the stars fade in, so the whole page darkens from a pale morning to a deep blue night. All copy is white on that sky. The page opens with a centred hero name in a large editorial serif, a one-line credential summary, and two pill buttons. It continues with an About section of four short paragraphs, a word-by-word scroll reveal sentence, an Experience timeline of six roles with sticky year labels and a vertical dotted rail, a Community and advisory grid of four glass cards, a centred closing invitation, and a tall footer with three link columns. A fixed top navigation bar carries the name on the left and five pill links on the right; the pills fill with a translucent wash on hover.

## Rules

- Use only the fictional names and copy in this specification. No real person, company, accelerator, city, country, award, or product may appear anywhere, including comments, class names, asset names, and placeholder labels.
- Write every amount and audience figure in words. Print no currency symbol and no currency code anywhere.
- The sky, sun, moon, and stars are drawn with CSS gradients and one labelled placeholder star texture. Never hotlink a real photograph or embed a real video; there is no video on this page.
- Links leaving the page use the reserved example suffix, never as the final characters of a sentence. The contact link uses a fictional address at that suffix, written mid-sentence, for example "write to hello@silasfenwick.example and expect a reply within a day" with more words after the address.
- Print no telephone number and no real postal address. The footer place line is fictional: "Northhaven, by the harbour" with no postcode.
- Honour reduced-motion preferences per row in the motion table: the twinkling stars stop, the card glow stops transitioning, and the word reveal shows every word at full opacity in normal flow.
- Keyboard focus is visible everywhere: a 3 pixel ring in #3452ea at half opacity on navigation pills and footer links, and a 2 pixel solid outline in #3452ea with a 2 pixel offset on inline text links.
- The sky scene is decorative: mark it aria-hidden, give it pointer-events none, and never let it block text selection or clicks.

# Replica Specification

## §1 Palette and type

Sky gradients, each a vertical linear gradient behind an optional placeholder texture, top stop first:

- Dawn sky: #4c5072, #777790, #b2aaaf, #fdc274.
- Day sky: #406091, #5f82b2, #7da5cf, #cad4d8.
- Dusk sky: #564964, #816e89, #bda3ae, #f7a269.
- Night sky: #12233e, #253652, #374c69, #6c7270.

Foreground and interface colours:

- Page text on the sky: #ffffff at full strength; secondary text is the same white at 70 percent opacity, rising to full white on hover.
- Ink for any light surface: #121212. Muted ink: #696969. Light surface fill: #f2f2f2. Card wash: white at 10 percent opacity, 15 percent on hover. Hairlines: white at 12 percent opacity in the footer, white at 16 percent opacity on glass cards.
- Primary blue, used for focus rings and the card glow: #3452ea. A lighter companion blue for small highlights: #5a81ff.
- Sun white core: radial gradient from #fffffa at 0 to 2.6 percent, #fffcf0 at 3.6 percent, fading through #fff8e6 to transparent by 32 percent. Sun warm core: #fff4dc at 0 to 2.6 percent, #ffd696 at 3.8 percent, #ffaa5f at 12 percent, #ff8c55 at 38 percent, then transparent.
- Moon disc: #ecf0f8. Moon halo: radial gradient from #d6e0f0 at 30 percent opacity through #bed2f0 at 7 percent opacity to transparent.
- Timeline dot: #ffffff fill with a white ring at 20 percent opacity.

Type:

- Display serif for the hero name, section headings, years, role titles, and card titles: an editorial old-style serif, weight 400 to 600, normal and italic. Free alternative: "Playfair Display" or "EB Garamond" from a public font library, with Georgia as the system fallback.
- Body and interface sans: "Inter", system-ui, sans-serif. Free alternative: the system sans stack alone.
- Mono, used sparingly for small labels if needed: ui-monospace, "SF Mono", Menlo, monospace. Free alternative: ui-monospace alone.
- Hero name: 96 pixels, line height 96 pixels, letter spacing minus 1.92 pixels, white, centred. On a 390 pixel wide phone it renders at 60 pixels.
- Section headings: 48 pixels, line height 52.8 pixels, letter spacing minus 0.72 pixels, white.
- Timeline year, large form: 30 pixels, line height 44 pixels. Timeline year, small form: 20 pixels, line height 32 pixels. Role title: 24 pixels, line height 32 pixels, italic. Community card title: 20 pixels, line height 28 pixels, italic, rising to 24 pixels on medium screens.
- Body copy: 16 pixels, line height 1.625. Small copy: 14 pixels, line height 20 pixels. Navigation pills: 14 pixels, line height 20 pixels, white-space nowrap.
- Footer column headings: 14 pixels Inter, line height 20 pixels, white.

Spacing rhythm: the base unit is 4 pixels. Sections use 24 pixels of horizontal padding. Hero and About each fill at least the viewport height minus 64 pixels, with 128 pixels of top padding and 64 pixels of bottom padding on the hero, and 64 pixels top and bottom on About. The footer has an 80 pixel top margin and 160 pixels of bottom padding.

## §2 Fixed sky scene

One fixed layer covers the viewport, z-index 0, overflow hidden, aria-hidden, pointer-events none. Inside it, four sky layers stack absolutely at inset 0 in order dawn, day, dusk, night, each carrying its gradient from §1 and a labelled placeholder texture captioned "sky texture placeholder" in the build notes only, never as visible text. Above the skies sit the star field, the sun, and the moon.

The star field is masked with a vertical linear gradient from opaque black at 40 percent to transparent at 95 percent, so stars thin out toward the horizon. Its base tile repeats a 1024 by 1024 pixel placeholder star texture. Two twinkle layers sit on top, each starting at opacity 0, using their own placeholder textures, animating opacity to 1 with ease-in-out, infinite, alternate direction: layer A over 3700 milliseconds, layer B over 5300 milliseconds with a delay of minus 2100 milliseconds so the two never pulse together. When the scene reports stars inactive, both twinkle layers pause.

The sun is a 90vmin square, offset by minus 45vmin margins so its centre can be placed by transform, pointer-events none, will-change transform. It contains two full-size radial layers, white core and warm core from §1; scrolling crossfades from white to warm as the sun descends. The moon is a 30vmin square positioned at top 51.3 percent and left calc(50 percent minus 10.2cqh), translated minus 50 percent on both axes and rotated minus 20 degrees. Its crescent is a #ecf0f8 disc inset by calc(50 percent minus 1.65vmin) with a radial mask cutting the shadow side, over the soft halo from §1.

A WebGL canvas variant of the scene exists in the code; when it activates, the CSS stars, sun, and moon are hidden and the canvas shows instead. Build the CSS version as the baseline and treat the canvas as an optional enhancement that must never be required for the page to read correctly. Scroll progress drives the scene: dawn gives way to day near the top, day to dusk through the middle sections, dusk to night toward the footer, the sun arcs down and warms, the moon and stars strengthen. The exact scroll mapping is specified in the motion table.

## §3 Header and navigation

A fixed header spans the top. On the left, the wordmark "Silas Fenwick" as a text link. On the right, a row of five pill links: Projects, About, Writing, Speaking, Contact. Each pill has 12 pixels horizontal and 6 pixels vertical padding, a fully rounded radius, 14 pixel text, and no underline. On devices with a fine pointer and hover, the pill background transitions over 200 milliseconds with cubic-bezier(0.4, 0, 0.2, 1) to a translucent white wash on hover; the active page pill carries the wash permanently and darkens its text to #121212. A skip-to-content link is the first focusable element. The header never gains a solid background; the sky shows through at every scroll position, and the white text stays legible because the sky darkens as the page progresses.

## §4 Hero

A section at least calc(100lvh minus 64 pixels) tall, flex centred both axes, 24 pixels horizontal padding, 128 pixels top padding, 64 pixels bottom padding, white text, centred alignment. Content, top to bottom:

- The name "Silas Fenwick" as the single h1 at 96 pixels in the display serif.
- One credential line in 16 pixel Inter at 70 percent white: "Co-founder and technical director at Harborlight Systems · Two companies built and sold · Named to a national thirty-under-thirty list".
- A button row with two pills: "See my work" as the filled primary action and "Get in touch" as the quiet action. Each label is duplicated in a stacked span pair so the hover swap in the motion table can roll the text upward; the duplicate is aria-hidden.

Nothing else sits in the hero: no photograph, no logo strip, no scroll indicator beyond the sky itself changing as scrolling begins.

## §5 About and word reveal

A section at least calc(100lvh minus 64 pixels) tall, flex centred, 24 pixels horizontal padding, 64 pixels vertical padding, white text. Inside, a narrow column: the heading "About" at 48 pixels, then four paragraphs at 16 pixels with line height 1.625, with inline underlined links (underline offset 2 pixels, underline on hover) on the invented company names:

- Paragraph one: "I built Tablepass during the pandemic years, from first sketch to acquisition by Dinewell in six months. I stayed two years, helped scale the platform to fifteen million guests, and supported the expansion into a second country from a small office in Port Ellis."
- Paragraph two: "Then I co-founded Countertop with Mara Ellison and the founders of two earlier marketplaces. We grew to tens of thousands of small businesses before Countertop was acquired by Linkyard."
- Paragraph three: "At Linkyard I helped launch its new assistant features for ninety million creators. Now I am co-founder and technical director of Harborlight Systems, working with some of the largest employers in the country."
- Paragraph four: "On the side I build the Fenwick Stack: open-source tools including Fenwick UI, Fenwick Icons, and Diffdesk, a local diff viewer for reviewing machine-written code."

Below the paragraphs, a statement line "My specialty is going zero to one." followed by the word reveal sentence, split into twenty word spans with 4 pixel horizontal margins, 6 pixels on large screens: "I like the zero-to-one part best: taking an idea to something people use, then building the team that scales it." Each word starts dimmed and brightens to full white one after another as the sentence scrolls through the viewport; the mechanism is in the motion table. Under reduced motion every word is simply full white in normal flow.

## §6 Experience timeline

A white-text section headed "Experience" at 48 pixels, with a quiet "See my resumé" pill link beside or below the heading, using the same stacked-label hover roll as the hero buttons. Six role entries follow. Each entry is a row with 48 pixels of top margin, 128 pixels on medium screens, and a 40 pixel gap on medium screens. The left cell is sticky at top 128 pixels, 160 pixels on medium screens, z-index 40, at most 320 pixels wide, 384 pixels on large screens, holding the year in the display serif and a timeline dot: a 32 pixel circle, 44 pixels on medium screens, positioned 32 pixels from the left and translated minus 50 percent horizontally, containing a 16 pixel white dot, 20 pixels on medium screens, ringed with white at 20 percent opacity. A vertical dotted rail runs behind the dots for the full height of the list. The right cell is full width with 80 pixels of left padding on small screens and 16 pixels on medium screens, holding the role as a glass card link: rounded 16 pixel corners, white wash at 10 percent opacity rising to 15 percent on hover, 16 pixels padding, 32 pixels on medium screens, 14 pixel medium-weight text, background colour transitioning on hover. Inside the card: the company name in italic serif at 24 pixels, underlined when the card is hovered; the job title in italic serif at 18 pixels; then one or two sentences at 16 pixels, line height 1.625.

The six fictional entries, newest first:

- 2026–present, Harborlight Systems, Co-founder and Technical Director: "Co-founded Harborlight Systems with Priya Nair and Tomas Beck. We are already working with some of the largest employers in the country."
- 2025–2026, Linkyard, Assistant Features Engineer: "Helped launch the new assistant features for ninety million creators."
- 2023–2025, Countertop, Co-founder and Technical Director: "Co-founded Countertop with Mara Ellison, June Park, and Ellis Ward to help small businesses run more of their business online."
- 2022–2023, Dinewell, Senior Software Engineer: "Joined Dinewell after the Tablepass acquisition and helped scale the platform to fifteen million guests."
- 2020–2021, Tablepass, Co-founder and Technical Director: "Built a contactless check-in platform for venues and hospitality businesses."
- 2019–2020, Lantern Studio, Front-end Web Developer: "Built web front ends for enterprise clients across retail and corporate platforms."

The year appears twice in the markup, once in the sticky cell for medium screens and once above the card for small screens; only one is visible at a time.

## §7 Community, closing, and footer

Community and advisory: a section headed "Community and advisory" at 48 pixels, then four glass cards in the same style as the timeline cards, each a link with an italic serif title at 20 pixels, 24 pixels on medium screens, a role line, and one sentence:

- Founders' Circle, Accelerator Mentor: "Mentoring early teams in a national accelerator and supporting the next generation of founders."
- Open Models Guild, Community Ambassador: "Supporting local developer communities through sessions, feedback, and hands-on learnings."
- Northwind Capital, Explorer: "Part of an operator community connecting experienced builders with early-stage founders."
- Harbour Builders, Co-founder: "Co-founded a monthly builders' meetup with Ana Ruiz and Ben Okafor to bring assistant-native builders together. Grown to one hundred and thirty builders."

Each card also carries the glow treatment: an absolutely positioned overlay with a linear gradient to the bottom left, transparent at 25 and 75 percent, primary blue #3452ea at 100 percent, blurred by 40 pixels, opacity 0, fading to opacity 1 over 300 milliseconds ease-in-out on hover, focus-visible, or focus-within.

Closing: a centred block 760 pixels tall at desktop size, flex column centred, 24 pixels horizontal padding. Heading "Let's connect" at 48 pixels. One sentence: "Whether you are building something new or just want to swap stories, let's have a chat. I typically reply within a day." Then the "Get in touch" pill with the stacked-label hover roll, and beneath it the contact line written mid-sentence: "Prefer email? Write to hello@silasfenwick.example and say hello" so the address is never sentence-final.

Footer: relative, z-index 10, 80 pixels top margin, full width, top border in white at 12 percent opacity, 160 pixels bottom padding, white text. First the name "Silas Fenwick" and the place line "Northhaven, by the harbour". Then three link columns with 14 pixel Inter headings. Projects column: Fenwick UI, Icons, "Loomnote", "Done Fox", "Taste Training", All projects. Work column: Writing, Case studies, Speaking, Press, Resumé. About column: About, Guide, Stack, Connect, Schedule, Contact. A final row of social links: a professional-network link, a code-host link, and a short-form social link, each pointing at the reserved example suffix. Footer links are white at 70 percent opacity, full white on hover, minimum height 28 pixels, 44 pixels on coarse pointers.

## §8A Motion Table

Trust order: CDP rendered rows outrank CSS measured rows, which outrank JS literal rows. Durations are milliseconds. "Scrub" means the animation is bound to scroll position rather than wall-clock time; the recorded 100 millisecond duration is the segment length the browser reported for each scroll-driven step, not a fixed play time.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll through page | Four sky layers, opacity | Dawn 1 → 0, day 0 → 1 → 0, dusk 0 → 1 → 0, night 0 → 1 | 100 ms segments, scrub, no delay | Linear | Bound to overall page scroll progress | Web Animations API scroll timeline; free alternative: scroll listener setting opacity from progress | Sky rests at the dusk gradient, no crossfade | CDP rendered |
| 2 | Scroll through page | Sun, transform and warm layer opacity | High and white → low and warm | 100 ms segments, scrub | Linear | Sun descends as scroll progresses; warm core fades in over the white core | Web Animations API; free alternative: transform from scroll progress in a rAF loop | Sun rests mid-sky, static | CDP rendered |
| 3 | Scroll through page | Moon and star field, opacity | 0 → 1 | 100 ms segments, scrub | Linear | Moon and stars strengthen toward the footer | Web Animations API; free alternative: opacity from scroll progress | Moon and stars shown at fixed half opacity | CDP rendered |
| 4 | Scroll, sentence crossing viewport | Twenty word-reveal spans, opacity | Dimmed → full white, one word at a time | 100 ms per word segment, scrub, stagger by scroll position | Linear | Each word brightens as the sentence travels up the viewport | Web Animations API scroll timeline; free alternative: IntersectionObserver plus per-word transition delay | All words full white, static, normal flow height | CDP rendered |
| 5 | Hover or focus on navigation pill | Pill background colour | Transparent → translucent white wash | 200 ms, no delay | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition; no library needed | Instant change | CDP rendered |
| 6 | Hover on stacked-label button | Label spans, opacity and roll | First label visible → duplicate label visible | 500 ms in, 150 ms out, no delay | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition; no library needed | Instant swap | CDP rendered |
| 7 | Hover on timeline dot marker | Dot, scale | 1 → enlarged, settling back | 700 ms in, about 198 ms out, no delay | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition; no library needed | No scale change | CDP rendered |
| 8 | Idle, night phase | Twinkle layer A, opacity | 0 → 1, alternate, infinite | 3700 ms, no delay | ease-in-out | Paused while stars inactive | CSS keyframes; no library needed | Animation none | CSS measured, not triggered in capture |
| 9 | Idle, night phase | Twinkle layer B, opacity | 0 → 1, alternate, infinite | 5300 ms, delay minus 2100 ms | ease-in-out | Paused while stars inactive | CSS keyframes; no library needed | Animation none | CSS measured, not triggered in capture |
| 10 | Hover, focus-visible, or focus-within on community card | Glow overlay, opacity | 0 → 1 | 300 ms, no delay | ease-in-out | None | CSS transition; no library needed | Transition none, glow appears instantly or not at all | CSS measured, not triggered in capture |
| 11 | Hover on stack card, fine pointer only | Card, transform scale | 1 → 1.01 | 200 ms, no delay | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition; no library needed | No scale change | CSS measured, not triggered in capture |
| 12 | Hover on timeline or community card | Card background colour | White 10 percent → white 15 percent | 150 ms default, no delay | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition; no library needed | Instant change | CSS measured |
| 13 | Carousel dot marker state change | Marker, opacity | Dimmed → full | 200 ms, no delay | Default ease | None; no carousel is visible on this page, row kept for completeness | CSS transition; no library needed | Instant change | CSS measured, untriggered |
| 14 | Component mount and reveal helpers | Generic fade and rise helpers | Opacity 0 → 1 with small rise | 300 ms, 450 ms, and 800 ms variants in code | cubic-bezier(0.25, 0.1, 0.35, 1) and cubic-bezier(0.4, 0, 0.1, 1) | Some bound to scroll entry | Motion-style helper; free alternative: Web Animations API keyframes | Elements shown immediately | JS literal, partly untriggered |

Capture summary behind this table: forty-six genuine animation events were recorded in the interact capture variant, comprising twenty word-reveal segments, seven sky-scene segments, ten navigation pill background transitions, and the button, dot, and label transitions in rows 6 and 7. No consent banner, loader, spinner, or skeleton events were counted. The twinkle, glow, and stack-card rows are measured from CSS and honestly labelled as not triggered during capture, because the star phase and those hovers were not reached in the scripted pass.

## Responsive

At 390 by 844 pixels the page has no horizontal overflow: document scroll width equals the 390 pixel viewport. The hero name renders at 60 pixels. Navigation pills keep 28 pixel minimum height, rising to 44 pixels on coarse pointers. Timeline years switch from the sticky side cell to the small form above each card, the card column takes 80 pixels of left padding so the dotted rail and dots stay clear, and community cards stack in one column with 16 pixel padding. The sky scene, sun, moon, and stars scale with vmin units, so the composition holds on phones. Section headings stay 48 pixels until small screens, where they may step down but never below 32 pixels. The footer columns wrap under the name block and keep 160 pixels of bottom padding so the night sky has room to finish darkening.

## What does not exist

- No video, autoplay media, or audio anywhere on the page.
- No photograph of a person, no avatar, and no client logo strip.
- No pricing, checkout, form fields, newsletter signup, or account system.
- No carousel, slider, accordion, modal, or menu overlay on this page; navigation is plain links.
- No light mode toggle; the sky itself is the theme, and it follows scroll, not a switch.
- No blog list, project gallery grid, or testimonial section on the home page; those live behind footer and navigation links.
- No cookie banner or consent wall in the captured render.

## Build

Build one static page with semantic landmarks: header, main with five sections, footer. Put the sky scene in a single fixed aria-hidden layer behind the content, content z-index above it. Implement the scroll scene with a scroll-driven Web Animations timeline where supported, falling back to a passive scroll listener that maps overall progress to sky opacities, sun transform and warmth, moon opacity, and star opacity; throttle with requestAnimationFrame and never block scrolling. Implement the word reveal with a view timeline per word or an IntersectionObserver that adds a class word by word; either way the words must end fully white and readable with JavaScript disabled, so start from visible text and enhance. Use CSS transitions for pills, buttons, cards, glow, and dots exactly as tabled. Fonts: load the editorial serif and Inter from a public library with swap display, Georgia and system sans as fallbacks. Placeholder star and sky textures are local generated gradients or noise, labelled in code comments as placeholders. All links point to in-page anchors or the reserved example suffix. Keep the whole page usable with keyboard alone, with the focus rings from the Rules.

## Verify

- Scroll slowly from top to bottom: dawn yields to day, day to dusk, dusk to night; the sun descends and warms; moon and stars strengthen; white text stays legible throughout.
- The word reveal sentence brightens word by word across twenty words and ends fully white; with reduced motion it is simply white and static, and the twinkle layers do not animate.
- Hover every navigation pill, hero button, timeline card, community card, and footer link: background washes, label roll, glow, and underline match the durations and easings in the motion table.
- At 390 pixels wide there is no horizontal scroll, the hero name is 60 pixels, timeline years sit above their cards, and tap targets are at least 44 pixels on coarse pointers.
- Search the built files: no real name, company, city, or award appears; no currency symbol or code; no telephone number; every external address uses the reserved example suffix and none ends a sentence; every figure is written in words.
- Disable JavaScript: all copy, including the reveal sentence, is visible against a resting dusk sky, and every link still works.
