---
title: Elro Vale
sourceUrl: https://jacksonalexander.com.au/
siteType: Portfolio
author: tole
tags: brand-designer, single-page, project-grid, section-pills, contact-form
---

# Elro Vale

## Role

You are a front-end developer building the single-page portfolio site of Elro Vale, an independent brand and digital designer who works with founders. The page is one long scrolling document, not a set of separate pages: a slim header, a full-height hero built around a centred stack of overlapping project images and a very large headline, a large intro statement, a black selected-projects grid of nine large rounded-corner cards in an irregular multi-column arrangement, a bio, services and experience section in three text columns, a single testimonial, a contact section with a short form, and a black footer carrying giant spaced letters. Five numbered section pills sit at the bottom left of the viewport and a "Get in touch" pill sits at the bottom right, jumping to sections on the same page. There are no project destination pages, no login, no checkout, and no second page of any kind.

## Goal

The page should feel like a confident studio wall: near-white and quiet at the top, with colour arriving only inside the project imagery, then a hard cut to a black projects field where large rounded cards of green, orange, blue, cream and pale grey-blue carry the energy, and finally a black footer whose spaced display letters are so large they become architecture. Type does most of the talking. Small plain labels sit at the edges, the hero headline and section headings are set very large and bold, and one section heading is run together with no spaces at all so it reads as a single block of intent. Motion is almost entirely fading: images, words, labels and whole sections ease in from transparent, project cards reveal their button and tagline on hover, and the numbered pills widen their labels as they become active. Nothing bounces, spins, or parallaxes. Every photograph and moving image is a labelled placeholder box; no real photography, logo, or artwork is loaded.

## Rules

- Use only the fictional designer name, project names, taglines, testimonial, and copy written in this prompt. Invent no further clients, prices, awards, locations, or contact details.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the green, orange, blue, cream and pale grey-blue inside project imagery are described in words and mixed from those colours at partial opacity, or shown as labelled placeholder faces.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- This is a single page. The five numbered pills and "Get in touch" are same-page anchors only; project cards, footer links, and social labels are static, inert text because their destinations were not verified.
- The contact form is presentational: fields and a submit button render and accept typing, but submitting sends nothing, opens nothing, and shows no thank-you state, because no submission behaviour was verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: project image — playground identity".
- Respect reduced-motion preferences: under reduced motion every fade is skipped, all content appears settled and fully opaque, pill labels show their active width without animating, and project-card buttons and taglines are visible without hovering.
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: the projects section ground, the footer ground, and the darkest display lettering.
- Near-black #151515: the main text colour on light ground and the darkest card faces.
- Mid grey #4f4f4f: secondary text, small labels, and quiet rules on light ground.
- Bright lime #d2fd78: a sharp lime-green accent; its exact role was not verified, so use it sparingly as a small accent on dark ground — for example the active pill marker or a small label — and nowhere as a large field.
- Near-white #f8f8f8: the page background and the light sections between the hero and the footer.
- White #fff: text on the black projects field and footer, and the lightest placeholder faces.

Colour beyond these values — the green, orange, blue, cream and pale grey-blue seen inside project imagery — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a near-white page with near-black type, cut by two black fields, with saturated colour confined to the project cards and one small lime accent.

Typography by character only, never by name. One plain, clean sans-serif carries everything: small regular text for the header, pills, labels and footer links; large bold type for the hero headline, the intro statement, and the section headings; and very heavy, condensed-looking display lettering inside some project placeholder faces and in the giant spaced footer letters. The bio-section heading is set as one unspaced run of capitalised words ending in a full stop. Nothing on the page is set in a serif or a monospace face, and no italic display treatment is used. Line lengths for body text stay short; the large statements are allowed to run wide and break naturally.

## Header

Across the top of the page runs one slim row of small plain text on the near-white ground. At the left, the name "Elro Vale". Centre-right, the availability note "Taking Q1 Bookings". At the right, the discipline label "Brand & Digital Design". The row is spread edge to edge with generous side padding, the name against the left margin and the discipline label against the right. All three items are static text: no header destination was verified, so none of them is a link, and none opens a menu. The header inner fades in on arrival with the measured timing in the motion table, then rests settled. There is no logo mark, no hamburger, no search field, and no call-to-action button in the header; the only persistent calls to action are the pills fixed at the bottom of the viewport, described below.

