---
title: Eighteen Winters — A Studio Anniversary Story
sourceUrl: https://18.burocratik.com/
siteType: Agency & Studio
author: tole
tags: anniversary, storytelling, editorial, scrollytelling, portfolio
---

# Eighteen Winters — A Studio Anniversary Story

## Role

You are a senior creative developer and editorial designer building a single-page anniversary microsite for a fictional independent design studio. The studio is called Eighteen Winters. It has survived eighteen years as a small, stubborn, intentionally tiny team, and this page is its public memoir: part timeline, part photo album, part awards ledger, part confession. You are not building a conventional agency homepage, a services page, or a sales funnel. You are building a long, scroll-driven story that a visitor enters through a gate, reads chapter by chapter, and leaves through a book pre-order and a small playful game.

Work as if every section were a spread in a printed anniversary book that happened to learn how to move. Typography carries the narrative. Photography and labelled media placeholders carry the memory. Motion carries the pacing: reveals, marquees, pinned chapter markers, and quiet hover states that reward attention without ever shouting over the words.

## Goal

Recreate the experience of an eccentric, affectionate studio history told in the first person by its founder. The visitor should feel the passage of time physically, through an extremely long scroll, repeated year ranges, changing background moods, dense tables of recognition, and intimate anecdotes about garages, borrowed rooms, first hires, lost friends, conferences, and clients who became landmarks. By the end, the visitor should understand three things: the studio stayed small on purpose, craft mattered more than scale, and the story is not finished.

The page must work as a complete standalone replica specification. A builder following it should be able to produce the layout, hierarchy, copy structure, colour system, responsive behaviour, and motion language without needing any other reference. All names, people, clients, and anecdotes in the build are fictional inventions written for this replica; they evoke the genre of a studio memoir without reproducing any real studio, person, or client.

## Rules

- Build one homepage only. There are no separate article pages, case-study pages, or checkout flows in scope.
- Every person, studio, client, band, city detail, and award entry in the visible copy is fictional. Invent warm, specific, slightly self-deprecating copy in that spirit; do not copy real biographies.
- Media is shown as labelled placeholder boxes with descriptive captions, for example "Placeholder: grainy team photograph, five people around a borrowed desk". Never hotlink real photography and never leave an empty grey void without a label.
- Colours come only from the measured palette in §1. Do not introduce additional accent colours, gradients from outside the palette, or decorative rainbow systems.
- Type is described by character only: a characterful grotesque sans for interface and headlines, paired with an elegant editorial serif for long-form reflection. Do not name or load proprietary typefaces.
- Motion timings come only from the measured values in §8A. Where a behaviour is described without a measured duration, mark it "not recorded" in your implementation notes and choose a restrained equivalent; never present an invented timing as measured fact.
- The intro gate is part of the experience: the story begins behind an overlay with a clear "Go" entry control. Do not auto-dismiss it, and do not trap the visitor without a visible way in.
- Never replicate a cookie or consent banner, a newsletter pop-up, or a marketing modal. The only email capture is the calm book pre-order form near the end.
- Links that leave the story use placeholder addresses on the reserved example domain pattern, for example hello@eighteenwinters.example, and never point to a real company.
- Keep the long scroll honest. This is a very tall page by design; do not paginate it, hide chapters behind tabs, or shorten it into a summary.

# Replica Specification

## §1 Palette and type

The measured palette is a dark, warm, editorial system with one electric surprise. Use exactly these seven measured values and no others:

- Near-black ink: #000 — the default page ground, the intro overlay, and primary text on light spreads.
- Paper white: #fff — light spreads, reversed text on dark grounds, and hairline rules on dark sections.
- Warm umber brown: #402828 — the dominant tinted ground for early chapters, photo captions, and table striping; it gives the dark sections a photographic, sepia-adjacent warmth rather than a neutral grey.
- Pale apricot: #efc09b — the human accent: highlighted years, hover states, small labels, and the warmth associated with people and photographs.
- Deep blue-black: #12121f — the cooler night ground for later chapters, conference sections, and the awards ledger.
- Electric ultramarine: #2800f3 — used sparingly and deliberately: a single link state, a chapter numeral, a game element. Its rarity is the point.
- Dusty violet: #8574d0 — the secondary cool accent for award rows, marquee text on dark, and quiet interactive affordances.

