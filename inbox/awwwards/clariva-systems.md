---
title: Clariva Systems
sourceUrl: https://labrina.framer.website/
siteType: Tech & SaaS
author: tole
tags: ai-consulting, automation, gradient-accent, dark-panels, word-reveal
---

# Clariva Systems

## Role

You are a front-end developer building the website of Clariva Systems, a fictional AI consulting and automation studio. The site has two views. The homepage is the primary build: a slim top navigation, a centred hero with a small pill label, a very large headline, a purple-to-pink gradient bar strip, and two pill buttons; a quiet trust line over a row of plain placeholder logo bars; a two-column statement section; a services section built from nine tab chips over a dark panel; a dark navy rounded results panel carrying three large figures; a numbered four-step process row; a case-studies row of plain placeholder cards with a "Next" control; a dark call-to-action panel; and a dark footer. The second view is an about page, reached from the navigation: a large intro statement, a short paragraph, three service chips, a numbered list of four principles, a "why teams choose us" section with three statistics, a consultation call to action, and the same footer. No real photography is loaded anywhere: every image or logo area is a labelled placeholder box or bar in a flat tone, and no video or audio element exists.

## Goal

The site should feel bright, calm, and quietly confident, like a tidy operations room rather than a loud sales pitch. A white ground carries almost everything, black type does the talking, and colour arrives in controlled ribbons: a purple-to-pink gradient strip in the hero, gradient words inside otherwise black headlines, and deep navy panels that punctuate the scroll like dark rooms off a white corridor. The hero headline is large, bold, and centred, and its words arrive one after another, each fading in while rising a short distance, so the sentence assembles itself in front of the visitor. The same word-by-word reveal returns on section headings as they scroll into view, while supporting paragraphs simply fade. Everything else is restrained: pill buttons in soft grey, rounded dark panels with generous padding, small uppercase eyebrow labels, and figures set large enough to read across a room. The overall impression is of systems that work quietly in the background, presented by a page that itself moves quietly and then rests.

## Rules

- Use only the fictional studio name, figures, principles, and copy in this prompt. Invent no further clients, prices, dates, people, or contact details.
- Keep the palette to the measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- Headline words reveal one by one: each word fades from near-transparent to full opacity while rising 16 pixels into place, over 600 ms with a spring-like easing, staggered by short delays. Supporting paragraphs fade in over 800 ms. Nothing else on the page drifts, loops, or parallaxes.
- The results figures and the about-page statistics rest at their final values. No count-up is built, because its timing was not recorded.
- The services chips are static: the first chip is shown active, and clicking or hovering any chip changes nothing, because no tab switching was recorded.
- The case-studies "Next" control is inert: clicking it produces no slide change, because no slide change was recorded.
- Navigation items other than "About", the call buttons, the "All work" link, and the footer links are inert and navigate nowhere. The only working movement is opening the about view from "About" and returning via the brand mark.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

A small family of measured colours was recorded for this site, running from deep navy through blue and purple to pink, coral, and orange:

- `#1f2147` — deep navy, the ground of the results panel and the darkest panels, carrying white text.
- `#4242d6` — saturated blue, used for small accents, active states, and the cool end of gradient details.
- `#8e94ff` — pale periwinkle blue, the soft companion to the saturated blue in gradient bars and quiet highlights.
- `#9044f1` — vivid purple, the starting colour of the purple-to-pink gradient strip and of gradient headline words.
- `#fa7fd8` — bright pink, the finishing colour of that gradient, so bars and highlighted words travel from purple into pink.
- `#fa5b49` — coral red, a warm accent used sparingly for small highlights against the cool family.
- `#f08651` — soft orange, the warmest note in the palette, reserved for the smallest warm details.

