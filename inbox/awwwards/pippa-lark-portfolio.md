---
title: Pippa Lark Portfolio
sourceUrl: https://meeko-template.framer.website/
siteType: Portfolio
author: tole
tags: pastel-portfolio, pill-navigation, stacked-cards, skill-bars, testimonial-slideshow
---

# Pippa Lark Portfolio

## Role

You are a front-end developer building a cheerful personal portfolio site for Pippa Lark, a fictional product designer in the invented coastal town of Bramblewick. The site has two views: a long single-column home page and a contact view reached from the navigation. The home page runs, in order, through a floating pill navigation bar, a hero with a friendly greeting and three tilted fanning cards, a selected-work section whose large project cards stack over one another while scrolling, three pastel service cards, a testimonial slideshow inside one large white card, an about section with a four-figure statistics row, skill progress bars, a process section with a sticky heading beside stacking pastel cards, three blog cards, a closing call to action, and a footer. The contact view carries a large question heading, contact details, a simple form, and a five-question FAQ accordion. Build exactly that shape and nothing beyond it: no pricing table, no shop, no newsletter block, no chat widget, and no extra pages.

## Goal

One self-contained site that feels like a sunny desk covered in pastel index cards. The ground is pale lavender from top to bottom; cards and the navigation are white; text is black; and the only saturated moments are soft pastel fills — mint, pale blue, pink, pale yellow, and pale lime — used one card at a time so the page reads as a sequence of gentle colour events rather than a rainbow. Buttons are black pills with white labels. Corners are generously rounded everywhere: the navigation is a full pill, cards have large soft radii, and nothing on the page is sharp-cornered except placeholder image panels, which still keep a modest radius. Motion is exact where rendered capture measured it: hero text spans rise and fade in a staggered spring entrance, the testimonial slides crossfade on a measured two-second cadence, and the skill bars grow by a measured width transition. Where a timing was not recorded — the stacking cards, the cursor label, the counters, the accordion — the element either rests in its final readable state or changes state plainly with no invented duration. Load nothing external, embed no real photography, and play no audio.

## Rules

- Use only the fictional designer name, project titles, client names, figures, and copy written in this prompt. No real brand, company, person, or place name appears anywhere on the page.
- Keep colour to the six measured hex values in the palette section, plus white cards, black text, and black pill buttons described in words. Do not introduce further hex values anywhere, including shadows, gradients, borders, and placeholder fills; mix the measured colours at partial opacity when a tonal step is needed.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the work-card stacking, the process-card stacking, the cursor-following label, the statistic counters, or the FAQ accordion.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero settled at once, hold the testimonial slideshow on its first slide with controls to move between slides, show the skill bars at their final widths, and let the stacking sections read as a plain vertical list.
- All links point to in-page anchors, to the contact view, or to addresses ending in .example. The contact address is hello@pippa-lark.example.
- Any panel that stands in for imagery carries a short label naming what belongs there, for example "Placeholder: project screenshot, pastel dashboard on a white card".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The contact form is presentational: submitting it shows a plain thank-you line in place and sends nothing anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Lavender #d8d8ff: the page ground behind every section on both views, and the soft tint behind the hero greeting. It is the colour the whole site floats on; keep it flat and even, with no gradient.
- Mint #c8f0e8: one pastel card fill, used for a service card and one process card, and the fill of the first skill bar.
- Pale blue #d1e8fd: one pastel card fill, used for a service card and one process card, and a skill-bar fill.
- Pink #f9afbc: one pastel card fill, used for a service card and one process card, and a skill-bar fill. It is the warmest note on the page; use it sparingly so it stays an event.
- Pale yellow #fede8d: one pastel card fill, used for a blog card header area and one process card, and a skill-bar fill.
- Pale lime #dbf2a5: one pastel card fill, used for a blog card header area and the availability pill in the closing section, and a skill-bar fill.

Everything else is described in words, because no further values were measured: cards and the navigation pill are white; primary text is black; secondary text is a soft dark grey; buttons are solid black pills with white labels; hairline dividers, where a section needs one, are black at low opacity; and the cursor-following label over the work cards is a small black pill with white uppercase text. Do not convert any of those word descriptions into invented hex values in a comment or a token name; pick restrained values in code that honour the words and keep the six measured hex values as the only literal hex in the stylesheet.

