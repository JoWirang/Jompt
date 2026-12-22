---
title: Tessa Marlow Portfolio
sourceUrl: https://kate-m-portfolio.webflow.io/
siteType: Portfolio
author: tole
tags: designer-portfolio, numbered-rows, monochrome, reviews, faq
---

# Tessa Marlow Portfolio

## Role

You are a front-end developer building the one-page portfolio of Tessa Marlow, a fictional digital designer. Build a single long homepage only: a slim top bar, an oversized greeting hero with three tilted portrait placeholder cards, an about statement, five numbered service rows, four "why choose me" cards, a five-row working-experience list, a six-cell numbers grid, a four-step working process, three client reviews, six frequently asked questions, a project-enquiry form beside contact details, and a footer closed by a giant name. Every portrait, logo, and photograph is a labelled placeholder panel in flat tones; no real photograph, logo artwork, video, or audio is loaded. The narrow-screen menu button works. Every other link, button, row, and card is inert, and the enquiry form never submits.

## Goal

The page should feel like a confident monochrome designer portfolio: a white ground, near-black type set very large and very tight, hairline grey rules doing the organising, and numbered rows that read like the contents page of a well-set book. Colour is almost entirely withheld, so scale and spacing carry the personality — a greeting that fills the width, service names large enough to be headlines, statistics in a quiet grid, and a footer name so large it becomes architecture. Pale pink and pale grey placeholder panels soften the hero and a few cards without turning the page colourful. Motion is restrained to the point of stillness: in rendered capture the page arrived settled, scrolling and hovering started no recorded animation, and the single measured movement was the narrow-screen menu panel sliding on its transform. Build that honesty in — content rests in place, and only the mobile menu moves.

## Rules

- Use only the fictional person, companies, reviewers, headings, and copy in this prompt. Invent no further clients, awards, prices, social accounts, or contact details beyond the single example email, the example phone wording, and the fictional office line given here.
- Keep the palette to the measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture first. Where a timing is not recorded, keep the element settled or change it instantly; never invent a duration, a scroll reveal, or a hover effect.
- The narrow-screen menu button must work, sliding the navigation panel on its transform over 400 ms with the easing recorded as ease. Nothing else on the page moves.
- The enquiry form is inert: fields accept typing, the service select opens its three choices, but sending never submits, never shows a success or error message, and never navigates.
- Frequently asked questions show their question and answer together; no accordion opening or closing was recorded, so none is built.
- No banner, consent prompt, popup, chat widget, shop, checkout, blog, pricing page, or separate work, about, or contact page exists in this build.
- Placeholder panels carry centred labels at partial opacity describing what would sit there, for example "Portrait panel: designer outdoors". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A measured monochrome scale carries the whole page:

- `#0c0407` — near-black with a whisper of warmth, the principal ink: headlines, the giant footer name, body emphasis, hairline rules that need weight, and the darkest placeholder panels.
- `#353535` — dark charcoal, used for hover-darkened button fills in the measured scale and for secondary dark surfaces.
- `#4c4c4c` — mid-dark grey, the working colour of secondary copy, numbered labels, years, and quiet metadata.
- `#b3b3b3` — light grey, used for faint metadata, placeholder label text on pale panels, and the quietest dividers.
- `#e0e0e0` — pale grey, the standard hairline border between numbered rows and around quiet controls.
- `#e5e5e5` — a close pale-grey sibling, used for form underlines, card edges, and section rules.
- `#f9f9f9` — barely-there grey, the fill of review cards, number cells, and other resting panels that need separation from white without a border.

Everything else is a colour word, never a further hex value. The page ground and top bar are white. One process band and the darkest buttons are black. The three hero portrait placeholders use flat pale tones described in words — pale pink, pale grey, and soft warm grey — and a small red accent word is reserved for tiny status labels if a label needs emphasis, never for large fills. Placeholder panels inside cards repeat the pale tones with centred labels in black at partial opacity. There are no photographic gradients; softness comes from flat tones, generous spacing, and modest corner rounding on cards and portrait panels, while rows and rules stay square and exact.

