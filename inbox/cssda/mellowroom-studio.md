---
title: Mellowroom Studio
sourceUrl: https://en.yoyu.design/
siteType: Agency & Studio
author: tole
tags: kindergarten, operations, playful, pixel, consultation
---

# Mellowroom Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page agency site for a fictional studio that helps kindergartens, nurseries, and early-childhood centres untangle their daily operations and technology. Build it as a polished, playful, editorial one-pager: mostly black type on white, hairline grey rules, tiny pixel-style labels, oversized statements, illustrated child and teacher characters in labelled placeholder boxes, a five-question self-test, a case-study carousel, an accordion FAQ, and a contact form. The tone is warm and plain-spoken, never corporate-glossy: the promise is to make room in the school day first, then use that room for the education the school believes in.

## Goal

Recreate the structure, visual rhythm, and motion character of the reference homepage with entirely fictional branding, people, schools, places, and copy. A visitor should understand within the first viewport that this studio lightens operational workload for early-childhood schools, then be led through the problems schools recognise, the studio's looping way of working, a detailed menu of support areas, coverage, three customer stories, the operating company, common questions, a quick diagnostic test, and finally a contact form. Every call to action points either to the quick test or to the contact section. Nothing on the page sells a product with a price; it sells a first conversation.

## Rules

- Fictionalise everything: the brand is Mellowroom Studio, all school names, people, towns, and the operating company are invented, and no real organisation, product suite, or place name appears anywhere.
- Use only the seven measured colours listed in §1. Do not introduce additional hues; tints and shades must come from opacity of those colours over white or black.
- Type is described by character only: a humanist sans for body and headings, and a pixel / dot-matrix monospace for eyebrow labels, counters, and small badges. Do not name proprietary typefaces.
- Media are labelled placeholder boxes with a short description of the intended illustration or photograph, its aspect ratio, and its background colour. Do not hotlink or invent image URLs.
- Contact details use `.example` addresses only, for example `hello@mellowroom.example`. Never use a real-looking domain.
- Square corners almost everywhere: the measured design uses a border radius of 0 on panels, cards, inputs, and buttons, with 50% reserved for circular badges and dots.
- Hairline 1px rules in light grey separate sections and list rows; black 1px or 2px rules frame interactive cards and the primary buttons.
- Respect reduced-motion preferences: when reduced motion is requested, disable looping character animation, parallax, and long transitions, and show final states immediately.
- Provide a visible motion on/off switch, because the reference treats animation itself as a user choice. Turning motion off must freeze decorative loops without breaking layout or hiding content.
- Do not add a cookie banner, a newsletter pop-up, a chat widget, pricing tables, or a blog. None of those exist on this page.
- Keep the page a single scrolling document with in-page anchors. The quick test and the contact form are sections of the same page, not separate routes.
- All interactive elements must be keyboard reachable with a visible focus state, and accordion and carousel controls must expose their expanded or selected state to assistive technology.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Paper white `#FFFFFF` — page background, card faces, text on black.
- Ink black `#000000` — primary text, filled buttons, the dark problem section, footer ground.
- Hairline grey `#E2E4EA` — section rules, table dividers, inactive progress segments, card borders on white.
- Muted grey `#858890` — secondary text, captions, inactive tab labels, placeholder meta text.
- Signal red `#FF4130` — primary accent: active states, highlighted words, the main call-to-action fill on hover, small character details, error text.
- Sticker yellow `#EEFF5A` — highlight swatches behind key phrases, badge fills, the quick-test result panel accent.
- Pale sky `#99E1FF` — secondary accent for coverage and technology motifs, selected answer fills at low opacity, small icon backgrounds.

Use black and white for roughly ninety percent of the surface. Red appears in short bursts: one word in a headline, a filled dot, an arrow. Yellow behaves like a highlighter pen stroke behind text, never as a full section background except in the test result. Pale sky is a supporting tint for diagrams and selected states. Grey text is for meta information only; body copy stays black.

Typography by character:

