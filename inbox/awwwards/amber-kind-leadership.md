---
title: Amber Kind Leadership
sourceUrl: https://www.oriol.design/
siteType: Portfolio
author: tole
tags: design-leadership, portfolio, mentoring, case-studies, testimonials
---

# Amber Kind Leadership

## Role

You are a front-end developer building a one-page portfolio for Mara Solen, a fictional design leader based in a sunny coastal city and available for remote work. The page is a single long scrolling column: a brief white opening screen with cycling role words, a slim fixed top bar with a multicolour mark and icon navigation, an oversized hero whose role line rotates between leader, manager, and mentor, a client-logo strip, three service cards, a kind-leadership statement, four work case studies with image rails, six leadership principles, an about section with a portrait panel and statistics, six certification cards, speaking and writing cards, six testimonials, and a contact and footer area. Navigation is anchor-based within the page; every other link leaves the page only to a fictional .example address. Add nothing beyond this specification — no blog index, no case-study detail pages, no pricing table, no booking form, and no newsletter field.

## Goal

One self-contained page that feels warm, confident, and human: a white ground, near-black type at poster scale, amber and yellow highlights, a bright blue link accent, and muted colour fields behind the case-study imagery. The voice is generous rather than boastful — leadership described as a team outcome, mentoring described as a practice, and results described with plain figures. Every portrait, logo, case-study image, credential badge, and talk thumbnail is a labelled placeholder panel described in words, because no real photography, logos, or video are embedded. Motion is recorded honestly in the motion table: rendered capture timings are used exactly, and where nothing was measured the element rests in its final readable state or changes plainly with no invented timing. Load nothing external and play no audio or video.

## Rules

- Use only the fictional person, clients, employers, places, endorsers, and copy written in this prompt. No real brand, client, person, city, or company name appears anywhere in the build.
- Keep the palette to the seven measured hex values in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element static or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the logo-strip travel and the opening-screen cycling, and show every section settled at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@amber-kind.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: portrait of the design leader smiling against a warm amber wall".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Build no form, no login, and no search. Booking and contact actions are plain links to .example addresses.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground, the opening screen, and card surfaces.
- Black #000: headlines, body text, and the fixed top bar's marks.
- Bright blue #09f: inline links and the small interactive accent.
- Pale grey #f4f4f4: quiet card fills and section separators.
- Amber #f5af00: highlight chips, availability markers, and warm emphasis.
- Yellow #ffb800: the brightest highlight, used sparingly behind key words.
- Mid grey #5b5b5b: secondary text, captions, and supporting labels.

Everything else is colour in words only: the multicolour logo mark in small blocks of coral red, violet, green, and amber; muted case-study panel fields in beige, lavender, mint, and blush; soft translucent shadows under cards; and placeholder panels in flat named tones. Do not convert any of those named tones into hex values.

Typography by character only, never by name. A rounded, very bold grotesque sans-serif with tight letter-spacing carries the huge hero headline, section headings, and large figures. A clean, neutral humanist sans-serif carries body text, card copy, and interface labels. Small labels are uppercase with wide tracking. Measured stylesheet sizes run from about 12 px labels through 20 px and 24 px body lines up to display lines around 52 px, 56 px, and 64 px, with the hero scaling larger still on wide screens and shrinking fluidly on narrow ones. Corners are fully round on pill buttons and chips, generously rounded on cards and image panels, and lightly rounded on small elements. Line-height is tight on display lines and comfortable on paragraphs, and the whole page breathes with large vertical gaps between sections.

## Opening screen

A plain white opening screen fills the viewport at load, centred with one large role word at a time — leader, manager, mentor — changing and fading in sequence before the page settles. Two rendered fade timings were captured on opening panels and are recorded in the motion table; the word-cycling interval itself is not recorded, so if the cycling cannot be built without inventing a rhythm, render the hero settled with no opening screen at all rather than guessing. The opening screen carries no logo animation, no progress bar, no percentage counter, and no skip button, and it must never block reading: content underneath is present and readable once it clears.

## Fixed top bar

A slim fixed bar sits at the top of the white ground. At the left is a small multicolour mark — a cluster of coloured blocks beside the fictional name "Mara Solen" in bold type. At the right are compact icon navigation items pointing to the services, work, principles, about, and contact anchors, a language indicator shown as a small globe icon with a two-letter label, and social icons linking to .example addresses. The bar stays visible while scrolling, with a hairline separation from the content beneath. Navigation icons highlight quietly on hover and in their active state at the small-interface timing in the motion table; the highlight is a soft background wash and a colour deepening, never a size change. There is no hamburger menu on wide screens, no search field, and no call-to-action button in the bar itself.

