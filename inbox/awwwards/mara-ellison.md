---
title: Mara Ellison
sourceUrl: https://wattenberger.com/
siteType: Portfolio
author: tole
tags: personal-portfolio, research-engineer, essay-index, project-grid, playful-typography
---

# Mara Ellison

## Role

You are a front-end developer building the personal homepage of Mara Ellison, a fictional research engineer who builds playful, exploratory things for the web. The build is one long, single-column homepage on a white ground. It opens with a small round, tilted badge in the top-right corner noting that the site is still being rebuilt, then a very large display rendering of her name with a small tilted handwritten-style greeting tucked beside it, and a short introduction paragraph. Below that come four stacked sections: a list of ten current essay links, a list of ten earlier writing links, a grid of twenty-two small project previews each with a still placeholder panel, a tag line, and a short description, and finally a list of eight work projects, seven with placeholder panels and one text-only, closing with a single inert link to an earlier version of the site. Every project panel is a labelled placeholder box standing in for a short looping preview clip; no real video, photograph, logo artwork, font file, script, or external asset is loaded. All links and labels are presentational and lead nowhere inside the build, and no essay page, project page, or archive page is built.

## Goal

The page should feel like a bright workshop wall covered in pinned experiments: mostly white and black, with cheerful accents of dark green, pale blue, soft pink, peach, and muted yellow appearing in tags, panels, and small details. The name heading dominates the first screen in very large high-contrast display lettering with flared stroke ends, softened by the little tilted greeting and the round tilted badge in the corner, so the page reads as serious research presented with a grin. The two writing lists are plain and scannable, rows of essay titles a visitor can skim quickly. The project grid is where the colour and density live: twenty-two small cards, each a still placeholder panel above a short tag line and a one-or-two-sentence description, reading like a shelf of prototypes. The work section repeats that rhythm at a slightly larger scale with eight items. Motion is almost entirely stillness: the one recorded movement is the corner badge tipping a few degrees further when hovered or focused, over one hundred and fifty milliseconds. Everything else rests settled and fully readable, with no loader, no intro gate, and nothing looping for attention.

## Rules

- Use only the fictional name, company, project names, essay titles, tags, and copy written in this prompt. Invent no further essays, projects, employers, clients, prices, addresses, or contact details.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone is a named colour word or an opacity mix of the measured colours, and no rgb, rgba, hsl, or hsla notation appears anywhere.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration, delay, easing, or visual property is marked not recorded, keep that element settled in its final readable state with no invented timing and no invented visual change.
- The twenty-two project previews and the eight work items appear exactly in the order given, with the tag lines and descriptions as written. Eleven items carry a "Read the note" label — four in the project grid and seven in the work list — and the one text-only work item carries no panel; do not add labels or panels where none are specified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: looping preview of a brainstorming board being rearranged". Every panel is a still box; no video player, play button behaviour, or autoplay is built.
- The badge, essay links, "Read the note" labels, and the closing earlier-version link are inert text or inert anchors. They navigate nowhere and open nothing.
- No form of any kind is built: no subscription field, no search field, and no contact form. The only email-style pattern permitted anywhere is a fictional address on the .example domain, such as hello@mara-ellison.example, and the only links permitted are inert in-page anchors.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: under reduced motion the badge does not tip on hover or focus and simply rests at its settled tilt, and all content rests fully opaque.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values. The measurements did not verify every colour's exact role, so the roles below are the build assignment, matched to the tones observed on screen — a white page, black text, and dark green, pale blue, soft pink, peach, and muted yellow accents:

- White #fff: the page ground throughout, and the lightest placeholder fills.
- Ink #202020: primary body text, the giant name heading, essay link titles, and hairline rules.
- Deep green #041900: the darkest accent, used for strong tag text, small markers, and the deepest placeholder shading.
- Pale blue #c3e4e9: the round corner badge fill, quiet panel washes, and soft section detailing.
- Soft pink #f9a8d4: playful accent fills in placeholder panels and small highlight marks.
- Peach #fbc9b6: warm accent fills in placeholder panels, paired with the pink and yellow.
- Muted yellow #fcd34d: the brightest accent, used sparingly for highlight strokes and small markers.

