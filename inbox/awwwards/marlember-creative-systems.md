---
title: Marlember Creative Systems — Scroll-Driven Design Platform
sourceUrl: https://optikka.com/
siteType: SaaS
author: tole
tags: scroll-story, design-system, warm-minimal, canvas-sequence, landing-page
---

# Marlember Creative Systems — Scroll-Driven Design Platform

## Role

You are a senior front-end engineer and motion designer building a single-page, scroll-driven marketing site for a fictional creative-technology company. Every name, product, person, place, price, and line of copy in this specification is invented. Build only what is described here; do not add sections, claims, logos, testimonials, pricing tables, or decorative features that are not specified.

## Goal

Recreate the experience of a warm sand-coloured landing page that behaves like a short film controlled by scrolling. The visitor first meets a large greeting and a multi-line promise, then scrolls through four large statements about turning templates into rule-driven design systems, then reaches a dark three-step explanation of how the platform works, and finally a near-black footer with an oversized wordmark and a contact call to action. A fixed header stays present throughout, changing its text colour when the background turns dark. A contact dialog and a full-screen mobile menu complete the page. The whole page is one continuous scroll journey of roughly eleven and a half thousand pixels of scroll travel on desktop, even though only a handful of full-viewport scenes are ever visible at once.

## Rules

- Use only the fictional brand Marlember and the fictional product names given below. No real company, product, person, place, or social-network name may appear anywhere in the build.
- All links are placeholders. Email-style links, if any are needed, must use a `.example` domain such as `hello@marlember.example`. Never use a real domain.
- All imagery is a labelled placeholder box or a drawn vector shape: for example a box labelled "Placeholder: fine contour lines over sand", "Placeholder: drifting particle field", or "Placeholder: animated diagram, step one". Do not fetch stock photography and do not hotlink any external image.
- Do not build any privacy pop-up, newsletter pop-up, chat widget, or similar overlay. None belongs in this replica.
- Do not invent animation durations. Use only the millisecond values given in the motion table. Where the table says "not recorded", implement the movement as scroll-linked progress with no fixed millisecond duration, or leave the timing as a clearly marked approximation in code comments without presenting it as measured fact.
- Keep the palette to the seven measured colours listed in the palette section. Do not introduce blue, green, purple, gradients between hues, or pure white panels.
- Type must be a clean neo-grotesque sans for headings and navigation, paired with a monospace for small descriptive paragraphs. Do not load a proprietary typeface; use a freely available grotesque and a freely available mono with similar character.
- The page must remain fully readable with JavaScript disabled in spirit: if the scroll sequence cannot run, the scenes should fall back to a stacked, legible order rather than blank screens.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable the pinned sequence, the drifting particles, and the line-by-line travel, and present the scenes stacked.
- No analytics, no tracking scripts, no external embeds, no real form endpoint. The contact form is a front-end replica only and must not transmit anything.

# Replica Specification

## §1 Palette and type

### Palette

The page is built from warm neutrals with one hot accent. Exactly seven measured colours are used:

- Soft sand `#E6D9CC` — the default page background, the light text colour on dark scenes, and the fill of the oversized footer wordmark.
- Espresso `#443218` — the primary heading and navigation colour on light scenes, and the header wordmark fill.
- Walnut `#63523A` — the secondary line colour inside large statements, softer than espresso but still warm brown.
- Vivid ember `#FD4319` — the single accent: highlighted words inside statements, step titles, the top rule of each step card, the dot beside the contact call to action, and the navigation hover colour.
- Vivid black `#1A1715` — the near-black warm background of the dark "how it works" scene backdrop, the footer, and the mobile menu.
- Pale stone `#EAE3DC` — the card surface used for the three step cards in their stacked presentation.
- Muted taupe `#8A846E` — the small descriptive paragraph colour inside the step cards.

Colour is used as flat fields, never as gradients. A scene is either sand or vivid black. Text inside a large statement is deliberately mixed: the opening clause in espresso, the middle lines in walnut, and the payoff words in vivid ember. That three-colour line treatment is the signature of the page and must be preserved in every statement.

### Type