## Hero

The hero centres its content in a wide column. A small uppercase eyebrow reads "KIND DESIGN LEAD", and near it an availability chip with an amber dot reads "OPEN TO WORK". Below stands the huge headline in the rounded bold display face: a first line naming the person in this spirit, "Mara Solen", and a second line whose role wording rotates between "design leader", "design manager", and "design mentor", with one word highlighted in yellow. The rotation was observed, but its interval is not recorded; render one static role line if a rhythm would have to be invented, and keep every role word readable in the services section below so nothing is lost. A short positioning paragraph follows, written in this spirit: fifteen years helping growing product teams ship calmer, clearer work — leading designers, partnering with founders, and mentoring the next generation, always with kindness and candour in equal measure. Two pill calls to action close the hero: a filled black pill labelled "Let's connect" linking to the contact anchor, and an outlined pill labelled "See work" linking to the work anchor. Generous white space surrounds the whole block; no hero photograph, illustration, or background pattern is built.

## Client-logo strip

A small uppercase heading reads "SUPPORTED WORLD-CLASS TEAMS" above a strip of client logotypes set in type only — no logo images are embedded. Use invented names in this spirit: Northwind Forms, Harborlight Travel, Juniper Commerce, Atlas Learning, Meadowbrook Health, Fern & Field, Civic Radio, Solar Peak, Bramble Hotels, Otto Coffee, Lumen Finance, and Paperplane Post. The strip travels sideways in a continuous loop at the rendered timing in the motion table, with the list repeated so the loop reads seamlessly; it pauses in spirit under reduced-motion preferences, where it renders as a static wrapped row instead. Logotypes sit in mid grey at rest and deepen toward black under the pointer with no invented timing. No entry is a link and no entry opens a case study.

## Services

A section headed "Services" holds three large cards in a row on wide screens, one for each offer, each card on a pale grey or white surface with a small coloured marker, a bold title, a one-line promise, a short list of skill lines, a small statistic, and a pill link labelled "Book intro" pointing to a .example address:

1. Design Leader — setting direction for product teams that want to grow up without growing cold. Skill lines: product strategy, design vision, roadmapping with founders, and hiring plans. Statistic in this spirit: teams grown from five to fifteen designers.
2. Design Manager — the steady hand for weekly rituals, critiques, and careers. Skill lines: one-to-ones, design reviews, career ladders, and stakeholder alignment. Statistic in this spirit: forty-plus designers managed across four companies.
3. Design Mentor — honest, kind sessions for designers finding their next step. Skill lines: portfolio reviews, leadership coaching, interview preparation, and confidence building. Statistic in this spirit: one hundred-plus mentoring sessions with a near-perfect rating.

Cards fade and rise into view on scroll at the rendered reveal timing in the motion table. No card expands, no price is shown, and no booking calendar is embedded.

## Kind-leadership statement

A statement section headed "Why kind leadership" carries two or three paraphrased paragraphs in large, readable type: kindness as a performance strategy rather than softness, candour delivered early and gently, and teams that feel safe shipping braver work. One inline link inside the paragraph, styled in the bright blue accent, points to a fictional report at a .example address; its colour change follows the measured stylesheet timing recorded in the motion table. An amber highlight may sit behind one key phrase. No image accompanies the statement; the type itself is the visual event, set wide with generous line spacing.

## Work

A section headed "Work" stacks four large case studies. Each case study is a wide panel with a muted named-colour field — beige, lavender, mint, and blush in turn — holding a rail of image panels as labelled placeholders, arrow controls at the rail's edge, a bold project title, tag chips naming the discipline, a short paraphrased outcome summary, and two or three metric figures set large as data. Use invented projects in this spirit:

1. A forms platform for small teams — outcome: activation lifted and time-to-first-form cut; figures in the spirit of +38% activation and a 2.1× faster first publish. Placeholder panels: dashboard screens, a form builder, and a mobile completion flow.
2. A travel-booking companion — outcome: search-to-book conversion improved across three markets; figures in the spirit of +24% conversion and 4.8-star store rating. Placeholder panels: itinerary cards, a map view, and checkout screens.
3. A commerce design system — outcome: one component library adopted by six squads; figures in the spirit of 120 components and 40% faster feature delivery. Placeholder panels: component sheets, tokens board, and storefront screens.
4. A mentoring programme for early-career designers — outcome: a structured twelve-week programme with high completion; figures in the spirit of 300 graduates and 92% completion. Placeholder panels: workshop photographs described in words, workbook spreads, and a graduation group shot.

