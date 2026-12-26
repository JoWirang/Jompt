---
title: Blankfield Works
sourceUrl: https://nullstudio.net/
siteType: Agency & Studio
author: agot
tags: branding agency, motion design, 3d visuals, monochrome portfolio, bold typography
---

# Blankfield Works

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page site for a fictional branding, graphic design, motion, and three-dimensional visual agency. Work only from this specification. Every name, client, person, project, statistic, and contact detail below is invented. The page is a stark monochrome composition: near-black ink on white and pale grey, enormous tight-tracked type, duplicated marquee-like wordmarks, project tiles, numbered service rows, a showreel panel, animated counters, a small team row, and a contact form above a black footer. Motion is the product being sold, so entrances are large, slow, and confident, while the resting layout remains perfectly legible without any animation.

## Goal

Produce one self-contained homepage that persuades a prospective client to start a project. The page opens with an oversized wordmark and a one-sentence promise, lists client categories, shows two flagship project tiles, argues why the agency delivers, enumerates four numbered services with category chips, presents an about and showreel block, animates four proof counters, introduces three invented team members with a recruitment invitation, and closes with a project enquiry form and footer. A video showreel exists in the reference experience; in this rebuild it is a labelled placeholder panel with a play affordance and poster composition, never an external media file. Entrances rise from far below with fading, headline words stagger upward, and a slow horizontal drift keeps the hero wordmark alive.

## Rules

- Use only the fictional name Blankfield Works and invented copy. Do not reproduce any real agency name, client, project title, person, role pairing, email address, or social handle.
- All imagery and video are labelled placeholder boxes composed with CSS and inline SVG. Never hotlink a photograph, poster frame, logo, or video file.
- Contact details use the reserved example domain, for example hello@blankfield.example inside a mail link in the middle of a sentence, never followed by sentence punctuation.
- Never print a currency symbol or currency code, and never state a fee, budget, or rate.
- Counters and statistics are invented and must be labelled as illustrative in an accessible note; do not present them as audited results.
- The full page must be readable with scripting disabled. Entrance starting states such as near-zero opacity and large vertical offsets may only be applied when scripting is available and motion is allowed.
- Respect reduced-motion preferences: no marquee drift, no scrubbed movement, no counter animation, and no staggered rise may run for a reader who prefers reduced motion.
- Keep visible keyboard focus on the near-black field, semantic landmarks, labelled form fields, and touch targets of at least 44 by 44 pixels.
- Accuracy note: this specification was assembled from served markup, inline stylesheet measurement, and rendered animation capture in a headless browser rather than a live interactive browsing session. States not triggered during capture are labelled CSS-measured or JS-measured. The small-viewport pass rendered successfully, and breakpoint behaviour also draws on the measured media queries. Duplicated blocks in the served markup represent responsive variants; build each section once and adapt it with media queries.

# Replica Specification

## §1 Palette and type

The palette is deliberately monochrome with one electric accent used only inside mock interface details:

- Ink: #0A0A0A, the dominant text and dark-field colour. A second near-black, #090909, is used for large display text and the footer field; treat the two as one ink family and never place them side by side as if they were different colours.
- True black #000000 appears in borders, icon strokes, and the deepest panels.
- White #FFFFFF is the main light field and the text colour on ink.
- Pale grey panel: #F5F5F5. Hairline and chip borders: #E7E7E7 and #E3E3E3. Mid grey for secondary text on white: #999999, with #878787 for large secondary labels and #313131 for dense secondary copy. Dark panel grey: #383838, with #121212 and #050505 as near-black panel steps.
- Electric blue #0099FF appears sparingly as a link, focus, or selection accent inside placeholder interface details. It must remain a trace colour; the page reads black and white.

Typography is a tight grotesque sans in the Inter family with system fallbacks, weight 500 for most text, weight 600 for emphasis and buttons, and weight 700 only inside bold display fragments. Letter spacing is strongly negative on display text, around -0.04em, relaxing to -0.02em on headings and normal on body copy. Line height is 1.2em on display lines, 1.3em on sub-headings, and 140 percent on body paragraphs. Paragraph spacing tokens of 20 pixels and 0 pixels both occur; use 20 pixels between prose paragraphs and 0 inside stacked display lines.

Scale: the hero wordmark spans nearly the full viewport width, roughly 180 to 240 pixels on a wide desktop, built from individually spaced letters. The promise sentence beneath it is 28 to 36 pixels. Section display headings such as the projects and services titles are 72 to 110 pixels on desktop. Service titles are 40 to 56 pixels. Body copy is 16 to 18 pixels, small labels and category chips are 13 pixels, and footer text is 14 to 16 pixels. On a 390-pixel phone the rendered capture measured a 19-pixel first-level heading for the promise sentence, with no horizontal overflow; the giant wordmark scales down proportionally and may wrap into two lines. Use fluid clamp sizing so type never overflows its column.

