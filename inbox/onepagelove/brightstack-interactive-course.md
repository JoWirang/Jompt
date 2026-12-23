---
title: Brightstack Interactive Course
sourceUrl: https://www.joyofreact.com/
siteType: Landing Page
author: tole
tags: interactive-course, dark-hero, curriculum, testimonials, faq
---

# Brightstack Interactive Course

## Role

You are a front-end developer building a long one-page sales page for Brightstack, a fictional interactive course that teaches modern component-based web development through reading, short videos, exercises, mini-games and projects. The instructor, students, companies, prices and quotations in this specification are invented placeholders. The page should feel like a handcrafted illustrated textbook crossed with a playful software product: a very dark blue-grey background, luminous pink, yellow, turquoise and violet accents, huge friendly headlines, hand-drawn squiggle underlines, floating illustrated machinery, and generous reading columns that alternate with full-width visual moments.

## Goal

Recreate the structure and motion character of a long-form course landing page without copying its identity. A visitor lands on a dark hero with three coloured light toggles, reads an honest problem-and-promise essay, sees social proof, walks through six curriculum modules with increasingly large machine illustrations, three capstone projects, two bonuses, a bundle and team offer, a wall of testimonials, an instructor biography, and a long frequently-asked-questions section, ending with enrolment calls to action. Motion is abundant but soft: short fades on load, extremely slow rotating decorative rings, gentle bobbing illustrations, scroll-triggered rises with staggered delays, and springy hover lifts. Nothing snaps harshly and nothing spins quickly.

## Rules

- Use only the fictional names, copy, people and prices given here; do not invent extra testimonials, statistics or company names.
- Media are labelled placeholder boxes with a centred label such as "Illustration — whimsical learning machine, module three" and a subtle tonal gradient or hatch.
- Emails and links use the `.example` domain only, for example `hello@brightstack.example`.
- No cookie banner, consent bar, chat widget, newsletter modal, pop-up or loading spinner may be added.
- Keep the palette to the measured colours in §1; other tints are described in words and derived by opacity.
- Respect `prefers-reduced-motion`: stop rotating rings and bobbing illustrations, show scroll-reveal content immediately, and keep hover changes instant or near-instant.
- Interactive demos must be keyboard reachable, with visible focus, pressed state announced for toggles, and text alternatives for decorative illustration.
- Headline copy is large and plain-spoken; body copy stays in a narrow readable measure even on wide screens.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum: near-black blue ink `#0d0f12` for the page background and darkest panels; paper white `#fff` for primary text on dark and for light cards; signal yellow `#ffe666` for highlights, marker strokes and the primary call to action; vivid pink `#ff006a` for squiggle underlines, links on dark and the main accent; soft violet `#8f7de8` for secondary accents and illustration shading; warm amber `#ffb23e` for small badges and warm illustration details; and mint green `#77f6aa` for success notes and one of the hero light glows. Turquoise, deep violet and muted blue-grey tints appear in gradients and muted text, described in words only and produced by mixing or lowering opacity of the colours above, so no further hex values are introduced. Body text is white at roughly ninety percent on the ink background; secondary text is a muted blue-grey; light testimonial cards invert to ink text on white.

Type is described by character only. The main family is a rounded humanist sans-serif with open apertures, friendly terminals and three weights: regular for body, medium for supporting lines and semibold for headings and buttons. A casual handwritten script appears only for margin notes, arrows and small annotations such as "start here" or "my favourite bit". A monospace family with clear letterforms appears inside code snippets and small technical labels. The scale is stepped: micro-labels around 0.875rem uppercase with tracking; body at 1rem to 1.125rem with line height near 1.6; card titles around 1.25rem to 1.5rem; section headings at 2rem to 3rem; the hero title fluid up to about 4.1rem, and oversized curriculum headings reaching roughly 4rem to 6rem on desktop. Headlines use tight line height around 1.05 to 1.15.