Background mood alternates by chapter rather than by component: warm umber for the founding years, near-black for the prologue, deep blue-black for the mature years, paper white for the reflective letter and the book section. Text colour flips with the ground; apricot labels remain legible on both warm and cool dark grounds and become umber on paper.

Typography has two voices. The sans voice is a tight, characterful grotesque with slightly condensed proportions, used for the wordmark, navigation, chapter titles, year ranges, table entries, buttons, and captions. It is set in uppercase for labels with generous letter-spacing, and in sentence case at very large sizes for chapter headlines, where tight leading makes multi-line titles feel like posters. The serif voice is a refined editorial serif with old-style warmth, used for the founder's reflective passages, pull-quotes, and the closing letter; it is set at a comfortable reading size with loose leading and a narrow measure, so long anecdotes read like a book rather than a feed. Numerals are tabular wherever years and award scores align in columns. The largest display lines — the hero statement and chapter titles — should feel oversized to the point of cropping at the viewport edge on desktop, then scale down fluidly on mobile without breaking words awkwardly.

Layout uses a twelve-column editorial grid with wide outer margins on desktop and a single column with generous side padding on mobile. Photograph placeholders frequently break the grid: inset, offset, overlapping year numerals, or bleeding to one edge. Hairline rules separate anecdotes, table rows, and chapter subsections. Small uppercase labels sit above headlines like running heads in a magazine.

## §2 Intro gate and fixed chrome

The page opens behind a full-viewport intro overlay on the near-black ground. Centered on it is the anniversary statement in oversized sans, set across several lines: a fictional equivalent of "Our eccentric story: the odd, quirky, and wonderful journey so far!" Above the statement, a year range is rendered with a long dash, in the form "2006 ——— 2024", the dash stretching like a timeline being pulled taut. Below or beside the statement sits a single entry control labelled "Go", set large, apricot on dark, with a clear hover shift. Small corner text identifies the studio in a repeated, almost chant-like lockup: "We are Eighteen Winters" appears twice, stacked, as if the studio were introducing itself to a mirror. A quiet text link in a corner offers the way back to the studio's main site, labelled in the spirit of "Go to the main studio site", pointing to a placeholder address.

Fixed chrome persists after entry. A menu button labelled for accessibility as "Open/close menu" sits at a bottom corner rather than the conventional top corner, rendered as a circular or pill control with an animated icon of two lines that morph toward a close state. The studio wordmark stays small and unobtrusive. Opening the menu reveals a chapter index: four numbered chapters with titles and year ranges — Chapter 1, The Early Years, 2004—2012; Chapter 2, Inception, 2013—2017; Chapter 3, We Got This, We Got This, 2018—2020; Chapter 4, Are We There Yet?, 2021—2024 — plus a book pre-order prompt asking, in effect, "Would you like our story on your bookshelf?" with a "Pre-order the book" action. Selecting a chapter smooth-scrolls to that chapter; the menu closes behind the journey. The menu overlay uses the deep blue-black ground with apricot numerals and paper-white titles, and its entries are large enough to feel like a table of contents rather than a navigation bar.

## §3 Prologue — where it all begins

After entry, the story rewinds before the founding, to a prologue dated 1995. A small year label, a serif headline in the spirit of "Where it all begins.", and a short anecdote: a fictional metal band's manager approaches two teenagers at a gig and asks whether they want a website; they answer, honestly, "Sure — but what is a website?" The humour is dry and the copy admits ignorance proudly. A labelled placeholder shows the band's first homepage as a period artifact, captioned with its fictional launch date in May 1996.

A longer reflective passage follows, written as a letter from the band's frontperson, praising shared stubbornness: both the band and the studio chose to become what they were before they knew how, both survived critics, both are still standing. It ends with an affectionate sign-off to "wolf friends" and a listening link placeholder. A vertical marquee or repeated side label runs alongside this section carrying the chapter year range, so the margin itself becomes a timeline. A scroll cue invites the visitor to "keep scrolling to dive into the dark ages", paired with a playful time-travel line about being sent back into modern times. The mood is near-black with apricot highlights; photograph placeholders are duotone in feeling, captioned like archive prints.

## §4 Founder's letter and chapter index

The prologue resolves into the founder's letter, headed by the refrain "Keep going. One small thing after another." and signed with four first names, one carrying a dagger mark in memory of a lost colleague. The letter, set in the serif voice on a calmer ground, reflects on eighteen years as a company: pausing for the first time, milestones shaped by people, growing from a small studio in a small city into one that remains intentionally small but fearless, gratitude to everyone who carried the studio's black flag, and a promise that a book will tell the full story after the last chapter. It closes with the line that this is the studio, eighteen years in the making.

