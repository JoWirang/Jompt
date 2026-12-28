---
title: Brineveil — Solar Desalination for a Thirsty Planet
sourceUrl: https://www.wacomet.com/
siteType: Business & Services
author: agot
tags: desalination, solar water, scroll storytelling, sticky animation, climate technology
---

# Brineveil — Solar Desalination for a Thirsty Planet

## Role
You are a front-end developer building a single-page marketing site for Brineveil, a fictional climate-technology company that purifies saltwater with a solar-powered solvent-extraction process and sells the resulting regenerative water to cities, farms and factories. Every company, person, place, figure and quotation on the page is invented. Photographs, planet imagery and process animations are labelled placeholder boxes with exact pixel sizes; never hotlink media and never embed a real video file.

## Goal
Produce one very long scrolling page, roughly 19300px tall at a 1920px by 1000px viewport, that alternates full-height colour fields — black, royal blue, gold, white and ice — while a fixed header swaps between its light and dark variants as each field passes beneath it. The page opens on black with a wireframe globe beside a planet placeholder and an oversized statement headline, then walks through a seven-step purification process with a sticky animation stage and a rolling step counter, a survey of saltwater sources, three kinds of regenerative water project, a neutrality pledge, a five-step ordering explanation and a contact block with a form. The tone is calm, scientific and quietly monumental: huge type, almost no decoration, colour used as chapter breaks.

## Rules
- Use only the hex values, pixel sizes and millisecond timings written here.
- No real company, person, place or product name appears anywhere; Brineveil and every name below are invented.
- Media are labelled placeholder boxes with exact pixel size and a centred caption; the hero planet and the process animation are placeholders too, marked as muted looping motion, never a real embed.
- Amounts and statistics are written in words or plain numerals with no currency symbol and no currency code.
- Email addresses use the reserved example domain and never end a sentence, for example write to hello@brineveil.example for partnership requests.
- No telephone numbers anywhere.
- Motion follows section 8A exactly, including the rendered 300 ms counter roll.
- Respect prefers-reduced-motion on every row fallback in section 8A; the source stylesheet carries no reduced-motion blocks, so the fallbacks here are the build requirement, not an optional extra.
- The contact form validates locally, shows the success or error line in place, and sends nothing anywhere.

# Replica Specification

## §1 Palette and type
- Black field and footer: #000000. Body text on light fields: #000000 for headings, #333333 for small print.
- Ice white, used for text on dark fields and for the pale chapter background: #E2E8ED. Pure white for cards and form fields: #FFFFFF.
- Royal blue chapter field: #005FFF, with a softer companion blue #4081FF reserved for one blurred backdrop panel.
- Gold chapter field: #FFE142. Acid green accent, used sparingly for highlights: #AEEB00.
- Teal action accent for the outlined pill button and small filled labels: #1BA897. Link hover blue: #2383C5. Secondary blue for small links: #2F92B0.
- Dim grey for captions and rules: #4E5357. Hairline grey: #DDDDDD. Mid grey for disabled states: #CCCCCC and #999999.
- Typeface: a geometric grotesque in the Aeonik manner for all headings and navigation, weight 400 only; a humanist sans in the Rambla manner for longer paragraphs; system Arial, Helvetica Neue, Helvetica, sans-serif as the fallback stack for body text at 14px with 20px line height.
- Hero headline: 80px, weight 400, line height 80px, colour #E2E8ED, right padding 25 percent so the lines break early. At widths above 1920px the same headline grows to 90px.
- Section headline: 56px, weight 400, line height 56px. On narrow screens it steps down through 40px.
- Navigation link: 20px, line height 150 percent, padding 24px vertical and 12px horizontal. Menu link in the overlay variant: 24px, line height 120 percent, horizontal padding 40px.
- Pill button label: 24px, line height 100 percent, padding 15px by 25px, border 2px solid #1BA897, radius 40px. A smaller variant uses 16px.
- Small link: 17px, line height 1. Step label and counter numerals: 24px inside a 24px tall clipped window.