## Hero — image stack and headline

The hero fills the first viewport height and is centred. Its centrepiece is a stack of overlapping project images, layered one over another like prints spread on a table, each built as a labelled placeholder box in the colours described in words — green, orange, blue, cream, pale grey-blue — with a short label such as "Placeholder: project image". The stack sits in the middle of the frame, wider than it is tall, its edges stepped where the overlapping rectangles offset one another. Behind and around it, a very large bold headline spans the width of the frame. The exact original headline wording was not recorded, so build it from the fictional line "Brands with a point of view." set as large as the frame allows, in near-black, centred, and allowed to pass behind the image stack so the stack interrupts the lettering. That line is a build decision, not a recovered fact; keep it, and do not add a strapline, paragraph, button, scroll cue, or client logo row beneath it. The images fade in on arrival with the measured image timings in the motion table — two linear fades were recorded for imagery, a shorter and a longer one — and then rest fully opaque. No slide, scale, rotation, or stagger timing for the stack was verified in rendered capture, so build no travelling entrance: the stack simply fades in place. Hovering the stack changes nothing; no distinct hover colour or size change was recorded for it.

## Intro statement

Directly below the hero, on the near-white ground, stands one large statement in bold near-black type, left-aligned with wide side padding and generous space above and below:

"Elro Vale works with founders who know their business is strong, but their brand isn't pulling its weight."

The statement is the whole section. There is no supporting paragraph, no portrait, no statistic row, and no button. Its words fade in with the measured word-fade system in the motion table: individual word spans easing from transparent over the same duration, with small staggered delays. Build the statement as word spans so that system can run, and under reduced motion show the full sentence settled at once. This section is the destination of the "01 Introduction" pill.

## Selected Projects — black grid

The projects section cuts hard to a black ground. At its top, the heading "Selected Projects" in large bold white type, with the note "Case Studies coming soon" in smaller white or grey text nearby. Below, nine project cards form an irregular multi-column, masonry-style grid: large rounded-corner cards of differing heights, offset so their tops and bottoms do not line up in neat rows, with consistent gutters between them. Each card is a labelled placeholder face in a colour described in words, carrying the project name and tagline, and a small label drawn from the set "Snapshot", "Coming Soon", "Completed with a partner studio", "Branding", and "Brand & Digital Design". Which label belongs to which card was not recorded, so assign them plausibly and consistently — most cards "Snapshot" or "Coming Soon" — and do not present the assignment as verified fact. The nine projects, in order, with their taglines:

1. "Margin Notes — A journal for people who write in the margins."
2. "Saltmarsh Farm — Slow down and stay for the tide."
3. "The Arcade — Placemaking for a town's best-kept secret."
4. "Milo Hart — Branding a creator with a million followers."
5. "Vela — Crafted with intent."
6. "Haulway — Powering a new kind of workday."
7. "Stillpoint — Recovery as a ritual."
8. "Rainworks — Smarter water for dry summers"
9. "Common Ground — A network for first-generation founders."

Some placeholder faces carry large display words as part of the imagined artwork — for example "PLAY", "BANISH BORING.", and "THINK CONNECT" in heavy condensed lettering — recorded as visible text inside project imagery, not mapped to specific cards. You may place one such word on a card face as a build decision, or leave the faces plain; do not add paragraphs of invented case-study copy to any card. On hover, a card's button and tagline fade with the measured timing in the motion table, and a hover gallery or hover video layer fades over the card face with the same timing; build that layer as a second labelled placeholder face reading "Placeholder: hover image" so the crossfade is visible without real media. Cards are otherwise inert: choosing one opens nothing, because no project destination was verified. This section is the destination of the "02 Projects" pill.

## Bio, Services, Experience