Corners are soft: small chips at 4px to 8px radius, cards at 10px to 16px, large panels up to 24px, pills fully rounded, and circular light toggles at fifty percent. Borders are hairlines in muted blue-grey at low opacity, with occasional thicker hand-drawn strokes in pink or yellow.

## §2 Header

A slim sticky header sits over the dark background with a translucent blurred ink fill. On the left, a small circular mark beside the wordmark "Brightstack" in semibold. On the right, a quiet text link "Log in" and a pill button "Enrol now" in signal yellow with ink text. The header height is compact, about 64px to 80px, and its bottom edge is a faint hairline that only becomes obvious once content scrolls beneath it. On narrow screens the wordmark stays, "Log in" remains a text link, and "Enrol now" shrinks but keeps a touch target of at least 44px. No hamburger menu and no horizontal navigation list appear at any width.

Hovering the enrol button lifts it slightly and deepens its shadow over 200ms; pressing it settles it back. The log-in link underlines in pink on hover over 300ms.

## §3 Hero with coloured lights

The hero fills most of the first viewport on the ink background. Behind the copy, three large soft radial glows in turquoise, yellow and violet drift at different corners, each controlled by a small circular toggle button labelled for assistive technology as "Toggle turquoise light (visual effect)", "Toggle yellow light (visual effect)" and "Toggle purple light (visual effect)". The toggles sit at scattered positions around the hero rather than in a toolbar, like switches on an illustrated control panel. Switching one off fades its glow out over 500ms; switching it on fades it back in over 500ms. The toggles themselves scale slightly on hover over 200ms with a springy cubic-bezier(0, 0.67, 0.6, 1.24) curve, and show a clear pressed state.

Centred hero copy: an eyebrow pill "An interactive course", the huge title "Brightstack" or, in full, "The Brightstack Course" set across one or two lines, then a supporting paragraph at about 1.3125rem: "The interactive learning experience that teaches you how to build rich, dynamic web apps with modern components." Below it, a byline "Taught by Mara Ellison" with a small circular portrait placeholder labelled "Portrait — instructor smiling at a desk". A primary yellow pill button reads "Start learning" and a secondary outlined button reads "See the curriculum", scrolling to the module section.

Entrance is staggered and gentle: the title fades in over 400ms after a 200ms delay, the supporting paragraph fades in over 500ms after a 250ms delay, and the byline and buttons block fades in over 900ms after a 350ms delay, each from opacity zero, fill both, so nothing flashes before its turn. Decorative thin rings and star-like sparkles around the hero rotate extremely slowly, one full turn over 50000ms, 60000ms, 82000ms or 120000ms linear depending on the ring, infinite. Treat these as ambient drift, never as loaders.

## §4 Problem and promise essay

Below the hero, a narrow reading column, roughly 42rem wide, carries a conversational essay in the instructor voice. It opens "So, let us be honest. Learning modern front-end development is hard." and walks through familiar frustrations: job postings demanding component skills, tutorials assuming prior knowledge, and building the same to-do app repeatedly without progress. Short paragraphs, occasional bold phrases, inline code chips for technical terms, and handwritten margin notes in yellow script, such as "this part matters", keep it personal. A small illustrated placeholder labelled "Illustration — learner on a hamster wheel of tutorials" breaks the text.

The essay then turns to the promise: an interactive course with exercises, projects and mini-games rather than passive video, building a mental model from the ground up, covering modern language syntax and community tools, and aiming for a state of flow. Key phrases receive a pink squiggle underline drawn as an inline wavy stroke. Paragraph blocks reveal on scroll: opacity over 700ms with cubic-bezier(0, 0.75, 0.4, 1) and a rise over 825ms with the same curve, staggered by delays in the range 60ms to 500ms within a group. Content must be visible if scripting fails.

## §5 Social proof strip