## §2 Header and theme swapping
- The header is fixed, full width, transparent, with 20px side padding. Left: a small circular knot mark, 28px square, followed by the wordmark Brineveil at 20px. Right: three links in a row — Lab with an outward arrow glyph, Contact, and Dashboard — each 20px in #E2E8ED over dark fields.
- Two header variants exist, light-on-dark and dark-on-light, stacked in the same fixed slot. Only one is displayed at a time. A scroll observer watches every chapter block; when a block crosses the viewport thresholds at 10, 20, 30, 40, 50, 60, 70, 80 and 90 percent visibility, the body class is set to that block theme name and the matching header variant is shown. The black chapter is special: it only claims the dark theme once more than 90 percent of it is visible, otherwise the light variant stays.
- The swap is an instant display toggle with no fade; do not animate it. The observer only runs above 480px viewport width; below that the light variant is permanent and the menu collapses.
- On mobile the menu becomes a full-height black panel, 100dvh tall, with 120px top padding and links at 40px, stacked left-aligned. A burger control sits top right. Opening and closing the panel is a plain toggle in the reference build; keep it instant or under 200 ms if you add easing, and note the choice in a code comment.

## §3 Hero — the planet statement
- The hero is a black field, minimum 100vh, with the header floating above it. Centred in the upper two thirds sit two globes side by side, each roughly 500px square at desktop: left, a wireframe sphere drawn with thin #E2E8ED meridian and parallel lines on black; right, a labelled placeholder box captioned as a muted looping planet film, 500px by 500px, showing a blue-green planet against black space.
- Below the globes, left-aligned at 20px from the edge, the headline reads, in invented copy: We live on the only known world with wide liquid oceans on its surface, and every mind we know grew from that water. Set at 80px over three lines, colour #E2E8ED, width about 1880px at a 1920px viewport, height about 240px.
- The hero copy block sits low in the viewport, its top edge near 730px in a 1000px tall window, so the globes own the first screen and the sentence anchors the fold.
- No scroll cue, no button and no badge in the hero. The restraint is the design.

## §4 The promise and the seven-step process
- The next chapter is ice #E2E8ED. A 56px headline, width about 768px, reads: We will have all the water a growing civilisation needs once saltwater is cheap to purify. Beneath it, a short paragraph in the humanist sans: Every kind of intelligence, human or machine, runs on affordable fresh water, and the oceans are already full of it.
- A small teal label reading How we do it introduces the process theatre. The theatre pairs a sticky animation stage, 100vh tall, pinned to the top of the viewport, with a column of seven step cards scrolling past it. The stage holds a labelled placeholder, 900px by 700px, captioned as the looping process animation; on wide screens above 1920px the animation pauses outside its chapter and resumes inside it, driven by two sentinel observers described in section 8A.
- Above the cards, a clipped counter window 24px tall shows the current step label — Step 1, Step 2, Step 3, Step 3.1, Step 4, Step 4.1, Step 4.2 — as a vertical strip seven rows tall that rolls to the active row. A second strip rolls the matching step title in sync. Both strips are 700 percent tall flex columns translated by a shared custom property.
- The seven invented steps, each a 56px title over a paragraph of at most three lines:
  1. Start — We begin with saltwater on one side and a reusable solvent on the other, kept apart until the reactor.
  2. Mixing reactor — The two streams meet in a mixing tank, and water molecules migrate from the salty side into the solvent.
  3. Solvent and brine separator — The solvent refuses to mix with water, so it floats free of the concentrated brine on its own.
  3.1. A second pass — The brine returns for one more extraction round so almost nothing usable is thrown away.
  4. Solvent and water separator — A liquid-liquid separator draws off the solvent-water mixture and sunlight warms it.
  4.1. Release — The warmth shifts the solvent appetite, and pure water lets go and is collected.
  4.2. Polish and recycle — The water is filtered once more before use, and the solvent loops back to the start of the process.