Two type characters only:

- A medium-weight neo-grotesque sans with tight letter-spacing for the greeting, statements, step titles, navigation, and footer. Headings sit at weight 500, never bold, never light. The greeting is very large — about 112px at a 1440px-wide viewport with a line-height near 120px and slightly negative tracking. Large statements are about 35px with a 44px line-height at the same viewport. Step titles are about 25px with a 31px line-height, always in vivid ember. Navigation labels are about 13px, medium weight, lowercase in the header and uppercase in parts of the footer.
- A monospace for the small descriptive paragraphs under each step title, about 15px with a tight line-height near 20px and noticeably negative letter-spacing, coloured muted taupe.

The layout scales fluidly with viewport width: the root font size is proportional to viewport width, so the whole composition grows and shrinks like a poster rather than reflowing at many breakpoints. At desktop width one root unit equals roughly 100px; every measurement in this specification can be read in those units, where the greeting is 1.12 units, statements are 0.35 units, and navigation is 0.13 units. Preserve that proportional scaling on desktop, then switch to the tablet and phone arrangements described in the responsive section.

### General composition

The page is a single pinned stage. A fixed header sits at the top. Beneath it, a very tall scroll track — about 11,500px — drives a sequence of full-viewport scenes that crossfade, slide, and scale in place. Behind the text there are two atmospheric layers: a full-viewport field of fine contour lines in the opening scene, and a drifting particle image that appears behind later scenes. A canvas layer carries a scroll-scrubbed image sequence, so scrolling feels like advancing frames of a film. The visitor never sees a conventional scrollbar-driven stack of sections on desktop; they see one scene at a time, transformed by scroll progress.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, transparent, with comfortable padding of about 20px at desktop scale. Its contents are arranged in a single row spread across the width:

- On the left, the Marlember wordmark as a drawn vector shape in espresso, roughly 108px wide and 12px tall, acting as a link back to the opening scene. Beside or beneath it there may be a small raster-style placeholder labelled "Placeholder: Marlember logo mark"; keep it subtle and never let it compete with the vector wordmark.
- A first navigation link labelled "abilities" in lowercase, positioned left of centre.
- A grouped pair on the right side: "how it works" and "stay connected", both lowercase. The first scrolls the journey to the three-step scene; the second opens the contact dialog.
- On narrow screens the links disappear and a three-line burger control appears instead, opening the full-screen mobile menu described later.

Header text begins in espresso on the sand background. When the dark scene arrives, the header switches to soft sand so it remains legible, and hovering any header link turns it vivid ember. The colour change is a smooth transition, timed in the motion table. The header must never gain a background bar, shadow, or border; it floats directly over whichever scene is showing.

## §3 Opening scene — greeting and promise

The first scene fills the viewport on the soft sand background. A full-bleed placeholder layer of fine contour lines covers the whole scene at low contrast, like a topographic drawing printed on sand paper. Over it, the content is split into two bottom-anchored columns:

- Left column, roughly 615px wide at desktop scale: a single huge greeting, "Meet Marlember", in espresso, medium weight, anchored to the bottom of the viewport with generous empty sand above it. The emptiness is intentional; do not add a subheading, badge, button, or illustration to fill it.
- Right column, roughly 657px wide: a large statement of about 35px broken into deliberate lines, each line its own element so lines can travel independently during scrolling. The fictional copy reads: "Marlember rethinks design workflows," in espresso, then "helping teams scale creative work, protect" and "what matters, and launch faster — unlocking" and "your" in walnut, finishing with "revenue potential." in vivid ember. Line breaks are part of the design; keep them exactly as specified on desktop.
- A small uppercase "Scroll down" label sits at the bottom-right of the right column, in the navigation size.
- A small uppercase label reading "Creativity powered by systems" sits partway down the left edge area, wrapping within a narrow column of about 130px. On phone widths this label is hidden.