Colour beyond these seven values is described in words only: the badge lettering is a clear medium blue, placeholder scenes carry named colour words such as teal charts, coral shapes, violet gradients, and warm grey grids, and secondary text is a soft grey — all rendered as named colour words or opacity mixes of the measured colours, never as new hex values.

Typography is described by character only; no proprietary or named font is specified. The name heading uses very large high-contrast display lettering with flared stroke ends — thick and thin strokes in strong contrast, letterforms swelling slightly where strokes terminate, set at a size that fills much of the first screen. Body text, essay titles, and descriptions use a plain, friendly sans-serif at small sizes with comfortable line spacing. The greeting beside the name uses a tilted handwritten-style script character, small and informal, rotated a few degrees off level. Tag lines and small labels use even-spaced code-style lettering — monospace in character, compact, and clearly secondary to the titles they sit under. Section headings sit between the two registers: larger than body text, in the plain sans-serif, plainly worded. If generic stacks are needed, use a generic serif-leaning display stack for the name, a plain sans-serif stack for body and headings, a cursive-leaning stack for the greeting, and a plain monospace stack for tags and labels, letting size, weight, and tilt carry the hierarchy.

## §2 Corner badge, name heading, and introduction

In the top-right corner of the first screen sits a small round badge, filled with pale blue, its lettering a clear medium blue in the plain sans-serif, centred inside the circle. The badge rests tilted six degrees anticlockwise. Its text is a short work-in-progress note in two parts: a first line saying this corner of the web is still being rebuilt, and a second line reading "Visit the previous version". The whole badge is one inert anchor; clicking it navigates nowhere. Its one recorded motion is specified in the motion table: on hover or keyboard focus it tips further, to twelve degrees anticlockwise, over one hundred and fifty milliseconds, and settles back when the pointer or focus leaves. Below and to the left, the name "Mara Ellison" is set in the very large high-contrast display lettering described in the palette section, ink on white, spanning most of the width of the screen across one or two lines. Tucked beside the name, small and rotated a few degrees, is a handwritten-style greeting reading "Hello, I am", positioned as if scribbled in the margin just before the name begins. Under the name sits a short introduction paragraph in plain body text, a few sentences long, saying in substance: Mara builds things for the web and investigates novel interface ideas, gives data meaning through visualisation, and helps other developers work well with AI tools; she currently works as a lead research engineer on a small research team inside a fictional developer-tools company called Northloop Labs, exploring new interfaces and playing with machine learning. Keep the introduction to that substance in three or four sentences; do not add statistics, awards, founding years, locations, or client names. There is no navigation bar, logo, search field, account icon, or language switcher anywhere in this opening, because none was verified, and no loader or intro gate precedes it — the page presents directly.

## §3 Things I am turning over

The first content section is headed "Things I am turning over" and lists ten essay links, one per row, each row a single essay title in plain body text with generous vertical padding, reading as a calm, scannable index. The ten titles, in order, are exactly these fictional lines:

- Chat is the new command line
- Code as a medium for thought
- How our interfaces lost their senses
- A fish-eye lens for reading text
- Language models as a tool for thinking
- The internet as a place for the mind
- Joining the hard and soft approaches
- Giving knowledge its proper place
- The infinite canvas keeps evolving
- Chatbots are not what comes next

Each title is an inert anchor; clicking navigates nowhere, because no essay page is built. Hovering these links produced no clearly visible change when observed repeatedly, and no hover transition was recorded for them, so they rest unchanged on hover beyond ordinary cursor affordance. No dates, reading times, summaries, thumbnails, or category labels accompany the titles, because none was verified.

## §4 Earlier writing

