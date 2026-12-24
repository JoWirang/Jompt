---
title: Little Lanterns, Big Screens
sourceUrl: https://www.designappsforkids.com/
siteType: Landing Page
author: tole
tags: book, publishing, editorial, landing page, children
---

# Little Lanterns, Big Screens

## Role

You are a senior front-end engineer and editorial art director building a single-page promotional site for a printed book. You care about typographic hierarchy, generous whitespace, colour-blocked chapters, and motion that feels like turning the pages of a well-made picture book: calm, deliberate, and never noisy. Every section of the page is a chapter, and the reader scrolls through the book's argument the way they would leaf through the book itself.

## Goal

Build a one-page landing site for "Little Lanterns, Big Screens", a fictional 284-page guide by Mara Ellison, published by Harborlight Press, about crafting digital experiences for young children. The page must persuade a professional reader — a product designer, researcher, founder, or educator — that this book understands both the craft and the responsibility of building for young audiences, and it must give them two clear places to buy it. The tone is warm, literary, and confident. It is a book site, not a software product site: no dashboards, no pricing tiers, no sign-up forms, no app-store badges.

## Rules

- One page only. In-page anchor navigation to the sections named below; the two purchase links and the author's profile links are the only outbound links.
- All copy is the fictional copy supplied in this specification. Do not invent additional claims, awards, statistics, or endorsements beyond what is written here.
- All imagery is a labelled placeholder box. Do not hotlink, generate, or embed real photographs, real book covers, or real logos. Placeholder boxes carry a short caption describing what belongs there.
- Use only the seven measured colours in §1. Tints and translucent overlays may be derived from those colours with colour mixing, but no new hue may be introduced.
- Do not name or load any proprietary typeface. Use a warm old-style serif for display text and a humanist sans-serif for body text, as described in §1.
- No cookie banner, no consent dialog, no marketing pop-up, no newsletter modal, no chat widget. Nothing may interrupt the reading flow.
- Motion must follow the §8A Motion Table exactly. Where the table says "not recorded", do not invent a duration; either omit that motion or implement it without a claimed timing.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, all entrance and reveal motion is disabled and content is simply present.
- Every interactive element is keyboard reachable, has a visible focus state, and carries an accessible label where its visible text is not self-explanatory.
- Contact and profile links use .example addresses only, for example hello@harborlight.example and https://maraellison.example/profile.

# Replica Specification

## §1 Palette and type

The palette is a printed-book palette: warm paper, deep ink, and three saturated chapter colours used as full-bleed section backgrounds, plus one small accent reserved for stars and numerals. Exactly seven colours are used:

- Paper — #efe8d8 — the default page background; a warm, slightly yellowed cream, like uncoated book stock.
- Cream — #fef8e2 — text and fine rules on the dark and saturated section backgrounds; brighter and paler than the paper.
- Ink — #22252c — body text and headings on paper; a soft blue-black, never pure black.
- Night — #1c2a4d — the deep navy background of the "Inside the book" chapter.
- Sky — #324c7e — a mid steel blue used for the author chapter background and for italic display accents on paper.
- Brick — #8e2b2e — a muted brick red used for the chapters-list background, eyebrows, and the hero's standfirst.
- Star — #ebcf50 — a warm mustard yellow reserved for star ratings, chapter numerals on brick, and small eyebrows on dark backgrounds. Use it sparingly; it is an accent, never a background for large areas.

Derived values are allowed only as mixes of the above: the fixed header sits on a translucent mix of the current section background, hairline rules are the current text colour at low opacity, and the review panel is ink mixed at roughly six percent into transparency. Shadows under book imagery are soft, deep, and neutral.

Typography has three voices. Display text is a warm old-style serif with soft, slightly wonky letterforms, set tight, with italic used as an expressive accent inside headlines — typically the final phrase of a headline drops into italic. Body text is a clean humanist sans-serif at a comfortable reading size with relaxed line height. Eyebrows, labels, and metadata are small, uppercase, widely tracked sans-serif or monospace-style labels, often paired with a chapter number, for example "Why this book · 01". Headline sizes are fluid: the hero headline scales from about 2.75rem on small screens to about 7.5rem on wide screens; section headlines scale from about 2.25rem to about 4.75rem; the largest chapter headlines reach about 5.5rem to 6.5rem. Body copy columns are narrow — standfirsts are capped near 26 to 46 characters per line — so the page reads like a book column set inside a wide margin. The overall content width is capped at 1440px with side padding of about 20px on small screens and 40px from medium screens up, and a twelve-column grid governs the wide layout.