There is no call-to-action button in the opening scene. The only invitation is the scroll label. As the visitor begins to scroll, the statement lines travel horizontally at different distances — the first line travels furthest, each following line slightly less — producing a staggered parallax exit, while the greeting drifts downward, the scroll label slides sideways, and the small side label and contour background fade away. The exact travel distances are proportional to the root unit: roughly 1000, 920, 840, and 760 units of horizontal travel for the four desktop lines, about 360 for the scroll label, and about 160 downward for the greeting. These are scroll-scrubbed positions, not timed animations.

## §4 Abilities scene — four statements

The second scene replaces the first as scrolling continues. The background remains soft sand, now with a drifting particle placeholder image behind the text, labelled "Placeholder: drifting particle field". Four large statements appear one at a time, each positioned toward the right and lower part of the viewport, each about 657px wide at desktop scale, each beginning scaled down to roughly thirty percent and fully transparent before growing and fading into place, then yielding to the next. Only one statement is legible at a time. The fictional statements are:

1. "Marlember uses" in espresso with "Template-as-System" in vivid ember, continuing "turning traditional design into adaptable, intelligent systems for a global audience." in the default statement colour.
2. "Template-as-System combined with our" in espresso, continuing "patented" and then "Fablework" in vivid ember, ending "technology".
3. "Transforms templates into" followed by "agent-guided" in vivid ember and "design systems."
4. "This is" followed by "Creative Intelligence" in vivid ember and a closing full stop.

Each statement is broken into lines, and each line is a separate element, matching the line treatment of the opening scene. Behind each statement sits a sand-coloured masking panel slightly larger than the text block, offset up and to the left, which wipes or scales to reveal and conceal the words as the sequence progresses. The effect should feel like statements being printed onto the sand and then covered again, not like cards sliding in. Do not add numbers, icons, images, or buttons to this scene; the words alone carry it.

On tablet and phone widths this scene changes character: the statements become stacked pale-stone cards with a thin vivid-ember top rule, full width, each fully visible at natural scale, arranged in a column with spacing between them. That stacked arrangement is the honest small-screen form of the same content, not a separate section.

## §5 How it works scene — three steps

The third scene is the dark turning point. A fixed vivid-black backdrop fades in behind everything, the particle layer returns, and the header text switches to soft sand. The scene container has generous padding — about 98px at the top, 50px on the right, 20px at the bottom and left at desktop scale — and arranges its contents as a column with the title at the top and the steps below.

The title reads "How it" in vivid ember followed by "works" in soft sand, at the large-statement size of about 35px. Below it, three step blocks sit side by side in a row, spread across the full width. Each block contains:

- A tall visual area, roughly 396px wide and 453px tall at desktop scale, holding a labelled placeholder for an animated vector diagram: "Placeholder: animated diagram — pipeline", "Placeholder: animated diagram — scale", and "Placeholder: animated diagram — render". The diagrams themselves are simple looping line animations in sand and ember on the dark background; abstract shapes are correct here, literal screenshots are not.
- A step title in vivid ember at about 25px: "01. Pipeline", "02. Scale", and "03. Render".
- A short monospace paragraph in muted taupe beneath the title, offset by a noticeable gap of about 43px.

The fictional paragraph copy is:

- Pipeline: "Streamline bulk asset processing, preparing your images for endless, real-time scalable outputs."
- Scale: "Design smarter with rules-based automation and guided workflows. Scale without manual templating, turning weeks of work into minutes."
- Render: "Drive revenue by accelerating your time to market. Publish anywhere, in any aspect ratio, with real-time results."

On tablet widths the three blocks stack vertically, each becoming a horizontal row with the visual on the left at roughly 280 by 310px and the text beside it. On phone widths each block becomes a column again, visual above text, with larger gaps between blocks. In the stacked presentations the blocks may sit on pale-stone cards with the ember top rule, as described for the abilities scene.

## §6 Footer scene

The final scene is a vivid-black footer that rises from below the viewport, initially translated fully downward out of sight, and settles into place as the scroll journey ends. Its container padding is about 51px at the top, 20px at the sides, and 19px at the bottom. The upper area is a row spread between two sides:

- Left: an oversized Marlember wordmark drawn as vector shapes in soft sand, roughly 412px wide and 43px tall, with a line beneath it at step-title size in soft sand reading "Unlocks Creative Intelligence with" followed by "Template as System" in vivid ember.
- Right: a large contact call to action reading "CONTACT US" in soft sand at about 39px, preceded by a small vivid-ember dot about 10px across, positioned to the left of the text and vertically centred. Activating it opens the contact dialog. It is a text link, not a filled button; do not add a pill background, border, or arrow icon.

Beneath, a footer link row in small uppercase soft-sand labels is spread across the width in three groups: on the left, "2026 ALL RIGHTS RESERVED" followed by "abilities" and "privacy policy"; in the middle, "how it works"; on the right, three social placeholders labelled generically, for example "Photo feed", "Professional network", and "Video channel", each a placeholder link using a `.example` address. The "abilities" and "how it works" links scroll the journey back to their scenes. On phone widths the footer links rearrange into stacked rows: first the scene and policy links, then the social placeholders, then the rights line on its own row. The oversized wordmark shrinks to roughly 316px wide on small screens.

## §7 Contact dialog and mobile menu

### Contact dialog

Activating "stay connected" in the header or "CONTACT US" in the footer opens a contact dialog over a dimmed page, and the page behind it stops scrolling. The dialog is headed "Contact Us" at a large size, with a close control labelled "Close". The form fields, in order, are: First Name (required), Last Name (required), Company (required), Position (required), Email (required), Phone (optional), and a four-row Message area (required). Required fields show an asterisk in their placeholder label. A submit button labelled "Submit" completes the form. Field styling follows the palette: sand or pale-stone surfaces, espresso text, ember used sparingly for focus or required marks. The form is a visual replica only; submitting must not send data anywhere, and any confirmation state should be a simple fictional message such as "Thank you — we will reply from hello@marlember.example." Do not include a real captcha, a real mailing-list endpoint, or any third-party embed; if a verification area is needed for layout fidelity, use a labelled placeholder box reading "Placeholder: verification check".

### Mobile menu

On narrow screens the burger control opens a full-screen vivid-black menu that covers the viewport and prevents the page behind from scrolling. Its header row repeats the wordmark and a close control. The menu links are large, at about 38px, in soft sand: "Home", "Abilities", "How it works", and "Stay connected", the last in vivid ember. Choosing a scene link closes the menu and moves the scroll journey to that scene; choosing "Stay connected" closes the menu and opens the contact dialog. The menu is a flat black field with no imagery, no social icons, and no footer text.

### Loading state

Before the sequence is ready, a full-viewport soft-sand loading screen shows a centred placeholder image about 250px wide, labelled "Placeholder: loading mark". It must dismiss itself once the page is ready and must never block the content if assets are slow; a short maximum wait is correct behaviour. This loading screen is the only spinner-like element in the replica, and its motion is excluded from the genuine motion evidence in the table below.

## §8A Motion Table