Back on the near-white ground, a section headed, exactly and with no spaces, "CreatingChangeforForwardThinkingCompanies." in large bold near-black type. Beneath it, three text columns stand side by side, headed "Bio", "Services", and "Experience" in small plain labels. The original body copy of the three columns was not recorded, so build them from the following fictional text, kept short and in the same plain register:

- Bio: "Elro is an independent brand and digital designer. For the past decade he has helped founders turn strong businesses into brands people remember — naming, identity, websites, and the systems that hold them together."
- Services: "Brand strategy. Naming. Visual identity. Digital design. Art direction. Guidelines and toolkits that teams can actually use."
- Experience: "Independent practice, 2019 to now. Previously design lead at two studios, working across hospitality, technology, retail, and culture."

Each column fades in on scroll with the measured scroll fade in the motion table. There are no portrait photographs, client logos, award lists, or download buttons in this section. It is the destination of the "03 About" pill.

## Testimonial

One testimonial stands alone on the near-white ground, set large enough to read as a statement rather than a footnote, with the speaker's name in small plain text beneath or beside it. Build it exactly as written here, trailing ellipsis and all, and do not complete the sentence:

"Elro was invaluable in refining our brand's ethos. He distilled our ideas into a clear, cohesive…" — Daniel Marr, founder

There is no carousel, no second quote, no star rating, and no company logo. The quote fades in on scroll with the measured scroll fade. This section is the destination of the "04 Testimonial" pill.

## Contact

The contact section is headed "Work with Elro" in large bold type, with the subheading "Let's Chat!" beneath it. Below stands a short form with four fields — "Name", "Email", "Project Type", and "Message" — and a "Submit" button. Fields are plain: a small label above a simple input area, generous spacing, no icons, no dropdown chevrons beyond what a plain field needs, and no privacy checkbox. The submit button's background eases to a different shade on hover with the measured timing in the motion table. The form is presentational only: submitting sends nothing, opens no overlay, and shows no thank-you message, because no submission behaviour was verified — measured overlay timings exist in the stylesheet and were triggered during capture, but what any overlay contains was not recorded, so no overlay is built. The one contact address shown anywhere on the page is the fictional hello@elrovale.example, in the footer. This section is the destination of the "05 Contact" pill and of the "Get in touch" pill.

## Footer — giant letters

The page ends on a black footer. Its dominant element is a row of giant spaced display letters, "E L R O", in white, set so large they span the width of the frame like signage, fading in with the measured footer timing in the motion table. Around and beneath the letters, small white and grey text carries the footer furniture, in this order of grouping: a newsletter area labelled "Newsletter" with an inert "Enter Email" field and its own small submit button; a "Follow Me" group listing "Instagram", "LinkedIn", and "Twitter"; the line "Working Globally"; the address hello@elrovale.example; the credit "Developed by a collaborator"; and a "Ventures Link" label. The footer inner groups fade in with the measured colophon timing, one group delayed behind the other. Every footer item is inert text: destinations were not verified, the newsletter field accepts typing but subscribes nobody, and the social labels open nothing. There is no copyright line beyond what is listed, no legal link row, and no back-to-top button.

## Section pills and Get in touch