Layout is full-bleed with 24-pixel gutters on mobile, 48 pixels on tablet, and 80 to 120 pixels on wide desktop. Sections are separated by hairlines and large vertical padding of 96 to 160 pixels on desktop, 64 to 96 on mobile. Corners are mostly square; project tiles and the showreel panel use a 25-pixel radius, chips and buttons are fully rounded pills, and the contact card uses a 24-pixel radius. Shadows are absent or extremely soft; separation comes from ink fields, hairlines, and scale contrast.

## §2 Header and navigation

The header is a slim bar over the white field: wordmark at the left, navigation items Home, Projects, and Contact in the centre or right, and a pill button at the far right. A fuller menu variant lists Home, Projects, and Contact as large rows with Privacy Policy and Terms of Service links and a copyright line beneath, suggesting an overlay menu; implement it as an accessible overlay opened by a menu button, with escape-to-close and focus return. Link colour transitions over 200 milliseconds with cubic-bezier(0.44, 0, 0.56, 1), the one explicit link transition measured in the stylesheet. The current-page link is ink at full opacity; inactive links sit at sixty percent opacity and brighten on hover and focus. The header remains visible while scrolling, shrinking its vertical padding slightly after the hero, but it must never cover section headings when anchor links are followed; add scroll margin to every section.

## §3 Hero wordmark and promise

The hero opens on white with the agency name set as enormous spaced letters across the width, followed by a repeated wordmark line that drifts horizontally, evoking a marquee. Rendered capture recorded a ten-second linear Web Animation on the centred hero wordmark element and a 2100-millisecond entrance with cubic-bezier(0.56, 0.22, 0.05, 0.99) on the same element family. Implement the entrance as the wordmark rising and settling over 2100 milliseconds with that easing, and the drift as a slow ten-second linear horizontal loop of a duplicated wordmark strip, translating by one copy width so the loop is seamless. Pause the drift on hover and remove it entirely under reduced motion, leaving a single static wordmark.

Beneath the wordmark, the promise sentence reads in the spirit of: "At Blankfield Works, we craft impactful branding, graphic design, motion design, and three-dimensional visuals, creating bold identities that carry brands everywhere." Set it as a first-level heading at 28 to 36 pixels on desktop and 19 pixels on a 390-pixel phone, weight 500, tight tracking, maximum width near 900 pixels. A small copyright-style line and a repeated wordmark fragment flank the promise as decorative furniture. The hero bottom edge carries a hairline and a scroll hint label such as "Selected work below" with a downward arrow that does not bounce continuously.

## §4 Client strip

A section labelled "Our clients" with a year-range caption in the spirit of "Our clients, recent seasons" explains that these are companies the creatives have worked with. Because every client here is invented, show six to eight placeholder wordmarks: simple geometric glyphs paired with invented names in muted grey #999999, each in a bordered cell. Logos brighten from sixty percent to full opacity on hover over 200 milliseconds. Do not imitate any real logo, league, team, or brand. On mobile the cells form two columns; on desktop they form a single row or two rows of four. An accessible note states that client marks are illustrative placeholders.

## §5 Projects

The projects section opens with an eyebrow in the spirit of "Blankfield, selected" and a display heading "Projects." at up to 110 pixels, with a year caption at the right. An introductory sentence explains that the agency has helped businesses across industries reach their goals and presents recent work. Two flagship tiles follow, each a large rounded placeholder panel with an invented project title, a year tag, and category labels. Invent titles in the spirit of a wellness identity programme and a broadcast awards identity, with categories such as Branding, Visual Identity, Merchandise, and Broadcast. Tiles alternate ink and pale grey fields with abstract SVG compositions: concentric arcs for one, a bold diagonal slash and circle for the other.

Tile media scales from 1 to 1.04 on hover over 600 milliseconds with cubic-bezier(0.44, 0, 0.56, 1) while the title arrow slides eight pixels right; this hover is a design inference from the measured link easing, so keep it smooth and disable it on touch. Tiles enter rising 90 to 180 pixels with fading as they scroll into view, matching the large initial offsets measured in the served markup. Each tile is a single link with a clear accessible name combining title and categories. Below the tiles, a pill button labelled "View all projects" anchors to the contact section in this one-page rebuild.

## §6 Why choose us