Evidence priority used for this table: rendered browser capture first, then measured stylesheet values, then script literals, then general impression. Anything not observed is marked "not recorded" and must not be given an invented millisecond value. The main scroll sequence is scrubbed by scroll position, so its internal step lengths are timeline units, not milliseconds; they are reported as such and never converted into milliseconds.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Header navigation link, colour change on hover and on dark-scene switch | Text colour transitions between espresso, soft sand, and vivid ember | 375ms | ease | Rendered capture: repeated colour transitions on header links at 375ms; stylesheet confirms an all-properties 375ms ease transition |
| 2 | Footer and contact links, visibility change as scenes swap | Visibility toggles with a transition so links fade in step with their scene | 375ms | ease | Rendered capture: visibility transitions on footer links and the contact call to action at 375ms in both viewports |
| 3 | Opening contour-line background image, lazy appearance | Opacity fades from 0 to 1 when the image becomes ready | 400ms | ease | Rendered capture: opacity transition on the background image at 400ms; stylesheet confirms a 400ms ease opacity transition |
| 4 | Particle placeholder image, lazy appearance | Opacity fades from 0 to 1 | 400ms | ease | Rendered capture: opacity transition at 400ms — excluded from genuine counts as a loading-adjacent artifact, listed here for completeness |
| 5 | Link colour and underline micro-transitions in body copy | Colour and bottom-border colour shift on hover | 300ms | not recorded | Measured stylesheet only: 300ms colour and border transitions; not separately observed in the rendered capture |
| 6 | Opening statement lines, scroll exit | Four lines travel horizontally at staggered distances (about 1000 / 920 / 840 / 760 root units) while the scene fades | not recorded — scroll-scrubbed timeline units, not milliseconds | linear within the scrub; one fade segment uses a power in-out curve | Script literals: scrubbed timeline with linear easing predominating and a small number of power in-out segments |
| 7 | Greeting, scroll label, side label, contour background, scroll exit | Greeting drifts down about 160 units; scroll label slides about 360 units; side label and background fade out | not recorded — scroll-scrubbed | linear within the scrub | Script literals |
| 8 | Abilities statements, scroll sequence | Each statement scales from about 0.3 and fades from transparent into place, is masked by its sand panel, then yields to the next | not recorded — scroll-scrubbed | not recorded | Stylesheet initial state (scale 0.3, opacity 0) plus script-driven sequence; no millisecond value observed |
| 9 | Dark backdrop and particle layer, entering the how-it-works scene | Vivid-black fixed backdrop and particle layer fade from transparent to opaque | not recorded — scroll-scrubbed | not recorded | Stylesheet initial opacity 0 plus script sequence |
| 10 | Canvas image sequence, whole journey | Frame advances in step with overall scroll progress across the tall scroll track; a short looping segment of 150 frames repeats while idle at the start | Loop length 5000ms for the idle loop segment; scroll-scrubbed portion not recorded in milliseconds | linear frame stepping | Script literals: a five-second loop duration multiplied into milliseconds, 150 frames per loop |
| 11 | Footer scene, scroll entry | Footer translates upward from fully below the viewport into place | not recorded — scroll-scrubbed | not recorded | Stylesheet initial downward translation plus script sequence |
| 12 | Step diagram placeholders, in view | Looping vector line animation inside each step visual | not recorded | not recorded | Placeholder behaviour only; no duration was measured |
| 13 | Contact dialog and mobile menu, open and close | Overlay appears, page scroll locks; menu covers the viewport | not recorded | not recorded | Behaviour observed in structure; no transition duration measured |
| 14 | Page-to-page view transition, if the replica is ever split into pages | Crossfade or slide between views | 1000ms | linear | Measured stylesheet only: view-transition rules at one second linear; not part of the single-page experience |
| 15 | Loading screen dismissal | Sand loading screen with centred mark gives way to the opening scene | not recorded | not recorded | Excluded from genuine motion evidence as a loader artifact |

Genuine rendered motion, excluding the loading and particle-image artifacts: desktop 89 genuine transition events out of 90 raw events, mobile 7 genuine out of 8 raw events. The overwhelming majority of desktop events are the 375ms header-link colour transitions firing repeatedly as the header colour scheme flips during the long scroll; the remainder are the 375ms visibility transitions and the 400ms background fade.

## Responsive

- Desktop, above roughly 1024px wide: the proportional poster scaling applies. The opening scene uses two bottom-anchored columns, the abilities statements appear one at a time at natural statement size, the three steps sit in a row, and the footer links form a single spread row. The scroll track is about 11,500px tall and the captured page height in both viewports was about 11,556px.
- Tablet, at and below roughly 1024px: root scaling is recalculated against the narrower width. The abilities statements become stacked pale-stone cards with ember top rules at full width. The three steps stack vertically, each as a horizontal row with a smaller visual beside its text. The contact call to action moves to an absolute position toward the lower right.
- Phone, at and below roughly 480px, with intermediate adjustments near 850px and 690px: root scaling is recalculated against a 375px reference width. The opening statement switches to a phone-specific line breaking — "Marlember rethinks design," / "workflows," / "helping teams scale creative work, protect" / "what matters, and launch faster —" / "unlocking your" / "revenue" / "potential." — with the ember treatment on the final two lines. The side label is hidden, the scroll label sits slightly lower, the header links are replaced by the burger control, the steps become single columns with the visual above the text, and the footer links stack into rows.
- Both a desktop viewport of 1440 by 900 and a phone viewport of 390 by 844 were captured successfully for this specification, with no capture timeout in either viewport. Tablet behaviour is described from measured stylesheet breakpoints rather than from a separate tablet capture, and exact mid-range spacing between the stated breakpoints is not verified beyond those rules.
- The tall scroll track and pinned scenes must not cause horizontal scrolling at any width; the page explicitly hides horizontal overflow.