Everything else is a colour word, never a further hex value. The page ground is white. Primary text on that ground is black, and secondary text is a mid grey. Dark panels are the measured navy or plain black with white text and generously rounded corners. Pale panels are a lavender-grey, barely tinted. Buttons are soft grey pills with black text, and the active services chip stands out against its dark panel in a light tone while the inactive chips stay quiet. Placeholder logo bars and case-study cards are flat tones described in words — pale lavender-grey, soft stone, muted lilac, and warm grey — with their labels centred at partial opacity. The one true gradient on the page runs from the measured purple to the measured pink; it appears as a horizontal bar strip in the hero and inside selected headline words, and nowhere else. There are no other gradients and no photographic imagery.

Type works in two voices. The display voice is a large, bold, clean sans-serif with tight letter spacing, used for the hero headline, section headings, the big result figures, and the about-page statement. The working voice is a smaller plain sans-serif for body copy, chip labels, button labels, captions, and footer text. Eyebrow labels and section labels are small, uppercase, and widely tracked, set in mid grey or in the blue accent. Navigation labels are small and plain. Headlines are centred in the hero and left-aligned or centred in later sections as described below, always with generous white space around them. Corners are rounded on panels, cards, chips, and buttons — pills are fully rounded — and shadows, where they exist at all, are soft and shallow.

## Header

A slim header sits at the top of both views on the white ground. On the left is the brand name "Clariva" in bold black lettering. In the centre are four navigation items in a row: "Services", "Work", "About", and "Pricing". On the right is a single grey pill button reading "Book an intro call". The header is plain: no search field, no language switcher, no secondary row. "About" is the one working navigation item, switching to the about view; the brand name switches back to the homepage view. "Services", "Work", "Pricing", and "Book an intro call" are inert: clicking them does nothing and navigates nowhere.

Hovering a navigation item is the one recorded header effect: the link's hover state transitions over 450 ms with a spring-like easing, while an inner layer of the link fades over 300 ms with the easing cubic-bezier(0.25, 1, 0.5, 1). The link itself does not move, scale, or change opacity; the change is a surface change within the label, settling smoothly rather than snapping, and it reverses when the pointer leaves. On wide screens the header does not shrink, stick, or change shape on scroll; it scrolls away with the page like ordinary content. On narrow screens the centre links give way to a compact arrangement, as described under Responsive.

## Hero

The homepage opens on white with a centred composition. At the top sits a small pill label reading "AI Advisory", set in small plain lettering inside a soft grey or pale lavender pill. Beneath it, the headline is set large, bold, and black, centred across most of the width in tight lines: "Clear space for better work with calmer AI systems." Selected words of the headline carry the purple-to-pink gradient while the rest stay black, so the colour reads as emphasis rather than decoration. A horizontal gradient bar strip, running from purple into pink, sits in the hero as a ribbon of colour beneath or behind the headline block. Two pill buttons follow: "Book an intro call" and "See how we help", both soft grey pills with black text, both inert.

The headline does not appear all at once. Its words arrive one after another: each word starts near-transparent and 16 pixels below its resting place, then fades to full opacity while rising into position over 600 ms with a spring-like easing that settles with a slight overshoot, the words staggered by short delays so the sentence builds left to right, line by line. A second, slower word group elsewhere on the page uses the same rise-and-fade over 700 ms. The hero container itself settles in over 900 ms with the easing cubic-bezier(0.22, 1, 0.36, 1), starting a short distance above its resting place and fully transparent, easing down into position; a following hero block arrives after a 900 ms delay, rising 24 pixels while fading in over 700 ms. Once the words have landed, the hero rests completely still: no loop, no drift, no parallax. Under reduced motion, the headline and hero blocks render immediately in their final visible state.

## Trust line and logo row

Beneath the hero, still on white, two quiet lines introduce the logo row: "Trusted by teams who expect more" and "Trusted by 180+ growing teams", set in small plain lettering, the second line quieter than the first. Below them runs a row of plain placeholder logo bars — flat, pale, evenly spaced bars with no names, no lettering, and no invented client identities, for example labelled only by their tone, such as "Logo bar: pale lavender-grey". The bars rest statically in a single row on wide screens and wrap on narrow ones. Nothing in this section is a link or a button, and hovering a bar changes nothing. The restraint is deliberate: the section claims trust in words and shows only quiet shapes, leaving the figures further down the page to do the persuading.