Typography is specified by character only, never by name. One rounded, friendly plain sans-serif voice carries the whole site. Headings are bold, large, and tightly leaded, with the hero greeting set biggest of all and section headings a clear step down. Body copy is the same family at a comfortable reading size in regular weight. Small labels — the availability line, card eyebrows, statistic captions — are uppercase or small-caps in feel, with calm letter-spacing. A second, handwritten-feeling script voice appears only for tiny annotations, such as a small note beside the hero greeting reading "that's me!" with a hand-drawn-feeling arrow; use it at most twice on the home page and never for body copy. There is no serif and no monospace anywhere. Buttons use the plain voice in a medium weight, sentence case, centred in their black pills.

## Floating pill navigation

A white rounded pill floats centred near the top of the viewport, detached from every edge, carrying a soft shadow so it reads as hovering over the lavender ground. Inside it, left to right: the wordmark "Pippa Lark" in bold, then the links "Home", "Home II", "Home III", "Work I", "Work II", "Blog", and "Contact" in the plain voice, then a small row of three plain social icons with accessible labels, and finally a black pill button labelled "Start a Project". The bar stays fixed while the page scrolls beneath it. "Home" returns to the top of the home view and "Contact" switches to the contact view; "Home II", "Home III", "Work I", "Work II", and "Blog" are presentational variants with no destination in this build, so they render as quiet links that do not navigate. Hovering "Home" and "Contact" produced no visible change in observation, and no hover timing was recorded for the bar, so the links keep their resting appearance under the pointer beyond a plain underline or none at all; do not invent a pill-fill hover animation. On narrow screens the pill keeps the wordmark and a menu button, and the links open as a stacked white panel beneath the bar; the exact mobile menu behaviour was not pinned down in capture, so keep it simple, tappable, and fully readable with scripting disabled.

## Hero

The hero occupies the first viewport on the lavender ground. Centred near the top, below the floating navigation, sits the greeting in the bold voice at the largest size on the page: "Hello! I'm Pippa, a product designer." Beneath it, centred, the subheading in regular weight: "Crafting intuitive digital experiences that balance beauty and functionality." A tiny script annotation beside the greeting reads "that's me!". The greeting and subheading assemble on load in the staggered entrance measured in rendered capture: text spans fade in while rising a short distance — sampled from near-transparent and ten pixels low to fully opaque in place — over twelve hundred milliseconds each, with a spring easing that slightly overshoots before settling, stepped by delays of one hundred, four hundred, five hundred, and six hundred milliseconds across the group on desktop. A second, quicker pair of span moves joins the entrance at five hundred milliseconds with delays of three hundred and four hundred milliseconds on a smooth symmetric curve. Apply that choreography to the greeting lines and subheading as one family; the exact element-by-element mapping of each delay was not pinned down, so keep the family resemblance and the measured numbers rather than claiming a precise assignment. The page must never sit blank waiting for this entrance: content is present and readable from the first frame, and the entrance is a refinement, not a gate.

Below the greeting, three white cards fan out from the bottom of the hero, tilted like playing cards held in one hand: the left card leans one way, the centre card stands nearly straight and slightly higher, and the right card leans the other way, each overlapping its neighbour. The cards are labelled "My Portfolio", "About Me", and "Contact Me", each with a small pastel panel — mint, pink, and pale blue respectively — labelled as a placeholder for a portrait or project image, and the centre card carries the line "Let's work together to bring your ideas and vision to life." The fan was observed rising from below the fold as the page loaded and scrolled, but no duration for the cards themselves was recorded, so build the fan in its final tilted arrangement and let it rest there; do not invent a rise-in timing. The cards are links in spirit — portfolio, about, and contact anchors — and remain fully legible as static cards.

## Selected work

The section opens with the heading "Selected Work" in the bold voice, left-aligned within the page column. Below it, four large white rounded cards stack vertically, each nearly the width of the column, each holding text on the left and a project screenshot panel on the right. As the visitor scrolls, each new card slides up and over the previous one, which stays pinned beneath it, so the section reads as a deck being dealt one card at a time; a small offset at the top of each pinned card keeps a sliver of the earlier cards visible, like the edges of a stacked deck. The four projects, in order, are:

- "Glasshouse Weather" — a calm forecast app for gardeners, with a pale blue placeholder panel labelled "Placeholder: weather app screens, pale blue charts on white".
- "Paper Boat Banking" — a friendly savings app for first-time savers, with a mint placeholder panel labelled "Placeholder: banking app screens, mint balance cards".
- "Night Market Radio" — a late-night listening app with a pink placeholder panel labelled "Placeholder: radio app screens, pink player controls".
- "Slow Train Atlas" — a scenic rail journey planner with a pale yellow placeholder panel labelled "Placeholder: journey planner map, pale yellow route lines".

Each card carries its title in the bold voice, one short sentence of description in the plain voice, and a small row of tag labels such as "Product Design", "Mobile App", and the year. While the pointer moves over a work card, a small black pill labelled "VIEW MORE · VIEW MORE" in white uppercase text follows the cursor, trailing it smoothly across the card and disappearing when the pointer leaves the section. The stacking and the cursor label were both observed, but no duration was recorded for either — the stacking is scroll-driven, so tie each card's position directly to scroll with sticky positioning and no timed transition, and let the label track the pointer directly with no invented easing duration. On touch devices there is no cursor label, and the cards stack in the same scroll-driven way or read as a plain list.

## Services

The heading "Services" opens the section, followed by three pastel cards in a row on desktop: pale blue, pink, and pale yellow, each with large rounded corners and generous padding. The cards are "Web Design", "Mobile App Design", and "Branding", each with a bold title, two short sentences of plain copy describing the offer, and a small list of three deliverables. The copy stays warm and concrete: websites that load fast and read clearly, apps designed thumb-first, and identities that survive being printed on a tote bag. No entrance or hover timing was recorded for these cards, so they rest in place, fully visible, with no invented lift or tilt on hover. On narrow screens the three cards stack in a single column in the same order.

## Testimonials

The heading "Testimonials" opens the section, and beneath it one large white rounded card holds a slideshow of three short quotations, one visible at a time, crossfading automatically. The quotations, each with a fictional name and role, are:

- "The team was thrilled with the design — our sign-ups doubled in the first month." — Mara Ellison, Head of Product at Fernway.
- "Pippa took our idea and transformed it into something our customers actually love to open." — Tomas Reyes, Founder of Paper Boat.
- "Every review came back clearer than the last. Working together felt effortless." — June Hartley, Marketing Lead at Slow Train.

Rendered capture measured this slideshow precisely: three slides crossfade in opacity over eight hundred milliseconds each with a smooth spring easing, a new crossfade beginning roughly every two seconds, cycling endlessly through the three slides. Build exactly that cadence, with the outgoing slide fading to transparent as the incoming one fades in, and small dot indicators beneath the card showing which slide is showing. The dots may be clickable to jump to a slide; no timing was recorded for a manual jump, so reuse the same eight-hundred-millisecond crossfade. Under reduced-motion preferences the slideshow holds still on the first slide and the dots remain as plain controls. No arrows, no autoplay pause button, and no star ratings appear.

## About and statistics

The heading "About Me" opens the section, with the subheading "Designing with purpose, creating with passion." beneath it, then the paragraph: "Hey! I'm Pippa, a product designer passionate about crafting beautiful, functional, and user-centered digital experiences." A white rounded card or a pastel panel beside the text holds a placeholder labelled "Placeholder: portrait of the designer at a sunny desk". Below the paragraph, a row of four statistics stands across the column, each a large bold figure over a small caption: "6+ Years of Experience", "64+ Projects Completed", "38+ Happy Clients", and "12+ Awards Won". The figures were only ever seen at their final values and no count-up timing was recorded, so render them as final static values from the first frame; never animate them counting up. On narrow screens the four statistics wrap into two rows of two.

## Skills

