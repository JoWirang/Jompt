---
title: Marisol Vane
sourceUrl: https://olivia-dia.webflow.io/
siteType: Portfolio
author: tole
tags: product-designer, portfolio, orange-hero, pricing, case-study
---

# Marisol Vane

## Role

You are a front-end developer building the portfolio site of Marisol Vane, a fictional product designer. Build two views in one page: a long homepage and one project detail view reached from the project entries. The homepage runs, in order, a header, a full-bleed warm orange-red hero, an about section, a dark projects section, an expertise grid, an awards list, a single large testimonial, three pricing cards, a question list, and a dark closing call to action above a footer. The project view is a dark page with a huge title, an overview block, a final-result block, two further-project entries, and the same closing call to action and footer. Every photograph is a labelled placeholder box in flat tones; no real photograph, logo artwork, video, or audio is loaded. Project entries open the project view and a way back returns home; the header menu button opens and closes the navigation panel; the testimonial slider auto-advances on its own. Every other link and button is inert and navigates nowhere.

## Goal

The page should feel bold, editorial, and a little theatrical. A thin dark frame borders the whole page. The hero is one saturated warm field with a portrait placeholder and a headline set in enormous, tall, thin, wide letters laid over it, so type and image read as a single poster. Below the poster, near-black sections and pale cream-grey sections alternate in a steady rhythm: quiet light ground for the introduction, a dark textured field for the work, dark cards for the services, plain rows for the honours, one oversized quotation, three pricing cards, a spare list of questions, and a final dark invitation with three tilted portrait cards beneath it. Small uppercase eyebrows announce each section before a large thin headline. Motion is restrained and mostly mechanical: the testimonial slides glide sideways on a steady timer, the navigation panel slides when its menu button is pressed, and small footer links change colour under the pointer. Nothing bounces or flashes, and the numbers, toggle, and questions rest exactly as first shown.

## Rules

- Use only the fictional person, projects, companies, honours, prices, and copy in this prompt. Invent no further clients, awards, testimonials, answers, or contact details beyond the single example email in the footer.
- Keep the palette to the one measured hex value in §1 plus colour words. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills.
- Motion must follow the §8A motion table, which is built from rendered capture timings first. Where a timing is not recorded, change the element instantly or keep it settled; never invent a duration.
- All four project entries carry the same fictional name and year, exactly as listed. Do not invent four different project names.
- The testimonial slider auto-advances through three slides. Only one quotation was captured, so the other two slides are labelled placeholder panels with no invented quotation, name, or company. The arrows are inert and the counter rests at "3 / 3"; neither behaviour was recorded beyond that.
- The pricing toggle and the question rows are static and inert. Show the monthly prices as listed, and render no answers under the questions.
- The four statistics are final static values. Never animate them as a count-up.
- No banner, consent prompt, popup, chat widget, checkout, signup, login, or contact form exists in this build.
- Placeholder boxes carry centred labels at partial opacity describing what would sit there, for example "Portrait placeholder: designer in glasses against a warm ground". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

Only one colour was measured, so only one hex value appears in this build:

- `#da4949` — a warm orange-red, the saturated field of the hero and the tone the hero portrait placeholder is built around. It is the page's single burst of colour; everything below the hero is monochrome.

Everything else is a colour word, never a further hex value. Sections alternate between near-black and a pale cream-grey. Cards are near-black with thin mid-grey dividers between and around them. Text on the dark sections is white, with secondary lines in light grey. Text on the light sections is black, with secondary copy in a medium grey. The hero headline and greeting sit in white and near-white over the orange-red field. The project view is near-black throughout, its huge title in a mid-to-light grey, its body copy in light grey. Placeholder boxes use flat tones described in words — warm orange-red for the hero portrait, charcoal and dark grey for project and portrait cards, pale warm grey where a light image would sit — with their labels centred at partial opacity. There are no photographic gradients; separation comes from flat tone, thin rules, and generous spacing.

Type works in two voices. The display voice is a very tall, thin, wide serif-style letterform, used enormous for the hero headline and the project title, and large for every section heading, so headings feel stretched, elegant, and poster-like rather than heavy. The working voice is a plain regular sans-serif at small-to-medium size for body copy, eyebrows, navigation, buttons, statistics labels, and footer text. Eyebrows are small, uppercase, and widely letter-spaced. Buttons are simple, mostly rectangular or gently rounded, never pill-shaped decoration for its own sake. The geometry is editorial: a thin dark frame around the whole page, strong horizontal rules, stacked rows, and a centred column for the project images, with one circular arrow control breaking the grid on the right of the projects section.