Fixed at the bottom left of the viewport, above the page content, sits a row of five numbered pills: "01 Introduction", "02 Projects", "03 About", "04 Testimonial", and "05 Contact". Each pill shows its number and label; the label of the active pill — and of a pill being hovered while the row is hovered — widens to its full width while inactive labels stay narrow or hidden, so the row reads mostly as numbers with one word spelled out. The widening animates width and opacity together with the measured timing in the motion table, the active and hovered labels carrying an extra measured delay before they open. The pills themselves fade with the same measured duration as their state changes. Choosing a pill jumps to the matching section on the same page; it never opens a new page. Fixed at the bottom right, a separate pill reads "Get in touch" and jumps to the contact section. The pills stay visible over every section, light or black, so give them a ground that remains legible on both — a dark pill with white text on light sections reads equally well on black with a fine light edge; the exact pill colours were not recorded, so this is a build decision using only the measured palette. No other fixed chrome exists: no progress bar, no side rail, no floating chat button.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the page, hovering at each scroll step, and clicking the non-anchor buttons. On desktop, 341 animations were recorded as started and 156 as cancelled; on mobile, 389 were recorded as started and 116 as cancelled. The page measured 6940 px tall on desktop and 9301 px tall on mobile, confirming one long scrolling document that grows substantially taller at phone width. No intro gate was found on either viewport; the click pass reached the two submit buttons, and on desktop that triggered the contact overlay and form transitions described below. The headline findings against the earlier stylesheet-only table are threefold. First, imagery fades on two linear timings, not one: a 250 ms fade and a 500 ms fade were each recorded dozens of times on both viewports, where the stylesheet table knew only the shorter one. Second, the project-card hover system is real and busy despite looking static to the eye: card buttons, taglines, hover galleries and hover videos all faded at 500 ms ease throughout the hover pass, and the numbered pill labels repeatedly animated width and opacity at 500 ms ease, with the active-label delay of 400 ms confirmed in rendered events. Third, the scroll system in practice is a single fade — sections entering view faded over 650 ms ease after a 200 ms delay on both viewports — rather than the wide utility range of durations the stylesheet makes available; no slide, scale, or rotation accompanied it, and the only transform transitions recorded anywhere were the contact overlay's. Counts below include repeated recordings of the same systems as the capture scrolled, hovered, and clicked; they are evidence of the systems, not a list of distinct elements to build. Short fractional durations in the raw capture are interrupted transitions restarting mid-flight, not separate timings, and are not listed.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Image fade, short | Load and scroll | Project and hero imagery | Each image fades from transparent to opaque; recorded 89 times on desktop and 87 on mobile at this duration | 250 ms | 0 ms | linear | Opacity only; one iteration; fill backwards | Measured in rendered capture on both viewports and in the stylesheet; built on placeholder faces |
| Image fade, long | Load and scroll | Project and hero imagery | A second, slower image fade running alongside the short one; recorded 89 times on desktop and 87 on mobile | 500 ms | 0 ms | linear | Opacity only; one iteration; fill backwards | Measured in rendered capture on both viewports; not in the earlier stylesheet table; built on placeholder faces |
| Header inner fade | Load | The header row | The header fades in on arrival; recorded on both viewports | 650 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture and stylesheet; built |
| Scroll fade-in | Scroll into view | Intro, bio columns, testimonial, and other marked sections | The section fades from transparent to opaque with no movement; sampling caught opacity rising to 1 with an identity transform throughout | 650 ms | 200 ms | ease | Opacity only; fill backwards | Measured in rendered capture on both viewports and stylesheet; built |
| Word fade | Load or scroll | Individual words of large statements | Words fade in one by one; recorded spans carried delays of 0, 100, 200, 300, 400 and 500 ms at the same duration | 500 ms | 0–500 ms in 100 ms steps | ease | Opacity only; fill backwards | Measured in rendered capture on desktop and stylesheet; built on the intro statement |
| Project card button and tagline fade | Hover | The button and tagline on a project card | Button and tagline fade as the card is hovered; recorded repeatedly through the desktop hover pass | 500 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture and stylesheet; built |
| Hover gallery and hover video fade | Hover | The hover layer over a project card | The hover image or video layer fades over the card face; recorded on both viewports, more often on mobile | 500 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture on both viewports and stylesheet; built as a labelled placeholder layer |
| Pill fade | Scroll and hover | The numbered section pills | A pill's opacity eases as its active state changes | 500 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture on both viewports and stylesheet; built |
| Pill label widen | Hover and active change | The word label inside a numbered pill | The label's width and opacity animate together, opening to about 78 px; recorded 16 times on desktop and 66 on mobile | 500 ms | 0 ms | ease | Width and opacity; fill backwards | Measured in rendered capture on both viewports and stylesheet; built |
| Active and hovered pill label | Hover | The active pill's label, and a hovered pill's label while the row is hovered | The same widening, held back by a delay before it opens | 500 ms | 400 ms | ease | Width and opacity; fill backwards | Measured in rendered capture on both viewports and stylesheet; built |
| Footer giant-letter fade | Load and scroll | The giant spaced footer letters | The letters fade in; recorded on desktop, including interrupted restarts near 720 ms that are the same transition caught mid-flight | 850 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture on desktop and stylesheet; built |
| Footer inner fade | Load and scroll | The footer link and newsletter groups | Each group fades in after a short delay; one group carries an extra named delay class whose measured delay is the same 200 ms | 750 ms | 200 ms | ease | Opacity only; fill backwards | Measured in rendered capture on both viewports and stylesheet; built |
| Submit button background | Hover | The contact form submit button | The button background colour eases to a different shade; recorded twice on desktop | 400 ms | 0 ms | ease | Background colour only; fill backwards | Measured in rendered capture on desktop and stylesheet; built |
| Footer link fade | Hover | Footer and social links | The link opacity eases on hover | 500 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture on both viewports and stylesheet; built on inert labels |
| Newsletter button fade | Hover | The newsletter submit button | The button opacity eases on hover | 500 ms | 0 ms | ease | Opacity only; fill backwards | Measured stylesheet value; built on the inert button |
| Contact overlay and form | Click | A contact overlay and its form | Opacity and transform ease together; sampling caught the form offset by about 5 px as it settled; recorded on desktop during the click pass, not on mobile | 350 ms opening, after 100 ms delay; 450 ms in its resting state, after 100 ms delay | 100 ms | ease | Opacity and transform; fill backwards | Measured in rendered capture on desktop and stylesheet; contents not recorded, so no overlay is built |
| Pill container fade | Load and scroll | The container behind the numbered pills | The container opacity eases; sampling on mobile caught it offset sideways while settling | 650 ms | 0 ms | ease | Opacity only; fill backwards | Measured in rendered capture on both viewports and stylesheet; built as the pills' own fade, no separate container motion |
| Scroll utility range | Scroll | Marked elements generally | The stylesheet offers scroll-animation durations from 200 to 2000 ms and delays from 50 to 1000 ms in 50 ms steps, but rendered capture showed only the 650 ms fade with 200 ms delay in use | 200–2000 ms available; 650 ms observed | 50–1000 ms available; 200 ms observed | ease | Opacity | Measured stylesheet system; build only the observed 650 ms / 200 ms fade |
| Hero stack entrance | Load | The overlapping hero image stack | The stack was seen arriving as a staggered pile, but rendered capture recorded only image opacity fades and no transform for it | not recorded | not recorded | not recorded | not recorded | Not recorded — build the stack fading in place with the image timings, no slide or stagger |
| Hover change on hero and pills | Hover | Hero stack; pill colour and size | No distinct colour or size change beyond the label widening was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build no extra hover effect |
| Loading spinner | Load | A carousel-style preloader in the stylesheet | A spinning preloader exists as a library value only | 1000 ms | 0 ms | linear | Rotation, infinite | Library value, not site design; not built |