The second section is headed "Earlier writing" and lists ten older writing links in the same plain row format as the section above: one title per row, inert anchors, no dates or summaries. The ten fictional titles, in order, are exactly these:

- Pairing a component library with a charting library
- Putting force layouts to work
- What a hundred percent really means in a stylesheet
- Making force simulations faster with spirals
- Building a gauge component
- Notes on the stylesheet cascade
- Scaling vector graphics without tears
- Thinking in hooks
- A friendly guide to charting on the web
- Interactive charts, step by step

The rows carry slightly tighter vertical padding than the current-essay rows, so the archive reads as the denser, older list, but the type, colour, and inert behaviour are identical. Hovering produces no recorded change, and the rows rest unchanged. Nothing separates the two writing sections beyond their headings and spacing; there is no divider artwork, year grouping, or filter control, because none was verified.

## §5 Current experiments

The third section is headed "Current experiments" and presents a grid of twenty-two project previews. Each preview is a card containing, in order: one still placeholder panel standing in for a short looping preview clip, labelled with what the clip would show; a tag line in even-spaced code-style lettering naming one or two topics; and a short description of one or two sentences in plain body text. Four of the twenty-two cards also carry a small "Read the note" label beneath the description; the other eighteen do not. The cards, in order, with their tags and descriptions, are exactly these:

1. Tags: AI — a brainstorming aid for sorting out tangled thoughts. Placeholder: looping preview of sticky notes being rearranged on a board. Carries a "Read the note" label.
2. Tags: AI — a writing helper that nudges drafts to get better. Placeholder: looping preview of a paragraph being revised with suggestions appearing in the margin. Carries a "Read the note" label.
3. Tags: AI — an early experiment in shaping ideas the way you would shape clay, pushing and pulling a draft into form. Placeholder: looping preview of text blocks being stretched and moulded. Carries a "Read the note" label.
4. Tags: design notes — a tribute to endless canvases and how they could be better. Placeholder: looping preview of an infinite canvas panning across sketches. Carries a "Read the note" label.
5. Tags: data visualisation — mixing text-to-image generation with data graphics. Placeholder: looping preview of a chart whose bars fill with generated imagery.
6. Tags: AI, data visualisation — a teasing piece for firm believers that a hot dog counts as a sandwich. Placeholder: looping preview of a playful poll chart tipping back and forth.
7. Tags: this very site — a self-referential card about the website itself, with no description sentence; the card shows its panel and tag line only. Placeholder: looping preview of this homepage being rebuilt in miniature.
8. Tags: data visualisation, scripting — leading workshops on data graphics with a modern component framework. Placeholder: looping preview of a workshop screen with a chart being coded live.
9. Tags: AI — building mood boards with text-to-image models. Placeholder: looping preview of a mood board filling with generated images.
10. Tags: laser cutting — making pictures from laser-cut interlocking lattice patterns. Placeholder: looping preview of wooden lattice pieces being assembled into a picture.
11. Tags: data visualisation — an experiment in showing how a codebase changes over time. Placeholder: looping preview of a repository history blooming into coloured strands.
12. Tags: vector graphics, AI — a learning tool for designing with vector shapes and picking up the syntax as you go. Placeholder: looping preview of shapes being drawn while code updates beside them.
13. Tags: laser cutting — making wall art bigger than the laser bed it was cut on. Placeholder: looping preview of oversized panels being joined into one artwork.
14. Tags: data visualisation — showing time as a spiral. Placeholder: looping preview of a spiral chart winding outward day by day.
15. Tags: AI — creating a typeface with text-to-image models. Placeholder: looping preview of mismatched letterforms assembling into an alphabet.
16. Tags: scripting — an experiment with browser-based generative 3D art. Placeholder: looping preview of a snow-globe scene with drifting particles.
17. Tags: data visualisation — a graphic look at how public APIs stand. Placeholder: looping preview of interface endpoints lighting up on a grid.
18. Tags: scripting — a set of framework recipes to pass along to other developers. Placeholder: looping preview of small code recipes being flipped through like cards.
19. Tags: laser cutting — adding undo and redo to a physical keyboard. Placeholder: looping preview of a handmade keyboard with two oversized keys.
20. Tags: data visualisation, scripting — a graphic of which scripting tools people pair up. Placeholder: looping preview of tool names connecting into a network.
21. Tags: data visualisation, scripting — a survey of common patterns across scripting frameworks. Placeholder: looping preview of framework diagrams aligning into shared shapes.
22. Tags: data visualisation — helping people track down fun datasets. Placeholder: looping preview of dataset cards being browsed and bookmarked.