## The only partner statement

The next section is a two-column statement on white. On one side, a large bold heading reads: "The only AI partner your business needs." On the other side, a short paragraph in plain body text reads: "We turn tangled AI ideas into simple systems, freeing your team to focus on the work that matters most." The heading's words reveal one by one as the section scrolls into view, each fading in while rising 16 pixels over 600 ms with the same spring-like easing and short stagger as the hero. The paragraph fades in as a whole over 800 ms with the easing cubic-bezier(0.2, 0, 0.2, 1), after a short delay. There is no image, icon, button, or list in this section; the two blocks of type face each other across white space, and once they have arrived they rest. Nothing here is clickable.

## What we do

The services section opens with the heading "What we do" in large bold black type. Below it, nine service chips sit over a dark panel, arranged as tab-like pills in reading order:

- "AI Roadmapping"
- "Workflow Automation"
- "Custom Agents"
- "Systems Integration"
- "Tailored Models"
- "Data Insight"
- "Process Optimisation"
- "Model Tuning"
- "Prompt Design"

The first chip, "AI Roadmapping", is shown in its active state, standing out in a light tone against the dark panel; the other eight rest quiet. The chips stand alone: no description text, icon, image, or detail panel accompanies any of them, and the panel beneath them carries no further copy. The chips are static and inert. Clicking a chip does not switch the active state, hovering changes nothing, and no content swaps beneath them, because no tab switching was recorded. The heading words reveal with the usual staggered rise-and-fade as the section enters view; the dark panel itself fades in over 800 ms with the easing cubic-bezier(0.2, 0, 0.2, 1). Once settled, the whole section rests.

## Results panel

The results section is a dark navy rounded panel, deep navy ground with white text and generous padding, set into the white page like a dark room. It opens with the heading "Results that speak for themselves" in large bold white type. Beneath it, three results stand in a row, each a very large bold figure with a small plain label:

- "36% lift in qualified leads"
- "190h saved every month"
- "27% average cost reduction"

The figures rest at these final values from the moment the panel appears. No count-up from zero is built, because that timing was not recorded; the numbers simply stand there, large and plain, doing their persuading without theatre. The heading words reveal with the staggered rise-and-fade, adapted to white on navy, and the panel fades in over 800 ms as it enters view. No chart, graph, logo, or supporting paragraph accompanies the figures, and nothing in the panel is clickable.

## How we work

Below the results, back on white, the heading "How we work" introduces a numbered process row of four steps, each step a small number paired with a short name in plain bold lettering:

- "01 Assess"
- "02 Design"
- "03 Deploy"
- "04 Expand"

The steps stand in a single row on wide screens, evenly spaced, with the numbers set small in the blue accent or quiet grey and the names larger in black. No step descriptions, icons, or expandable detail accompany them; the four names and their numbers are the entire section. The heading reveals word by word as usual, and the step names rest at full strength once the section arrives — nothing highlights as the visitor scrolls, hovering a step changes nothing, and clicking does nothing. The echo of the numbered principles on the about page is intentional: the same numbered grammar, used here for the journey from first assessment to expansion.

## Our work

The work section opens with the small uppercase section label "Case studies", followed by the heading "Our work" in large bold black type and a short subheading in plain body text: "See how we have helped teams automate, scale, and grow with intelligent AI systems." A text link reading "All work" sits with the heading block; it is inert and navigates nowhere. Below, a horizontal row of plain placeholder case-study cards stretches across the width, each card a flat-toned panel with its label centred at partial opacity, for example "Case panel: operations dashboard in violet and white", "Case panel: support inbox in pale lilac", and "Case panel: reporting view in warm grey". The cards carry no client names, no project titles, no dates, and no descriptions. A "Next" control sits with the row, rendered as a plain pill or arrow button.

The row is static. Clicking "Next" produces no slide change, because no slide change was recorded; the cards do not slide, fade, zoom, or tilt on scroll, hover, or click, and clicking a card opens nothing. The heading words reveal with the staggered rise-and-fade and the subheading fades in over 800 ms; after that the section rests, a quiet shelf of labelled panels waiting for stories that this page does not tell.