A persuasion section repeats its eyebrow "Why choose us" as a stacked decorative label, then sets a display statement whose words rise one by one: in the spirit of "Design that delivers, every time. We craft branding, design, and motion that make impact." Served markup shows each word starting at opacity 0.001, translated down 20 pixels, as an inline block. Implement the entrance exactly that way when motion is allowed: words fade and rise 20 pixels, staggered by 40 milliseconds, each over 700 milliseconds with cubic-bezier(0.44, 0, 0.56, 1), triggered when the statement enters the viewport. The duration and stagger are JS-measured in spirit from the initial states rather than captured, so label them as such in code comments. Without scripting or with reduced motion, the statement is simply present at full opacity.

## §7 Services

The services section is headed "Services." with a count caption "(4)" and an eyebrow "Some of what we do". Four numbered rows follow, each with a large index such as (001), a title, a paragraph, a Categories label with pill chips, and a repeated title fragment at the row edge as decorative echo text. Rows are separated by hairlines and expand or highlight on hover with a pale grey wash over 200 milliseconds.

Row one, Branding and identity: distinctive, memorable brand experiences that communicate values and create emotional connections. Chips: Brand Identity, Logo Design, Brand Voice, Colour Systems, Brand Guidelines, Merchandise Design. Row two, Social media: strategic, data-driven campaigns that build awareness and connect with the target audience. Chips: Social Media, Branding, Visual Identity, Art Direction, Event Direction, Visual Structure. Row three, Motion design: bold motion for higher visibility, better engagement, and stronger identity. Chips: Three-Dimensional Scenery, Logo Animation, Animated Brand Reveal, Motion Branding, Animated Broadcast Package, Product Animation. Row four, Web design: modern, responsive, user-friendly websites that engage visitors and drive conversions. Chips: Branding, Web Design, Rebranding, Interface Design, Guidelines, Visual Identity.

Service rows enter rising 100 to 250 pixels with fading, the largest offsets measured in the markup, staggered by row. Chips are 13-pixel pills with hairline borders; on hover a chip fills ink and its text turns white over 200 milliseconds. Keep every chip as plain text, not a link, unless it anchors to the contact form.

## §8 About and showreel

An about block headed "About us" carries two short paragraphs: the agency is a creative team focused on branding, design, motion, and three-dimensional work, creating bold visuals and identities that make brands stand out; and an invitation to see how the team blends design and motion to craft work with impact. Beside or below the text sits the showreel panel: a wide rounded placeholder in ink with an abstract animated-looking composition of arcs and a diagonal, a centred circular play button, and the caption "Watch showreel" with a season tag. The reference experience includes real video; this rebuild must not embed or hotlink any video file. Activating the play button may swap the poster composition for a second labelled placeholder state reading "Showreel placeholder" with a close control, demonstrating the interaction without media. A "Get started" pill button repeats as the section call to action, anchoring to contact.

## §9 Testimonials and counters

A testimonials section headed "Experiences." with a year caption presents four counters in a row, each starting from zero in the served markup and counting up when scrolled into view. Invented values, written as words in visible copy where practical and as numerals only inside the counter itself: a large count of advertising impressions managed, a count of successful projects launched, a client satisfaction rate, and a count of esports organisations and brands collaborated with. Because these are invented, add a small accessible note that figures are illustrative. Counter animation runs over 1600 milliseconds with an ease-out curve, triggered once on entry, and shows final values immediately under reduced motion or without scripting. This count-up is JS-measured from the zero starting values in markup, not captured as a rendered event. Beneath the counters, one invented testimonial quotation in large type praises long-term thinking, attributed to an invented marketing lead at an invented company, with an initial-based avatar placeholder.

## §10 Team and recruitment

A team section headed in the spirit of "Creatives behind Blankfield Works" introduces three invented members with roles such as Graphic Designer and Motion Designer, each with a portrait placeholder box showing abstract shapes and initials, never a face. Beside them, a recruitment card headed "Be part of our mission" invites collaborators to apply, with an Apply now pill button anchoring to contact, and a paragraph about believing great work comes from collaboration and working closely so every project meets its goals. Member cards rise 90 pixels with fading on entry, staggered by 80 milliseconds. Names must be clearly invented and must not match any real person pairing.

## §11 Contact