No other motion exists in the build: no parallax, marquee, counter, carousel, page transition, or scroll-driven scaling. The kinetic character is a page that quietly fades itself in — images, words, sections, labels — while the numbered pills breathe open and shut at the bottom of the screen.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. It is one long document on both: 6940 px tall on desktop and 9301 px tall on mobile, so the layout stacks and lengthens considerably at phone width rather than merely shrinking. The same systems ran at both sizes with identical durations and easings — both image fades, the 650 ms scroll fade after 200 ms, the 500 ms card and pill fades, the pill label widening with its 400 ms active delay, and the footer group fade — and the pill labels in fact animated more often on mobile than on desktop, so the numbered pills remain present and active at phone width. The contact overlay transitions and the giant-letter fade were recorded on desktop only, and the submit-button background change likewise; treat those as unconfirmed on mobile rather than absent. Exact breakpoint values and the precise small-screen arrangement were not pinned down, so the following are build decisions. On narrow screens: keep the header to the name and discipline label, letting the availability note drop or wrap beneath; scale the hero headline down to fit the width and let the image stack narrow with it; set the intro statement at a smaller large size; collapse the projects grid to a single column of full-width rounded cards in the same order, keeping the hover layer available on tap or simply showing taglines settled; stack Bio, Services, and Experience vertically in that order; keep the testimonial and contact form full width with fields stacked; let the giant footer letters scale to the frame width; and keep the five numbered pills and "Get in touch" fixed at the bottom, shrinking pill padding so all six fit without overlapping. Nothing scrolls horizontally at any width, and every timing is identical at both sizes.