Image panels settle with the rendered figure timing in the motion table when the rail advances or a panel is hovered. The rail-advance rhythm itself is not recorded: arrows swap panels plainly and nothing auto-advances on an invented schedule. Below the four case studies, a pill link labelled "Request folio" points to a .example address for the full portfolio. No case study opens a detail page, and no video plays — where looping clips might sit, use still labelled placeholder panels only.

## Principles

A section headed "Principles" holds six principle cards in a multi-column grid, each with a small numbered marker, a bold short title, and two or three paraphrased lines. Use principles in this spirit: lead with curiosity before critique; make the work visible early; kindness and candour together; hire for potential, coach for craft; measure outcomes, not output; and leave every team calmer than you found it. Cards are quiet — white or pale grey surfaces, hairline borders, generous padding — and they reveal on scroll at the rendered reveal timing. No card is a link and none expands.

## About

A section headed "About" pairs a portrait placeholder panel — "Placeholder: portrait of the design leader in a sunlit studio, arms folded, warm amber backdrop" — with a paraphrased career narrative: beginnings in agency work, years inside growing product companies, a move into leadership and mentoring, and a current practice split between fractional leadership and coaching. Beside the narrative sit three or four statistic figures set large as data, in the spirit of fifteen-plus years, forty-plus designers led, one hundred-plus mentoring sessions, and six product launches. A pill link labelled "View resume" points to a .example address. The base is described in words as a coastal city with remote availability worldwide; no map is built and no real place name appears.

## Certifications

A section headed "Certifications" holds six credential cards in a grid. Each card carries a small badge placeholder panel, an invented credential title, an invented issuing body, and a year. Use credentials in this spirit: UX Management Specialist (Institute of Product Practice, 2023), Growth Design Certificate (Northgate School of Design, 2022), Design Sprint Facilitator (Workshop Guild, 2021), Accessibility in Practice (Open Web Academy, 2024), Coaching Foundations (Harborlight Institute, 2020), and Product Strategy Diploma (Atlas Business School, 2019). Cards reveal on scroll at the rendered reveal timing; none links anywhere.

## Speaking and writing

Two neighbouring sections headed "Speaking" and "Writing" hold four cards between them — talks on one side, articles on the other. Each card carries a thumbnail placeholder panel, an invented title, a venue or publication name, and a date. Use entries in this spirit: "Kind Teams Ship Braver Work" (Design Leadership Summit, 2025), "From Maker to Manager" (Product Craft Conference, 2024), "The Mentoring Habit" (an essay in a fictional design journal, 2025), and "Critique Without Casualties" (an essay on a fictional publishing platform, 2023). Cards link only to .example addresses and reveal on scroll like the rest of the page.

## Testimonials

A section headed "Testimonials" holds six endorsement cards in a grid. Each card carries a short paraphrased quote in warm, specific language, the endorser's invented name, and their role. Use endorsers in this spirit: a chief product officer praising calm direction during a rebrand; a founder praising hiring judgement; a staff designer praising honest, kind critique; a head of engineering praising partnership across disciplines; a mentee praising confidence gained over twelve weeks; and a programme director praising a mentoring curriculum that scaled. Small avatar placeholder panels may sit beside each name. No star ratings, no company logos, and no links are built into the cards.

## Contact and footer

