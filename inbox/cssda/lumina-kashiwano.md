---
title: Aurelle Skin Atelier
sourceUrl: https://miodaikanyama.com/
siteType: Health & Wellness
author: agot
tags: beauty-salon, reservation-only, serif, beige, scroll-reveal
---

# Aurelle Skin Atelier

## Role

You are a senior front-end developer building a quiet, editorial, reservation-only beauty salon homepage. You are comfortable with full-viewport looping video placeholders, character-by-character title reveals, wave-set display lines, smooth scrolling, intersection-triggered reveals, a full-screen menu overlay, and a long page composed like a printed essay rather than a sales funnel. Every visual decision should feel calm, precise, and expensive without ever becoming loud.

## Goal

Build "Aurelle Skin Atelier", a fictional appointment-only skin and wellness salon that receives only a very small number of guests each day. The homepage argues one gentle idea from top to bottom: caring for your skin is a way of treating yourself carefully, that small confidence becomes a first step, and beauty is therefore a beginning rather than a finish line. The visitor moves through a cinematic hero, a concept statement, two quality chapters about privacy and about material and light, an excellence chapter about people and trusted products, a journal of three stories, three news notes, a glimpse of everyday life in a photo strip, and a closing invitation to book a consultation above a footer with a second looping video backdrop. Every name, place, date, and sentence is fictional. No real salon, architect, neighbourhood, client, or product is named anywhere.

## Rules

- One long homepage with a fixed header, a full-screen menu overlay, and anchor-like links to fictional concept, treatments, story, news, and reservation pages. Those destination pages are placeholder links; only the homepage is built.
- All copy is fictional English written for Aurelle Skin Atelier. Do not quote or translate any real salon copy, and do not name a real city district, architect, founder, therapist, brand, or publication.
- Photography and film are labelled placeholder boxes with descriptive alt text such as "placeholder: morning light across a plaster treatment room". Never use a real person's photograph, a real interior photograph, or a real product image.
- The hero and the footer each carry a muted, looping, inline video placeholder with a poster frame. Portrait viewports receive a tall crop; wider viewports receive a wide crop. Playback is decorative, carries no sound, no controls, and no captions track because there is no speech.
- Motion is slow and breath-like. Nothing bounces, spins for attention, or snaps. Reveals take eight hundred milliseconds or longer, titles resolve out of blur, and display lines settle with a soft wave.
- The page must read completely with animation disabled: every heading, paragraph, date, and link appears in the same order, fully opaque, with no content hidden behind a reveal state.
- Booking is an invitation, not a transaction. There is no price list, no calendar widget, no account, and no form on the homepage. The single conversion action is a consultation reservation link.
- Contact details, if shown at all, use reserved example addresses such as hello@aurelle-atelier.example and social links point to example profiles. No telephone number and no street address appear.
- Respect reduced motion throughout: reveals become instant or a short fade, the wave and blur effects are removed, smooth scrolling is disabled, and the video placeholders show their poster frames only.

# Replica Specification

## §1 Palette and type

The palette is warm beige paper under deep indigo ink, with earthen browns for secondary text and hairlines. Measured values from the stylesheet:

- Ink indigo: #171c61, also used at reduced alpha for veils and shadows, for example #171c6133, #171c614d, and #171c6180.
- Paper beige: #fdf6f0, the lightest ground, with translucent variants #fdf6f033 and #fdf6f0b3 over imagery.
- Beige ground: #ebe1d8 for large quiet panels, and a deeper beige #e7dacf for alternating chapters.
- Beige dark: #d5bca6 for rules, captions, and quiet emphasis.
- Earthen browns: #6e574c, #503a28, #835848, and a clay accent #ad6347, used sparingly for small labels and link states.
- White: #ffffff for raised cards and for text over the darkest video frames, with a translucent white #ffffffb3 for softened captions.
- Transparent black shadows at roughly ten percent alpha, written as #0000001a, for the faintest elevation under cards.

There is no bright accent colour. Emphasis comes from scale, spacing, italic contrast, and the indigo ink against beige. Buttons are beige or indigo with the opposite ink, never a saturated fill.