## Call to action

The homepage closes its argument with a dark call-to-action panel, rounded corners, deep navy or black ground, white text, and generous padding. Centred inside it, a large bold heading reads: "Let's build something that works while you sleep." Beneath the heading sits a single pill button reading "Get a free estimate", light against the dark ground. The button is inert: clicking it does nothing and opens no form, because no destination was recorded. The heading words reveal with the staggered rise-and-fade in white as the panel enters view, and the panel itself fades in over 800 ms. Nothing else lives in the panel — no form fields, no email capture, no secondary link — so the invitation stands alone in the dark before the footer.

## Footer

The footer is a dark panel closing both views. It carries the brand name "Clariva" in bold white lettering, the four navigation labels "Services", "Work", "About", and "Pricing" in small plain white or pale lettering, the email address "hello@clariva.example" in small lettering, and the copyright line "© 2026 Clariva Systems. All rights reserved." Every footer label is inert and navigates nowhere, except that "About" may switch to the about view exactly as it does in the header, and the brand name returns to the homepage view. Hovering a footer label produces the same smooth surface transition as the header links, over 450 ms with the spring-like easing and the 300 ms inner fade, with no movement. There is no newsletter field, no address block, no map, no social row, and no back-to-top control. The page ends the way its darkest panels began, on deep navy, with small plain type.

## About intro and chips

Opening "About" replaces the homepage with the about view, keeping the same header, the same white ground, and the same footer. The view opens with a large bold statement in the display voice: "The partner behind the systems that quietly run your business." Beneath it, a short plain paragraph sets the tone: "We are the team behind the AI systems that quietly keep modern companies running — and the reason they keep getting faster." Three service chips follow as quiet pills in a row: "AI Roadmapping", "Workflow Automation", and "Custom Agents". The chips are static and inert, exactly as on the homepage; no chip is singled out with a description, and clicking or hovering changes nothing. The statement's words reveal one by one with the staggered 600 ms rise-and-fade, and the paragraph fades in over 800 ms. Nothing in this opening is clickable beyond the header and footer.

## The principles we work by

Below the intro, the heading "The principles we work by" introduces a numbered list of four principles, each on its own line with a small number in the blue accent and the principle in large plain bold lettering, generously spaced:

- "01 Outcomes over promises"
- "02 Systems, not slogans"
- "03 Evidence before opinion"
- "04 Progress in weeks, not quarters"

The principles carry no body copy, icons, or expandable detail; the list is exactly four lines and nothing more. Nothing here highlights as the visitor scrolls: all four principles rest at full strength, hovering a line changes nothing, and clicking does nothing. The heading reveals word by word as it enters view; the lines themselves rest settled once the section arrives. The list reads as a short creed, placed between the intro and the statistics so the visitor meets the studio's values before its numbers.

## Why teams choose Clariva

The next section opens with the heading "Why teams choose Clariva" in large bold black type. Beneath it, three statistics stand in a row, each a large bold figure with a small plain label:

- "93% client retention"
- "140+ projects shipped"
- "16 industry verticals"

The figures rest at these final values from the moment the section appears. No count-up is built, because its timing was not recorded. No chart, testimonial, logo, or supporting paragraph accompanies the figures, and nothing here is clickable. The heading words reveal with the staggered rise-and-fade, and the statistics rest settled. Where the homepage results panel makes its case in a dark room, this section makes the same case in daylight: three numbers, plainly set, on white.

## About call to action

