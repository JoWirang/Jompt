---
title: Hearthmetric — How the Aldermere Home Changed
sourceUrl: https://timbrik.com/t/average-house-size-by-year/
siteType: Editorial
author: tole
tags: data-story, scrollytelling, housing, charts, 3d
---

# Hearthmetric — How the Aldermere Home Changed

## Role

You are a front-end developer and data-visualisation designer building a single long-form editorial page for Hearthmetric, a fictional software studio that makes planning tools for residential builders. The page is a scroll-driven data story: as the reader scrolls, a sticky three-dimensional scene rebuilds the typical newly built home of each era, while short narrative cards pass over it. Below the story sit a year-picker comparison tool, a set of findings, six reusable charts, a press kit, a data download, a methodology section, and a short question-and-answer block. Build it as one self-contained page with a fixed top navigation and a dark footer.

## Goal

Recreate the structure, pacing, and interaction model of a housing data story covering five decades of new homes in the fictional republic of Aldermere, from 1971 to 2024. The reader should understand, without reading every paragraph, how floor area, lot size, storeys, garages, foundations, heating, cooling, and price changed over time. Every number shown in the scene must also appear in plain text, in the charts, or in the downloadable table, so the story works with the scene disabled, on a slow connection, or with a screen reader. All copy, figures, names, and prices in this specification are invented placeholders; keep the same shape and relative magnitudes, but do not present them as real statistics.

## Rules

- One page only. No routing, no accounts, no checkout, no search.
- The scene is decorative in the accessibility sense: mark the canvas hidden from assistive technology and carry every value in text.
- Never block reading behind the scene. If the three-dimensional layer fails to load, hide the stage, the heads-up panel, and the timeline, and present the narrative cards as a normal centred column.
- Respect reduced-motion preferences: remove card, canvas, and digit-reel transitions entirely under that setting.
- All links and contact addresses use the `.example` suffix, for example `hello@hearthmetric.example` and `https://hearthmetric.example/tools`. Never link to a real service.
- Media are labelled placeholder boxes with descriptive captions, not hot-linked photographs. The one exception is the scene itself, which you build from simple geometry.
- Do not add a consent banner, a newsletter modal, a chat widget, a paywall, or an entry gate. None of these belong on the page.
- Keep the visual language quiet and editorial: white ground, near-black ink, one brick-red accent, hairline borders, generous line height. No gradients as decoration, no drop shadows except the soft lift under floating cards and the region switcher.
- Numbers use tabular figures everywhere they align in columns or change in place.

## Replica Specification

## §1 Palette and type

Use exactly these measured colours and no others:

- Page ground and card surface: `#ffffff`
- Ink for headings, the year readout, and the footer ground: `#111827`
- Body text: `#1f2937`
- Muted captions, notes, and footer text: `#6b7280`
- Hairline borders and table rules: `#e5e7eb`
- Scene backdrop wash behind the sticky stage: `#eef1f4`
- Brick-red accent for the active timeline, primary buttons, list markers, link hover, and the comparison outline in the scene: `#c8493c`

Type is a neutral system sans stack with a humanist feel — the kind that ships with the operating system — set at a 1.5 base line height. Headings are extra-bold with tight letter spacing (about −0.025em on the main headline, −0.02em on section headings) and balanced wrapping; paragraphs use pretty wrapping. The main headline scales fluidly between roughly 1.85rem and 2.6rem at a line height near 1.08. Section headings scale between about 1.5rem and 1.9rem. Card headings sit near 1.35rem, body copy near 1rem to 1.04rem with a 1.62–1.72 line height, and small print between 0.72rem and 0.88rem. The year readout in the heads-up panel is very large, around 4.1rem, extra-bold, with tabular figures. Code and embed snippets use a monospace stack at about 12px. Corner radii are modest: 14px on floating cards, chart cards, and the heads-up panel; 8px on buttons and text areas; 10px on citation and press-image boxes; 6px on tooltips and chart images; fully round pills on the region switcher and its buttons; small 2px–4px radii on timeline ticks and focus outlines.