## Fixed header

A slim header is fixed to the top of the viewport across the full width. Its background is a translucent mix of whatever section colour is currently beneath it, with a backdrop blur, so the header appears to change colour as the reader scrolls from paper to navy to brick to sky; its text colour flips between ink and cream to stay legible. On the left sits the book title in the display serif, with the last two words in italic, truncated gracefully on narrow screens; it links back to the top. In the centre-right, on large screens only, four quiet text links — Inside, Chapters, Experts, Author — sit at seventy percent opacity and rise to full opacity on hover. On the far right is a compact "Buy the book" pill button. Below large screens the four section links disappear entirely; there is no hamburger menu. The header enters on load by dropping in from above the viewport, as specified in §8A.

## Hero

The hero fills the first viewport height on paper. It is a twelve-column grid on wide screens, vertically centred, with the text block occupying the left portion and a large labelled placeholder box for the book cover occupying the right, accompanied by a second, smaller placeholder for a friendly illustrated character who reappears in different poses in later chapters. On small screens the composition stacks: the cover placeholder sits in the upper half of the viewport and the text begins below it, so the first screen still shows both the book and the beginning of the headline.

The text block reads, top to bottom: an eyebrow in brick, "A book by Mara Ellison · Harborlight Press"; the headline "Little Lanterns, Big Screens" in the display serif at the largest fluid size, with "Big Screens" set in italic sky blue on its own line; a standfirst in brick display serif, "Make digital experiences that delight children, parents, and teachers."; a short paragraph in ink at reduced opacity, "A complete, research-backed guide to crafting beautiful, usable, and ethical digital products for children, from first concept to user testing and launch."; a row with a solid pill button "Buy the book →" and a quieter text link "Look inside" that anchors to the inside-the-book chapter; and a small metadata line at sixty percent opacity, "284 pages · Paperback and eBook · 2024".

The headline does not fade in as a block. Its letters appear one at a time, left to right, like type being set by hand, and the surrounding elements rise into place in sequence around it. The exact timings are in §8A. A screen-reader-only version of the headline is present so assistive technology reads the title as words, not as individual letters.

## Why this book exists

Still on paper, a chapter introduced by the eyebrow "Why this book exists" and structured as three numbered reasons, each a wide row separated by a hairline rule. Each row pairs a small label — "Why this book · 01", "Why this book · 02", "Why this book · 03" — with a display-serif statement and a short supporting paragraph, and each row carries a small character-pose placeholder at its edge.

The three reasons are: "Children are not small adults." — their motor, cognitive, and reading skills change from one year to the next, and what works for a seven-year-old can fail completely for a four-year-old. "Three audiences, one product." — children use it, parents pay for it, teachers recommend it, and the book shows how to serve all three without diluting the experience. "Responsibility is part of the brief." — safety, privacy, conscious screen time, and accessibility shape every decision, from the first concept to the business model.

## Inside the book

The background switches to night navy with cream text. An eyebrow in star yellow reads "Inside the book", followed by the headline "Real pages, real guidance." Below, a sequence of five spreads, each a row on the twelve-column grid: a wide labelled placeholder box for a two-page book spread, carrying a deep soft shadow, with a caption block beside it. Only one spread is fully present at a time in the reading flow; as the reader moves through the chapter the spreads crossfade, and a row of small dot indicators shows progress — the active dot stretches into a short pill while inactive dots stay small and translucent.