A section headed "Trusted by developers at" in small uppercase muted text shows a row of fictional company wordmarks as styled text placeholders: Northwind Labs, Harborline, Civicworks, Lumen Health, Portside, Kestrel Systems, Alder Finance and Fernway. Wordmarks are muted blue-grey, greyscale in feel, and return to full white on hover with a filter transition of 250ms. Underneath, three short featured quotations in larger type, each with a fictional name and role, for example "It feels like playing a video game. You never get bored." attributed to "Priya Nair, Staff Engineer at Northwind Labs". Quotation cards are dark panels with a hairline border and 16px radius, or plain text with a pink quotation mark, stacked on mobile and in a row on desktop.

## §6 Curriculum modules

A large section heading "The Curriculum", with the word "The" set smaller and raised, introduces six module blocks. Each block pairs a wide illustrated placeholder of a whimsical machine — labelled "Illustration — learning machine, module one" and so on — with a module label in muted uppercase, a title at about 2rem to 3rem, and two or three paragraphs of fictional description plus a short list of topics. The machine illustrations grow wider down the page, from roughly half the viewport width for module one to full width for modules five and six, creating a sense of escalating scale. On mobile they stack above the text at full width.

The six fictional modules: Module 1 "Component Fundamentals" — elements, props, lists, conditional rendering and styling, ending by building a tiny component library from scratch. Module 2 "Working With State" — event handlers, forms, complex state shapes and lifting state up, with mini-games. Module 3 "Hooks and Effects" — side effects, references, memoisation, custom hooks and data fetching. Module 4 "Component API Design" — composition, prop delegation, portals, context and accessible modals built from scratch. Module 5 "Happy Practices" — least privilege, immutability, keys, rendering and performance habits. Module 6 "Full-Stack Components" — server rendering, streaming, suspense and file-based routing in a modern meta-framework.

Module blocks reveal on scroll with the same 700ms opacity and 825ms rise pairing, and their illustrations bob gently: a vertical drift over 2000ms linear, alternate direction, infinite, with delays of 0ms, 250ms and 500ms across grouped illustration pieces so they do not move in lockstep. Hovering a module illustration lifts it with a transform over 600ms cubic-bezier(0.1, 0.75, 0.3, 1.05) and a filter change over 250ms, a slightly overshooting spring feel.

## §7 Capstone projects and bonuses

A heading with a pink squiggle stroke reads "Real-world inspired Capstone Projects". Three project blocks follow, each with a label "Project 1" and so on, a title, a paragraph and an illustrated placeholder: "Word Game", a five-letter guessing game built around state; "Toast Playground", an accessible notification component with a customisation panel; and "Interactive Blog", a long-form article with embedded animated demos. A second squiggle heading, "It also comes with Bonus Features!", introduces two bonus blocks: "Layout Animations" for a bonus module on animated layout transitions, and "Job Hunting Kit" with mock interview challenges. Project and bonus blocks use the same scroll reveal and hover lift as modules; small badges in amber mark bonus content.

## §8 Bundle, team licences and pricing call

Two offer panels sit side by side on desktop. The first promotes a bundle: "Want to pick up both interactive courses?" with fictional copy about pairing Brightstack with a companion styling course, a placeholder labelled "Illustration — two course boxes", and a button "Learn more". The second promotes team licences: "Level up the whole team" with copy about group discounts up to twenty percent for fictional organisations, and a button "Order team licences". Prices, if shown, are fictional, for example "$149" for the standard package and "$249" for the ultimate package including bonuses, presented on simple dark cards with yellow price figures and a checklist of included items. The primary enrol button repeats here. No countdown timer, no fake scarcity banner and no exit-intent pop-up appear.

## §9 Testimonials wall