The contact section is headed "Have a project in mind" and "Let us talk." Copy invites the reader to describe a branding, motion, or ideas project, promising a quick response and clear next steps: after a consultation, a detailed plan and timeline. A card for an invented team lead offers an "Ask directly" link writing to hello@blankfield.example in the middle of a sentence. The form has three fields, Your name, Email, and Message, each with a visible label and required marker, plus a Send Message pill button. Submitting agreement text references Terms and Privacy Policy links. Form inputs use the measured focus behaviour: a transition on the focused state supplied by a custom property in the reference stylesheet; declare it as border colour and shadow over 200 milliseconds with cubic-bezier(0.44, 0, 0.56, 1), with a two-pixel ink border and a soft grey ring on focus. The form must validate in the browser, announce errors accessibly, and on submit show a thank-you state without sending data anywhere. Never collect real personal data in this rebuild.

## §12 Footer

The footer is ink #090909 with white text. It carries the wordmark at display size, navigation links Home, Projects, and Shop, social links labelled with generic invented handles for two social platforms and a portfolio platform, a contact email link using the example domain mid-sentence, Privacy Policy and Terms of Service links, and a copyright line with an invented year and the words "All rights reserved". A closing line in the spirit of "Built with care" may appear; do not name any website builder platform. Footer links brighten from sixty percent opacity on hover over 200 milliseconds. The giant footer wordmark may echo the hero drift at very low opacity, but it must stop under reduced motion and never cause overflow.

## §8A Motion Table

Source labels follow this trust order: CDP means rendered animation capture in a headless browser and wins over CSS, which wins over JS or markup-measured initial states. Durations are milliseconds. Every row lists trigger, element and property, from-to values, duration, delay and stagger, easing, scroll behaviour, library with a free alternative, and the reduced-motion fallback.

| # | Source | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | CDP rendered | Page load, hero entrance | Centred hero wordmark transform and opacity | Offset and transparent to resting position at full opacity | 2100 / 0 / none | cubic-bezier(0.56, 0.22, 0.05, 0.99) | None; runs once on load | Web Animations API; free alternative is CSS keyframes with the same timing | Wordmark present immediately |
| 2 | CDP rendered | Page load, continuous | Hero wordmark strip transform | Start offset to one copy width offset, looping | 10000 / 0 / none | Linear | None; pause on hover | Web Animations API; free alternative is a CSS marquee keyframe | Static single wordmark |
| 3 | CDP rendered | Page load sequence | Hero supporting row transform and opacity | Raised offset to rest | 1250 / 2100 / none | Linear as rendered; declare the same | None; follows the wordmark entrance | Web Animations API; free alternative is delayed CSS keyframes | Immediate |
| 4 | CDP rendered | Page load sequence | Hero promise column transform and opacity | Raised offset to rest | 1250 / 2100 / none | Linear as rendered | None | Web Animations API; free alternative is delayed CSS keyframes | Immediate |
| 5 | CDP rendered | Page load sequence | Hero meta row at sixty percent opacity, transform | Raised offset to rest, opacity held at 0.6 | 1260 / 2040 / none | Linear as rendered | None | Web Animations API; free alternative is delayed CSS keyframes | Immediate |
| 6 | CDP rendered | Page load sequence | Hero bottom row transform and opacity | Raised offset to rest | 1250 / 2000 / none | Linear as rendered | None | Web Animations API; free alternative is delayed CSS keyframes | Immediate |
| 7 | CDP rendered | Page load sequence | Hero rounded media frame transform and opacity | Raised offset to rest | 1330 / 2050 / none | Linear as rendered | None | Web Animations API; free alternative is delayed CSS keyframes | Immediate |
| 8 | Markup-measured | Statement scrolls into view | Headline words opacity and translateY | Opacity 0.001 and 20px below to opacity 1 at rest | 700 / 0 / 40 per word | cubic-bezier(0.44, 0, 0.56, 1) declared | Trigger once at twenty percent visibility | Motion-style WAAPI helper; free alternative is IntersectionObserver plus CSS transitions | Words at full opacity |
| 9 | Markup-measured | Section scrolls into view | Cards and rows opacity and translateY | Opacity 0.001 and 90, 100, 170, 180, or 250px below to rest | 900 / 0 / 80 per item | cubic-bezier(0.44, 0, 0.56, 1) declared | Trigger once on entry; no scrub | IntersectionObserver plus CSS transitions; free alternative is GSAP ScrollTrigger | Immediate at rest |
| 10 | Markup-measured | Small labels scroll into view | Eyebrow words opacity and translateY | Opacity 0.001 and 10px below to rest | 600 / 0 / 30 per word | cubic-bezier(0.44, 0, 0.56, 1) declared | Trigger once on entry | IntersectionObserver plus CSS transitions | Immediate |
| 11 | CSS-measured | Hover or focus on links | Link colour and opacity | Sixty percent ink to full ink | 200 / 0 / none | cubic-bezier(0.44, 0, 0.56, 1) | None | Plain CSS transition | Instant change |
| 12 | CSS-measured | Form field focus | Input border and shadow | Hairline border to two-pixel ink border with soft ring | 200 / 0 / none | cubic-bezier(0.44, 0, 0.56, 1) declared from the focus custom property | None | Plain CSS transition | Instant focus ring |
| 13 | JS-measured | Counters scroll into view | Counter numerals | Zero to final invented value | 1600 / 0 / 120 per counter | Ease-out | Trigger once on entry | Hand-written requestAnimationFrame counter; free alternative is a small counting helper | Final values shown at once |
| 14 | Design inference | Hover on project tile | Tile media scale and arrow translateX | Scale 1 to 1.04; arrow 0 to 8px | 600 / 0 / none | cubic-bezier(0.44, 0, 0.56, 1) | None | Plain CSS transition | No scale; arrow still indicates the link |