- Display and body: a humanist sans-serif with open apertures, even stroke, and friendly but not rounded terminals. Weights 400, 500, 600, and 700 only. Headings are weight 600 or 700 with tight line-height around 1.06 to 1.2; body copy sits at line-height 1.76 for long paragraphs and 1.54 for card text; list and table text uses 1.44.
- Labels: a pixel / dot-matrix monospace, always uppercase, letter-spacing 0.08em, used for eyebrows such as `QUESTION`, `SERVICE DETAILS`, `COVERAGE AREA`, `CUSTOMER VOICES`, `FAQ`, and `CONTACT`, plus counters, step numbers, and the motion switch.
- Body letter-spacing is 0.02em as the default; large statements tighten to 0. Body size is 16px on desktop, with 14px and 13px for captions and 11px for the smallest meta labels.
- Display sizes scale fluidly with viewport width on desktop: hero statement around 3.33vw to 4.10vw, section statements up to about 5.13vw, and one very large background word treatment reaching roughly 8.72vw to 12.31vw. On mobile the same statements step to about 8.21vw and 6.15vw so lines wrap into short, poster-like stacks.
- Numbers in counters and progress use the pixel label face so digits feel stamped rather than typeset.

Layout system:

- Desktop design width is 1440px; content columns align to a wide grid with generous side margins, and many blocks are sized in viewport-width fractions so the composition scales rather than snapping.
- Sections are separated by full-width hairline rules and large vertical padding. Eyebrow label sits above or to the left of each section title, with a small index number.
- Cards are flat white rectangles with 1px grey or black borders and no shadow. Depth comes from overlapping illustration placeholders and offset sticker labels, not elevation.
- Character illustrations recur throughout: a large child figure, small teacher figures, a robot helper, and tiny icon actors for documents, folders, pencils, scales, and hearts. Represent each as a labelled placeholder box with a flat colour ground.

## Header and motion switch

A slim fixed header carries the wordmark on the left: a small black square mark followed by `MELLOWROOM STUDIO` in the pixel label face. Centre or right navigation lists, in small sans text, `Question`, `Service`, `Coverage`, `Voices`, `FAQ`, and a filled black pill-free rectangular button labelled `Contact`. A separate small control labelled `STOP MOTION` / `PLAY MOTION` with a tiny square icon sits near the header or fixed at a corner; it toggles all decorative animation. On mobile the navigation collapses behind a menu button with two horizontal bars; opening it reveals a full-height white menu panel whose items stagger in, each row separated by a hairline, with the contact button and motion switch repeated at the bottom. The header background is white at high opacity with a hairline bottom border once the page scrolls; at the very top it sits transparently over the hero. Keep the header height compact, roughly 56px to 72px, and never let it cover section titles when jumping via anchors: add scroll margin to anchored sections.

## Hero — first view

The first viewport is a poster. Top-left, a pixel eyebrow reads `TECHNOLOGY & OPERATIONS FOR KINDERGARTENS`. The main statement, in three short lines of large sans, reads: `Take back / the time / to think.` with the word `time` highlighted by a yellow sticker swatch or set in signal red. Beneath it, a paragraph of at most three lines: `We put your school's operations and systems in order to make room first — then turn that room into the early-childhood education your school believes in.` Two calls to action sit below: a filled black rectangular primary button `Take the 5-question test` with a right arrow, and an outlined secondary button `See what we do`. To the right and slightly overlapping the statement, place a large labelled placeholder for an illustration of a teacher and children in a bright schoolyard, with smaller floating placeholder chips: a robot helper, a tablet, a paper document transforming into a tidy folder. Small pixel captions under the chips read things like `LESS COPYING` and `MORE CHILDREN TIME`. A thin progress-like rule and a `SCROLL` pixel label with a downward arrow anchor the bottom of the viewport. The hero background stays white; a very pale grey-blue wash may sit behind the illustration cluster only. On mobile the statement stacks first, illustration second, buttons full-width stacked, and the floating chips shrink to two.

## Question — the problems schools recognise