A heading "Let us hear from the Test Squad" introduces a masonry-style wall of many short testimonial cards on light or dark panels, each with a quotation, a fictional name and a role such as "Designer at Fernway" or "Front-end developer, Lisbon". Cards have 16px radius, generous padding and a small avatar placeholder circle with initials. The wall uses two or three columns on desktop and one column on mobile, with cards revealing on scroll in small staggered groups using 400ms opacity fades and 900ms ease rises. A closing line links to a reviews page at `https://reviews.brightstack.example`. Do not add star ratings, logos inside cards or a carousel; the wall is static apart from reveal motion.

## §10 Instructor biography

A two-column section: portrait placeholder labelled "Portrait — instructor in a bright studio" beside the heading "Hi, I am Mara!" and a biography in the same conversational voice, describing a fictional career since 2015, teaching experience, an open-source animation library, conference talks and side projects, ending with an invitation to build confidence. A credentials list uses small pink markers. Below the biography, the signature line reads "Mara Ellison, Instructor, Brightstack" with the contact email `hello@brightstack.example`. The portrait illustration bobs on the same 2000ms alternate cycle as other illustrations, and a decorative ring behind it rotates over 60000ms linear infinite.

## §11 Frequently asked questions

A long section headed "Frequently Asked Questions" lists expandable questions, each a button row with the question at about 1.25rem and a chevron or plus icon, separated by hairlines. Fictional questions include "Is this course up to date?", "Is this course right for me?", "How much language experience do I need?", "How is this different from other courses?", "What if I get stuck?" and "Is there a refund policy?". Answers are several paragraphs in the reading measure, with inline code chips and occasional small demo placeholders. Expanding an answer animates height and opacity; the measured page evidence supports a 600ms cubic-bezier(0.215, 0.61, 0.355, 1) settle for a small downward slide of entering content, so use that curve for the answer panel entrance and mark exact height timing as not recorded in §8A rather than inventing a separate value. Only one answer needs to be open at a time, buttons expose expanded state, and the whole list works with keyboard alone.

## §12 Footer

The footer returns to the darkest ink with a final enrolment invitation, the wordmark, small links to `https://brightstack.example/about`, `https://brightstack.example/reviews` and `mailto:hello@brightstack.example`, and a copyright line "© 2026 Brightstack. All rights reserved." A decorative ring rotates slowly behind the invitation. Footer links underline in pink over 300ms on hover. No newsletter form, social feed or map appears.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Timings below are measured; anything not observed is marked not recorded rather than estimated. Both desktop and mobile viewports were captured, so responsive motion notes rest on both.

| Trigger | Element | Effect | Duration | Easing | Delay / repeat |
|---|---|---|---|---|---|
| Page load | Hero title | Fade in from opacity 0 | 400 ms | ease per keyframe | 200 ms delay, once, fill both |
| Page load | Hero supporting paragraph | Fade in from opacity 0 | 500 ms | ease per keyframe | 250 ms delay, once, fill both |
| Page load | Hero byline and buttons block | Fade in from opacity 0 | 900 ms | ease per keyframe | 350 ms delay, once, fill both |
| Ambient | Decorative rings and sparkles | Full rotation | 50000 ms, 60000 ms, 82000 ms and 120000 ms variants | linear | Infinite |
| Ambient | Illustration pieces | Gentle vertical bob, alternate direction | 2000 ms | linear | Delays 0 ms, 250 ms, 500 ms; infinite alternate |
| Scroll into view | Essay, module and project blocks | Opacity fade paired with rise | 700 ms opacity, 825 ms transform | cubic-bezier(0, 0.75, 0.4, 1) | Stagger delays 60 ms to 500 ms |
| Scroll into view | Testimonial cards and list items | Opacity fade | 400 ms | ease | Once per card |
| Scroll into view | Card and panel rises | Transform rise | 900 ms | ease | Once |
| Scroll into view | Highlight strokes and markers | Opacity fade | 900 ms | cubic-bezier(0, 0.83, 0.61, 0.99) | Once |
| Hover | Module and project illustrations | Lift with filter brightening | 600 ms transform, 250 ms filter | cubic-bezier(0.1, 0.75, 0.3, 1.05) for transform | — |
| Hover | Buttons and toggles | Scale or lift | 200 ms to 300 ms | cubic-bezier(0, 0.67, 0.6, 1.24) | — |
| Hover | Wordmarks and muted media | Filter lift to full colour | 250 ms to 500 ms | ease | — |
| Click | Hero light toggles | Glow fades in or out | 500 ms | ease | — |
| Click | Expanding panels, entering content | Slide down 10px to rest | 600 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Height timing not recorded |
| Ambient | Long decorative sweep | Slow illustrated sweep | 1400 ms | linear | Observed in capture; exact role not recorded |
| Hover / focus | Text links | Underline and colour change | 300 ms | ease | — |
| Scroll | Header background | Translucent blur state change | not recorded | not recorded | No distinct header transition was isolated |
| Typewriter or counters | Any typing or counting effect | — | not recorded | not recorded | None observed; do not add |