- Each step card is at least 70vh tall so exactly one step owns the counter at a time. When a card passes 70 percent visibility, the counter strips roll to its row over 300 ms with ease-out, as measured in section 8A.

## §5 Saltwater is everywhere
- A royal blue chapter, #005FFF, minimum 100vh, carries a 56px headline: The oceans are vast, but saltwater is all around us. Four source cards follow in a two-by-two grid at desktop, each card a 24px title over a paragraph, separated by hairlines in rgba white at 40 percent.
- The four invented sources: Oceans and brackish groundwater; Agricultural discharge; Industrial streams; Municipal wastewater. Each paragraph runs three to four lines and ends with a plain figure written in words, for example three times more accessible brackish water than surface supply in one dry region.
- A companion pale chapter repeats the headline pattern with the line: The ocean is vast, but regenerative water is everywhere, and swaps the first card for Saline groundwater. Keep both chapters; the echo is deliberate in the reference layout.
- Between the source chapters sits a tall blue runway, 750vh in the reference build, where the sticky stage and scrolling cards play out. Reproduce the effect with a sticky stage inside a tall section rather than literal empty height, but keep the scroll duration long and unhurried.

## §6 The process, named; three kinds of project
- A white chapter introduces the method by name at 56px: Introducing solvent-extraction desalination, powered by sunlight. Beneath it a three-line equation stack in 24px, each line ending with a right arrow glyph: Saltwater in, arrow; Reverse osmosis leaves brine behind, arrow; Our solvent process leaves three kinds of water, arrow. The stack reads as a quiet manifesto against the older technology.
- The next headline, 56px, width about 940px: Three kinds of regenerative water project. Three columns follow — Potable, Agricultural and environmental, Industrial — each with a 24px title, a paragraph and a small filled teal label. Potable copy stresses drinking quality from clean sources; agricultural copy accepts farm discharge and storm runoff; industrial copy ranges from recycled brine for heavy industry to ultrapure water for manufacturing.
- A black chapter then carries the pledge at 56px in #E2E8ED: Reaching one hundred percent water neutrality. A supporting line reads: Sustainable water for companies and cities. One paragraph explains that any organisation can replace its fresh-water consumption with regenerative water from a project built where it is needed. A single outlined pill button, border 2px solid #1BA897, radius 40px, label Begin your water journey, fills with #1BA897 on hover over 400 ms.

## §7 How ordering works, contact and footer
- Still on black, a 56px headline How it works spans the full 1880px content width. Five numbered rows follow, each row a large numeral, a 24px title and one line of explanation, divided by hairlines: Request a water type and amount; We match you to a nearby project; A digital water contract is generated; Monitor production and delivery; Retire water credits to offset your use. A shorter five-line summary list repeats the same journey in compressed form for narrow screens.
- The contact chapter stays black. Headline Contact us at 56px, one paragraph inviting partnership, investment and career enquiries, and the address written as hello@brineveil.example inside a sentence so it never ends the line. A form follows with name, email and message fields on white, radius 8px, and a teal-outlined submit pill. On submit, validate locally: success swaps the form for the line Thank you for writing; we will reply shortly, plus a Submit another button that resets the form and restores it; failure shows a plain error line under the fields. Nothing is sent anywhere.
- The footer is black, about 50vh, with the knot mark, the line Copyright 2025 Brineveil Water Company in invented form, and a small Made by credit line. Keep the footer mostly empty; the reference page ends in darkness and space.