Type works in two voices. The display voice is a heavy, tight plain sans-serif with strongly negative letter spacing, used enormous for the hero greeting and the footer name, large for section headings and service names, and medium-large for statistics and review names. The working voice is a regular plain sans-serif at small-to-medium size for paragraphs, row metadata, form fields, buttons, and footer text, with medium weight for labels that need to hold their own beside display type. Numbered labels such as "[01]" and "[STEP-1]" are set small in the working voice, in mid-dark grey, with ordinary spacing so they read as filing marks rather than decoration. Buttons are quiet rectangles or soft pills with small medium-weight labels. The overall geometry is editorial: a strict left margin, hairlines spanning the content width, and large type allowed to break across lines without apology.

## Top bar

A slim white top bar sits at the top of the page. On the left is a small wordmark placeholder reading "Tessa.M" in bold near-black type. In the centre are five navigation items in a row — "About", "Services", "Experience", "Review", and "FAQ" — in small near-black text. On the right is a quiet outlined button reading "Start a project". All six items are inert on wide screens: clicking them does nothing, navigates nowhere, and opens no panel, and hovering them produced no recorded change, so they rest exactly as drawn under the pointer. The bar does not shrink, gain a shadow, or change shape on scroll; it simply sits at the top of a long white page and scrolls away with the content beneath it in the ordinary way. At the narrow captured width the centre items and the right-hand button fold away and a menu button appears at the right edge; tapping it slides the navigation panel in on its transform over 400 ms with ease easing, and tapping again slides it back the same way. That slide is the only measured movement on the entire page.

## Hero

The hero opens with a small greeting line, "Hello there", set in medium working type, with a small round placeholder disc beside it labelled "Wave mark". Beneath, a quiet location line reads "Based in Lisbon" in mid-dark grey. Then the name takes over: "I'm" on its own line, "Tessa Marlow" at enormous display size wrapping across the width, and "Digital Designer" beneath it at a slightly smaller but still commanding size, all in near-black with very tight letter spacing and tight line height, left-aligned to the page margin. The effect is a nameplate rather than a slogan — who she is, stated at poster scale, before any claim about the work.

Below and overlapping the lower edge of the nameplate sit three tilted portrait placeholder cards in a loose overlapping row: a pale pink panel labelled "Portrait panel: designer outdoors", a pale grey panel labelled "Portrait panel: designer on a rooftop", and a soft warm grey panel labelled "Portrait panel: designer at work". Each card is a tall rounded rectangle with its label centred at partial opacity, tilted a few degrees in alternating directions so the row feels pinned rather than gridded, and each overlaps its neighbour slightly. No photograph, face, or scenery is drawn inside them. The hero arrives settled: no load stagger, fade, rise, or card entrance was recorded in rendered capture, so the greeting, name, and cards are simply present from the first frame, and reloading shows the same resting composition. Under reduced motion nothing changes, because nothing was moving.

## About me

Beneath the hero, a section heading reads "About me" in large display type, followed by one generous paragraph in the working voice at medium size: "A visual designer based in Lisbon, Tessa builds portfolio sites, brand identities, and product interfaces for small teams with big ambitions. Her work pairs bold typography with restrained imagery, and every project is shaped around one clear story told well." The paragraph sits in a measure narrower than the full content width, left-aligned, with comfortable line height, and nothing accompanies it — no button, statistic, signature, or second column. The heading and paragraph rest in place when scrolled into view; no reveal timing was recorded for them.

## Services

A section heading reads "Services" in large display type, with a quiet outlined button at the right of the heading row reading "Start a project", inert like every button on the page. Below, five numbered rows stack down the page, each separated by a pale hairline rule. Every row carries the same anatomy: a small grey filing label at the left, the service name in large display type, the service name repeated once more in smaller medium type as a row subtitle, and a short stack of three specialisms in small working type toward the right. The five rows, in order, are:

- "[01]" — "Branding", with "Logo design", "Creative direction", and "Identity design".
- "[02]" — "Product Design", with "Design systems", "Prototyping", and "Interface design".
- "[03]" — "Development", with "Web apps", "Landing pages", and "Websites".
- "[04]" — "Art Direction", with "Brand guidelines", "Creative direction", and "Custom solutions".
- "[05]" — "Motion Design", with "Logo animation", "2D and 3D animation", and "Motion graphics".

Rows are generously padded above and below so each service reads as its own chapter. Hovering a row produced no recorded change and clicking one does nothing; no row expands, highlights, or reveals an image. The specialism stacks are plain text, not links, and no prices, durations, or deliverable lists accompany any service.

## Why choose me