Typography pairs two serif voices. Body and headings in the primary language use a refined mincho-style serif stack with generous line height, around one point seven to two point two for essay paragraphs, and slight horizontal compression on some display lines so the strokes feel engraved rather than typed. English display words, chapter numbers, and italic asides use an elegant italic serif with old-style proportions. Small labels are set in the same serif at eleven to thirteen pixels with very wide letter spacing, often a third of an em or more, so a short word occupies a long, quiet line. Display sizes are fluid and viewport-derived: hero words scale with viewport width on a fourteen-hundred-and-forty-pixel design canvas, body text steps between roughly twelve and sixteen pixels, and chapter titles reach the mid-thirties of pixels on desktop while staying near twenty-six pixels on small screens. Numbers, dates, and the fraction-like chapter markers use the italic serif so they read as annotations, not data.

Layout is fluid and poster-like. Spacing units are derived from viewport width against the design canvas, with a parallel set of units for a four-hundred-pixel mobile canvas, so margins, image widths, and offsets scale proportionally instead of jumping at breakpoints. Content columns are deliberately asymmetric: text blocks float left or right with widths near twenty-one to thirty-one percent of the canvas on desktop, images occupy a little over half the width of their column, and large empty beige fields separate chapters. Hairline rules grow from zero to full width when their chapter arrives.

Signature motion tokens measured in the stylesheet: a default transition of 800ms with cubic-bezier(0.16, 1, 0.3, 1); reveal durations of 800ms, 1000ms, 2000ms, and an extra-slow 3600ms for the longest fades; delay steps of 100ms from 100ms to 800ms; and a menu stagger whose items open at 260ms, 340ms, 420ms, 500ms, 580ms, and 660ms. Rendered capture confirms these values, with most keyframe animations reported at linear easing in the browser even where the design intent is a soft ease; record both, and build with the declared curves while keeping the rendered durations.

## §2 Header and full-screen menu

A fixed header sits above the hero. On the left, the wordmark reads AURELLE in spaced capitals with a small second line naming the atelier. On the right, a compact reservation pill with a blurred beige backdrop invites the visitor to book, labelled in English with a smaller secondary line beneath. A menu button with two horizontal strokes and the words open menu sits at the edge; its label is available to assistive technology in full.

Opening the menu covers the viewport with a beige panel. Six destinations appear in a column: concept, treatments and menu, story, news, and visit and reservation, each with a large English word and a smaller secondary caption. Items arrive one after another using the measured open delays of 260ms through 660ms in 80ms steps, rising and fading over 800ms, while the close control fades in last. Closing reverses the panel with no stagger delay, so the menu leaves promptly. While the menu is open, page scrolling is locked, focus moves to the close control, and the reservation pill remains reachable. The header sub-panel shifts its top margin over 1000ms with cubic-bezier(0.19, 1, 0.22, 1) when the header state changes, a small mechanical settle that rendered capture recorded directly.

## §3 Hero film and opening statement

The hero fills the viewport with the looping video placeholder: slow light moving across plaster, linen, and a treatment bed, graded toward beige and indigo shadow. A poster frame of the same scene shows before playback and whenever motion is reduced. Over the lower half, the salon name appears in two large lines, followed by the tagline "Beauty, your beginning." in the italic serif. Each character of the title resolves individually from blur and reduced brightness to full clarity over 1000ms, with per-character delays scattered between roughly 0ms and 650ms so the line gathers like breath on glass rather than marching in order. Rendered capture recorded more than two hundred of these character events at 1000ms, plus a slower set at 2000ms for the largest words.

Beneath the title, three short lines state the promise: from beauty to confidence, from confidence to a new step, and through beauty we create the beginning of your life. These lines use the wave reveal: each block starts offset below its resting place, overshoots slightly upward at twenty percent of a 2000ms cycle, settles through a smaller offset at sixty percent, and rests at zero. Wave blocks are delayed at 0ms, 150ms, 300ms, 450ms, and 600ms across the hero and later chapters, and rendered capture recorded well over one hundred wave events at 2000ms. A scroll hint, a thin line with a small arrow, rests at the bottom edge and draws itself in when the hero settles.

## §4 Concept chapter

The concept chapter opens with a small label, Concept, followed by a long essay paragraph in the mincho serif at a relaxed measure. The fictional text explains that tending your skin is a way of treating yourself with care, that a day spent treating yourself carefully makes it a little easier to trust yourself, and that this small confidence encourages a new challenge, which widens your world again. It closes by restating the arc from beauty to confidence and from confidence to a new step, and by promising that the atelier creates beginnings through beauty.