The five spreads are captioned: "Ch. 01 to 12 — From first idea to launch." Twelve chapters covering research, concept, play mechanics, safety, interaction and interface craft, testing, and marketing. "Ch. 01–03 · Foundations — Know the field before you sketch." Why the children's market is worth building for, how the industry works, and how to serve children, parents, and teachers at the same time. "Ch. 04–05 · Concept and play — Ideas that teach through play." Choosing technologies, thinking like a child, active versus passive learning, and play mechanics built in from day one. "Ch. 06 · Safety — Safe by design." Store requirements, advertising, parental gates, and social features: the rules that protect children and the trust of their parents. "Ch. 07–08 · Interaction and interface — Made for small hands and new readers." Age-appropriate interactions, navigation for children who cannot read yet, feedback, colour, typography, icons, and guiding characters. A final caption, "Ch. 09–12 · Testing, launch, and beyond — Test with children, then bring it to the world.", covers recruiting and testing with children, business models, certifications, teachers as ambassadors, and where screens meet physical toys.

## Twelve chapters

The background switches to brick red with cream text. An eyebrow reads "Twelve chapters" and the chapter list itself is the content: twelve rows separated by hairline rules in translucent cream. Each row is a three-part grid — a large star-yellow tabular numeral (01 to 12) in the display serif, the chapter title in display serif, and a one-line description at reduced opacity. The chapters are:

01 Why Build for Children? — The business, educational, and craft opportunities of the children's market.
02 Before You Start, Know the Industry — Entertainment versus edutainment, types of app experiences, and why digital toys are not video games.
03 Know Your Audience — Serving children, parents, and teachers at the same time.
04 Concept — Choosing technologies, thinking like a child, what to teach, and passive versus active learning.
05 Play Mechanics — Motivation, components, and best practices, built into the experience from day one.
06 Safety Measures — Store requirements, advertising, parental gates, and social features.
07 Interaction Craft — Cognitive development, age-appropriate interactions, navigation for non-readers, feedback, and ethical screen time.
08 Interface Craft — Colour, icons, typography, buttons, character work, and age-appropriate styling.
09 User Testing with Children — Recruiting, environments, prototypes, and asking questions children can answer.
10 Bring It to Market — Business models, certifications, teachers as ambassadors, and finding users.
11 Beyond the Screen — Augmented reality and the meeting of physical and digital toys.
12 Conclusion — Final considerations on building for children.

## Who it is for

Back on paper, a full-viewport-height chapter on the twelve-column grid. An eyebrow reads "Who it's for", the headline reads "For everyone who makes digital products for children.", and six audience entries follow in a ruled list, each a role title in display serif with a one-line promise: Designers — hundreds of practical guidelines for interaction and interface craft, from touch targets to typography. UX researchers — how to recruit, run, and interpret user tests with children. Product managers — market context, business models, and the trade-offs behind children's products. Founders and CEOs — where the opportunities are, and what it takes to earn the trust of parents and teachers. Educators — how learning goals become digital experiences, and how teachers drive adoption. Developers — platform choices, store requirements, and safety rules to plan for early. Beneath the list, a three-column statistics row in large display numerals: "284 pages", "12 chapters", "10 expert interviews", each numeral above a small uppercase label. A character-pose placeholder accompanies the chapter.

## Expert interviews

On paper, an eyebrow reads "Industry insight" and the headline reads "Ten conversations with people who build for children." A short paragraph explains that the interviews are placed alongside the chapters they speak to. The ten experts are a ruled list; each row gives a fictional name in display serif, their role and fictional organisation, and the chapter their interview accompanies, right-aligned: June Park, cofounder of a fictional play studio, Ch. 01; Tomas Reid, cofounder of a fictional story app, Ch. 02; Priya Nair, writer for a fictional reading series, Ch. 03; Dr. Lena Hoff, educator and learning designer, Ch. 04; Sam Okafor, founder of a fictional family-messaging startup, Ch. 07; Ruth Calloway, former creative director of a fictional children's broadcaster, Ch. 08; Marco Bianchi, animator and character designer, Ch. 08; Ines Duarte, head of product at a fictional learning platform, Ch. 09; Claire Fontaine, founder of the same fictional platform, Ch. 10; and Diego Alvarez, marketing director of a fictional movement-and-music service, Ch. 10. A character-pose placeholder accompanies the chapter.

## About the author