## Fixed navigation

A fixed bar, 4rem tall, spans the top with a translucent white background, a backdrop blur of about 12px, and a hairline bottom border. On the left sits a wordmark placeholder box about 2rem tall. In the centre-right, on wider screens, are four text links — Features, Pricing, Tools, About — in soft grey that turn brick-red on hover, followed by a solid brick-red pill-ish button labelled "Get started" with an 8px radius and a soft shadow that deepens on hover. When the page scrolls, the bar gains a subtle shadow. Below the medium breakpoint the links and button disappear and a single menu button appears on the right; tapping it opens a plain white drop-down panel under the bar listing the same links stacked full-width, with the primary button repeated at the bottom. The story stage begins below this bar and sticks beneath it, so the bar never overlaps the scene.

## Sticky scene stage

The story opens on a full-viewport stage washed in the pale backdrop colour, pinned sticky under the navigation for the whole narrative sequence. A full-bleed canvas fills the stage and fades in once the scene is ready. In the scene, a single schematic house sits on its lot, drawn to scale from the era's median floor area and lot size: the two-storey portion widens as the share of multi-storey homes grows, the garage widens with the average number of parking spaces, the roof and walls take the era's most common exterior material colour, the foundation type is visible at the base, and an outdoor cooling unit appears once most homes have central cooling. Around the lot stands a small neighbourhood of miniature houses, one for every ten thousand homes completed that year, so boom years look crowded and crash years look sparse; their wall colours follow the era's material shares. A thin brick-red outline of a reference-era house can be overlaid for comparison in the later chapters. Cars, trees, tiny people, and time-of-day lighting are decoration only and carry no data. The scene is scrubbed by scroll position rather than played on a timer: scrolling forward morphs the house toward the next era, scrolling back reverses it, and stopping mid-scroll holds an in-between state. A screen-reader-only paragraph at the top of the story summarises what the scene shows and states that all figures also appear in the text, charts, and download.

## Region switcher

Floating at the top-left of the stage is a white pill switcher with a hairline border and a soft shadow, holding five buttons: the whole country plus four fictional regions — North Vale, Midfield, Southmere, and Westreach — each with a two-letter abbreviation shown on narrow screens. The pressed button fills with ink and white text; unpressed buttons are transparent with grey text that darkens and gains a pale hover wash. Pressing a region re-targets the scene, the heads-up statistics, and the comparison tool to that region, and a small white note card appears beneath the switcher explaining any regional caveat for the current era; when there is no caveat the note is absent entirely. The switcher stays usable while narrative cards pass, and each button is a real toggle with a pressed state and a visible focus ring in the accent colour.

## Heads-up statistics panel

Floating at the top-right of the stage is a translucent white panel, about 18.5rem wide, with a 14px radius and a hairline border. Its top row pairs the current year — rendered as four digit reels, each digit rolling vertically inside a one-line-high window when the year changes — with the active region name in small bold brick-red text aligned right. Beneath, a definition list of nine statistics in two columns per row: median floor area, median lot, share with two or more storeys, share with central cooling, share with parking for two or more cars, most common foundation, most common wall material, median price in present-day credits, and homes completed. Labels are grey and left-aligned; values are bold ink, right-aligned, and never wrap. A footnote separated by a hairline explains that each miniature house around the lot stands for ten thousand completions. One line in the panel, the comparison-outline note, fades in and out as the reference outline appears and disappears. The panel ignores pointer events so it never blocks scrolling or the switcher.

## Timeline scrubber

