---
title: Moss Reader — A Calmer Screen for Reading
sourceUrl: https://berryreader.com/
siteType: SaaS & Tech
author: tole
tags: e-reader, calm, serif, phone app, minimal
---

# Moss Reader — A Calmer Screen for Reading

## Role

You are a front-end developer rebuilding a single-page marketing site for a fictional phone reading app. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for a canvas shade, a typeface switcher, and a navigation state check. Every brand name, person, book, price, and sentence in this specification is fictional placeholder copy; keep that fictional copy rather than substituting any real product, author, store, or platform name.

## Goal

The page should feel like the product it sells: quiet, papery, and unhurried. A visitor lands on a full-screen centred sentence under a soft, slowly swaying tree shade, then scrolls through a calm sequence of large serif headlines, phone mock-ups showing reading screens, reader quotes, an interactive typeface picker, page-length comparisons, a foldable-phone showcase, a dark reading-time section, a short set of privacy principles, device tiles, and a five-question FAQ. The only conversion action is a pair of generic store-badge buttons and a pill-shaped call to action in the fixed navigation. Nothing on the page shouts; whitespace, hairline rules, and one muted sage palette do all the work.

## Rules

- One page only. No routing, no account flow, no checkout, no search.
- All imagery is drawn with CSS or shown as labelled placeholder boxes. Phone screens are placeholder panels with a short label describing the screen they stand for; never hotlink real screenshots or photographs.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- No proprietary typeface names anywhere. Describe and implement type by character only: a light optical serif for display, a system sans for interface text, and generic serif/sans stacks for the picker rows.
- Use only the measured colours listed in §1. Tints are derived from those colours with opacity or colour mixing, never new hues.
- Motion is limited to what §8A records. Do not add scroll-reveal fades, parallax, hover lifts, or entrance choreography that is not specified there.
- Respect `prefers-reduced-motion`: the drifting light and the shade fade are disabled, and the canvas shade is drawn once, still.
- Links that would leave the page point to `https://store.example/` or `mailto:hello@mossreader.example`. In-page links scroll to their section.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Page ground, pale sage grey: `#D3D8D1`
- Deeper sage for panels and pressed states: `#C9CEC7`
- Ink, near-black green-grey, for text and filled controls: `#2F322F`
- Quiet grey-green for secondary text and captions: `#6E726D`
- Night ground, warm near-black brown: `#2A2725`
- Night ink, warm pale taupe, for text on the dark section: `#B8AFAB`
- Phone frame, soft black: `#1D1F1D`

Hairlines are the ink colour at roughly 14% opacity on light ground and the night ink at roughly 16% opacity on dark ground. The frosted navigation pill is the page ground at about 72% opacity with an 18px backdrop blur and slight saturation lift. A fixed film-grain layer sits over everything at 9% opacity, and a fixed diagonal light wash (described in §2) sits behind everything. Quote highlighting is a wash of ink mixed about 14% into the page ground, painted as a band behind the middle of each line of quoted text.

Type character:

- Display: a light-weight (300) optical serif with tight letter-spacing of about -0.035em and line-height 1.04. The opening headline runs from 36px up to 72px fluidly; section headlines run from 36px to 64px; a larger hero variant reaches 92px. Italic is used for one emphasised word in the opening headline and for book titles inside phone placeholders.
- Interface and body: a system sans stack at 17px with 1.5 line-height. Ledes are 17–20px in the quiet colour, capped near 30em wide. Navigation and captions are 14px; small print and format chips are 13–15px; quote text returns to the serif at 22px on a 33px line.
- The typeface picker offers six faces described by character only: a warm book serif, a sturdy text serif, a slab-leaning serif, a platform serif, a neutral humanist sans, and a high-legibility sans. Each row label is rendered in its own face.

Layout constants: content column max-width 1240px; side gutter fluid between 16px and 48px; section vertical padding fluid between 80px and 160px; large panel radius 28px; navigation pill radius 14px with 9px inner link radius; picker panel radius 18px; device tile block radius 20px; chips and the phone camera pill fully rounded at 999px.

## §2 Atmosphere layers