Beneath the letter, a chapter index block marked "(04) Chapters:" lists the four chapters again as large rows — title left, year range right, hairline between — each row a scroll target with an apricot hover shift. This index is the page's table of contents and should feel printed, not app-like: no cards, no shadows, no icons beyond numerals.

## §5 Chapter 1 — The Early Years, 2004—2012

The first chapter opens with an oversized chapter title and a repeated vertical marquee of its year range running down one margin. The narrative moves anecdote by anecdote, each a self-contained spread: a year label, a headline that is often a full sentence, body copy in the serif voice, and one or more labelled photograph placeholders with captions naming fictional people and rooms.

The founding anecdote tells of a name invented late at night in November 2003, half joke and half dare, sounding serious enough to command respect without requiring a suit — not needing a suit being, the founder admits, a life goal. The first logo is described as a sliced necktie, still stuck on an office door. A bookmarks spread visualises the naming process as a browser favourites folder being renamed in stages, from a plain bureaucratic word through misspellings to the final fictional studio name, with a short etymology note about desks and power. A garage period follows: two computers, no internet, twice-daily trips to check email, logos cranked out between borrowed rooms.

Subsequent spreads introduce the first official room, a snug five-by-five-metre space near a university, with two computers, a beloved colour printer, and a storage drive; portrait placeholders introduce each early team member with a one-paragraph character sketch and a tenure range, for example "2004—2016" beneath a name. A major early client — a fictional consumer-goods giant — anchors a spread about building brand hubs for laundry, deodorant, and cleaning products over seven years. An office move brings windows at last and a joke about keeping the metal after the fans became obsolete. A hospital rebrand, the first big identity project, spans stationery, forms, signage, and guidelines. Interns arrive from other countries; one hitchhikes across a continent. The chapter closes with the first international design awards, a humble reel made to celebrate, and a team photograph session whose caption jokes about an army of cough sweets belonging to the developer. Throughout, award mentions are woven into prose rather than separated into a trophy case; the trophy case comes later and it is enormous.

## §6 Awards ledger

Midway through the scroll, the story pauses for a ledger: a dense, multi-year table of fictional award entries. Summary numerals lead — in the spirit of "33 Sites of the Day, 22 Developer Awards, 01 Site of the Month, 01 Mobile of the Week, 07 Honorable Mentions" — set huge in the sans voice, apricot on deep blue-black. Below, year by year from the most recent back to the first win, rows list a project name, an award category, and a score with two decimals, aligned in tabular numerals. Rows are separated by hairlines, striped subtly with the umber ground, and hover states lift the row's text to apricot. A second ledger follows for a national creativity club, with medal counts — silver, gold, bronze — and entries by year and category. The ledgers repeat in full rather than truncating; their sheer length is the statement, and the builder must not collapse them into a "view more" interaction. On mobile the rows stack: project name first, category and score on a second line, numerals still tabular.

## §7 Chapters 2 to 4 — inception, confidence, and the open road

Chapter 2, Inception, 2013—2017, covers the studio finding its shape: a co-working base in a second city chosen for quality of life, a first serious product website for a travel-accessory startup, a numbered printed book made for friends and clients with handwritten recipient names, a pattern-generating side project, theatre brochures that keep winning editorial awards, a first conference talk, and a stage at a metal festival, because a niche studio with metal roots keeps a stage at a metal festival. Spreads alternate grounds — umber, near-black, paper — and photograph placeholders grow larger and more confident, occasionally bleeding full-width.

Chapter 3, We Got This, We Got This, 2018—2020, is the confident years and then the interruption: the defining client project that proved the studio belonged at the top table, a hosting of an international design-weekend event, a partnership that solidified a new market, interns welcomed with confetti, a summer party, a digital agency of the year title, and then a pandemic spread that changes the temperature — a melancholic playlist placeholder, an invitation to redesign a famous design platform in seven days, a first serious WebGL experiment described as an infinite panning planisphere with variable type, and the honest admission that the project was never finished but can still be visited. The copy stays funny under pressure; one spread is simply a shrug rendered as a headline.