The paragraph reveals in masked lines: a mask sweeps across each line over the extra-slow 3600ms duration used by the longest fades, so text appears as if light were moving across paper. A discover more link with a growing underline and a sliding arrow leads to the fictional concept page. Beside the text, a tall placeholder image of hands resting on warm stone scales gently from one point one to one while its clip inset opens to the full frame, the scale-in effect measured in the stylesheet.

## §5 Quality chapter one: privacy and few guests

The first quality chapter is numbered with a roman numeral and the word Quality in the italic serif. Its headline promises a quiet luxury: only a very few guests each day, in a calm residential setting. The body explains that the atelier sits in a neighbourhood known for understatement, that stepping inside reveals the stillness a fully reserved schedule makes possible, and that for the length of the visit the space belongs entirely to one guest. It ends by naming the experience the salon most wants to deliver: time alone with yourself, in a place made with complete care.

Layout alternates a wide placeholder image of an empty reception room with a narrow floating text column. Headline lines use the wave reveal at 2000ms with 150ms and 450ms delays, body lines fade upward from a forty-pixel offset over 800ms, and a hairline rule scales from zero to full width. A small caption under the image notes the two-guest maximum in fictional terms: one room, one guest at a time, never a waiting crowd.

## §6 Quality chapter two: material, light, and the room

The second quality chapter keeps the same numbering device and turns to the room itself. Its headline promises private time in a space refined through material and light. The body describes a single room designed by a fictional architect, where materials that grow more beautiful with age meet a lighting plan calculated down to the shading of the ceiling a guest sees while lying down. A quiet aroma fills the stillness, and privacy wraps the whole visit.

Placeholder imagery shows a ceiling detail, a stone basin, and a linen curtain in three staggered frames. Each frame reveals with a clip from the top, inset closing from one hundred percent to zero over 800ms, while its inner image settles from a slight scale. Captions name the materials in fictional terms: lime plaster, smoked oak, unglazed ceramic, and washed linen. No real architect, material supplier, or building is referenced.

## §7 Excellence chapter: people and trusted products

An excellence chapter opens with the line "Excellence, without exception." set very large, each word on its own line, resolving from blur over 2000ms with delays near 320ms, 400ms, and 480ms. A secondary line promises certainty that is more than words.

Below, three commitment panels rotate or stack depending on viewport. The first says that quality lives in people: philosophy, space, and care are finally shaped by hands and experience, and deeply experienced therapists deliver the visit. The second says the salon chooses only what professionals at home and abroad continue to trust, selecting products and devices by the fact of long use rather than by trend. The third repeats the promise from the equipment side: reasoned device selection, treatment and consultation that draw out its value, and therapists with knowledge and judgement. Panels enter from below and leave upward using the slide-in and slide-out keyframes at 800ms, with the incoming panel delayed just enough that the two never overlap awkwardly. On desktop the panels cross-fade in a fixed stage; on mobile they stack as three calm cards. Small roman numerals and the repeated commitment label act as furniture, not navigation.

## §8 Journal stories

A journal chapter titled "A view on beauty and wellness" presents three fictional articles in an asymmetric editorial grid. The first is a self-care piece about the night routine therapists actually keep for days without treatment. The second is an interview about a room that grows more beautiful with age, speaking with the fictional architect about design intent. The third is an interview about how the salon name was chosen, speaking with a fictional founder about the origin of the name. Each card carries a placeholder image, a fictional date written as year, month, and day, a category label such as Selfcare or Interview, and a two-line title. Cards reveal with the scale-Y fade: from seventy percent vertical scale and zero opacity to full height and full opacity over 2000ms, delayed at 100ms through 800ms across the grid. Hovering a card scales its image to one hundred and five or one hundred and ten percent over the default 800ms curve and slides the arrow beside the title. A view all link closes the chapter.

## §9 News notes

A latest news chapter lists three short fictional notices in ruled rows: online reservations have opened, a second fictional location will open on a stated winter date, and the website has been published. Each row shows the date, a category such as Notice or Opening hours, and the headline, with a slash icon separating the fields. Rows fade in over 600ms as they enter, the rule above each row grows from the left, and hovering a row shifts its headline a few pixels while the arrow slides through and fades, using the arrow keyframes that translate from zero to one hundred percent while opacity rises, then leave with opacity falling by seventy percent of the cycle. A view all link ends the list. Dates are fictional and no real opening, address, or announcement is reproduced.

## §10 Everyday glimpse and social strip