Across the bottom of the stage, inset from both edges, runs a timeline: a 2px pale track, a brick-red fill that grows with story progress, and a round accent dot with a soft halo marking the current position. Eight chapter buttons sit on the track at the positions of the eight narrative eras, each a small white circle with a grey ring that grows slightly on hover and turns accent-ringed when its chapter is active. Year labels alternate above and below the track in small semibold tabular figures on translucent white chips; the active chapter's label turns bold brick-red. Clicking a chapter button scrolls the page to that chapter. The track and dot themselves ignore pointer events; only the chapter buttons are interactive, each with an accessible name such as "Go to 1986".

## Narrative cards

Nine full-height steps scroll over the pinned stage, each at least one viewport tall, with a white card anchored left, at most 28rem wide, 14px radius, near-opaque white, hairline border, soft deep shadow, and about 1.6rem of padding. Inactive cards rest at quarter opacity, shifted down 14px; the active card is fully opaque in place. Only the card itself receives pointer events, so the rest of each step lets scroll and stage controls through.

The first card is the hero: the headline "How the Aldermere home changed since 1971", a lead paragraph giving the present-day average and median floor area and the 1971 median, a byline with a fictional author name and an update date, and a scroll hint with a small downward arrow icon reading "Scroll to move through the years". A small brick-red square key in the text explains the comparison outline where it is mentioned.

The remaining eight cards are era chapters, each with a year-led heading and two short paragraphs mixing the era's figures with one human detail: 1971, one storey and a coin flip on cooling; 1980, the smallest homes of the era after a mortgage-rate shock; 1987, the second floor wins for the first time; 2005, the boom year with record completions and shrinking lots; 2010, the crash, when completions collapse yet houses keep growing; 2014, peak house, the largest median on record; 2021, the most expensive new homes on record after inflation adjustment; and 2024, smaller again, mostly on slab foundations, heated by electricity, with the 1971 house outlined in red for scale. Keep each chapter's numbers consistent with the heads-up panel and the charts.

## Year-picker comparison tool

After the story, a centred reading column at most 41rem wide opens with the heading "When was your house built?" and a short invitation to pick a year. A labelled range slider spans 1971 to 2024 in one-year steps, starting at 1989, with the accent colour on the track thumb and a large bold tabular year readout at its right. Moving the slider updates the scene's comparison outline, a sentence summarising how that year's typical home differs from the present day in floor area and lot size, and a three-column table — feature, chosen year, present day — covering the same nine statistics as the heads-up panel, with hairline row rules, grey feature names, and bold right-aligned values. A text button under the table copies a link to the chosen year, and an expandable details element hides the full table behind a "See the numbers" summary on narrow screens. The slider has a clear focus ring and a proper label.

## Key findings

A section headed "Key findings" lists eight findings as a bulleted list with brick-red markers and bold lead-ins: the median home grew by roughly three-fifths to its peak then shrank back; lots got smaller while houses got bigger, so land per unit of floor area nearly halved; the basement is disappearing while slab foundations dominate; electric heating overtook gas; central cooling went from a coin flip to near-universal; the crash did not shrink the house; prices outran size after inflation; and regions build very differently, with basement share, heating fuel, and lot size varying widely. Each finding is one or two sentences with its figures inline.

## Charts

A wider section, up to about 72rem, headed "The charts", explains that hovering or tapping a chart reads the value for any year and that the charts may be reused with credit. Six chart cards sit in a two-column grid on wide screens and one column below about 900px. Each card is white with a hairline border, 14px radius, and about 1.25rem padding, holding a bold title, a grey subtitle with units and year range, a plot area with a 640-by-380 aspect ratio, and a caption naming the fictional source. The six charts are: median and average floor area as two lines; median lot size as one line; homes completed per year as bars; foundation shares as stacked lines; electric versus gas heating shares as two lines; and median price in present-day credits against nominal price as two lines. Plots are vector graphics with a hover tooltip — a small ink-coloured rounded box with white tabular text showing the year and value — that follows the pointer and fades in and out. Under each chart, an expandable "Embed this chart" disclosure reveals two labelled text areas, one holding an interactive embed snippet and one an image-link snippet, each with a brick-red copy button; the snippets point at `https://hearthmetric.example` addresses and include a credit line. If scripting is unavailable, each plot area instead shows a labelled placeholder image box with descriptive alternative text.