## What does not exist

- No pricing section, pricing table, plan comparison, or checkout.
- No testimonial, client logo wall, case-study grid, blog, news list, or article page.
- No product screenshot, dashboard mock-up, feature checklist, integration grid, or frequently-asked-questions accordion.
- No search box, language switcher, theme toggle, or account sign-in.
- No privacy pop-up of any kind.
- No chat widget, help bubble, or back-to-top button.
- No secondary pages in the replica beyond a placeholder privacy-policy link; the entire experience is the single scroll journey, the contact dialog, and the mobile menu.
- No real brand names, real social-network names, real email addresses, or real external links anywhere in the build.

## Build

Build a single self-contained page. Structure it as: a fixed header; a main region containing one tall scroll track of about 11,500px; inside the track, a pinned stage holding the opening scene, the abilities scene, the how-it-works scene, the dark backdrop layer, the particle layer, the canvas sequence layer, and the footer scene; then the contact dialog, the mobile menu, and the loading screen as overlays.

Implement the scroll journey with a scroll-scrubbed timeline: map overall scroll progress across the track to scene states, so scrolling down advances the film and scrolling up reverses it exactly. Anchor positions for "abilities" and "how it works" should be derived from the timeline progress of those scenes, so header and footer links move the visitor to the correct point in the journey rather than to a static document offset. The canvas layer should draw a simple generated sequence — for example contour lines or particles shifting with progress — using placeholder artwork drawn in code, advancing frames in step with scroll and idling through a 150-frame, five-second loop at the start. The step diagrams are small looping vector animations drawn in code or as labelled placeholder boxes.

Apply the seven measured colours as named variables, the proportional root scaling, and the two type characters described in the palette section. Use the exact fictional copy, line breaks, and colour-per-line treatment specified for each scene. Wire the header colour switch to the arrival of the dark scene, the contact dialog to both contact triggers with scroll locking and a close control, and the mobile menu to the burger control with the same scroll locking. The form must not transmit data. Provide the stacked fallback for reduced-motion visitors and for any environment where the pinned sequence cannot run, so every scene remains readable in order: greeting and promise, four statements, three steps, footer.

## Verify

- The page opens on soft sand with "Meet Marlember" bottom-left, the multi-colour promise bottom-right, the "Scroll down" label, and the fixed header in espresso — with no button, badge, or extra element in the opening scene.
- Scrolling advances one scene at a time: statement lines exit at staggered distances, the four abilities statements appear individually over the particle layer, the background turns vivid black for the three steps while the header turns soft sand, and the footer rises into place at the end. Scrolling up reverses every step.
- Header links reach the abilities and how-it-works points of the journey; "stay connected" and "CONTACT US" open the contact dialog; the dialog closes and restores scrolling; submitting sends nothing.
- Only the seven specified colours appear, ember is the sole accent, and no gradient, blue, green, or purple is present anywhere.
- Header-link colour changes and footer-link visibility changes run at 375ms ease, and the opening background fade runs at 400ms ease; no other millisecond duration is presented as measured, and the scroll sequence is scrubbed rather than timed.
- At phone width the burger menu opens a full-screen black menu with the four large links, the opening statement uses the phone line breaks, the side label is hidden, steps stack in one column, and footer links stack in rows, with no horizontal scrolling.
- With reduced motion enabled, the scenes present stacked and legible with no pinned sequence, drifting particles, or line travel.
- A text search of the finished build finds no real brand, product, person, place, or social-network name, no real domain, and no pop-up banner element; every link is a placeholder and every image is a labelled placeholder or drawn vector shape.