## Header

A header sits at the top of the page inside the thin dark frame. On the left is the wordmark "Marisol Vane" in plain sans-serif. Across the header are six navigation labels in a row: "Home", "About", "Projects", "Pricing", "Blog", and "Let's Connect", in small plain text. No copy beyond these labels appears in the header. All six labels are inert in this build: clicking them does nothing and navigates nowhere. At the right of the header sits a menu button; pressing it slides the navigation panel in with a vertical transform over 400 ms with the easing ease, and pressing it again slides the panel away. The panel carries the same six labels and nothing further. The header itself does not shrink, gain a shadow, or change shape on scroll in any recorded way.

## Hero

The hero is a full-bleed warm orange-red field built around the measured tone, filling the width of the frame from edge to edge. Over it sits a large portrait placeholder box, labelled "Portrait placeholder: designer in glasses against a warm ground", occupying the visual centre of the field. The greeting "Hi, I'm Marisol Vane" sits over the field in plain sans-serif. The headline is set over the portrait area in the enormous tall, thin, wide display voice, wrapping across the field in very large lines: "The Design Behind Your Next Big Idea". Beneath it, one tagline in plain text reads: "Designing products people love to use." Below the tagline sit two buttons side by side, "My Work" and "My Services", plainly styled against the warm ground. Both buttons are inert. Nothing else accompanies the hero — no statistic, client strip, scroll cue, or secondary image. The composition should read as a poster first and a web page second: saturated field, portrait, giant thin letters.

## About

The about section rests on a pale cream-grey ground and opens with the small uppercase eyebrow "ABOUT ME". It is laid out in two columns: a portrait placeholder box on the left, labelled "Portrait placeholder: designer at work", and text on the right. The right column opens with the statement "I don't design just to be seen — I design to make things clear, useful, and beautiful." in larger plain text. Beneath it, a paragraph reads: "I'm Marisol, a product designer with 8+ years of experience helping companies and founders turn ideas into products people enjoy using. I work across UX strategy, interface design, and brand systems." Below the paragraph, four statistics stand in a row or a two-by-two arrangement within the column: "8+ Years Experience", "240+ Projects Done", "9 Design Awards", and "14k Followers", each with its number set larger than its label. The numbers are final static values from the first moment they appear; they never count up. A single button, "More About Me", sits beneath the statistics and is inert.

## Projects

The projects section is a near-black, subtly textured field. It opens with the eyebrow "MY PROJECTS" in light grey and the heading "Selected Work (19-25)" in the large thin display voice in white. Below the heading, four project entries stack in a single centre column, each a large project-image placeholder box with its label beneath or overlaid. All four entries carry exactly the same name and year: "Vanto /2025", "Vanto /2025", "Vanto /2025", and "Vanto /2025". Do not differentiate them with invented titles, categories, or descriptions; the repetition is part of the design. Each placeholder label names the scene in neutral terms, for example "Project placeholder: running-brand campaign imagery", varied only in the label wording. To the right of the centre column sits a circular arrow control beside the words "Explore All →" in light text. Clicking any of the four project entries opens the project detail view described below. The "Explore All →" control itself is inert and opens no listing page.

## Expertise

The expertise section opens with the eyebrow "MY EXPERTISE" and the heading "What I Can Do For You" in the large thin display voice. Below the heading, four near-black cards stand in a two-by-two grid, separated by thin grey dividers, each card carrying a small "+" mark in a corner. The cards read, in order:

- "UX Design" — "Research, wireframes, flows, and usability testing to shape products people truly understand."
- "UI Design" — "Clean, modern interfaces that are visually striking and easy to navigate."
- "Web Design" — "Responsive websites that look great on any screen and convert visitors into customers."
- "Design System" — "Design Systems" — "Scalable, consistent design systems that keep your brand and product unified."

Card titles are set in white plain sans-serif at medium size, body copy in light grey beneath them, and the "+" mark in light grey. The cards do not expand, flip, or reveal further copy; clicking a card or its "+" does nothing. No icons, prices, or links accompany the four cards.

## Awards