## Press kit and data download

A "Press kit" section offers four render placeholder boxes in a responsive grid — the 1971 home, the present-day home with the 1971 outline, the crowded boom-year neighbourhood, and the sparse crash-year neighbourhood — each captioned with what it shows and a download link noting the pixel width. Below, "Download the data" describes the full table: one row per year, thirty-three measures covering floor area, completions, storeys, cooling, garages, bedrooms, bathrooms, foundation, walls, heating, lot, and price, with blanks where a figure was not reported. Two brick-red download buttons offer the national table and the regional table, each with a plain-text note of row count and approximate file size. A citation box on a pale ground with a hairline border gives the licence terms and a ready-to-copy credit line naming Hearthmetric, the page title, its `.example` address, and the fictional statistics office as the data source.

## Methodology, sources, and questions

"How we built this" explains in plain paragraphs that figures come from a fictional monthly survey of new construction; which measures describe completed homes and which describe sold homes; that floor area excludes garages; that lot and price series start later than the rest; how prices were converted to present-day credits with a consumer price index; how storey and garage categories changed over the decades; and how the scene is a schematic built from the numbers, with floor area and lot to scale, the two-storey section and garage width following shares, early lots borrowed from the first reported year, and decoration carrying no data. It closes by noting survey estimates carry a margin of error. A sources list names three fictional publications. "Questions people ask" answers five questions in short paragraphs: the average and median size today and why the median is the better guide; when homes were biggest; why they are shrinking; the average lot size; and how many bedrooms a typical new home has. A closing line credits the page to Hearthmetric and describes the studio in one sentence, above a hairline rule.

## Footer

A dark ink footer with grey text: a four-column grid on wide screens holding a wordmark placeholder and one-line description with three round social icon buttons, then link columns headed Product, Free tools, Resources, and Company, each a stacked list of grey links turning white on hover. The free-tools column lists this story among other fictional calculators. A contact row with an accent icon offers `hello@hearthmetric.example` in bold white. The bottom bar centres a copyright line for Hearthmetric. Social buttons are 2.5rem circles on a slightly lighter dark ground that fill brick-red on hover.

## §8A Motion Table

Rendered capture evidence covers the desktop viewport only; the mobile pass did not complete, so mobile motion values below come from the measured stylesheet where stated and are otherwise not recorded. No consent, loader, spinner, or skeleton artifacts were counted; none were observed. Durations are milliseconds.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Scene ready on load | Stage canvas | Opacity 0 to 1 fade-in | 900 | ease | Rendered |
| Chapter becomes active or inactive on scroll | Narrative card | Opacity 0.25 to 1 and rise from 14px offset to rest | 550 | ease | Rendered |
| Year changes while scrolling | Each digit reel in the year readout | Vertical roll to the new digit | 750 | cubic-bezier(0.2, 0.8, 0.2, 1) | Rendered |
| Hover | Navigation and footer links | Colour change to accent or white | 200 | ease | Rendered |
| Scroll | Navigation bar | Shadow fades in | 200 | ease | Rendered |
| Hover | Primary and copy buttons | Background darkens | 200 | ease | Stylesheet |
| Hover or press | Region switcher buttons | Background and text colour change | 200 | ease | Stylesheet |
| Hover | Timeline chapter dot | Ring colour change and scale to 1.25 | 200 | ease | Stylesheet |
| Pointer moves over chart | Chart tooltip | Opacity fade in and out | 150 | ease | Stylesheet |
| Comparison outline appears or disappears | Outline note in heads-up panel | Opacity fade | 300 | ease | Stylesheet |
| Scroll through story | House, lot, neighbourhood, timeline fill and dot | Continuous morph scrubbed by scroll position, smoothed per frame | not recorded | not recorded | Observed behaviour; no fixed duration exists |
| Slider input | Comparison sentence, table, outline | Values update in place | not recorded | not recorded | Observed behaviour |
| Menu button tap (narrow screens) | Mobile menu panel | Shows and hides | not recorded | not recorded | Stylesheet state change only |
| Reduced-motion preference | Cards, canvas, digit reels | Transitions removed entirely | 0 | none | Stylesheet |