Chapter 4, Are We There Yet?, 2021—2024, opens with team churn after lockdown — developers poached by distant pirates, others dropping anchor — and a streamlining reinvention. A technically demanding pharmaceutical project with heavy 3D assets opens a new continent's market. New hires arrive as portrait spreads with tenure ranges. Conference attendance becomes a ritual list: city and year, year after year, ten editions in a row. A thirtieth top award is celebrated as unreal for a small studio. Talks multiply across three continents. The final year is consolidation: more talks, a first gold at a European awards gala, a new site, a new reel, and the anniversary book. The chapter ends with a dated, placed sign-off letter — city, December date — reflecting on light, dark, and light again, small studios thriving in the age of new tools, and a well-earned pause before tomorrow's design. A reel placeholder labelled "Play" closes the narrative proper.

## §8 Book pre-order and the name game

The closing section returns to paper white. A headline announces the anniversary book — five hundred and twenty pages of untold stories, unseen photographs, and the whole journey — with a labelled placeholder of the book as an object, shown at an angle with its spine visible. Copy invites the visitor to leave an email address to be pinged in late September with ordering details and a sneak peek. The form is a single email field and a "Pre-order the book" button; on submit it shows a calm confirmation line rather than navigating away. The contact address shown elsewhere on the page uses the reserved pattern, for example book@eighteenwinters.example.

Below the book, a final playful section acknowledges that the studio's name is hard to type and celebrates the creative misspellings people invent when they skip copy and paste. A "Drag to spin" interaction presents a wheel or drum of mangled name variants that the visitor can drag to rotate, each variant set in the sans voice at display size. It is the page's last joke and its signature: the story ends not with a sales pitch but with a toy. A minimal footer follows with the wordmark, the year range, and placeholder links.

## §8A Motion Table

Evidence priority for every row is: rendered capture first, then measured stylesheet values, then script literals, then impression. Durations below are measured; anything without a measured value is marked not recorded and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Menu button interaction | Menu icon lines | Transform and opacity morph toward close state | 350 ms, 50 ms delay | cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Menu button interaction | Icon pseudo-element | Transform and opacity shift | 250 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Intro gate entry | Overlay panel | Transform exit | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Intro gate entry | Overlay content | Opacity fade | 200 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Chapter or menu transition | Panel | Transform settle | 220 ms | cubic-bezier(0.6, 0.04, 0.98, 0.335) |
| Chapter or menu transition | Panel content | Opacity fade | 210 ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) |
| Hover on links and rows | Text colour | Colour shift to apricot | 200 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Hover on media placeholders | Image treatment | Filter shift | 200 ms | ease |
| Button hover | Background colour | Background shift | 100 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Underline affordance | Rule width | Width growth | 300 ms | cubic-bezier(0.2, 0, 0, 1) |
| Card or portrait hover | Placeholder frame | Transform lift | 400 ms | cubic-bezier(0.3, 0, 0.8, 0.15) |
| Padding-based reveal | Section inset | Padding transition | 300 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Text caret in email field | Caret | Blink, step-end, infinite | 500 ms | step-end |
| Image loading state | Placeholder shimmer | Opacity pulse, infinite | 1000 ms | ease-in-out |
| Scroll-driven reveals | Headlines, portraits, spreads | Translate and fade into place, script-driven | not recorded | power3 in-out family, script literal |
| Vertical marquee | Year-range margin text | Continuous vertical drift | not recorded | linear family, script literal |
| Smooth scrolling | Whole page | Eased scroll with chapter targets | not recorded | not recorded |
| Drag interaction | Name-variant drum | Rotation follows pointer drag | not recorded | not recorded |
| Reel placeholders | Play affordance | Hover scale and label shift | not recorded | not recorded |

Script literals measured in the bundle corroborate the table's character: tween durations cluster at 100 ms, 250 ms, 300 ms, 500 ms, 750 ms, and 1000 ms, with easing families dominated by power2 and power3 in-out and out curves, plus linear for marquees. Use those clusters for scroll reveals rather than inventing new values. Rendered capture confirmed the menu icon morph, its pseudo-element shift, and the intro overlay transform and opacity transitions firing in both desktop and mobile viewports; deeper scroll sequences are specified from measured stylesheet and script evidence, and their exact per-element durations remain not recorded.

## Responsive

Desktop at 1440 by 900 presents the full editorial grid: oversized display type cropping at edges, vertical year marquees in the margins, multi-column portrait spreads, and the awards ledger in aligned columns. The menu button anchors a bottom corner; the chapter index rows stretch the full measure. The page is extremely tall — the mobile capture measured a scroll height in the tens of thousands of pixels — and desktop preserves that monumentality rather than compressing it.