No spinner, loader or consent-related motion exists in this specification, and none should be added. Ambient rotation and bobbing must stay slow and constant; the springy hover curves may overshoot slightly but must never bounce repeatedly.

## Responsive

Measured breakpoints cluster around 430px, 500px, 550px, 600px, 650px, 700px, 725px, 768px, 878px, 900px, 1100px and 1250px, with rem companions near 38.75rem, 41.5rem, 50rem, 55.5rem and 60rem. Below roughly 700px the hero title steps down, the light toggles move closer to the copy but remain reachable, module illustrations stack above text at full width, offer panels and the biography stack in one column, and the testimonial wall becomes a single column. Between 700px and 900px testimonials use two columns and module text keeps a comfortable measure. At 900px and above, offer panels sit side by side, the biography is two columns, and curriculum illustrations reach their escalating viewport-relative widths. The page is very long on both viewports, taller on mobile because of stacking. Touch targets for toggles, enrol buttons and question rows stay at least 44px. Exact behaviour between measured breakpoints was not separately verified; interpolate conservatively and keep reading order identical to visual order.

## What does not exist

There is no pricing table beyond the simple offer cards, no course player, no lesson list with progress, no search, no language switcher, no light-mode toggle, no blog index, no contact form, no newsletter signup, no cookie or consent banner, no chat widget, no video player embedded in the page, no countdown timer, no carousel, no star-rating widget and no map. The header, hero, essay, social proof, curriculum, projects, bonuses, offers, testimonials, biography, questions and footer are the entire page.

## Build

Build a single static page with semantic landmarks: header, main containing hero, essay, social proof, curriculum, projects and bonuses, offers, testimonials, biography and questions in that order, then footer. Use one stylesheet with custom properties for the seven palette colours, and a small script for four behaviours only: the three hero light toggles with pressed state, scroll-reveal observation adding a visible class once per block, the questions accordion, and smooth scrolling for the curriculum button. Rotating rings, bobbing illustrations and hero fades are pure CSS animations using the durations and easings in §8A. Placeholder media are divs with role img and an aria-label matching their visible label. All interactive elements are real buttons or links, focus outlines are visible in yellow, and contrast of white on ink and ink on yellow is preserved. A system rounded humanist sans stack, a casual handwritten fallback for annotations and a standard monospace stack are acceptable renderings of the type character in §1; no external fonts, icon libraries or trackers are required.

## Verify

Check that the hero fades run at 400ms, 500ms and 900ms with their delays and do not flash; that each light toggle fades only its own glow over 500ms and announces pressed state; that rings rotate at their slow linear periods and bobbing illustrations alternate over 2000ms without synchronising; that scroll reveals fire once with the 700ms and 825ms pairing and content is visible with scripting disabled; that hover lifts use the springy curves without layout shift; that the questions accordion works by keyboard with expanded state; that reduced-motion stops ambient motion; that at mobile width everything stacks in reading order with 44px targets; and that no real brand names, real-looking emails, cookie banner or extra sections have crept in.