This is the dark section: black background, white text, and the visual centre of the page. A pixel eyebrow `QUESTION` in pale sky or white, then a large statement: `Schools are stacked high with things to solve.` followed by `If any of this rings true, it is exactly what we untangle.` Below, a grid or vertical stack of problem cards, each with a small icon placeholder, a short title, and two sentences. Use six fictionalised problems: `Copying the same data daily` — attendance, meal counts, and rosters re-typed into three places; `Too many tools, no map` — apps multiplied one purpose at a time and nobody knows where anything lives; `Totting up numbers until home time` — tallies that should be automatic eat the evening; `The principal's vision stays unheard` — the commitment to education is real but never put into words the team can share; `Word never gets around` — what makes the school good is not reaching families or new hires; `No room to think ahead` — the day fills itself, leaving nothing for planning. Cards on black use white hairline borders at low opacity, white titles, and muted light-grey body text; the active or hovered card gains a red index number and a yellow underline swatch. A closing line in large type reads `We propose making room so you can face them.` with a button `How we work` scrolling to the service loop. Behind the cards, an oversized outlined background word or a faint photo placeholder of hands sorting documents adds depth at low opacity; it must never reduce text contrast.

## Service loop — how the work goes

Back on white. Eyebrow `OUR SERVICE`, title `Going round the loop is what makes the room stick.` Present a five-step loop as a horizontal band on desktop and a vertical timeline on mobile: `01 Listening` — we get to know your situation and decide together what to take on; `02 Sorting the problems` — documents, forms, and booking tools are inventoried and consolidated; `03 Making room` — copying work is automated or removed, starting with the most repeated task; `04 Living out the vision` — the freed time is pointed at the education the school believes in, in words the whole team shares; `05 Repeat` — once or twice a month we check progress and line up the next actions. Each step is a flat card with a pixel step number, a small character placeholder, title, and two-line description; connecting arrows or a looping line show the cycle returning from step five to step one. A statement block beneath reads `Lighten the work first. Then rethink the vision and the systems together.` with a small heart icon placeholder and a teacher-reaction illustration placeholder at its side. Include three support-style options as selectable-looking cards: `Roll up your sleeves with us` (hands-on), `Advice and someone to ask` (advisory), and `Just take care of it` (outsourced), each with one line explaining who does what.

## Service details — what we cover

Eyebrow `SERVICE DETAILS`, title `What we cover`. Six groups, presented as an accordion on mobile and as tabbed or stacked groups on desktop, each group with a pixel index, a group title, a one-line summary, and a list of concrete items separated by hairlines with small icon placeholders:

- `Efficiency` — connecting tools together, automating rosters and tallies, faster form output, digital contact books, meeting booking forms.
- `IT foundation` — device planning and account management, network groundwork, security settings, shared-drive design, file naming and tidying rules, getting a school domain.
- `Families` — digital newsletters, enrolment brochures, photo sales rollout, smoother enrolment, better newsletter design.
- `Organisation` — putting your vision into words, writing down internal rules, tone and style guidelines, designing your meetings, building manuals.
- `Creative` — website production, logo and business-card design, photo and video shoots, school introduction videos, recruitment pages.
- `Business` — planning for fewer children, exploring new ventures, hiring and growth support, writing job adverts, tidying your channels.

Each item row is text plus a tiny icon; hovering a row shifts its label slightly and turns its icon red. A closing tagline under the groups reads `Not on the list? Ask us anyway.` with a text link to the contact section. Keep item counts uneven across groups so the menu feels real rather than templated.

## Coverage area

Eyebrow `COVERAGE AREA`, title `Where we work`. Two tabs or a segmented control: `In person` and `Online`. The in-person panel lists fictional districts and towns the studio visits, for example `Harbour District`, `Northfield`, `Millbrook`, `Cedar Town`, and `Portside`, each row with a small map-pin icon placeholder and a note such as `weekly visits` or `monthly visits`. The online panel explains that schools anywhere can be supported remotely, with regular video check-ins and shared documents. A simple diagram placeholder shows a central office dot with radiating lines to school dots; selected tab fills black with white text, inactive tab stays white with grey text. Beneath, a short line: `Mainly kindergartens and certified childcare centres; nurseries too. Size does not matter.` plus a button `Ask about your area` linking to contact. On mobile the tabs stay side by side and the list becomes single-column cards.

## Customer voices — case studies