A glimpse chapter titled "A glimpse of everyday life at the atelier" shows a strip of small placeholder photographs: morning light, folded towels, a ceramic cup, leaves at the window, and the treatment bed made ready. The strip drifts slowly or scrolls horizontally on touch devices, each frame slightly rotated or offset so it feels like a contact sheet rather than a gallery. A single social link invites the visitor to follow along, labelled as opening in a new tab, pointing to an example profile. Frames reveal with the masked fade at 800ms, staggered by 50ms steps from the inline delay values measured on the page, such as 0ms, 50ms, 100ms, 150ms, 200ms, 250ms, and 300ms.

## §11 Reservation invitation and footer

The closing chapter is headed Access and Reservation, with the promise that what lies ahead is your new beginning. The body notes that beauty and self-reflection differ for every person, and invites the visitor to confirm the feeling in the actual space and in consultation. A large get started link, captioned as booking a consultation, carries the growing underline and sliding arrow used throughout.

The footer repeats the wordmark, the tagline, and the five destination links, plus example social and messaging links labelled as opening in a new tab, a fictional operating company line, and a copyright line with the fictional brand. Behind the footer, the second looping video placeholder plays a slower, darker version of the hero light, with a tall crop on portrait screens. Footer text fades in over 3600ms, the slowest duration on the page, so the page ends the way it began: gradually.

## §8A Motion Table

Capture honesty: rendered capture of the reference homepage recorded five hundred and sixty-one genuine animation events during load and a stepped scroll, dominated by character title fades, wave display lines, and masked reveals. That count is the evidence base for the rows marked CDP. Stylesheet rows are measured from declarations and custom properties, and script rows from literals in the bundle. Where the browser reported linear easing for keyframe animations whose design tokens declare a soft ease, both are recorded: build with the declared curve, keep the rendered duration. The smooth-scroll helper is a lenis-style library configured with a duration of four hundred milliseconds; a free alternative is native scrolling with CSS scroll behaviour, accepting a less weighted feel. Intersection observers use root margins of zero, fifty, and one hundred pixels, and one tall two-hundred-percent margin for early chapter preparation, with a threshold of zero.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Page load | Whole page body, opacity | 0 to 1 | 500ms | linear rendered | CDP |
| Load and scroll | Title characters, filter blur brightness and opacity | blurred dim to clear full | 1000ms, per-character delays 0ms to 650ms | linear rendered, soft ease declared | CDP |
| Scroll into view | Title and label lines, filter and opacity | blurred dim to clear full | 800ms, delays 600ms and 650ms typical | linear rendered | CDP |
| Scroll into view | Largest display words, filter and opacity | blurred dim to clear full | 2000ms, delays 320ms to 480ms | linear rendered | CDP |
| Scroll into view | Wave display blocks, translateY | below rest, overshoot above, settle to zero | 2000ms, delays 0ms, 150ms, 300ms, 450ms, 600ms | linear rendered | CDP |
| Scroll into view | Journal and panel cards, scaleY and opacity | 0.7 and 0 to 1 and 1 | 2000ms, delays 100ms to 800ms in 100ms steps | linear rendered | CDP |
| Scroll into view | Long essay lines, mask position | mask right to mask left revealing text | 3600ms | linear rendered | CDP |
| Chapter change | Commitment panels, translateY | below stage to rest, rest to above stage | 800ms in and 800ms out | linear rendered | CDP |
| Header state change | Header sub-panel, margin-top and transform | offset to rest | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP |
| Scroll | Header and overlay veils, opacity | hidden to shown | 800ms | cubic-bezier(0.77, 0, 0.175, 1) | CDP |
| Menu open | Menu items, transform and opacity | lowered faded to rest | 800ms, open delays 260ms to 660ms in 80ms steps, close delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) declared | CSS |
| Hover | Card images, scale | 1 to 1.05 or 1.1 | 800ms default | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Hover | Link underlines, scaleX and background size | 0 to full width, origin flips side | 800ms default | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Hover | Link arrows, translate and opacity | 0 and 0 to 100 percent and 1, leaving fades by 70 percent | 800ms | ease declared | CSS |
| Scroll into view | Body blocks, translateY and opacity | 40px and 0 to 0 and 1 | 800ms | ease declared | CSS |
| Scroll into view | Image frames, clip-path inset | inset 0 0 100 percent to inset 0 | 800ms | ease declared | CSS |
| Scroll into view | Placeholder images, scale and clip | 1.1 with inset to 1 full frame | 1000ms | ease declared | CSS |
| Scroll into view | Hairline rules, scale | 0 1 to 1 | 800ms | ease declared | CSS |
| Always | Hero and footer video placeholders, playback | poster to muted loop | continuous, portrait and wide crops | none | CSS |
| Scroll | Page scrolling, smooth-scroll weighting | native steps to weighted glide | 400ms smoothing duration | library easing | JS |
| Scroll into view | Reveal observers, class toggle | unrevealed to revealed at threshold zero | root margins 0px, 50px, 100px, one at 200 percent | none | JS |
| Reduced motion | Reveals, wave, blur, video, smooth scroll | animated to instant, poster only, native scroll | removed or 1ms | none | CSS |