Two fixed, pointer-transparent layers frame the whole page. Behind the content, a light wash: repeating diagonal bands at -24 degrees, soft white at up to 55% opacity in 50px bands separated by 70px clear bands, blurred 26px, masked by a radial ellipse anchored toward the upper right so it fades out toward the lower left, at 75% overall opacity. It drifts very slowly (see §8A). Above the content, a fine monochrome grain tile at 9% opacity, giving the flat sage ground a paper texture. Neither layer intercepts clicks, and both are hidden from assistive technology.

## §3 Fixed navigation

A fixed bar sits 16px from the top, inset by the page gutter on both sides, with no background of its own. On the left, the wordmark: a small pixel-drawn fruit glyph, roughly 22×24px, built from a coarse grid of square pixels in ink, followed by the word "Moss" in the display serif at 22px, nudged up 1px for optical centring. On the right, a frosted pill: 5px padding, hairline border, containing four quiet text links — Library, Display, Reading time, FAQ — each padded 7×12px with 9px radius, darkening to full ink on hover, and a final filled ink button labelled "Get Moss" in page-ground text. On narrow screens, once the opening section has scrolled past, a frosted bar fades in behind the whole navigation (see §8A); while the navigation overlaps the dark section, the wordmark switches to the night ink colour. Both state changes are checked on scroll, at most once per frame.

## §4 Opening shade and headline

The first section fills the viewport height and centres a single balanced headline, maximum width about 15em: "Meet *Moss*, a calmer screen for reading." with the brand word in italic serif. Behind and above the words hangs the shade: a canvas, slightly larger than the section (112% wide, extending half a viewport below it), blurred 14px and multiply-blended, masked so it is solid at the top and dissolves to transparent at the bottom. On it, nine procedurally drawn branches hang in from the top edge, leaning down-left, each carrying roughly eighteen to twenty-seven long slender leaves drooping from both sides. The branches sway on slow individual periods and the leaves flutter with a second, faster wobble; a soft radial "sunlit patch" is erased from the shade where the headline sits, so the words rest in a pool of light. The shade fades in once when the section first becomes visible (see §8A) and its animation pauses when scrolled away or when the tab is hidden. A fixed random seed means the same tree appears on every visit.

## §5 Hero

Below the opening, a two-column hero (roughly 1.1fr copy to 0.9fr visual, 40px gap, minimum height the smaller of full viewport and 940px). Left: the headline "Turn phone time into reading time.", a lede explaining that the app gathers books, articles, and saved posts into one calm library on the phone already in your hand, and a row of two generic store-badge placeholder buttons, each 54px tall, labelled as download badges for the two major phone stores without using real store artwork or names. Right: one large phone mock-up. The phone is pure CSS: a soft-black frame with about 11px padding, very large corner radius, a hairline light rim and deep soft shadow, a centred camera pill cut into the top of the screen, and inside it a labelled placeholder panel reading "Placeholder: a novel page in the reading app". The phone scales from a 402×874 reference screen by a factor of about 0.78 on desktop.

## §6 Library

A split section, copy left and phone right (equal columns, gap fluid 40–96px). Headline: "Everything you read is here." Lede: save an essay from the web, a long social post, or a book from your files, and the app keeps it together on your phone, reopening where you left off. Three short feature rows follow, each with a small pixel glyph (plus, search, bookmark characters drawn on a 9×9 pixel grid) and a bold-ish lead-in: "Add anything" for ebook, document, and text files plus shared links; "Find it fast" for searching titles and full text and sorting A–Z or by recently read; "Keep track" for Reading and Finished shelves and filtering by posts, articles, books, or documents. The phone placeholder is labelled "Placeholder: library shelf of books". Beneath the copy, a row of format chips — fully rounded, hairline border, quiet 13px text — listing generic format families: Ebooks, Documents, Plain text, Web articles, Saved posts.

## §7 Display modes and meters

Centred headline "Paper, Dusk, and Ink." with a centred lede about setting the tone, dimming below the phone's lowest brightness, or warming the page for evening. Below, three smaller phones in a centred row (scale factor about 0.62, gap fluid 16–40px), each a labelled placeholder for the same book page rendered in a light paper tone, a mid grey dusk tone, and a dark ink tone, captioned Paper, Dusk, and Ink in 14px quiet text. Under the phones, four meter rows — Light 62%, Contrast 0%, Warmth 38%, Grain 25% — each with a pixel glyph, a label-and-percentage line, and a segmented block bar showing the level as filled blocks. The meters are illustrative, not interactive.