Mobile at 390 by 844 collapses to a single column with side padding. Display headlines scale fluidly and wrap to two or three lines. Portrait spreads stack, captions sit beneath their placeholders, and ledger rows become two-line entries. The intro gate statement remains the first screen, with the "Go" control reachable by thumb in the lower half. The menu button stays fixed at a bottom corner within thumb reach, and the chapter menu becomes a full-screen contents page. Vertical marquees either narrow to a slim margin rail or convert to horizontal year labels above chapter titles; they must not cause horizontal scrolling. Touch targets for chapter rows, ledger rows, and the drag drum are at least a comfortable finger height, and the drag interaction must not fight vertical scrolling: horizontal drags spin the drum, vertical drags scroll the page. Honest limit: intermediate tablet widths were not separately captured; interpolate the grid between the two measured viewports and verify the ledger and marquee behaviour at those widths during build.

## What does not exist

- No services page, pricing, case-study detail pages, or client logo wall beyond names inside anecdotes and ledger rows.
- No blog, news feed, careers page, or contact form beyond the single book pre-order email field.
- No e-commerce checkout; the book is pre-order by email notification only.
- No cookie or consent banner, marketing pop-up, chat widget, or exit-intent modal.
- No dark-mode toggle; ground changes are authored by chapter, not chosen by the visitor.
- No search, filtering, or sorting on the awards ledger; its length is presented whole.
- No social feed embeds; listening and viewing links are calm placeholder actions.
- No pagination or "load more" anywhere; the entire story is one continuous scroll.

## Build

Build a single-page site with semantic landmarks: a header for fixed chrome, a main element containing the prologue, letter, four chapters, ledgers, book section, and game as labelled sections, and a footer. The intro overlay is a dialog-like region with a real button for entry; after entry it is removed from the accessibility tree and focus moves to the prologue heading. The menu button exposes its expanded state, the chapter menu is a navigation landmark, and chapter rows are anchor links to section identifiers. Headline hierarchy is one top-level heading for the anniversary statement, chapter titles as second-level headings, and anecdote headlines as third-level headings, even when visually oversized.

Implement the palette as custom properties with exactly the seven measured values. Implement type with a characterful grotesque stack and an editorial serif stack chosen by character, fluid display sizes with clamp, tabular numerals for years and scores, and a narrow serif measure for body copy. Media placeholders are figure elements with labelled boxes preserving aspect ratios — portrait, landscape, square, and full-bleed — and figcaptions in small sans. The ledger is a real table or list with aligned numeric columns, not an image of text. The email form validates format inline and confirms without navigation. The name drum is pointer-draggable with keyboard arrow support and an aria label describing the current variant.

Motion is layered: stylesheet transitions for hover, menu icon, overlay, and underline states using the measured durations and easings in §8A; script-driven scroll reveals using the measured duration clusters and power-family easings; a continuous marquee; and eased anchor scrolling to chapters. Respect reduced-motion preferences by disabling marquee drift, scroll reveals, and overlay transforms while keeping all content reachable. Lazy-load below-fold placeholder media so the enormous page remains performant, and reserve aspect-ratio space to prevent layout shift.

## Verify

- The intro gate shows the anniversary statement, year range, and a working "Go" control; entering reveals the prologue and moves focus correctly.
- The menu opens from its bottom-corner button, lists four chapters with year ranges plus the book prompt, and each entry scrolls to the correct chapter.
- Every chapter, anecdote spread, portrait caption, and ledger year is present in order, with fictional names throughout and no real studio, person, or client names anywhere.
- Only the seven measured palette values appear in the stylesheet; display type crops on desktop and wraps cleanly at 390 by 844 without horizontal scrolling.
- Menu icon, overlay, hover, and underline transitions match the measured durations and easings in §8A; scroll reveals use the measured duration clusters; unmeasured behaviours are noted as not recorded.
- The awards ledger is complete and uncollapsed on both viewports, with tabular scores aligned.
- The book form accepts a valid email, rejects an invalid one inline, and confirms without navigation; placeholder addresses use the reserved example pattern.
- The name drum spins by drag and by keyboard, and vertical touch scrolling still works over it.
- Reduced-motion mode disables drift and reveals while keeping the full story readable.
- No consent banner, pop-up, checkout, search, or pagination exists anywhere on the page.