## §8A Motion Table
Source labels: CDP rendered means the event was recorded from the live page in a headless browser at 1920 by 1000 with staged scrolling; CSS measured means the value was read from the served stylesheet or an inline style block; JS literal means the value was read from served script. Rendered values win over declared ones where they differ. Artefacts excluded from the genuine count: a lightbox spinner, slider dots and other component-library defaults that never appear on this page. Genuine rendered events recorded: 15, all of them the counter roll in row 1. Every row states trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|-----------|----------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | A step card passes 70 percent visibility while scrolling the process theatre | Counter strip and title strip, transform translateY | Current row offset → row offset from the set 14.2857, 0, -14.2857, -28.5714, -42.8571, -57.1429, -71.4286, -85.7143 percent | 300 ms, delay 0 ms, stagger 0 ms; both strips move together | ease-out | IntersectionObserver with thresholds 0.1 to 0.9 in 0.1 steps, root margin 0px; fires on scroll in both directions | Plain CSS transition plus IntersectionObserver; free alternative is the same, no library needed | Jump straight to the active row with no roll | CDP rendered, 15 events: 10 on the counter strip, 5 on the title strip, each 300 ms ease-out; matches the inline style block declaration |
| 2 | Chapter block crosses visibility thresholds | Body theme class; header variant display | Light header shown → dark header shown, or the reverse | 0 ms instant toggle, delay 0 ms | none | IntersectionObserver thresholds 0.1 to 0.9; black chapter needs ratio above 0.9; disabled at or below 480px width | Vanilla script; free alternative is the same | No change needed, already instant | JS literal |
| 3 | Process theatre enters or leaves the viewport, width above 768px | Sticky animation stage, position and height | Sticky, height 100vh → fixed inset 0, height 95vh, and back on exit | 0 ms class toggle, delay 0 ms | none | IntersectionObserver threshold 0 on the theatre trigger | Vanilla script; free alternative is position sticky alone | Keep the stage sticky and never fix it | JS literal and CSS measured |
| 4 | Scroll position inside the desalination chapter, width above 1920px only | Process animation playback state | Paused → playing while the start sentinel is visible and the stop sentinel is not; paused otherwise | Continuous; stop sentinel root margin 0px 0px -90 percent 0px, threshold 0.01; start sentinel threshold 0.01 | n/a | Scroll listener plus two IntersectionObservers | A vector animation player in the reference build; free alternative is a CSS-animated SVG diagram or a muted looping placeholder | Show a static final frame with a caption | JS literal |
| 5 | Pointer hovers a menu link | Menu link colour | #FFFFFF → #2383C5 | 400 ms, delay 0 ms | ease, the CSS default, since no easing is declared | None | Plain CSS; free alternative is the same | Instant colour change | CSS measured |
| 6 | Pointer hovers the pill button | Pill button background colour | Transparent → #1BA897, border stays 2px solid #1BA897 | 400 ms, delay 0 ms, all properties | ease, the CSS default | None | Plain CSS; free alternative is the same | Instant fill | CSS measured |
| 7 | Pointer hovers a small footer link | Link colour and underline | #E2E8ED with underline → #E2E8ED without underline | 200 ms, delay 0 ms | ease, the CSS default | None | Plain CSS; free alternative is the same | Instant | CSS measured |
| 8 | The four-step slider container is transformed by script | Slider track and its scroll container, transform | Previous offset → next offset | 200 ms, delay 0 ms | ease, the CSS default | The section is 400vh tall with a sticky 100vh inner container, padding 100px top and 20px sides | Plain CSS transition; free alternative is scroll-snap | No sliding; stack the panels | CSS measured; the transform itself was not observed rendered, so treat the trigger as declared, not verified |
| 9 | Page load | Hero globes and headline | Fully visible from first paint; no entrance animation is declared or was rendered | 0 ms | none | None | None | No change | CDP rendered absence plus CSS measured absence |
| 10 | Continuous ambient motion | Wireframe globe and planet placeholder | Static in the reference capture; the planet is a muted looping film in the original and a labelled placeholder here | Loop length not measured; do not invent one | n/a | None | Placeholder box; free alternative is a slowly rotating SVG wireframe at 60000 ms per revolution, clearly an addition | Static placeholder | Declared in markup; not counted as a genuine rendered event |