The about view closes with a call to action in the same spirit as the homepage panel: a dark rounded panel carrying the heading "Get a free consultation" in large bold white type and a single light pill button with the same words, "Get a free consultation". The button is inert and opens no form. The heading reveals word by word in white as the panel enters view, and the panel fades in over 800 ms. Below it sits the same dark footer as the homepage, with the brand name, the four navigation labels, the example email address, and the copyright line. The brand name in the header returns the visitor to the homepage view, instantly, with no page transition of any kind.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 425 started animations and the mobile capture at 390 by 844 recorded 200, on pages roughly 11,219 and 12,730 pixels tall respectively, with no errors and no infinitely looping animation in either capture. The headline finding overturns the older reading, in which the hero fade was unmeasured and every timing was unrecorded: the headline and section headings reveal word by word, each word fading in while rising 16 pixels, over 600 ms with a spring-like easing and staggered delays, with a slower 700 ms group for a second set of words. Supporting paragraphs fade over 800 ms, hero blocks settle over 900 ms and 700 ms, and dark panels fade over 800 ms. Navigation hover is a real measured effect on desktop: a 450 ms spring-like surface transition with a 300 ms inner fade, started hundreds of times across the hover pass, while the link itself neither moves nor changes opacity. On mobile, a paired-layer crossfade of 350 ms started repeatedly; its element identity was not recorded, so it is listed here but not assigned to a named component. One 10,000 ms linear placeholder was canceled immediately in both captures and is not built. No count-up, carousel slide, chip tab switch, marquee drift, or parallax started in either rendered capture, so none of those is built with an invented timing; the elements concerned rest in their final state.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Heading word reveal | Load and scroll | Hero headline and section heading words | Each word fades from near-transparent to full opacity while rising 16 pixels into place, staggered word by word | 600 ms | 150–750 ms, staggered | spring-like linear easing with slight overshoot | not recorded |
| Slower word reveal | Load and scroll | A second group of heading words | Same fade and 16-pixel rise, at the slower pace | 700 ms | 200–600 ms, staggered | spring-like linear easing with slight overshoot | not recorded |
| Paragraph fade | Scroll | Supporting paragraphs and subheadings | Fades from near-transparent to full opacity with no movement | 800 ms | 200–350 ms | cubic-bezier(0.2, 0, 0.2, 1) | not recorded |
| Hero container settle | Load | First hero block | Fades in while settling down 16 pixels into its resting place | 900 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | not recorded |
| Delayed hero block rise | Load | Following hero block | Fades in while rising 24 pixels into place, after the first block | 700 ms | 900 ms | linear, baked into stepped keyframes | 71 stepped keyframes |
| Dark panel fade | Scroll | Services panel, results panel, call-to-action panels | Fades from near-transparent to full opacity with no movement | 800 ms | 0 ms | cubic-bezier(0.2, 0, 0.2, 1) | not recorded |
| Navigation link hover | Hover | Header and footer navigation links | Surface change within the label; the link itself does not move, scale, or change opacity | 450 ms | 0 ms | spring-like linear easing with slight overshoot | not recorded |
| Navigation inner-layer fade | Hover | Inner layer of navigation links | Fades as the hover state arrives and reverses as it leaves | 300 ms | 0 ms | cubic-bezier(0.25, 1, 0.5, 1) | not recorded |
| Small variant transition | Hover and scroll | Small variant panels on desktop | Brief surface transition between variant states; sampled opacity and transform unchanged | 400 ms | 0 ms | spring-like linear easing | not recorded |
| Paired-layer crossfade, narrow screens | Scroll and hover | Paired layers on narrow screens; element identity not recorded | Two layers crossfade in opposite directions with a slight vertical settle; not assigned to a named component in this build | 350 ms | 0 ms | spring-like linear easing with slight overshoot | not recorded |
| Results and statistics count-up | Scroll | Results figures and about statistics | Observed in the older reading counting up from zero; no timing was recorded and nothing started in the rendered captures, so the figures rest at their final values | not recorded | not recorded | not recorded | not recorded |
| Services chip tab switch | Click | Services chips | No tab switching was recorded; the first chip rests active and the chips are inert | not recorded | not recorded | not recorded | not recorded |
| Case-studies slide change | Click | "Next" control and case-study cards | No visible slide change was recorded; the row rests static and the control is inert | not recorded | not recorded | not recorded | not recorded |
| Logo row drift | Load, continuous | Placeholder logo bars | No drift started in either rendered capture; the bars rest static | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, headline words, paragraphs, hero blocks, and panels render immediately in their final visible state, navigation hover changes apply instantly, and everything else already rests settled.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The build keeps a single-column flow that holds up at narrow widths: the header keeps the brand name and the call pill while the centre links collapse into a compact arrangement; the hero headline scales down while staying large, bold, and centred, its words still revealing one by one; the gradient strip and pill buttons stay centred beneath it; the placeholder logo bars wrap into rows; the two-column partner statement stacks heading above paragraph; the nine services chips wrap inside their dark panel with the first still active; the three results figures stack inside the navy panel; the four process steps wrap into two rows of two or a single column, keeping their numbers; the case-study cards stack in reading order with the "Next" control still present and still inert; and the call-to-action panels and footer stack their contents centrally. On the about view, the statement, chips, principles, and three statistics stack in order. The one verified narrow-screen behaviour beyond layout is motion: the word reveals, paragraph fades, and hero settles run at the same recorded timings at 390 wide as at desktop width, and the paired-layer 350 ms crossfade appears only in the narrow capture. Nothing is hidden on narrow screens, and no content exists at one size that is absent at the other.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all imagery is still labelled placeholder panels and bars.
- No blank first paint and no loading screen beyond the recorded word reveals; every section settles into its final visible state and rests.
- No count-up on the results figures or about statistics; they rest at their final values.
- No services tab switching; the first chip rests active and every chip is inert.
- No case-studies sliding; the "Next" control is inert and the cards rest static.
- No logo marquee drift, no parallax, and no infinitely looping animation anywhere.
- No navigation behind "Services", "Work", "Pricing", the call buttons, "All work", or the footer labels; they are inert.
- No service descriptions, step descriptions, case-study names or descriptions, client logo names, testimonials, team list, or pricing table anywhere.
- No form, checkout, sign-up, newsletter field, map, or contact page anywhere.
- No further hex colours beyond the measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the about view, switching between them when "About" or the brand name is activated, instantly, with no page transition. Use the seven measured hex values exactly as given and colour words for everything else. Set headlines, figures, and section headings in a large bold clean sans-serif with tight spacing, body copy and labels in a smaller plain sans-serif, and eyebrow labels small, uppercase, and widely tracked. Render every image or logo area as a labelled placeholder box or bar in a flat tone with its label centred at partial opacity. Implement only the recorded motion: heading words fading in while rising 16 pixels over 600 ms with a spring-like easing and staggered delays, the slower word group over 700 ms, paragraphs fading over 800 ms with cubic-bezier(0.2, 0, 0.2, 1), the first hero block settling over 900 ms with cubic-bezier(0.22, 1, 0.36, 1), the delayed hero block rising 24 pixels over 700 ms after a 900 ms delay, dark panels fading over 800 ms, and navigation hover transitioning over 450 ms with its 300 ms inner fade at cubic-bezier(0.25, 1, 0.5, 1). Keep every other element settled in its final state — figures at their final values, first services chip active, case-study row static, logo bars still — and honour reduced motion by rendering everything immediately in its final visible state.

## Verify

Check that the header carries the brand name, "Services", "Work", "About", "Pricing", and one "Book an intro call" pill; that the hero shows the "AI Advisory" pill, the large centred headline with its gradient words and purple-to-pink strip, and the two pill buttons, with the headline words arriving one by one over 600 ms; that the trust lines and placeholder logo bars follow; that the two-column partner statement, the nine services chips over their dark panel with "AI Roadmapping" active and inert, the navy results panel with its three figures resting at their final values, the four numbered process steps, the static case-studies row with its inert "Next" control, the dark call-to-action panel, and the dark footer with the example email address close the homepage in order; and that hovering a navigation link transitions smoothly over 450 ms without the link moving. On the about view, check the intro statement and paragraph, the three chips, the four principles, the three statistics resting at their final values, the consultation panel, and the shared footer, with the brand name returning home. At a narrow width, check that everything stacks in reading order, the word reveals still run, and nothing is hidden. Confirm no banner, video, audio, extra hex colour, count-up, tab switching, carousel sliding, marquee drift, or invented copy appears anywhere.