A section heading reads "Why choose me?" in large display type, again with a quiet inert "Start a project" button at the right of the heading row. Beneath it, four cards sit in a two-by-two arrangement on wide screens, each filled with the palest measured grey and softly rounded. Every card carries a small grey filing label, a medium-large display headline, and two or three lines of small working copy in mid-dark grey. The four cards, in order, are:

- "[01]" — "Creative ideas", with "Every engagement starts from a blank page and a sharp question, so the result looks like nobody else's template."
- "[02]" — "Expert in tools", with "Design, prototyping, and motion tools are second nature, which keeps handoffs clean and revisions quick."
- "[03]" — "Pixel-perfect design", with "Spacing, type, and alignment are checked at full size, so what ships matches what was approved."
- "[04]" — "Clean and minimal design", with "Nothing decorative survives without a job to do; the work stays calm, legible, and easy to maintain."

The cards rest flat with no shadow drama, hover change, or click behaviour, and their copy is the whole of each card — no icons, ticks, or links are added.

## Working experience

A section heading reads "Working experience" in large display type, with the same quiet inert "Start a project" button at the right of its row. Below, five numbered rows stack between pale hairlines, each row holding a small grey filing label, a role title in medium-large display type, a fictional company name in small working type, and a year range in small grey type at the right edge. The five rows, in order, are:

- "[01]" — "Graphic Designer" at "Harbourline Studio", "2023 - 2025".
- "[02]" — "Product Designer" at "Fernway Financial", "2021 - 2023".
- "[03]" — "Art Director" at "Northfield Technology", "2019 - 2021".
- "[04]" — "Motion Designer" at "Brightpath Finance", "2017 - 2019".
- "[05]" — "Brand Designer" at "Oakmere Capital", "2016 - 2017".

No duties, achievements, locations, or logos accompany any row, and rows neither highlight on hover nor open on click. The year ranges align in a quiet right-hand column so the career reads as a timeline at a glance.

## Numbers

A section heading reads "Numbers" in large display type, with the quiet inert "Start a project" button at the right of its row. Beneath it, six cells form a grid of three columns and two rows on wide screens, each cell filled with the palest measured grey, softly rounded, and holding a large display figure above a small grey label. The six cells, in reading order, are "9" over "Years of experience", "48+" over "Projects completed", "6" over "Awards won", "97%" over "Satisfied clients", "11+" over "Industries served", and "4M+" over "Raised for clients". The figures do not count up, tick, or animate when scrolled into view — no such timing was recorded — so each number simply rests at its final value from the moment it appears. No charts, sparklines, or supporting sentences accompany the grid.

## Working process

A section heading reads "Working process" in large display type, with the quiet inert "Start a project" button at the right of its row. Below, four step rows stack between pale hairlines, each carrying a small grey filing label, a step name in medium-large display type, and two or three lines of small working copy in mid-dark grey. The four steps, in order, are:

- "[STEP-1]" — "Send an email", with "Write a few lines about the project, the timeline, and what success looks like. A reply follows within two working days."
- "[STEP-2]" — "Meet online", with "A short call walks through goals, references, and constraints, and agrees the shape of the work together."
- "[STEP-3]" — "Price estimation", with "A fixed estimate and schedule arrive in writing, with no surprises added later."
- "[STEP-4]" — "Work together", with "Designs arrive in reviewable stages, feedback is folded in, and final files are handed over with guidance."

Steps are not clickable, carry no progress indicator, and do not highlight as the page scrolls. The numbering is the only connective tissue; no arrows, connecting line, or timeline graphic is drawn between them.

## Client reviews

A section heading reads "Client Reviews" in large display type, with the quiet inert "Start a project" button at the right of its row. Beneath it, three review cards stack down the page, each filled with the palest measured grey and softly rounded. Every card holds a small placeholder logo block labelled "Client logo", a row of five small star marks, the reviewer's name in medium-large display type, their role and fictional company in small grey type, and a quoted paragraph in working type. The three reviews, in order, are:

- "Elena Brooks", "Founder, Fernway Studio" — "The designs were nothing short of spectacular. Tessa has an incredible eye and the ability to translate ideas into visuals that stopped our customers mid-scroll."
- "Marcus Hale", "Product Owner, Northfield Labs" — "Her work brought our brand to life in a way we never imagined. The interface improvements alone changed how our team ships."
- "Clara Jensen", "Operations Lead, Brightpath" — "We loved the dedication and meticulousness Tessa brought to the table. Every design was thoughtfully crafted and genuinely easy to use."