The background switches to sky blue with cream text. An eyebrow reads "About the author", the headline is simply the author's name, "Mara Ellison", at large display size, and beside or below it sits a labelled portrait placeholder box. The biography, in two short paragraphs, reads: "Mara Ellison is a product designer who has worked on several award-winning digital products for children across almost twenty years in the industry. She led design for a fictional early-learning platform used in classrooms on three continents, and did the character work for a fictional children's television series." and "She has designed and led teams at studios and technology companies in three countries, judges interactive-media categories for a fictional children's media festival, and lives near Lisbon, Portugal." A row of small semibold profile links follows — Website, LinkedIn, Medium, Dribbble, Twitter — all pointing to .example addresses. Below, an awards list in ruled rows: "Fictional Emmy-style Award, Outstanding Interactive", "Webby-style Honoree", "Parents' Choice-style Award", "Teachers' Choice-style Award", "Judge, Children and Family Media Festival". A character-pose placeholder accompanies the chapter.

## Get the book and reader reviews

Back on paper, a full-viewport-height closing chapter on the twelve-column grid. An eyebrow reads "Get the book" and the headline reads "Build for children, with confidence.", with "with confidence." in italic sky. Two large purchase rows follow, each a ruled row with a retailer name, a format note, and an arrow: "Northgate Books — Paperback →" priced at $34.99, and "Harborlight Press — Paperback and eBook →" priced at $29.99 for the eBook. Beneath them, a small metadata list: Publisher, Harborlight Press, 2024; Length, 284 pages; ISBN paperback, 978-1-2345-6789-0; ISBN eBook, 978-1-2345-6788-3.

Beside or below the purchase block sits a reader-reviews panel: a rounded rectangle filled with ink at roughly six percent opacity, containing a carousel of five reviews. Each review shows five star-yellow stars, a short bold title, the review text in display serif, and a reviewer name with a month and year. The five fictional reviews are: "THE book for learning experience designers" — "A no-nonsense, helpful book for designers of children's digital products. I highly recommend it to the whole learning-design community." — reviewer "lanternreader", December 2024. "Great read" — "If you are building digital products for children, this book is essential reading. It is full of wisdom and practical tips to help you level up." — "Sunny M.", March 2024. "Highly engaging and thoughtful" — "She balances the opportunity of these new digital experiences as learning tools against the potential downside of too much screen time. Anyone developing apps for children, or who has a child, would benefit from reading this book." — "Gregg S.", December 2023. "Perfect" — "A complete guide to building apps for children, from start to finish. I enjoyed the clear, straightforward writing style, and the interviews with experts offer some really valuable insights." — "BK86", December 2023. "Great, informative book" — "This book is a really valuable tool, full of great tips and guides to help in creating digital content for children, and it is great to read insights from those in the industry." — "Chris O.", January 2024. Five small dot buttons labelled "Show review 1" through "Show review 5" switch the visible review, and a closing line reads "4.7 out of 5 stars from readers". A character-pose placeholder accompanies the chapter.

## Footer

A quiet footer on paper, separated by a hairline rule, at seventy percent opacity and small size. On the left: "© 2024 – 2026 Mara Ellison and Harborlight Press. Site design by Mara Ellison." On the right, a short row of profile links — Website, LinkedIn, Medium — pointing to .example addresses. Nothing else: no newsletter form, no social icon row, no legal link farm.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented timing. The shared easing for entrance and reveal motion is a soft ease-out curve, cubic-bezier(0.22, 1, 0.36, 1). The shared easing for small interface transitions is cubic-bezier(0.4, 0, 0.2, 1).