## §8 Reader quotes

Headline "Highlights from readers." A centred column, max-width 860px, of six quote rows separated by hairlines. Each row is a three-column grid: a small pixel quote glyph, the quote in 22px serif with the ink-wash highlight band behind its lines, and a fictional first name in 15px quiet text aligned to the right. Invent six short, warm, fictional quotes about calm design, simplicity, price, and foldable-phone reading, attributed to invented readers such as Priya, Marco, June, Theo, Ana, and Sam. No real testimonials, names, or ratings.

## §9 Typeface picker

Split section: copy and picker on one side, a reading passage on the other. Headline "Set your font." The picker is a 460px-max panel, 18px radius, hairline-separated rows 52px tall, each row a button whose label is set in the face it selects. The selected row is filled ink with page-ground text; unselected rows are a tint of ink over the deeper sage, deepening slightly on hover; keyboard focus shows a 2px inset outline. Beside it, a short fictional passage of two or three sentences set in the currently chosen face at a comfortable reading size, with a fictional attribution line. Clicking a row swaps the passage face immediately once loaded; hovering a row preloads that face; arrow up and down move between rows and select as they go. Faces load lazily as the section approaches the viewport. The swap itself is instant — no crossfade is recorded.

## §10 Page length

Centred headline "As much page as you like." with a lede about filling the whole screen or only part of it, because less text feels lighter and easier to stay with. Four phones in a row (scale factor about 0.56) show the same fictional page at Full page, 80%, 60%, and 40% text coverage, captioned accordingly; the placeholder panels show progressively more empty margin around a shrinking block of text lines. On narrow screens this row and the display-mode row become horizontally scrollable snap carousels with hidden scrollbars, each phone snapping to centre.

## §11 Foldable showcase

Headline "Ready for the fold." with a lede: folded, the app fits the outer screen; opened, the book sits on two pages side by side. Two device placeholders sit side by side, bottom-aligned: a narrow folded phone and a wide open foldable showing two facing pages of a fictional novel, captioned Folded and Open. The open device is roughly twice the width of the folded one. On narrow screens they stack vertically, each scaled to the content width.

## §12 Reading time (dark section)

The one dark section: a night-ground panel inset by the page gutter, 28px radius, generous vertical padding (fluid 72–140px), with a faint warm radial glow bleeding from its upper right corner. Headline in night ink: "See how long you've read." Lede in the muted night tone explaining that time counts only while pages are turning, so a book left open on the nightstand does not inflate the total. A phone placeholder in the dark ink tone is labelled "Placeholder: weekly reading time, 3 hours 12 minutes", beside or above a small stack of day rows (52px tall, tinted tiles) with one row inverted to night ink with dark text marking today. While this section passes under the fixed navigation, the wordmark lightens to night ink as described in §3.

## §13 Principles and devices

Headline "Nothing between you and the page." Four short principles in a two-column grid, each with a pixel glyph: "No account" — open it and read, nothing to sign up for; "Nothing tracked" — no ads, no analytics, no server, what you read stays yours; "Read offline" — everything kept on the phone, ready without a signal; "Cloud sync" — library, places, and highlights follow you through your own cloud account. Below, two device tiles side by side inside a 20px-radius block separated by a 2px gap, each tile a faint ink tint with a row of simple device outline glyphs and a semibold line: one for phones, foldables, and tablets on one platform family, one for phones and tablets on the other. Platform names stay generic.

## §14 FAQ and footer

Headline "Good to know." Five disclosure rows, max-width 860px, hairline-separated, each a 22px serif question with a pixel plus glyph at the right that rotates 45 degrees into a cross when open; answers are quiet text capped near 40em. The fictional questions cover: what can be read in the app; bringing your own books; whether an account is needed (no); what it costs (a fictional one-time price of $4.49, no subscription); and when it is available (now, on both phone platforms, generic wording). The disclosure opens natively; no height animation is recorded. The footer repeats the store badges centred, then a row with the fictional maker line "Made for reading. Moss Reader · Fieldnotes Studio" and a copyright line on the left, and quiet links — a social handle placeholder, Privacy, Terms — on the right, pointing to `.example` addresses.

## §8A Motion Table

Only the following motion exists. Durations and easings are measured values; anything not listed is instant or not recorded.