A closing section headed "Contact" sets a very large invitation line in the display face, in this spirit: "Let's build a kinder team." Beneath it sit the .example email address hello@amber-kind.example as a large link, a location line described in words as a coastal city, working remotely worldwide, and social links pointing to .example addresses. The footer below carries the multicolour mark, the fictional name, a short copyright line with the year 2026, and quiet anchor links back to services, work, about, and contact. No form, map, newsletter field, or chat widget is built anywhere in the closing area.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Client-logo strip travels sideways in a continuous loop | Page load, continuous | Logo list in the client strip | 13187.5ms on desktop, 9525ms on mobile | 0ms | linear | Rendered capture on both viewports: an infinitely iterating list animation at these durations, sampled translating horizontally; build the loop at the matching viewport duration and still it under reduced-motion preferences |
| 2 | Sections and cards fade and rise into view | Scroll into view | Service, work, principle, certification, speaking, writing, and testimonial blocks | 300ms | 0ms | ease-out | Rendered capture on both viewports: many repeated reveal animations at this duration and easing across the page as it scrolls |
| 3 | Case-study image panels settle as the rail advances or a panel is hovered | Rail controls and pointer hover | Figure panels inside the four work case studies | 650ms | 0ms | spring-like curve recorded as a sampled linear() easing, fast at first then easing gently into place | Rendered capture on both viewports: repeated figure animations at this duration with the sampled spring curve; approximate the curve with a smooth ease-out character rather than inventing new numbers |
| 4 | Small interface elements highlight | Pointer hover and active state | Fixed top-bar icon navigation and similar small controls | 200ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Rendered capture on both viewports: repeated small-element animations at this duration and easing; the exact labelled control was not isolated, so apply it to the icon highlight only |
| 5 | Opening panels fade away | Page load | White opening screen panels | 500ms | 0ms | cubic-bezier(0.5, 0, 0.88, 0.77) | Rendered capture on both viewports: two opening panels fading at this duration and easing, sampled from near-full opacity toward transparent |
| 6 | Inline report link changes colour | Pointer hover | Blue inline link inside the kind-leadership statement | 300ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Measured stylesheet colour-transition rule on the rich-text link; not separately isolated in rendered capture, so labelled measured, not rendered |
| 7 | Opening-screen role words cycle | Page load | Cycling role wording on the white opening screen | not recorded | not recorded | not recorded | Observed changing and fading, but no rendered interval maps to the word rhythm; render the hero settled with no opening screen rather than inventing a cycle time |
| 8 | Hero role line rotates | Page load, continuous | Rotating role wording in the huge headline | not recorded | not recorded | not recorded | Observed rotating between leader, manager, and mentor, but no measured interval exists; render one static role line |
| 9 | Case-study rails auto-advance | Time | Four work image rails | not recorded | not recorded | not recorded | Rail structure and arrows observed and panel settling measured in row 3, but no auto-advance rhythm was recorded; arrows swap panels plainly and nothing auto-advances |

## Responsive

Two viewports were captured and are the only sizes claimed as observed: a wide desktop viewport (1440×900) and a narrow phone viewport (390×844). The reference also serves intermediate layout variants, but only the two captured sizes are claimed here. At the wide size the fixed top bar, centred oversized hero, travelling logo strip, three service cards in a row, stacked case-study panels with side rails, multi-column principle, certification, and testimonial grids, and the two-column about layout hold as described, and the logo loop runs at its longer desktop duration. At the phone size the columns stack toward a single column, display type shrinks, service and principle cards pile vertically, case-study rails sit above their summaries, the top bar condenses to the mark and essential icons, and the logo loop runs at its shorter mobile duration. The 300ms reveals, 650ms panel settling, 200ms small-interface highlight, and 500ms opening fade were rendered at both sizes. Intermediate widths are not verified; scale type and spacing fluidly between the two captured sizes without inventing additional breakpoints as fact.

## What does not exist

No blog, news section, pricing, case-study detail pages, booking calendar, contact form, newsletter field, login, search, map, audio, playing video, canvas effect, award badge, chat widget, or consent or cookie banner of any kind. No real brand, person, client, employer, city, credential body, logo, portrait, or social profile appears; every name, place, figure, and contact detail is fictional and every outbound address ends in .example.

## Build

Build one self-contained page with no external requests: inline styles and any small script for the logo loop, rail arrows, and scroll reveals only. Use the seven measured hex values and named colours elsewhere, type by character with generic families, fully round pill buttons and chips, and generous rounding on cards and panels. Placeholder panels are flat named-colour blocks with short labels. Implement only the motion rows with measured durations — the logo loop at 13187.5ms on desktop and 9525ms on mobile, linear; 300ms ease-out reveals; 650ms spring-character panel settling; the 200ms cubic-bezier(0.44, 0, 0.56, 1) small-interface highlight; the 500ms cubic-bezier(0.5, 0, 0.88, 0.77) opening fade; and the measured 300ms link colour change. Everything marked not recorded stays static or changes plainly. Honour reduced-motion preferences by stilling the logo loop and settling all content at once.

## Verify

Check that the fixed top bar shows the multicolour mark, name, icon navigation, language indicator, and social icons; the hero shows the eyebrow, availability chip, huge headline with one highlighted role word, positioning paragraph, and two pill calls to action; the logo strip travels in a loop; three service cards, the kind-leadership statement with its blue inline link, four case studies with rails, tags, summaries, and figures, six principles, the about section with portrait placeholder and statistics, six certifications, speaking and writing cards, six testimonials, and the contact and footer all appear in order. Confirm only the seven measured hex values occur anywhere in the file, every contact address ends in .example, no real name or place appears, no banner of any kind is present, the measured motion durations match the table at both 1440×900 and 390×844, and nothing marked not recorded has been given an invented timing.