Library guidance: build reveals with IntersectionObserver and CSS keyframes, which is the free approach and matches the measured behaviour. A lenis-style smooth-scroll package is optional; if used, configure a 400ms duration and disable it under reduced motion. No animation framework is required, and none should be added for its own sake. Scroll behaviour is reveal-once: chapters animate when they first enter and then rest, they do not scrub with scroll position, and scrolling back up does not replay them.

Reduced-motion fallback for every row: content appears immediately at full opacity, titles are clear without blur, wave blocks rest at zero offset, panels stack statically, the menu opens without stagger, and both video placeholders hold their poster frames. The reference stylesheet already collapses animation and transition durations toward zero under a reduced-motion preference; extend that spirit to the script-driven reveals and smooth scrolling.

## Responsive

Breakpoints measured in the stylesheet: a main step at 782px separating the mobile canvas from the desktop canvas, with further steps at 400px, 640px, 1024px, 1440px, and 96rem, plus a short-viewport rule for wide but low windows and a hover-capable rule so hover effects only apply where hovering exists. Below 782px, floating text columns become full width, wave blocks centre or anchor to the edges of the hero, journal cards stack in one column with portrait image ratios near two hundred and twelve by two hundred and eighty-two, and the reservation pill hides in favour of the menu. The hero and footer video placeholders switch to tall portrait crops whenever the aspect ratio is at or below one to one. Display type scales with the four-hundred-pixel mobile canvas so headlines never overflow; rendered mobile capture at three hundred and ninety pixels wide showed no horizontal overflow on a page roughly thirteen thousand pixels tall. Touch targets for menu, reservation, and card links stay at least forty-four pixels tall.

## What does not exist

There is no price list, no treatment menu with amounts, no booking calendar, no account or log-in, no contact form, no map embed, no chat widget, no cookie banner in the captured homepage, no testimonial carousel, no before-and-after imagery, no staff directory with real names, and no e-commerce. There is no dark mode toggle and no language switcher on the homepage. The treatments, concept, story, news, and reservation destinations are placeholder links only; building those pages is out of scope. Nothing on the page plays sound, and nothing autoplays with audio under any circumstance.

## Build

Build a single static homepage with semantic landmarks: header, navigation overlay, main with one section per chapter, and footer. Use CSS custom properties for the palette, the two serif stacks, the 800ms default transition with cubic-bezier(0.16, 1, 0.3, 1), and the reveal duration and delay steps so timing stays consistent. Split title text into character spans on the server or at build time, preserving an accessible full-text label on the heading and hiding the decorative spans from assistive technology. Implement reveals with one IntersectionObserver per root-margin group, adding a revealed class once. Implement the menu as a dialog-like overlay with focus management, escape to close, and scroll locking. Video placeholders are muted, looping, inline, and decorative, with poster frames and portrait and wide sources selected by aspect-ratio media queries; provide a still-image fallback with the same labelled placeholder treatment. All imagery is labelled placeholder boxes with descriptive text, never real photography.

## Verify

Check that the page reads in full with JavaScript disabled and with reduced motion enabled, that no heading is hidden behind a reveal state, and that character-split titles announce as whole words. Confirm the menu opens with the 260ms to 660ms stagger, closes without delay, traps focus, and returns focus to the menu button. Confirm title characters resolve over 1000ms, wave blocks settle over 2000ms, essay masks sweep over 3600ms, and panels slide over 800ms. Confirm there is no horizontal overflow at three hundred and ninety pixels wide, that portrait viewports receive the tall video crop, and that hover effects do not stick on touch devices. Finally, search the finished page for any real salon name, place name, person name, price, telephone number, or non-example link, and confirm the count is zero.