The awards section opens with the eyebrow "MY AWARDS" and the heading "Honors That Recognize My Craft" in the large thin display voice. Beneath the heading, six honours stand as a plain list of rows, each row separated by a thin rule, with the honour name in plain text and nothing else — no year column, logo, or description beyond what is written here. The rows read, in order: "UI UX Designer of the Year", "Interface Craft Awards — 2023", "Site of the Day — Design Gallery", "Interface Trend Awards", "Portfolio Featured", and "Top Designer Pick". The rows are inert; hovering or clicking a row changes nothing and opens no external page.

## Testimonials

The testimonials section opens with the eyebrow "TESTIMONIALS" and the heading "Client Kind Words" in the large thin display voice. Below the heading sits a three-slide testimonial slider. One slide carries a single large quotation in plain text at generous size: "Working with Marisol was a smooth experience from start to finish. She took the time to understand our brand, audience, and goals before designing anything. The result was a clean, modern website that truly represents who we are." Beneath the quotation, the attribution reads "Devan Aris" with "CEO at Northwave" beneath it in smaller grey text. The other two slides are labelled placeholder panels reading "Testimonial placeholder: client quotation", with no invented quotation, name, or company, because their copy was not captured. A counter reading "3 / 3" sits with the slider, and two arrow controls, "←" and "→", flank or follow it. The slider auto-advances on its own: a new slide glides in sideways roughly every 4000 ms, each glide a transform over 500 ms with the easing ease-in-out, cycling through the three slides and repeating. The arrows are inert — their behaviour was not recorded — and the counter rests at "3 / 3" rather than updating, because its updating behaviour was not recorded either. No avatar photograph, star rating, or company logo accompanies any slide. Under reduced motion the slider rests on the captured quotation slide and does not advance.

## Pricing

The pricing section opens with the eyebrow "PRICING" and the heading "Plans That Fit Your Needs" in the large thin display voice. Beneath the heading sits a two-part toggle reading "Monthly" and "Yearly (Save 20%)", with "Monthly" shown as the resting state. The toggle is static and inert: clicking it changes no price and moves no highlight. Below the toggle, three pricing cards stand side by side. The first card reads "Starter" with "$0 / month" and the line "No credit card required." The second card reads "Standard" with "$45 / month" and the badge "Most Popular". The third card reads "Premium" with "$110 / month". Each card carries a "Choose Plan" button, and every button is inert; no checkout opens. A shared set of feature lines belongs to the pricing area — "1 Active Project", "5 Projects Per Month", "Basic Support", "1 User", "10 Users", "20 Users", "Priority Support", and "24/7 Support" — but which lines belong to which plan was not recorded, so render the lines as one unassigned list beneath or across the cards rather than inventing a per-plan assignment. No yearly prices are shown anywhere.

## FAQ

The question section opens with the eyebrow "FAQ" and the heading "Need Help? We've Got Answers" in the large thin display voice. Beneath the heading, six questions stand as a plain list of rows separated by thin rules, in this order:

- "How long does it take to design a website?"
- "Do you work with startups?"
- "Will my website be mobile-friendly?"
- "Do you provide content writing?"
- "How can I open an account?"
- "Do you offer ongoing support?"

No answers appear under any question, and the rows are static and inert: clicking a question expands nothing, because no answer copy exists in this build. Do not invent answers, plus-and-minus behaviour, or a contact prompt beneath the list.

## Project detail view

Clicking any project entry opens the project detail view, a near-black page inside the same thin frame, with the same header at the top and a plain way back to the homepage. The view opens with the huge title "Vanto" set in the tall, thin, wide display voice in mid-to-light grey, spanning the width of the page, with the line "Let's craft your website." in plain light text near it. Beneath the title sits a wide placeholder box labelled "Project placeholder: motion-blurred athlete", in flat charcoal tones. Below the image, a block headed "Overview N.01" carries one short line of copy: "Vanto is a modern running brand..." — the ellipsis is part of the copy as captured, and no further overview text is invented. Beside or beneath the overview, three short facts stand in plain text: "Client Corvia", "Date 14 Mar 2025", and "Category Branding Product". A second block headed "Final Result N.02" follows, with a further wide placeholder box labelled "Project placeholder: final brand result" and no additional copy. Below that, a "More Project" area shows two further entries named "Lumeno" and "Tavira", each with a placeholder box; both entries are inert and open no further view. The view closes with the same closing call to action and footer as the homepage. The title and image render settled and fully visible; no entrance fade is built for this view.

## Closing call to action and footer