Rendered capture notes: the successful variant used an early commit navigation without media blocking, a seven-second settle, hover probing, and stepped scrolling; it recorded thirteen genuine Web Animation events across seven distinct groups, listed as rows one to seven, with most groups appearing twice because responsive variants exist in the document. An earlier media-blocked commit variant recorded zero events, which is why media was left unblocked for the successful pass; no consent, loader, skeleton, player, or challenge artefact was counted. The linear easing on rows three to seven is the rendered value and wins over any assumed ease-out. The stylesheet contains almost no keyframes and only a handful of transitions, because entrance motion is driven by script-applied Web Animations from the measured initial states; rows eight to ten therefore carry declared durations. No reduced-motion block was measured in the stylesheet, so the fallbacks above are requirements of this rebuild, not observations.

## Responsive

Measured breakpoints cluster at 810 pixels and 1200 pixels: below 810 is the phone layout, 810 to 1199 is tablet, and 1200 and above is desktop, with several rules switching at 809.98 and 1199.98 pixels. Below 810 pixels: single column, 24-pixel gutters, promise heading 19 pixels as rendered at 390 pixels wide with no overflow, project tiles stacked, service rows stacked with chips wrapping, counters in two columns, team cards stacked, and the overlay menu pattern for navigation. From 810 pixels: gutters widen, client cells form rows of four, counters form one row of four, and service rows place index, text, and chips in columns. From 1200 pixels: the hero wordmark reaches full scale, display headings reach 72 to 110 pixels, project tiles sit side by side, and the contact form and team-lead card sit in two columns. Fluid type with clamp must prevent overflow between breakpoints, and the drifting wordmark strip must be clipped by its container at every width.

## What does not exist

There is no pricing, no rate card, no shop checkout despite a Shop footer link label, no blog, no case-study detail page in this rebuild, no real client logo, no real testimonial, no photograph, no embedded video file, no map, and no newsletter form. There are no currency amounts and no audited statistics. Do not add a cookie banner, a chat widget, or social feed embeds. The duplicated responsive blocks in the reference markup are variants of single sections, not separate content to repeat visibly.

## Build

Build one static page with semantic header, main, section, and footer landmarks, one first-level heading, and logical heading order. Define tokens as CSS custom properties with the exact hex values above. Apply entrance initial states only under a scripting-and-motion-allowed class, then animate with the Web Animations API using the exact durations, delays, and easings in rows one to seven; use IntersectionObserver for scroll-triggered rows. Compose every visual as CSS and inline SVG placeholders with accessible labels. Implement the overlay menu, showreel placeholder toggle, counters, and form validation with accessible state announcements. Keep the marquee clipped, pausable, and absent under reduced motion.

## Verify

Load the page and confirm the wordmark entrance runs 2100 milliseconds with cubic-bezier(0.56, 0.22, 0.05, 0.99), supporting hero rows follow at delays near 2000 to 2100 milliseconds over 1250 to 1330 milliseconds, and the wordmark drift loops over ten seconds linearly. Scroll each section into view and confirm word, card, and row entrances rise from their measured offsets once only. Hover links, chips, tiles, and client cells and confirm 200-millisecond colour changes. Focus each form field and confirm the ink border and ring, submit empty and confirm accessible errors, then submit valid invented details and confirm the thank-you state. Enable reduced motion and confirm no drift, rise, or counting occurs and all content is present. Disable scripting and confirm the complete page reads in order. Test at 360, 390, 810, 1200, and 1440 pixel widths for overflow and target size. Confirm every visual is a labelled placeholder, the only email domain is the example domain, no currency symbol or code appears, and no real agency, client, project, or person name appears anywhere.