## What does not exist

- No second page, project case-study page, or article page; the pills are same-page anchors and the cards are inert.
- No contact overlay, thank-you state, or form submission, despite the measured overlay timings; their contents were not recorded.
- No newsletter signup function; the email field and its button are inert.
- No working social, ventures, or footer links; every footer item is inert text.
- No hero slide, scale, rotation, or stagger; the stack fades in place only.
- No scroll slide-up, parallax, marquee, carousel, counter, or page transition.
- No loading spinner or preloader in the build.
- No portrait photograph, client logo row, award list, or statistic row.
- No search, login, account, checkout, or language switcher.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography or artwork; every image is a labelled placeholder box.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic sans-serif stack with bold weights for the large statements and a heavy condensed treatment, described in words, for display words inside placeholder faces and the giant footer letters; use the six measured colours only, mixing the project-imagery colours at partial opacity. Lay the page out in this order: the slim header — "Elro Vale" left, "Taking Q1 Bookings" centre-right, "Brand & Digital Design" right — fading in over 650 ms with ease; the full-height hero with the centred overlapping placeholder stack and the headline "Brands with a point of view." passing behind it, imagery fading in over 250 ms and 500 ms, linear; the intro statement as word spans fading over 500 ms with ease and delays staggered in 100 ms steps up to 500 ms; the black "Selected Projects" section with "Case Studies coming soon" and the nine fictional project cards in order, in an irregular rounded-corner grid, each card's button, tagline, and hover placeholder layer fading over 500 ms with ease on hover; the "CreatingChangeforForwardThinkingCompanies." section with Bio, Services, and Experience columns fading in on scroll over 650 ms with ease after 200 ms; the testimonial exactly as written, ellipsis included; the "Work with Elro" contact section with "Let's Chat!", the four fields, and a submit button whose background eases over 400 ms on hover, submitting nothing; and the black footer with the giant "E L R O" letters fading over 850 ms with ease, the newsletter, follow, global, email, credit, and ventures items inert, and the footer groups fading over 750 ms with ease after 200 ms. Fix the five numbered pills at the bottom left and "Get in touch" at the bottom right, labels widening over 500 ms with ease — the active and hovered labels after a 400 ms delay — and anchor each pill to its section. Under reduced motion, show everything settled and fully opaque, pill labels at their active width, and card taglines visible without hover.

## Verify

- The page is one scrolling document in order: header, full-height hero stack and headline, intro statement, black nine-card projects grid, bio/services/experience, testimonial, contact form, black giant-letter footer, with the five numbered pills bottom left and "Get in touch" bottom right throughout.
- The header fades in over 650 ms; hero and project imagery fade over 250 ms and 500 ms, linear; no hero slide, scale, or stagger occurs.
- The intro statement's words fade over 500 ms with ease, staggered in 100 ms steps; sections fade in on scroll over 650 ms with ease after a 200 ms delay, with no movement.
- Hovering a project card fades its button, tagline, and hover placeholder layer over 500 ms with ease; choosing a card opens nothing.
- The active pill's label, and a hovered pill's label, widen over 500 ms with ease after a 400 ms delay; each pill jumps to its section on the same page.
- The submit button background eases over 400 ms on hover; submitting the form sends nothing and opens no overlay or thank-you state.
- The giant footer letters fade over 850 ms and the footer groups over 750 ms after 200 ms; every footer and social item is inert, and the only address shown ends in .example.
- Only the six measured hex values appear in the build, and no real photography, logo, or artwork is loaded.
- No second page, overlay, spinner, banner, popup, or external request appears anywhere.
- At 390 px wide the page stacks to a single column, the pills still fit and function, nothing scrolls horizontally, timings are unchanged, and under reduced motion everything rests settled and fully visible.