Eyebrow `CUSTOMER VOICES`, title `Schools we have actually worked with`. A carousel of three case-study cards, one visible at a time on mobile and one large card with peeking neighbours or a wide card plus thumbnail rail on desktop. Each case has: a photo placeholder (teacher with tablet, hands checking documents on a laptop, a child walking in the schoolyard), a fictional school name and town such as `Sunny Steps Kindergarten, Millbrook`, a headline result, a two-to-three sentence story, a quoted line from a fictional principal or teacher, and a small progress row of steps showing how the work unfolded (for example `Tools consolidated → Rosters automated → Team builds its own fixes`). The three stories cover: consolidating scattered records into one shared workspace so copying work disappeared; automating attendance and meal counts so an evening tally job vanished; and device plus AI training so staff use new tools daily without thinking about it. Controls are previous/next square buttons with arrows, a pixel counter such as `01 / 03`, and segmented progress bars that fill for the active case. Dragging or swiping moves between cases; buttons must also work, and the carousel must not auto-advance while the user is interacting with it. Quote text is larger than body copy, with a red quotation mark or yellow swatch behind the key phrase.

## Management company

Eyebrow `MANAGEMENT COMPANY`, title `Who runs this`. A two-column block: left, a paragraph explaining that the fictional operating company, `Paperplane Works Ltd.`, draws on a background in creative production to lighten workload first, then rethink a school's vision and systems together with its people. Right, a definition list with hairline rows: `Company` Paperplane Works Ltd.; `Founded` 2019; `Team` 8 people; `Base` Millbrook; `Contact` `hello@mellowroom.example`. A small logo placeholder with a dog or paper-plane motif sits beside the company name, with a caption noting it as the studio mark. Keep this section quiet and factual; it is the trust anchor before the FAQ.

## FAQ

Eyebrow `FAQ`, title `Answers to the questions we get most`. Five accordion items, each a full-width row with the question in 20px sans, a plus/minus or chevron icon at the right, and an answer panel that expands beneath. Questions: `What kinds of schools do you work with?` — mainly kindergartens and certified childcare centres, nurseries too, any size, in-person nearby and online everywhere. `Will this work for staff who are not good with IT?` — yes, rolled out in stages with care for staff who prefer paper, no pressure. `How much does it cost?` — depends on size and needs; tell us where you are first; quotes are free. `Can we keep the tools we already use?` — yes, sorting out existing tools is part of the work; no forced replacements. `How long from enquiry to starting?` — roughly one to two weeks after the first conversation; tell us if you are in a hurry. Only one item open at a time is acceptable; opening one may close the others. The first item may start open. Answers are body text at 16px with line-height 1.76, indented to align with the question text.

## Quick test — five questions

Eyebrow `QUICK TEST`, title `Five questions to size up your school`. This is an interactive diagnostic panel, framed with a black border and a pixel progress header showing `QUESTION 1 / 5` and segmented progress bars. One question at a time, each with three or four large answer cards containing an icon placeholder and a short label. The five questions ask: what troubles you most right now (copying work, scattered tools, no time, vision not shared); how far along you are with IT (paper-first, partial, active); what you want from outside help (hands-on, advice, outsource); what you want to focus on next (efficiency, philosophy, branding, future planning); and school size (small, medium, large). Selecting an answer marks it with a pale-sky or yellow fill and a red check, then advances after a brief pause; a `BACK` text button returns to the previous question keeping earlier answers. After the fifth answer, show a short analysing state with pixel text `Analysing your answers` and animated dots, then a result panel: a result type name such as `Groundwork Type`, `No-room Type`, or `Outreach Type`, two or three sentences of interpretation, three suggested first moves, and buttons `Talk to us` (scrolls to contact with the result summary attached to the message field) and `Take the test again`. Result types must cover at least the three named patterns: tools scattered and needing order; day full and needing room; good substance not reaching people. The panel must be fully usable by keyboard, with answer cards as real buttons.

## Contact