| Element | Trigger | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Fixed header | Page load | Slides down from above the viewport (translate from -100% vertical to rest) | 800 ms | 100 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hero headline letters | Page load | Each letter appears individually, left to right, opacity from 0 to full; letters are spaced 45 ms apart | 10 ms per letter | First letter 500 ms, last letter 2135 ms | linear |
| Hero eyebrow | Page load | Fades in while rising 24px into place | 900 ms | 300 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hero standfirst | Page load | Fades in while rising 24px into place | 900 ms | 2330 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hero paragraph | Page load | Fades in while rising 24px into place | 900 ms | 2480 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hero button row | Page load | Fades in while rising 24px into place | 900 ms | 2630 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hero metadata line | Page load | Fades in while rising 24px into place | 900 ms | 2780 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Section content blocks (headlines, paragraphs, list rows, statistics, panels) | Scrolling into view | Fade in while rising 24px into place; each block animates once and then stays | 900 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Book-spread placeholders in "Inside the book" | Scrolling through the chapter / progress change | Crossfade: the incoming spread fades to full opacity while the outgoing spread fades out; non-active spreads ignore pointer events | 700 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Spread progress dots | Progress change | Active dot stretches from a small circle to a short pill; width, colour, and opacity transition together | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Header section links | Hover | Opacity rises from 70% to 100% | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Pill buttons | Hover | Colour transition on the button surface and label | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Review carousel panel | Review change | Crossfade between reviews; a single 1000 ms opacity transition was observed | 1000 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Review auto-advance interval | Time | Whether reviews advance automatically, and at what interval | not recorded | not recorded | not recorded |
| Character pose changes between chapters | Scrolling | Pose placeholders differ per chapter; any transition between poses | not recorded | not recorded | not recorded |
| Header background colour change between sections | Scrolling | Header tint follows the section beneath it; any transition timing for that change | not recorded | not recorded | not recorded |
| Parallax or scroll-jacking | Scrolling | None observed; the page scrolls normally | not recorded | not recorded | not recorded |
| Purchase-row arrow movement | Hover | Any arrow slide or underline sweep | not recorded | not recorded | not recorded |

Reduced motion: a reduced-motion media query gates the entrance and reveal behaviour; with reduced motion preferred, content must be visible immediately with no letter-by-letter headline, no rising blocks, and no crossfade delays.

## Responsive

Breakpoints follow a standard scale at 40rem, 48rem, 64rem, 80rem, and 96rem, with an additional small-screen rule below 768px. The wide layout is a twelve-column grid inside a 1440px cap with 40px side padding; below the medium breakpoint everything collapses to a single column with 20px side padding. The hero stacks with the cover placeholder in the upper portion of the first viewport and text beginning below it. The header's four section links are hidden below the large breakpoint, leaving only the title and the buy button; there is no mobile menu. Chapter rows compress from three columns to a numeral plus stacked title and description. Spread rows stack caption below placeholder. Statistics stay three-across but shrink. Headline sizes are fluid throughout via clamp, so no breakpoint-specific font sizes are needed.

Honesty note on verification: the rendered motion evidence behind §8A comes from a desktop viewport capture (1440×900) only; the mobile viewport capture did not complete, so mobile layout behaviour above is described from the measured stylesheet breakpoints and stacking rules, not from a rendered mobile pass. Mobile-specific motion timing is therefore not recorded separately and is assumed to reuse the same durations.

## What does not exist

There is no pricing table, no free-trial or sign-up flow, no newsletter form, no blog, no search, no account area, no shopping cart on the page itself, no video player, no audio, no comments, no social-media feed, no cookie or consent banner, no marketing pop-up, and no second page. The character is a static illustrated presence per chapter, not an interactive mascot. The only outbound actions are the two purchase rows and the author's profile links.

## Build

Build a single static page with semantic landmarks: a header, a main element containing the hero, why, inside, chapters, audience, experts, author, and buy sections in that order, and a footer. Use CSS custom properties for the seven colours and the shared easing curve. Implement the hero headline as individual letter spans with per-letter delays, paired with a screen-reader-only full headline. Implement scroll reveals with an intersection observer that adds a revealed state once per block. Implement the spread crossfade and review carousel as simple state switches driven by scroll progress and dot buttons respectively, with the dot buttons fully labelled. The header tint may be updated by observing which section is beneath it. All imagery is a labelled placeholder box with a caption and an appropriate aspect ratio: portrait for the cover, landscape roughly 4:3 for spreads, portrait for the author, and small square-ish boxes for character poses. No external fonts by name, no external images, no analytics, no third-party embeds.

## Verify

Check that the page contains exactly the seven colours from §1 and no others; that the headline letters appear left to right and finish before the standfirst rises; that the header drops in once on load and stays legible over paper, navy, brick, and sky; that every section block reveals once on scroll and never re-hides; that the spread crossfade and its dots stay in sync; that the five review dots switch reviews and are keyboard operable; that at a narrow width the header shows only title and buy button and the hero stacks cover above text; that with reduced motion preferred all content is immediately visible; that no banner, pop-up, or modal appears at any point; and that every link either anchors within the page or points to a .example address or one of the two purchase rows.