There are no looping keyframe animations, no marquee, no parallax layers beyond the pinned stage, and no entrance animation on the findings, charts, or footer sections; they are simply present when scrolled to.

## Responsive

Two breakpoints carry the layout. At about 900px the chart grid drops from two columns to one. At about 760px the story recomposes for narrow screens: narrative steps align their cards to the bottom of the viewport with small side padding, cards span the full width with slightly smaller type (headline near 1.6rem, chapter headings near 1.15rem, body near 0.93rem), the heads-up panel stretches across the top as a horizontal strip with the year near 1.75rem and only the first three statistics shown in a three-column row, the footnote disappears, the region switcher moves below the panel and stretches full width with abbreviated labels, the region note drops beneath it, and timeline year labels hide except for the active chapter and the first. The navigation collapses to the menu button below about 768px, and the footer grid steps from four columns to two to one. The reading column keeps its measure with side padding at all widths. Desktop rendering was captured and verified; the mobile viewport capture did not complete, so the narrow-screen behaviour above is specified from the measured stylesheet rather than from a rendered mobile pass, and exact mobile scene framing is not verified.

## What does not exist

No account system, sign-in, or personalisation. No search. No comments. No newsletter form, pop-up, or consent banner. No video or audio. No map. No product pricing table on this page, despite the navigation link. No second page is specified here; navigation and footer links are placeholders. No dark mode. No language switcher. No share buttons beyond the copy-link and embed-copy actions. No loading spinner or skeleton screen; the canvas simply fades in when ready, and the text is readable before it does.

## Build

Build a single page with semantic landmarks: header navigation, main containing the story section, the reading column, the chart grid, and the closing sections, then the footer. Implement the scene with a lightweight three-dimensional renderer or, if that is unavailable, layered two-dimensional shapes that still morph floor area, lot, storeys, garage, foundation, and neighbourhood density with scroll; the data mapping matters more than the rendering technique. Drive the active chapter, year readout, heads-up statistics, timeline fill, and scene state from one scroll-progress value so they can never disagree. Keep an invented dataset of one row per year with the nine headline statistics per region, shaped to match the narrative: growth to a mid-2010s peak, a completion crash around 2010, shrinking lots, rising slab and electric shares, and cooling approaching universality. Charts are inline vector plots generated from the same dataset, with pointer and touch tooltips and keyboard-focusable plot areas. Copy buttons write to the clipboard and confirm in place. Everything must work with the scene disabled: hide the stage, panel, and timeline, centre the cards, and keep all figures in text.

## Verify

Check that scrolling the full story cycles all nine cards, the year reels roll to each chapter year, the heads-up statistics change with the year and region, and the timeline fill and active chapter dot track progress. Click each timeline chapter and confirm the page lands on that chapter. Switch every region and confirm the panel, note, and comparison table follow. Move the year slider end to end and confirm the sentence, table, and outline update and the copy-link button works. Hover or tap each chart and confirm the tooltip shows the right year and value; open every embed disclosure and copy both snippets. Resize through the 900px, 768px, and 760px breakpoints and confirm the chart grid, navigation, heads-up strip, switcher, and bottom-anchored cards recompose without overlap. Enable reduced motion and confirm card, canvas, and reel transitions vanish. Disable the scene layer and confirm the page reads as a complete article with every figure present in text. Tab through the page and confirm visible focus rings on the switcher, chapter buttons, slider, disclosures, and copy buttons, and that the canvas is hidden from assistive technology.