| Element | Trigger | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Fixed light wash | Always running | Translates from origin to -60px, +30px and back, alternating | 90000ms per leg, infinite alternate | ease-in-out |
| Opening shade canvas | Section at least 15% visible | Branches sway on individual periods; leaves flutter with a faster secondary wobble; redrawn at most every 33ms (about 30 frames per second); pauses off-screen or when tab hidden | Branch periods 7000–12000ms; frame throttle 33ms | Sinusoidal, no CSS easing |
| Opening shade layer | First becomes visible | Opacity 0 to 1, once | 1600ms | ease |
| Navigation frosted bar (narrow screens) | Opening section scrolled past | Backdrop bar opacity 0 to 1 | 300ms | ease |
| Wordmark over dark section | Scroll position | Colour swaps between ink and night ink | Not recorded (instant class swap, checked per frame) | — |
| Navigation link hover | Hover | Text colour quiet to ink | Not recorded (no transition) | — |
| Typeface picker rows | Click, hover preload, arrow keys | Passage face swaps; selected row fills | Not recorded (instant after load) | — |
| FAQ plus glyph | Disclosure open | Rotates 45 degrees | Not recorded (no transition) | — |
| Display and page-length rows (narrow) | Touch or wheel scroll | Horizontal scroll with centre snap | Native scrolling, not recorded | — |

Reduced motion: the light-wash drift and shade fade are removed, and the canvas is drawn once as a still image.

## Responsive

Two breakpoints govern the layout. At 900px and below: hero and split sections collapse to a single column with copy above the visual; the display-mode and page-length phone rows become edge-to-edge horizontal snap carousels with hidden scrollbars and centre-snapped phones at a larger scale; the foldable pair stacks vertically, scaled to content width; quote rows drop to two columns with the attribution moving under the quote; the navigation gains its frosted backing bar after the opening section. At 520px and below: phones scale slightly smaller again (factor about 0.7 in carousels), device tiles tighten their padding, and headlines sit at the low end of their fluid ranges. The opening headline, shade, grain, and light wash behave identically at every width; the shade keeps a desktop-like leaf size on tall screens by cropping rather than shrinking.

## What does not exist

- No cookie or consent banner, and no privacy pop-up.
- No sign-up form, login, pricing table, checkout, or subscription tiers.
- No blog, changelog, press kit, careers page, or secondary pages; Privacy and Terms are placeholder links only.
- No video, audio, carousel autoplay, marquee, or scroll-jacking.
- No scroll-reveal animations, parallax layers, magnetic buttons, custom cursor, or hover lift/scale effects.
- No real screenshots, photographs, store artwork, platform logos, or brand marks; every visual is CSS, canvas, pixel glyphs, or a labelled placeholder.
- No analytics, tracking pixels, or third-party embeds of any kind.

## Build

Build a single static page: semantic header, main with one section per numbered part above, and footer. Implement the atmosphere layers as fixed pseudo-elements or dedicated divs; the shade as one canvas with a seeded pseudo-random generator so the tree is identical on every load, drawn with quadratic-curve leaves, a multiply blend, 14px blur, and a gradient mask. Pixel glyphs (wordmark, feature icons, quote mark, plus, meter icons) are inline SVG rects generated from small string grids, each pixel a square. Phones are a reusable CSS component driven by a scale custom property, with frame, camera pill, and a labelled placeholder screen. JavaScript is limited to four behaviours: the shade animation loop with visibility pausing, lazy typeface loading plus picker selection and arrow-key handling, the scroll check that toggles navigation states at most once per frame, and generating glyph SVGs and meter blocks. Everything else is static markup and CSS.

## Verify

- Opening screen shows only the centred headline under the swaying shade, with navigation floating above it.
- Light wash drifts imperceptibly and reverses; grain is visible on close inspection but never distracts.
- Shade fades in once over about a second and a half, pauses when scrolled away, and is still under reduced-motion settings.
- Navigation pill links jump to Library, Display, Reading time, and FAQ; the wordmark lightens over the dark section and darkens again after it.
- Typeface picker swaps the passage face on click and arrow keys, with the selected row filled.
- FAQ rows open and close natively, plus glyph rotating to a cross.
- At 390px wide, phone rows swipe horizontally with centre snap and nothing overflows the viewport.
- No banner, modal, real brand name, real price, or external image appears anywhere on the page.