Notes on honesty: the reference stylesheet declares only nine transition rules and one keyframe animation, and that keyframe is a component-library spinner excluded above. The page motion character comes from scroll choreography — sticky stages, theme swapping and the counter roll — not from CSS animation. Do not add fade-up reveals, parallax or marquee loops; their absence is part of the replica. The vector process animation internals were not captured frame by frame; the placeholder plus the play and pause gating in row 4 is the faithful reproduction.

## Responsive
- Breakpoints in the reference stylesheet: max-width 991px, 767px and 479px, plus min-width 1280px and 1920px enhancements. Honour the same ladder.
- At 390px by 844px the hero headline renders at 40px, the page is about 14161px tall, and there is no horizontal overflow. The globes stack vertically, planet placeholder first, wireframe second, each full width minus 40px.
- Section headlines step from 56px to 40px; the three project columns and the two-by-two source grid collapse to a single column; the five ordering rows keep numeral and title on one line with the explanation beneath.
- The sticky process stage becomes a normal block above the step cards on narrow screens, the counter window stays pinned under the header, and the fixed-stage toggle in row 3 is disabled at or below 768px.
- The header theme observer is disabled at or below 480px; the mobile menu panel is black, 100dvh, links 40px.
- Pill buttons keep 15px by 25px padding and 40px radius at every width; the smaller 16px variant is used in the footer.

## What does not exist
- No pricing table, no currency figure and no checkout anywhere on the page.
- No testimonials, logos wall, press quotes or awards strip.
- No newsletter signup separate from the contact form; the form is the only input on the page.
- No cookie banner, consent dialog, chat widget or popup in the captured page; do not add one.
- No dark-mode toggle; the theme swap is scroll-driven only and cannot be operated by the visitor.
- No search, no language switcher, no breadcrumb and no pagination; it is one page with anchor links only.
- No entrance animations, scroll reveals, parallax layers or marquees, as recorded in row 9 of the motion table.
- No real video, photograph or vector animation file; every moving or photographic element is a labelled placeholder.

## Build
- Single static page: semantic HTML, one stylesheet, one small script. No framework is required; the reference build used a site-builder runtime, but vanilla CSS plus IntersectionObserver reproduces every behaviour in section 8A.
- Define the palette as custom properties on the root: black, royal blue #005FFF, ice #E2E8ED, gold #FFE142, teal #1BA897, dim grey #4E5357. The counter offsets live in two custom properties on the body, initial value 15 percent, updated by the step observer.
- Structure: fixed header with two variants; hero; promise; process theatre with sticky stage, counter window and seven step cards; source chapters; method and project columns; neutrality pledge; ordering rows; contact form; footer.
- The step observer uses thresholds from 0.1 to 0.9 and acts only above a 0.7 intersection ratio, writing the matching percentage from the row set in section 8A into both custom properties.
- Placeholder boxes carry a 1px dashed outline in #4E5357, a centred caption naming the missing medium and its pixel size, and the exact dimensions stated in each section.
- Keep total script under 300 lines. Guard every observer behind a width check exactly as specified, and re-check on resize.

## Verify
- Load at 1920 by 1000: hero headline 80px in #E2E8ED on black, globes side by side, header light variant visible, no entrance motion.
- Scroll the process theatre: the counter rolls in 300 ms ease-out at each step, both strips in sync, and reverses cleanly when scrolling up.
- Cross each chapter boundary: the header variant swaps instantly, and the black chapter only claims the dark header once it fills more than 90 percent of the viewport.
- Hover the pill button and a menu link: 400 ms fill to #1BA897 and 400 ms colour change to #2383C5 respectively.
- Resize to 390 by 844: headline 40px, no horizontal overflow, single-column grids, black full-height menu panel, theme observer off.
- Enable prefers-reduced-motion: counter jumps without rolling, hovers are instant, the process stage never fixes, placeholders are static.
- Submit the form empty, then complete: error line first, success line and reset button second, nothing leaves the browser.
- Search the finished file for any real company or place name, any currency symbol, any telephone pattern and any email address outside the reserved example domain; all four searches must return nothing.