The heading "My Skills" opens the section, followed by five progress-bar rows, each row a skill name on the left, a percentage on the right, and a rounded track beneath with a pastel fill: "UI/UX Design" at 92 percent with a mint fill, "Web Design" at 87 percent with a pale blue fill, "Branding" at 81 percent with a pink fill, "Motion Design" at 76 percent with a pale yellow fill, and "Prototyping" at 73 percent with a pale lime fill. Rendered capture measured the fill animation: when the section scrolls into view, the bars grow by a width transition of fifteen hundred milliseconds with an ease-out curve, all starting together. Six width transitions were recorded in capture although five skill rows are described here, so one further width-animated element exists somewhere on the page that was not pinned down; build the five described bars with the measured timing and do not invent a sixth bar. With scripting disabled or reduced motion requested, the bars rest at their final widths with the percentages visible.

## Process

The heading "My Process" sits in a left column with the subheading "High-quality work with real value considered." beneath it, and that left column sticks in place while the right column scrolls. The right column holds four pastel cards that stack over one another as the visitor scrolls, in the same deck-of-cards manner as the work section, each card numbered and titled:

- "01 — Shaping the Idea": a short paragraph about listening first, sketching second, and agreeing what success looks like before any screens are drawn. Mint fill.
- "02 — Sketching the Flow": wireframes and paper prototypes, tested on real people before anything is polished. Pale blue fill.
- "03 — Testing the Experience": clickable prototypes, five honest testers, and fixes made while they are still cheap. Pink fill.
- "04 — Polishing and Handoff": final screens, a tidy design system, and developer notes that answer questions before they are asked. Pale yellow fill.

No duration was recorded for the process stacking, so tie it directly to scroll with sticky positioning and no timed transition, exactly as in the work section. On narrow screens the heading column sits above the cards and does not stick, and the cards stack or list in order.

## Recent insights

The heading "Recent Insights" opens the section, followed by three blog cards in a row on desktop, each white with a pastel header panel — pale lime, pink, and pale blue — labelled as a placeholder for an article illustration. The three articles are "How to Design Products People Love", "Designing for the Future: Trends to Watch This Year", and "The Art of Minimalist Interface Design", each with a short two-sentence excerpt in the plain voice, a small date label, and a "Read more" link pointing to an in-page anchor. No hover or entrance timing was recorded for these cards, so they rest in place with no invented lift. On narrow screens they stack in a single column.

## Closing call to action and footer

The closing section centres the heading "Let's talk about your project." in the bold voice, with the line "Got a project in mind? Let's create something great. We can transform that idea into a real product." beneath it, then a black pill button labelled "Get in Touch" that switches to the contact view. Beneath the button, a pale lime pill carries the availability line "– I AM AVAILABLE – FOR FREELANCE" in small uppercase letters. The footer is a single quiet line centred at the foot of the lavender ground: "© Pippa Lark, Bramblewick. All projects shown are fictional." No footer columns, no social wall, and no back-to-top button appear. No timing was recorded for this section, so everything rests visible.

## Contact view

Choosing "Contact" in the navigation, or the "Get in Touch" button, switches to the contact view on the same lavender ground with the same floating pill navigation. The view opens with the large bold heading "How can I help you with your next project?" and the intro line "Whether you have a clear vision or just an idea, I'm here to help shape it into something meaningful." Below, a white rounded card headed "Let's get in touch" lists three contact details in the plain voice: "Address — 14 Bramblewick Lane, Bramblewick", "Phone — 00 (123) 456 78 90", and "E-mail — hello@pippa-lark.example". Beside or below it, a white rounded form card holds three labelled fields — "Name", "Email", and "Message" — with rounded inputs on the lavender-tinted ground, and a black pill button labelled "Send a Message". Submitting shows a plain thank-you line in place of the button and sends nothing; no submission behaviour or timing was recorded, so keep the change instant and honest.

Beneath the form, a frequently-asked-questions accordion lists five questions, each row a white rounded bar with the question in the plain voice and a small plus marker that turns to a minus when open:

- "Do you offer custom design solutions?" — "Yes. Every project starts from your goals, not from a template, so the result fits your product rather than the other way round."
- "What kind of clients do you usually work with?" — "Small teams and founders who care about craft, mostly in consumer apps, culture, and friendly finance."
- "How do you usually start a new project?" — "With a call and a short written brief, then sketches within the first week so we are reacting to something real."
- "How do we communicate during the project?" — "A shared board for progress, a weekly call, and same-day replies on weekdays."
- "Can you help define the scope if I'm unsure what I need?" — "Happily. A short discovery sprint turns a fuzzy idea into a scoped, priced plan."

Only one answer stands open at a time. No accordion timing was recorded, so answers open and close plainly with no invented duration. The footer line from the home view closes the contact view as well.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 197 animation events, of which 103 were starts, on a page roughly ten and a half thousand pixels tall, with no errors and no intro gate to click through. The mobile capture at 390 by 844 recorded 245 events, of which 127 were starts, on a page roughly thirteen thousand pixels tall, also with no errors. The headline findings replace the older static reading of this page: the hero text genuinely assembles in a staggered spring entrance, the testimonial slideshow crossfades on a measured cadence rather than sitting still, and the skill bars genuinely grow by a measured width transition. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero greeting and subheading text spans, desktop | Fade in while rising a short distance, sampled from near-transparent and ten pixels low to opaque in place; delays stepping 100 ms, 400 ms, 500 ms, 600 ms across the group | 1200 ms | Spring curve sampled as a long linear point list, slight overshoot past the final value before settling |
| Load | Hero greeting and subheading text spans, mobile | Same fade-and-rise; delays stepping 400 ms, 500 ms, 600 ms across the group | 1200 ms | Same spring curve with slight overshoot |
| Load | A quicker pair of hero text spans, both viewports | Shorter fade-and-rise joining the entrance; delays 300 ms and 400 ms | 500 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Ambient | Testimonial slideshow, three slides | Opacity crossfade, outgoing slide to transparent as the incoming slide appears; a new crossfade begins roughly every 2000 ms, cycling endlessly; 84 starts recorded on desktop, 98 on mobile | 800 ms | Smooth spring curve sampled as a long linear point list, no overshoot |
| Scroll into view | Skill-bar fills | Width grows from empty to the final percentage; six width transitions recorded although five skill rows are described, so one further width-animated element was not pinned down | 1500 ms | ease-out |
| Hover pass | One link element, mobile only | Twelve 500 ms starts recorded on a single anchor during the hover pass; sampled opacity and transform did not change, so the visible effect was not pinned down | 500 ms | Spring curve sampled as a long linear point list |
| Load / scroll | Three tilted hero cards | Fan of tilted cards rising from below the fold was observed; no card timing recorded, so build the fan in its final arrangement | not recorded | not recorded |
| Scroll | Selected-work cards | Each card slides over the previous pinned card; scroll-driven, no timed transition recorded | not recorded | not recorded |
| Pointer move | "VIEW MORE · VIEW MORE" cursor label | Black pill follows the cursor over work cards; no trailing duration recorded | not recorded | not recorded |
| Scroll | Process cards beside sticky heading | Cards stack over one another; scroll-driven, no timed transition recorded | not recorded | not recorded |
| Scroll into view | Statistic figures | Only final values ever seen; no count-up recorded, so render final values statically | not recorded | not recorded |
| Hover | "Home" and "Contact" navigation links | No visible change when hovered twice in observation | not recorded | not recorded |
| Click | FAQ accordion rows, contact view | Answers open and close; the contact view was not part of rendered capture, so no timing recorded | not recorded | not recorded |
| Load | Contact view heading | Heading present in page text; no entrance timing recorded | not recorded | not recorded |
| Any | Services, blog, and closing sections | No per-section scroll or hover animation pinned; content rests visible | not recorded | not recorded |

Measured stylesheet values stand behind the rendered ones as a cross-check: a shorthand duration of 250 ms and the easing cubic-bezier(0.44, 0, 0.56, 1) were found in the page's styles, consistent with the quicker hero span moves above, and no keyframe rules were measured in the stylesheet, which matches a page whose motion is driven by script rather than CSS keyframes. The 250 ms stylesheet value was not mapped to a specific element, so it is recorded here as a cross-check only and must not be assigned to the navigation, buttons, or cards as an invented hover timing.