The grid arranges the cards in multiple columns on a wide screen with even gaps, each panel a consistent wide rectangle filled with a named-colour scene or an opacity mix of the measured palette, its label set in small code-style lettering. Cards are not links; clicking a card or a "Read the note" label opens nothing. No hover lift, tilt, or preview behaviour was recorded for the cards, so they rest unchanged on hover. The panels never play: there is no video element, no play control, and no autoplay, even though the originals loop.

## §6 Work projects

The fourth section is headed "Work projects" and lists eight items from Mara's day job, in a single column at a slightly larger scale than the experiment cards. Seven items carry a still placeholder panel, a short description, and a "Read the note" label; one item, the sixth, is text-only with no panel and no label. The items, in order, are exactly these:

1. Code Atlas — asking how language-model answers could be made sturdier and clearer by pairing their fluid reasoning with rigid structure. Placeholder: looping preview of a codebase map with answer threads pinned to files. Carries a "Read the note" label.
2. Docs Companion — imagining an expert always within reach while you read documentation. Placeholder: looping preview of a documentation page with a helpful side panel answering questions. Carries a "Read the note" label.
3. Code Brushes — a quick after-hours experiment in painting code with AI assistance. Placeholder: looping preview of brush strokes recolouring blocks of code. Carries a "Read the note" label.
4. Contribution Graph in Motion — a piece on animating a contribution graph so a year of work ripples into view. Placeholder: looping preview of a grid of squares rippling in waves. Carries a "Read the note" label.
5. Northloop Blocks — composable, customisable content blocks for developer pages. Placeholder: looping preview of content blocks snapping together into a page. Carries a "Read the note" label.
6. Shared Workspaces — a text-only piece arguing that remote collaboration is about shared context, not multiple cursors. No panel, no label; title and description only.
7. Seeing Codebases — a piece on visualising whole codebases as explorable places. Placeholder: looping preview of a codebase rendered as a small city of modules. Carries a "Read the note" label.
8. Live Data, Gently — a piece on making live-updating data easier to work with. Placeholder: looping preview of a data table updating itself row by row. Carries a "Read the note" label.

Each titled item sets its project name in the plain sans-serif at a modest heading size above its description. As with the experiment grid, panels are still labelled boxes, labels are inert, and no hover behaviour was recorded. After the eighth item, the page closes with a single plain line, an inert anchor reading "The earlier version of this site", pointing nowhere in the build. There is no footer beyond that line: no address, no social labels, no copyright line, and no subscription form is built, because no footer content was verified in the page structure.

## §8A Motion Table