Eyebrow `CONTACT`, title `Ask us anything`. A form with labelled fields: `School or organisation` (text), `Your name` (text, required), `Email address` (email, required), `What is this about` (select with options `I would like to talk`, `I would like the brochure`, `Something else`, required), and `Message` (textarea). Required fields carry a small red `Required` badge in the pixel face. A note under the form reads `Fill in the required fields to send. We will email a confirmation to the address you give.` The submit button is a large filled black rectangle labelled `Send` with an arrow; it stays disabled or visibly muted until required fields are valid, and validation messages appear in signal red under the relevant field, for example `That email address does not look right.` On submit, show a sending state, then a success panel `We have received your enquiry. We will get back to you.` with a small bowing character placeholder; on failure, `Sending failed. Please try again in a little while.` If the visitor arrived from the quick test, a summary chip above the message field shows their result type. Beside the form, a quiet column lists direct contact: `hello@mellowroom.example`, a fictional phone number in a clearly invented format, and office hours `Weekdays 9:00–17:00`. Never wire the form to a real endpoint; simulate submission locally.

## Footer

Black footer with white text. Top row: the wordmark and a one-line restatement `Technical support for your school, from making room to living out its vision.` Middle: link columns mirroring the navigation (`Question`, `Service`, `Coverage`, `Voices`, `FAQ`, `Quick test`, `Contact`) plus `Privacy Policy`. Bottom row: `Operated by Paperplane Works Ltd.`, a copyright line with the fictional brand, and a `Back to top` button with an upward arrow. A row of tiny character placeholders walks along the top edge of the footer. Keep footer text small, 13px to 14px, with muted grey for secondary lines.

## Idle character overlay

After a period of inactivity, a large child character placeholder may appear as a gentle screensaver-like overlay with a heart motif and a dismiss button, echoing the reference's idle moment. It must never block the contact form, must dismiss on any click, key press, or scroll, must respect the motion switch and reduced-motion setting, and must not appear during the quick test. If implementing the idle timer is impractical, include the overlay hidden behind a clearly labelled demo trigger in the footer instead of omitting the visual entirely. Its reveal and fade use the measured overlay timings in the motion table.

## §8A Motion Table

Motion was reconciled from rendered observation first, then measured stylesheet values. Scroll-driven effects have no fixed millisecond duration; their duration is recorded as not recorded rather than invented. Loader timings are listed for completeness but must never delay content.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll through the dark question section | Photo placeholders, floating problem words, section title and tagline | Parallax drift at different rates per layer, linear with scroll position | not recorded (scroll-linked) | linear |
| Scroll through the dark question section | Question canvas | Content pacing shift tied to scroll progress | not recorded (scroll-linked) | linear |
| Leaving the question section | Question surface | Surface retreats in a single stepped cut | 160ms | steps(1, end) |
| Entering the question section | Question canvas | Opacity steps in four visible increments | 160ms | steps(4, end) |
| Scroll / section change | Background child characters | Opacity fade in and out | 320ms | linear |
| Pointer move over the top section (desktop) | Custom cursor canvas | Opacity flickers on and off as the cursor trail activates | 120ms | linear |
| Tap menu button (mobile) | Menu panel | Panel fades in | 160ms | ease-out |
| Tap menu button (mobile) | Menu items | Items fade and slide into place, staggered | 140ms opacity, 160ms transform | ease-out / cubic-bezier(0.22, 1, 0.36, 1) |
| Tap menu button (mobile) | Menu toggle bars | Bars morph into a close icon: position, width and rotation change | 200ms, with 120ms opacity | cubic-bezier(0.22, 1, 0.36, 1) / ease-out |
| Click FAQ or service-group header | Accordion panel | Height opens via grid rows while content fades | 480ms height, 280ms opacity | cubic-bezier(0.22, 1, 0.36, 1) / ease |
| Hover card, row, or link | Card / row / link label | Small shift and opacity change | 240ms | ease / cubic-bezier(0.22, 1, 0.36, 1) |
| Press primary pixel button | Button face | Quick press-down transform | 104ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Carousel previous / next or swipe | Case-study track | Slide transform between cases | not recorded | not recorded |
| Select quick-test answer | Answer card and next question | Selected fill, then panel crossfade and slide | 240ms | ease / cubic-bezier(0.22, 1, 0.36, 1) |
| Idle overlay appears / dismisses | Large child character overlay | Reveal, then fade out | 320ms reveal, 480ms fade | linear |
| Page load (optional, brief) | Loading character and dots | Two-frame character flip and stepped dots, then fade out | 960ms character, 1600ms dots, 225ms fade | step-end / cubic-bezier(0.4, 0, 0.2, 1) |
| Motion switch off or reduced motion | All decorative loops and parallax | Freeze at final state; content remains fully visible | 0ms | none |