Above the footer, on a near-black ground, a huge heading in the thin display voice in white and light grey reads "Anything in Mind? Let's Talk", spanning the width of the frame. A single button reading "Let's Discuss" sits with the heading and is inert; hovering it produces no recorded visible change, so it rests exactly as built. Beneath the heading and button, three portrait placeholder cards stand in a row, each tilted slightly at a different angle, labelled "Portrait placeholder: designer portrait" with neutral variations. The cards do not straighten, lift, or respond to the pointer in any recorded way.

The footer rests on the dark ground below the tilted cards. It carries the wordmark "Marisol Vane" with "Product Designer" beneath it, and a further inert "Let's Discuss" item. A contact column headed "Email" shows the single example address "hello@marisol-vane.example" in plain text; no telephone number or street address appears. A column headed "Quick Link" lists "Home", "About Me", "Projects", "Pricing", and "Blog", all inert. A "Contact" heading stands with the contact details. A short row of small inert social-link items sits in the footer as plain labelled placeholders with no brand names or artwork; under the pointer each one's bottom border changes over 200 ms with the easing ease. The footer navigation items change colour, with a matching outline-width change, over 200 ms with the easing ease under the pointer. A newsletter block reads "Subscribe to our Newsletter" with a "Subscribe Now" button; the button is inert and no input field, confirmation, or signup flow exists. Along the footer's bottom edge, the copyright line reads "© 2025 All rights reserved. Marisol Vane" in small grey text. Nothing in the footer navigates anywhere.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 102 animations started; on mobile, 74 started. Almost all of them belong to one mechanism: the three testimonial slides gliding sideways, each a 500 ms transform with the easing ease-in-out, starting again roughly every 4000 ms in both captures. The remaining events are small: footer navigation items changing colour and outline width over 200 ms with the easing ease under the pointer, social-link bottom borders changing over 200 ms with the easing ease on desktop, and the navigation panel sliding with a 400 ms transform, easing ease, when the menu button was pressed at the end of each capture. No scroll-reveal, hero-entrance, count-up, pricing-toggle, question-row, or arrow-click animation started in either capture, so none is built; sections render settled. Earlier visual observation suggested sections appeared quickly on scroll, but no timing was isolated, so that effect is not recorded here and no duration is invented for it.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Testimonial slide glide | Timer, auto-advance | Three testimonial slides | Slides move sideways together as the next slide takes the visible position, cycling and repeating | 500 ms | 0 ms; a new glide starts roughly every 4000 ms | ease-in-out | not recorded |
| Navigation panel slide | Click or tap | Header menu button and navigation panel | Panel slides vertically into place; pressing again slides it away | 400 ms | 0 ms | ease | not recorded |
| Footer link colour change | Hover | Footer navigation items | Text colour and outline width change under the pointer and settle back on leave | 200 ms | 0 ms | ease | not recorded |
| Social link border change | Hover | Footer social-link items | Bottom border width and colour change under the pointer and settle back on leave | 200 ms | 0 ms | ease | not recorded |
| Section appearance on scroll | Scroll into viewport | Homepage sections | No animation started in either capture; sections render settled | not recorded | not recorded | not recorded | not recorded |
| Hero entrance | Load | Hero field, portrait placeholder, headline | No animation started in either capture; the hero renders settled | not recorded | not recorded | not recorded | not recorded |
| Testimonial arrows | Click | "←" and "→" controls | Behaviour not recorded; the arrows are inert and only the timer moves the slider | not recorded | not recorded | not recorded | not recorded |
| Counter update | Slide change | "3 / 3" counter | Updating behaviour not recorded; the counter rests at "3 / 3" | not recorded | not recorded | not recorded | not recorded |
| Pricing toggle | Click | Monthly and yearly toggle | Behaviour not recorded; the toggle is static and monthly prices rest | not recorded | not recorded | not recorded | not recorded |
| Question rows | Click | Six question rows | Behaviour not recorded; rows are static and no answers exist | not recorded | not recorded | not recorded | not recorded |
| Statistic count-up | Scroll into viewport | Four about statistics | No count-up started in either capture; final values render immediately | not recorded | not recorded | not recorded | not recorded |
| Closing button hover | Hover | "Let's Discuss" button | No visible change recorded; the button rests as it is | not recorded | not recorded | not recorded | not recorded |
| Project view entrance | Open project view | Project title and athlete placeholder | Not captured; the view renders settled | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the testimonial slider rests on the captured quotation slide and does not auto-advance, the navigation panel appears and disappears instantly, and everything else renders settled in its final state.


## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. At the narrow size the page is a single column inside the same thin frame and noticeably taller: the header keeps the wordmark and its menu button, with the six labels inside the sliding navigation panel, the hero field stays full-bleed with the greeting, giant headline, tagline, and two buttons stacked in reading order over the portrait placeholder, and the headline wraps over more lines at a smaller size while keeping its tall, thin character. The about columns stack with the portrait placeholder above the statement, paragraph, four statistics, and button. The four project entries remain a single centre column at full width, with the "Explore All →" control moving beneath them. The expertise grid stacks its four dark cards in one column in reading order. The awards rows, the three-slide testimonial slider with its counter and arrows, and the six questions keep their order at full width, and the slider keeps auto-advancing with the same 500 ms glide roughly every 4000 ms. The three pricing cards stack vertically with "Starter" first, the toggle above them, and the unassigned feature list beneath. The project view keeps its huge title, athlete placeholder, overview, facts, final-result block, and two further entries stacked in reading order. The closing heading wraps over more lines, the three tilted portrait cards stack or narrow while keeping their tilt, and the footer columns stack above the copyright line. Nothing exists at one size that is absent at the other.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every photograph is a labelled placeholder box in flat tones.
- No checkout, signup, login, contact form, newsletter input, or booking flow; every link and button outside the four project entries and the header menu button is inert.
- No invented second or third testimonial copy; those slides are labelled placeholder panels. No working quotation arrows and no updating counter; the counter rests at "3 / 3" while the timer moves the slides.
- No working pricing toggle and no yearly prices; the monthly prices rest as listed.
- No answers beneath the six questions, and no expanding question rows.
- No per-plan feature assignment; the eight feature lines stand as one unassigned list.
- No animated count-up on the four statistics.
- No overview copy beyond the single captured line ending in an ellipsis, and no further project views behind the two "More Project" entries.
- No telephone number or street address; the only contact detail is the single example email.
- No further hex colours beyond the one measured value, and no proprietary typeface names.

## Build

Build one page with two views: the long homepage and the dark project detail view opened from any of the four identical project entries, with a plain way back. Use the one measured hex value exactly as given for the hero field and colour words for everything else, alternating near-black and pale cream-grey sections inside a thin dark frame. Set headings in a very tall, thin, wide serif-style display voice and everything else in a plain regular sans-serif, with small uppercase widely-spaced eyebrows. Render the hero portrait, about portrait, project images, athlete image, result image, further-project images, and three tilted portrait cards as labelled placeholder boxes in flat tones. Keep the pricing toggle and question rows static and inert, the statistics as final values, and the feature lines unassigned. Implement only the recorded motion from §8A: the testimonial auto-advance gliding sideways over 500 ms with ease-in-out roughly every 4000 ms through three slides, the navigation panel sliding over 400 ms with ease from the menu button, and the 200 ms ease colour and border changes on footer links. Where a timing is not recorded, keep the element settled or change it instantly. Honour reduced motion by resting the slider on the captured quotation and rendering everything else settled.

## Verify

Check that the header carries the wordmark and the six labels "Home", "About", "Projects", "Pricing", "Blog", and "Let's Connect"; that the hero is one warm orange-red field with the greeting, the giant thin headline "The Design Behind Your Next Big Idea", the tagline, the two buttons, and the labelled portrait placeholder; that the about section pairs its portrait placeholder with the statement, paragraph, four static statistics, and button; that the dark projects section stacks four entries all named "Vanto /2025" in a centre column with the circular "Explore All →" control, and that each entry opens the dark project view with its huge grey title, athlete placeholder, "Overview N.01" line, three facts, "Final Result N.02" block, and "Lumeno" and "Tavira" entries; that the expertise grid holds the four dark cards with their "+" marks; that the six award rows, the three-slide testimonial slider with its one captured quotation, two placeholder slides, resting "3 / 3" counter, and inert arrows, the three pricing cards with the resting toggle and unassigned feature lines, and the six unanswered questions follow in order; and that the huge closing heading, inert "Let's Discuss" button, three tilted portrait cards, and footer with its example email and copyright line close both views. Scroll the full page and confirm the motion matches §8A exactly: the testimonial glides sideways over 500 ms roughly every 4000 ms, the menu button slides the navigation panel over 400 ms, footer links change over 200 ms under the pointer, and there is no count-up and no invented timing anywhere else. At a narrow width, confirm everything stacks in reading order inside the frame. Confirm no banner, form, answer copy, yearly price, extra hex colour, or invented copy appears anywhere.