## Responsive

Rendered capture gives two honest anchor points rather than a breakpoint list. On desktop at 1440 by 900 the home page is a single centred column roughly ten and a half thousand pixels tall, with the floating pill navigation centred, three service cards and three blog cards in rows, four statistics across, and the process heading sticking beside its stacking cards. On mobile at 390 by 844 the same page runs roughly thirteen thousand pixels tall — the same sections in the same order, stacked into one narrower column — and the hero entrance, testimonial crossfade cadence, and skill-bar width transition all measured the same durations as desktop, with the hero delays starting later. Build conservatively from there: below a comfortable tablet width, service and blog cards stack in one column, statistics wrap two by two, work cards put their screenshot panel above their text, the process heading stops sticking and sits above its cards, the hero fan of three cards shrinks and overlaps more tightly rather than widening the page, and the navigation pill collapses to wordmark plus menu button with links in a stacked panel. Keep every control comfortably tappable, never rely on hover to reveal content — the cursor label simply does not appear on touch — and do not present any breakpoint width as measured.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No pricing table, shop, booking calendar, or client-login area.
- No destinations for "Home II", "Home III", "Work I", "Work II", or "Blog"; those navigation items are presentational only.
- No count-up animation for the statistics; the figures render at their final values from the first frame.
- No timed transition on the work-card or process-card stacking; both are tied directly to scroll.
- No trailing-easing duration on the cursor label; it tracks the pointer directly and never appears on touch devices.
- No arrows or pause button on the testimonial slideshow; dot indicators only.
- No sixth skill bar, despite six recorded width transitions; the extra width-animated element was not pinned down and is not invented here.
- No form submission to any server; the contact form shows a thank-you line in place and sends nothing.
- No footer columns, social wall, or back-to-top button; one quiet footer line only.
- No dark mode; the lavender ground and white cards hold on both views at every width.

## Build

Build one self-contained page with two views — home and contact — switched by the navigation without a reload, using plain HTML, CSS, and a small amount of JavaScript, with no external assets, fonts, images, or libraries. Use only the six measured hex values from the palette section as literal colour values, plus white, black, and opacity mixes of the measured colours for tonal steps. Set type in a rounded, friendly plain sans-serif stack with a handwritten-feeling script stack reserved for the tiny hero annotation. Implement the hero entrance with the measured twelve-hundred-millisecond spring fade-and-rise and its stepped delays, plus the quicker five-hundred-millisecond pair on the measured curve; implement the testimonial crossfade at eight hundred milliseconds on a roughly two-second cadence; implement the skill bars as a fifteen-hundred-millisecond ease-out width transition triggered when the section enters view. Implement both stacking sections with sticky positioning tied to scroll and no timed transitions, and the cursor label as a pointer-tracking pill shown only over work cards on devices with a fine pointer. Keep all content readable with scripting disabled: hero settled, first testimonial showing with dots as anchors, skill bars at final widths, accordion answers reachable, and both views' copy present. Honour reduced-motion preferences throughout as described in the rules.

## Verify

Check the finished page against this prompt point by point. Confirm the section order on the home view — navigation, hero with three tilted cards, selected work, services, testimonials, about with four statistics, skills, process, recent insights, closing call to action, footer — and on the contact view — heading, intro, contact details, form, five-question accordion, footer. Confirm only the six measured hex values appear as literal colours, that every placeholder panel is labelled, that the only email address ends in .example, and that no real brand, person, or place name appears anywhere. Confirm the hero spans fade and rise over twelve hundred milliseconds with stepped delays and a slight overshoot, the testimonial slides crossfade over eight hundred milliseconds roughly every two seconds, and the skill bars grow over fifteen hundred milliseconds with ease-out when scrolled into view. Confirm the work and process cards stack by scroll alone with no timed transition, the cursor label follows the pointer over work cards and never appears on touch, the statistics never count up, and the accordion opens one answer at a time with no invented duration. Resize to a narrow phone width and confirm a single column, a collapsed navigation, wrapped statistics, and no horizontal scrolling. Finally, enable reduced motion and confirm the hero is settled, the slideshow holds still, and the skill bars rest at their final widths.