Staggered transition delays of 170ms, 210ms, 250ms, 290ms, 330ms, and 370ms were measured in the stylesheet for sequenced menu and bar elements; apply that ladder to the mobile menu items. Character sprite loops elsewhere on the page are frame-stepped rather than smoothly tweened, in keeping with the pixel-label aesthetic: prefer `step-end` frame swaps for character placeholders over smooth rotation or scaling. Hover states that were not rendered during observation are specified only where a measured stylesheet transition exists; anything else is not recorded and should be kept to the 240ms pattern above.

## Responsive

The measured breakpoint structure is a single main switch: mobile at max-width 780px, desktop above it, with an intermediate band from 781px to 1439px where fluid viewport-width sizing carries the layout, and a narrower 781px to 920px adjustment for dense rows. Build mobile-first within that structure. At 390px wide: the header collapses to wordmark, motion switch, and menu button; hero statement stacks in short lines at about 8.21vw; problem cards, service steps, and coverage rows become single column; service-detail groups become accordions; the voices carousel shows one card with counter and arrows below; the quick-test answer cards stack full-width; the contact form is single column with full-width inputs and submit. At 1440px wide: hero is two-column with overlapping illustration cluster; problem cards form a multi-column grid on black; the service loop runs horizontally with connecting arrows; coverage shows tabs above a two-column list; voices show a wide card with thumbnail rail; FAQ and contact use a left title column and right content column. Touch targets are at least 44px tall on mobile. Fluid type must clamp so body text never drops below 13px. Honest limit: layout behaviour between 781px and 920px and above 1440px is inferred from the fluid sizing system rather than separately verified for every section, so keep those ranges simple and test them.

## What does not exist

There is no pricing table, no plan comparison, no e-commerce, no blog or news list, no staff directory with photographs, no map embed, no video hero, no chat widget, no newsletter signup, no social feed, and no separate sub-pages for services. There are no rounded pill buttons, no drop shadows, no gradients as section backgrounds, and no stock-photo hero. The only form is the contact form; the only quiz is the five-question test; the only carousel is customer voices. Do not invent testimonials beyond the three cases, partner logos, awards, or statistics with percentages.

## Build

Build a single-page site with semantic sections in this order: header, hero, question, service loop, service details, coverage, customer voices, management company, FAQ, quick test, contact, footer, plus the idle overlay. Use one stylesheet with custom properties for the seven colours, the two type characters, and the measured timing values. Implement the menu, tabs, accordion, carousel, quick test state machine, form validation with simulated submit, motion switch, and reduced-motion handling in vanilla JavaScript or a small framework; no heavy animation library is required, because the measured motion is mostly CSS transitions, a few keyframe loops, scroll-triggered reveals, and carousel transforms. Character and photo media are labelled placeholder boxes with flat grounds and captions. Anchor navigation must smooth-scroll unless reduced motion is on. The quick-test result must be passable into the contact message. Keep total page weight light: no webfont beyond one sans family and one pixel-monospace family, no autoplaying media.

## Verify

Check the following before calling it done: the seven-colour palette is respected with no extra hues; square corners everywhere except circular badges; pixel labels are uppercase with wide letter-spacing; the dark question section keeps white text at strong contrast; the motion switch freezes decorative loops and reduced-motion shows final states; menu, tabs, accordion, carousel, and quick test all work by keyboard alone; the quick test advances, goes back, analyses, shows a result type, restarts, and hands its summary to the contact form; form validation blocks empty required fields and a malformed email, and simulated submit reaches both success and failure states; at 390px nothing overflows horizontally and tap targets are at least 44px; at 1440px the hero, loop, and carousel match the described composition; every placeholder box is labelled; all contact details use `.example`; and no real brand, school, person, place, or product name appears anywhere in the build.