The cards do not rotate, slide, or paginate; all three are present in reading order, and the star rows are static marks, not controls. No ratings summary, review count, or platform badge accompanies them.

## Frequently asked questions

A section heading reads "FAQ" in large display type, with the quiet inert "Start a project" button at the right of its row. Below, six question blocks stack between pale hairlines, each showing its question in medium-large semibold working type with its answer directly beneath in small mid-dark grey copy. The six questions and answers, in order, are:

- "Can you work with wireframes or our existing designs?" — "Yes. Existing wireframes, brand files, or half-finished designs are a welcome starting point, and the work picks up from wherever they left off."
- "I have an agency. Can I outsource work to you?" — "Agency overflow is a regular part of the practice, with white-label delivery and your client relationships kept entirely yours."
- "What happens after the design is ready and I approve it?" — "Final files, exports, and a short handover note arrive together, and small follow-up tweaks are covered for two weeks."
- "What do I need to give you to get started?" — "A short brief, any existing brand material, and one named contact for feedback are enough to begin."
- "Do you charge for additional revisions?" — "Two revision rounds are included in every estimate; further rounds are quoted plainly before any work starts."
- "Can I outsource a whole project to you?" — "Whole projects can be taken on end to end, from first sketch to final handover, under your studio's name if preferred."

No accordion behaviour was recorded for these blocks, so questions do not open or close and answers are never hidden; clicking a question does nothing. No plus or chevron icons are added.

## Contact

The closing section opens with a large display heading: "Have a project idea in mind? Send a line about it." Beneath it, two columns sit side by side on wide screens. The left column lists contact details as quiet labelled blocks: "Email:" over "hello@tessa-marlow.example", "Phone:" over "+351 210 000 000", and "Office location" over "14 Rua das Flores, Lisbon, Portugal", each label small and grey, each value in medium working type. The right column holds the enquiry form: a text field with the placeholder "Your name", an email field with the placeholder "Your email", a select labelled "What services are you looking for?" offering "First choice", "Second choice", and "Third choice", a taller text area with the placeholder "Project description", and a dark button reading "Send Message". Fields are white with pale underlines and small placeholder text in mid-dark grey; the select shows its label until a choice is picked. The form is inert — typing and choosing work as ordinary fields, but sending never submits, never validates with a message, never shows success or failure text, and never navigates. No map, calendar, or social row accompanies the form.

## Footer