Rendered capture is the primary source for every timing below; measured stylesheet values are secondary, and anything neither source recorded is marked not recorded and must not be invented. Two viewports were captured: a desktop viewport of 1440 by 900, which recorded 2 animation-started events, and a mobile viewport of 390 by 844, which also recorded 2 animation-started events, each scrolled through the full homepage with hover passes at each scroll step. The desktop page measured about 10,007 pixels tall and the mobile page about 14,955 pixels tall. Both started events in each viewport were the same element — the round corner badge — beginning its transform transition as hover and focus moved on and off it, with one cancellation recorded in each viewport as the pointer moved away mid-transition. No other animation started in either viewport: no opacity transition, no keyframe animation, and no running web-animation was recorded at load, after scrolling, or at the end of either pass, despite the full scroll and sixty-two hover targets on desktop and seventy-two on mobile. Sampled values confirm the badge rests rotated six degrees anticlockwise at full opacity and reaches twelve degrees anticlockwise when hovered, staying fully opaque throughout.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Hover / focus | Round corner badge | The badge tips from its resting tilt of six degrees anticlockwise to twelve degrees anticlockwise, staying fully opaque; recorded twice in each viewport, with one mid-transition cancellation in each as hover left early | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | rotate -6deg → -12deg; opacity 1 throughout |
| Scroll | Homepage sections and cards | Content was observed to fade in as the page scrolls in earlier observation, but no opacity or transform animation for any section or card was recorded in either captured viewport; all content rests settled and fully visible | not recorded | not recorded | not recorded | not recorded |
| Hover | Essay link rows in both writing lists | Hovering the essay links repeatedly produced no clearly visible change, and no hover transition was recorded for them; they rest unchanged | not recorded | not recorded | not recorded | not recorded |
| Hover | Project preview cards and work items | No hover lift, tilt, or colour change was recorded across the hover passes; cards rest unchanged | not recorded | not recorded | not recorded | not recorded |
| Load | Twenty-nine looping preview panels | The underlying panels are looping preview clips, but no panel motion timing was recorded and playback is not built; every panel is a still labelled placeholder | not recorded | not recorded | not recorded | not recorded |
| Load / reload | Page body and main region | No loader, intro gate, or page fade was observed or recorded; the page presents directly and rests settled | not recorded | not recorded | not recorded | not recorded |
| Load | Loading spinner styles | Measured stylesheet spinner animations exist in the underlying styles, but no spinner element was present or observed spinning; nothing is built for it | not recorded | not recorded | not recorded | not recorded |
| Click | Badge, essay links, "Read the note" labels, closing link | All are inert in this build and navigate nowhere; no click transition was recorded | not recorded | not recorded | not recorded | not recorded |

Measured stylesheet values belonging to a separate essay page's interactive widgets — small transitions and keyframe animations in the underlying styles — are not assigned to any element on this homepage and must not be applied as a general hover or reveal timing. Under reduced-motion preferences, the badge tip is skipped and the badge rests at its six-degree tilt, and every section rests fully opaque in place.

## Responsive

Responsive behaviour is verified at the two captured sizes and the limits matter. Rendered capture ran at both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling the full homepage in each. The mobile page was considerably taller overall — about 14,955 pixels against about 10,007 on desktop — because the same content stacks into a narrower column, while the one recorded motion was identical: the badge tipping from six to twelve degrees anticlockwise over one hundred and fifty milliseconds with the same easing in both viewports. The badge remained in the top-right corner at phone width, the name heading and greeting still opened the page, and the writing rows and cards remained reachable in a single scrolling column with more hover targets recorded on mobile than desktop. That capture establishes that the page renders and animates at phone width with the same motion system; it does not establish every mobile layout detail, and no separate mobile navigation pattern, menu button, or drawer was verified — there is no navigation to collapse. So build responsively in the straightforward way the sections imply: the experiment grid reduces from multiple columns to fewer, and finally one, as width narrows; work items stay single-column; the name heading scales down while staying dominant; the badge stays round, tilted, and clear of the name; essay rows wrap without horizontal overflow. Treat those arrangements as build necessities consistent with the capture, not as separately verified facts. Text must never overflow its card or row at phone width, tap targets stay comfortably large, and the motion table timing applies unchanged at both sizes.

## What does not exist