The footer repeats the contact details in three quiet blocks — "Email:" over "hello@tessa-marlow.example", "Phone:" over "+351 210 000 000", and "Office location" over "14 Rua das Flores, Lisbon, Portugal" — then gives the page its closing gesture: the name "Tessa Marlow" set at giant display size across the full content width in near-black, tight enough that the letters nearly touch, resting as a solid filled wordmark. Beneath the name, a small footer row carries "Design by Tessa Marlow Studio" on the left, a quiet "Licenses" item, and "Copyright Tessa Marlow. All rights reserved." in small grey type, with a final inert outlined button reading "Get in touch". Nothing in the footer navigates anywhere, the giant name does not fill, outline, or animate as it scrolls into view — no such timing was recorded — and no social icons, newsletter field, or back-to-top control appears.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 0 animations started across two full captures, including load, stepwise scrolling through the whole page, and a hover pass over navigation, rows, and cards; no web-animation snapshots were present at load, after scrolling, or at the end. On mobile, 1 animation started in each of two captures: the navigation panel's transform transition when the menu button was tapped. Measured stylesheet values agree with that stillness — the only transition timings in the page's own styles belong to generic slider and lightbox controls that this page does not present, so they are not built. An earlier visual impression of sections fading in and a footer wordmark filling was not confirmed by rendered capture and is therefore not built as timed motion. Everything except the mobile menu rests settled or changes instantly.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Mobile menu slide | Tap | Navigation panel at narrow width | Panel slides in on its transform when the menu button is tapped, and slides back on the next tap | 400 ms | 0 ms | ease | not recorded |
| Hero entrance | Load | Greeting, nameplate, portrait cards | No entrance recorded; the hero rests settled from the first frame | not recorded | not recorded | not recorded | not recorded |
| Scroll reveal | Scroll into viewport | Section headings, rows, cards, numbers, reviews, questions | No reveal recorded; content rests in place as it arrives | not recorded | not recorded | not recorded | not recorded |
| Number count-up | Scroll into viewport | Six statistic figures | No count-up recorded; figures rest at their final values | not recorded | not recorded | not recorded | not recorded |
| Footer name fill | Scroll into viewport | Giant footer wordmark | No fill or outline change recorded; the name rests solid | not recorded | not recorded | not recorded | not recorded |
| Row and card hover | Hover | Navigation items, service rows, cards, buttons | No visible change recorded; elements rest as drawn under the pointer | not recorded | not recorded | not recorded | not recorded |
| Question toggle | Click | Frequently asked question blocks | No opening or closing recorded; answers stay visible and clicking does nothing | not recorded | not recorded | not recorded | not recorded |
| Form send | Click | "Send Message" button | No submission, success, or error state recorded; the form stays inert | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the mobile menu panel appears and disappears instantly instead of sliding, and everything else is unchanged because it was already still.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. At the wide size the page is a single editorial column with a strict left margin: the top bar spreads wordmark, five navigation items, and button across the width, the hero nameplate fills the measure with three tilted portrait cards overlapping beneath it, service and experience rows spread their labels, names, and metadata across the width, the why-choose-me cards sit two by two, the numbers grid runs three across, and the contact details and form sit side by side. At the narrow size the page is a noticeably taller single column: the top bar collapses to the wordmark and a menu button whose panel slides in over 400 ms with ease easing, the greeting and name wrap over more lines at a smaller but still poster-like size, and the three portrait cards stack vertically, each nearly full width, keeping their tilt and labels. Service rows stack label, name, and specialisms in reading order; why-choose-me cards, number cells, review cards, and question blocks stack one per row; experience rows keep the year range visible beneath the company name; and the contact details stack above the form with every field full width. The giant footer name wraps across two lines and still spans the measure. Nothing exists at one size that is absent at the other, apart from the menu button replacing the folded navigation, and the stillness is identical at both sizes.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every visual is a labelled placeholder panel in flat tones.
- No separate work, about, services, blog, pricing, shop, or contact page; every link and button outside the narrow-screen menu button is inert.
- No scroll reveal, hero entrance, number count-up, footer name fill, hover highlight, or accordion behaviour; those timings were not recorded and none is invented.
- No form submission, success message, error message, map, calendar booking, or newsletter field.
- No prices, client logos as artwork, social icons, star-rating controls, or review platform badges.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build one long portfolio homepage in a single page. Use the seven measured hex values exactly as given and colour words for everything else. Set the greeting, nameplate, section headings, service names, statistics, and footer name in a heavy, tight plain sans-serif, and paragraphs, metadata, filing labels, fields, and buttons in a regular plain sans-serif. Render the three hero portraits, the wave mark, and the review logo blocks as labelled placeholder panels in flat pale tones. Lay out five numbered service rows, four why-choose-me cards, five experience rows, six number cells, four process steps, three review cards, and six question blocks with their answers visible, followed by the inert enquiry form beside the contact details and the giant footer name. Implement only the recorded motion: the narrow-screen menu panel sliding on its transform over 400 ms with ease easing and no delay, instant under reduced motion. Everything else rests settled from the first frame, with no scroll reveals, count-ups, hover effects, or accordion toggles.

## Verify

Check that the top bar carries the wordmark, "About", "Services", "Experience", "Review", "FAQ", and one outlined "Start a project" button; that the hero shows "Hello there", "Based in Lisbon", the "I'm Tessa Marlow, Digital Designer" nameplate, and three tilted labelled portrait placeholders, all resting settled on load; that "About me" and its single paragraph follow; that five numbered service rows list their three specialisms each with no prices; that four why-choose-me cards, five experience rows with year ranges at the right, six number cells resting at their final figures, and four numbered process steps appear in order; that three review cards carry placeholder logo blocks, static star rows, fictional reviewers, and quoted paragraphs; that six questions show their answers without toggling; and that the contact heading, example email, form fields with the three-choice service select, and inert "Send Message" button close the content before the footer repeats the contact details and ends with the giant solid "Tessa Marlow" name. Scroll the full page and confirm nothing fades, rises, counts, fills, or highlights, and hover rows and buttons to confirm they rest unchanged. At a narrow width, confirm the menu button slides the navigation panel in and out over 400 ms, the portrait cards and every grid stack in reading order, and the footer name wraps while still spanning the width. Confirm no banner, submission message, price, extra hex colour, or invented copy appears anywhere.