- No essay page, project detail page, archive page, or contact page exists in this build; the badge, essay links, "Read the note" labels, and closing link are inert, because no destination view is built.
- No banner, popup, chat widget, award badge, or consent prompt of any kind appears anywhere on the page.
- No real video, photography, logo artwork, icon set, or external asset is loaded; every preview panel is a labelled placeholder box, and the name heading is large text.
- No video player, play control, timeline, or autoplay exists; all twenty-nine preview panels are still placeholder frames with labels.
- No navigation bar, menu, search field, account icon, or language switcher exists.
- No form exists: no subscription field, no contact form, and no working input of any kind.
- No footer beyond the single closing earlier-version line exists; no address, phone number, social labels, or copyright line is added.
- No scroll fade-in, page fade, loader screen, intro gate, or enter button is built; content rests settled and fully visible, because no such timing was recorded.
- No hover effect exists on essay rows, cards, or work items; the badge tip is the only hover motion.
- No prices, statistics, awards, founding dates, or email addresses exist beyond the copy written in this prompt; the only permitted email pattern is a fictional .example address and the only permitted links are inert in-page anchors.
- No looping or infinite animation exists anywhere in the build; the single recorded transition runs once per hover or focus and comes to rest.
- No essay, project, tag, or description exists beyond the lists written here, and the counts are fixed: ten current essays, ten earlier writings, twenty-two experiment cards, eight work items, eleven "Read the note" labels.

## Build

Build a single self-contained page with no external assets, no web fonts, no audio, and no network requests. Use only the seven measured hex values from the palette section, plus named colour words and opacity mixes of those seven for every other tone; use no rgb, rgba, hsl, or hsla notation, and no hex value beyond the seven measured ones. Use a generic high-contrast display stack at a very large size for the name heading, a plain sans-serif stack for body text, headings, and essay rows, a handwritten-style stack, small and tilted, for the greeting, and an even-spaced code-style stack for tag lines and panel labels. Lay the page out in the exact order specified: round tilted corner badge, greeting and giant name heading, introduction paragraph, the ten current essay rows, the ten earlier writing rows, the twenty-two experiment cards in a grid, the eight work items with the sixth text-only, and the single closing earlier-version line. Every preview panel is a labelled placeholder box with a short descriptive label. Implement the motion table faithfully: the badge rests rotated six degrees anticlockwise and tips to twelve degrees anticlockwise on hover or focus over 150 ms with cubic-bezier(0.4, 0, 0.2, 1) and no delay, returning when hover or focus leaves, staying fully opaque throughout. Build no scroll reveal, no page fade, no spinner, and no other timing. Nothing loops, nothing auto-plays, no form submits anything, and every link is inert. Honour reduced-motion preferences by keeping the badge at its resting tilt with no tip. Keep all copy, names, orderings, and counts exactly as written in this prompt.

## Verify

Check the finished page against this list before calling it done. The page order matches the specification exactly — corner badge, greeting and name heading, introduction, ten current essay rows, ten earlier writing rows, twenty-two experiment cards, eight work items, closing earlier-version line — with no extra section added and none missing. The current-essay list contains exactly ten titles and the earlier-writing list exactly ten, in the order given, all inert, with no dates or summaries. The experiment grid contains exactly twenty-two cards in order, each with a labelled still placeholder panel, its tag line, and its description, the seventh card carrying no description sentence, and exactly four "Read the note" labels among them. The work section contains exactly eight items in order, seven with panels and "Read the note" labels and the sixth text-only, for eleven labels in total across the page. Only the seven measured hex values appear anywhere in the code, with all other tones as named colour words or opacity mixes, and no rgb, rgba, hsl, or hsla notation appears at all. Motion matches the table — the badge alone tips from six to twelve degrees anticlockwise over 150 ms with cubic-bezier(0.4, 0, 0.2, 1) on hover or focus — with no scroll fade, looping animation, spinner, or invented hover transformation. At a phone width around 390 pixels the page stacks cleanly with no horizontal overflow, the badge stays in the top-right corner, and the same timing applies; under reduced motion the badge rests at its tilt and everything is settled and readable. No banner, popup, or consent prompt appears at any point, no form exists, and every link is inert.
