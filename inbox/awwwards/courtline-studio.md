---
title: Courtline Studio
sourceUrl: https://vennn-inc.com/
siteType: Agency & Studio
author: tole
tags: sports-design, giant-wordmark, work-grid, monochrome, scroll-reveal
---

# Courtline Studio

## Role

You are a front-end developer building the website of Courtline Studio, a small creative team based in the fictional harbour city of Kestrel Bay that specialises entirely in sport. The build has two views. The homepage opens with a thin top bar and a giant black lowercase wordmark that fills the width of the screen, small scattered letters tilted at its edges, and a short introduction at the lower left. Below that sits a two-column grid of twenty large work images, each with a small title beneath it, then a short journal section with a single entry, then an elaborate footer: a large line-drawn version of the wordmark in the centre, a vertical column of introduction text on the right, a barcode on the left, social labels and a copyright line along the bottom, and a second, very large wordmark cropped by the bottom edge of the page. The second view is an about page: a heading, four category headings, a services list, a one-line purpose statement, three members, and a company profile. Choosing "About" in the top bar moves to the about view; "Work" and "Journal" move to those sections of the homepage; "Contact" moves to the footer. There is no shop, checkout, account system, booking flow, newsletter field, or contact form, and no real photography or film is loaded: every image and moving-image panel is a labelled placeholder box.

## Goal

The site should feel like a printed team sheet pinned to a white wall: almost everything is black type on white, the wordmark is enormous and rounded, and colour is withheld until the visitor asks for it. Work images rest washed out to pale grey and only bloom into full saturated colour — a green pitch, black and yellow, red, blue — while they are hovered or focused. Motion is slow, soft, and uniform. Nearly every block on the page arrives the same way, rising a short distance while fading from invisible to solid over about a second with a long gentle ease, so scrolling feels like sheets of paper being laid down one after another. Links quieten rather than shout: they fade partway toward transparent on hover. The one piece of theatre is saved for the footer, where the line-drawn wordmark assembles itself from five offset groups sliding diagonally into register, staggered a fraction apart, while the whole graphic fades in. Nothing bounces, spins, parallaxes for decoration, marquees, or loops.

## Rules

- Use only the fictional studio name, city, clients, athletes, clubs, members, services, dates, address, and copy written in this prompt. Invent no further clients, members, sponsors, or contact details.
- No hex colour value was confidently measured, so use no hex values anywhere, including shadows, gradients, borders, and placeholder fills. Every colour is described in words only and set as a named colour word or as black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The scattered letters around the hero wordmark are static. Whether they moved was never verified, so no drift, rotation, or floating loop is built for them.
- Every photograph and moving-image panel is a labelled placeholder box. No real media is loaded, no placeholder is given a photographic texture or invented detail beyond its flat named-colour field and label, and no actual video or audio element exists in the build.
- The only working controls are the four top-bar labels, which move between the two views and the homepage sections, and the hover and focus states of the work images and links. Every other label, including the social labels, the journal entry, and the view-all labels, is inert text.
- The second-language text that sat beside the English copy was never verified, so it is not reproduced or invented. Where a small secondary label is needed, repeat plain English wording already specified in this prompt.
- Respect reduced-motion preferences: under reduced motion every block rests settled and fully opaque in its final position, work images show their full colour without a transition, link states change instantly, and the footer wordmark rests assembled.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

No hex colour value was confidently measured for this site: the stylesheet colour values that could be read belonged to a generic preset palette rather than to the design itself, so they are excluded rather than guessed at. Use no hex values at all. Every colour is described in words only: white for the page ground and for the highlight boxes behind the top-bar labels; black for the wordmark, all body text, the barcode stripes, the line-drawn footer wordmark, and the cropped wordmark at the bottom edge; pale grey for text and images in their resting, washed-out state and for placeholder fields before they colourise; and, inside the work placeholders only, the saturated colours named in their labels — pitch green, black with yellow, red, blue, and the other flat named tones listed with each card. The overall impression is a black-and-white page that keeps its colour locked inside the work grid until a card is hovered or focused. Placeholder boxes use flat named-colour fields in the tones named in their labels, never new hex values, and their washed-out resting state is the same field drained toward pale grey.

Typography by character only, never by name. The wordmark is set in heavy, rounded, bold lowercase letters with soft corners and tight spacing, large enough in the hero to fill the full width of the screen, and it recurs at three further sizes: small in the top bar, large and line-drawn in the footer, and very large and cropped at the bottom edge. Everything else — top-bar labels, introduction, work titles, journal entry, services, members, and company profile — is small, plain, neutral sans-style type with ordinary weight and generous line spacing, sentence case for prose and title case for names and headings. The vertical footer column uses the same small plain type rotated to read bottom to top. Nothing is set in a serif face, nothing is italic, and no display face other than the rounded wordmark appears anywhere.

## Header

Across the very top of both views sits a thin bar. At the left is the small wordmark, reading exactly "courtline". Spread across the rest of the bar, evenly spaced rather than grouped, are four labels in this exact order: "About", "Work", "Journal", "Contact". Each label sits on a white highlight box, so the bar stays readable as it passes over the giant hero wordmark and the work images. At the very top of the homepage the bar is hidden behind the giant hero composition; after scrolling down it appears with its white highlight boxes, and it then stays available. The exact scroll trigger for that appearance was never verified, and the rendered capture recorded the bar arriving with the same rising fade as every other block rather than with its own separate timing, so in the build the bar simply fades and rises into place on load and remains visible with its highlight boxes from then on. Choosing "About" moves to the about view, "Work" and "Journal" move to those homepage sections, and "Contact" moves to the footer. Hovering or focusing any label fades it partway toward transparent over the timing in the motion table; the label does not change weight, size, or spelling.

## Homepage hero

The homepage opens with the giant wordmark, reading exactly "courtline" in heavy rounded black lowercase letters that fill the width of the screen from edge to edge. Around its edges, at the corners and along the sides, sit small scattered single letters, each tilted at a casual angle, like loose type spilled around the main word; they are built static, because whether they move was never verified. A wide moving-image panel belongs to this hero composition, built as a labelled placeholder box reading "Placeholder: wide moving-image panel of athletes training" with a flat pale-grey field; it carries no play button, timeline, or sound control, and nothing in it actually moves. At the lower left of the hero, in small plain type, sits the introduction, reading exactly: "We are a Kestrel Bay creative team specialising in sport. We work across all aspects of communication in sport, including storytelling, creative production, and design, as well as concept making, licensing, and other related areas." The wordmark, the scattered letters, the moving-image panel, and the introduction all arrive with the shared rising fade in the motion table: they begin invisible and a short distance below their final position, then settle into solid black and full opacity. There is no headline above the wordmark, no subheading, no button, and no scroll arrow in the build.

## Homepage work grid

Below the hero sits the work section. Its heading reads exactly "Work", in small plain type, and a wide moving-image panel belongs to the head of the section, built as a labelled placeholder box reading "Placeholder: wide moving-image panel of a stadium crowd" with a flat pale-grey field and no controls. The grid itself is two columns of large images, twenty works in total, each image a labelled placeholder box with its title set beneath it in small plain type. The twenty titles, in this exact order, are:

1. "Rhea Solace"
2. "Tomas Vale"
3. "Nia Corwin"
4. "Ellis Brandt"
5. "Sora Lindqvist"
6. "PLAYED™"
7. "The Field Club"
8. "KESTREL CITY"
9. "Harbour National Team"
10. "Northgate Rovers"
11. "PORT SABLE FC"
12. "Cedar Athletic"
13. "WESTLINE FC"
14. "F.C. Aldermere"
15. "Santerra United"
16. "KESTREL BASKETBALL ASSOCIATION"
17. "RIVERBANK ATHLETIC"
18. "KBA"
19. "ARCLIGHT"
20. "VELMARA"

Each placeholder label names the picture it stands in for, in the form "Placeholder: work image for" followed by that card's title, and each field is a flat named colour drawn from the palette described in the palette section — pitch green behind the first card, black with yellow, red, and blue among the early cards, and similarly plain saturated tones thereafter. At rest every card is washed out to pale grey, its colour drained almost to nothing. Hovering or focusing a card brings its full saturated colour back over the timing in the motion table, and leaving the card drains it again; the card does not lift, scale, or cast a shadow, and its title does not change. Each card also arrives with the shared rising fade as it enters view. Beneath the grid sits a single inert label reading exactly "View all". The cards lead nowhere when chosen; they are pictures with titles, not links to case-study pages, and there is no filter, sort control, category tab, or load-more button.

## Homepage journal

Below the work grid sits the journal section. Its heading reads exactly "Journal", in the same small plain type, arriving with the shared rising fade. Beneath it is a single entry, reading exactly "Journal 01 / Let's design in sport." The entry is inert text: choosing it opens nothing, and there is no date, author, thumbnail, excerpt, or second entry. A single inert label reading exactly "View all" sits with the section, matching the one under the work grid. The section is deliberately slight — one heading, one line, one label — with white space around it before the footer begins.

## Homepage footer

The footer is the most elaborate part of the page and is built in exact order. In the centre sits a large line-drawn version of the wordmark, reading "courtline" as black outlines rather than solid letters, drawn as five groups of strokes. As the footer enters view, the whole graphic fades in while its five groups slide diagonally from down and to the left into their final register, one group after another with the stagger in the motion table, until the outlined word stands assembled and still. On the right side of the footer, a vertical column of small plain type, rotated to read bottom to top, repeats the introduction: "We are a Kestrel Bay creative team specialising in sport. We work across all aspects of communication in sport, including storytelling, creative production, and design, as well as concept making, licensing, and other related areas." On the left sits a barcode, built as a simple panel of black stripes on white with the label "Placeholder: barcode"; it encodes nothing and is not scannable. Along the bottom of the footer sit two inert social labels, "Photo feed" and "Short posts", and the copyright line, reading exactly "© 2026 Courtline Studio. All rights reserved." Finally, at the very bottom edge of the page, a second solid black wordmark, reading "courtline" at a very large size, is cropped by the edge of the page so only its upper portion shows, like a sign sinking below the fold. The vertical column, barcode, social labels, and copyright line each arrive with the shared rising fade. There is no address block, email address, newsletter field, or legal menu in the footer.

## About page heading and categories

The about view opens with a heading in small plain type, reading exactly "About courtline", arriving with the same slow rising fade as the homepage hero; the pale-to-solid darkening seen on load is that same fade, not a separate effect. Beneath the heading stand four category headings, in this exact order, each in small plain type: "Company service", "Purpose", "Member", and "Company Profile". A small secondary label sits beside each category heading, repeating plain English wording: "What we do" beside the first, "Why we exist" beside the second, "Who we are" beside the third, and "The company" beside the fourth. The categories organise the rest of the view in that order — services first, then purpose, then members, then the company profile — and they are headings, not tabs: choosing one opens and closes nothing, and the whole view reads as one continuous page.

## About page services

Under the "Company service" category, a heading reads exactly "Services", followed by a plain list of fourteen items, in this exact order, each on its own line in small plain type:

1. "Brand Development"
2. "Brand Architect"
3. "Rebranding"
4. "Brand Support"
5. "Creative"
6. "Project Management"
7. "Design"
8. "Photography"
9. "Film"
10. "Copywriting"
11. "Owned Project"
12. "PLAYED™"
13. "Podcast"
14. "On nights when sport feels heavy"

The list is plain text: no icons, numbers, cards, prices, descriptions, or expandable rows. The owned project and the podcast title sit in the same list at the same size as the services, with nothing to mark them out except their names. Each line arrives with the shared rising fade as it enters view.

## About page purpose

Under the "Purpose" category sits a single statement, reading exactly: "Our purpose is 'Drawing Creators In' — pulling makers toward sport." It stands alone in small plain type with white space around it: no supporting paragraph, no diagram, no quotation marks beyond the ones in the sentence, and no button. It arrives with the shared rising fade and then rests still.

## About page members

Under the "Member" category stand three members, in this exact order, each on its own line in small plain type, name first and role after a dash:

1. "Mara Ellison — CEO"
2. "Jonas Feld — Designer"
3. "Priya Anand — Director"

There are no portraits, biographies, social handles, or contact details for any member, and no fourth member. Each line arrives with the shared rising fade as it enters view.

## About page company profile

Under the "Company Profile" category, the company details are listed in small plain type, in this exact order: "Courtline Studio Ltd.", then "Founded 14 March 2023", then "Fieldhouse Group" as the group company, then the address "14 Lantern Row, Kestrel Bay". The list is plain text with no map, no registration number, no telephone number, and no email address. The about view closes with the same footer as the homepage — the line-drawn wordmark assembling from its five groups, the vertical introduction column, the barcode placeholder, the "Photo feed" and "Short posts" labels, the copyright line "© 2026 Courtline Studio. All rights reserved.", and the very large cropped wordmark at the bottom edge — so both views end the same way.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage, hovering links and controls at each scroll step, and choosing the non-anchor buttons, of which there were none. On desktop, 155 animations were recorded as started and 46 as cancelled; on mobile, 70 were recorded as started and 3 as cancelled. The desktop page measured 5693 px tall and the mobile page 5414 px tall. No capture errors and no navigation timeouts occurred at either size, and no intro gate was found. The headline findings against the earlier stylesheet-only table are fourfold. First, the pooled reveal value is assigned, and it is the site's one universal motion: blocks begin invisible and 30 px below their final position, then rise into place with a transform transition of 1000 ms and fade to full opacity over 1200 ms, both with cubic-bezier(0.33, 1, 0.68, 1). This pair fired on the header navigation, the hero content, the hero moving-image panel, the hero wordmark image on mobile, the work section head, the work moving-image panel, work cards, the journal title, list items, view-all labels on mobile, and the footer column, barcode, social list, and copyright line, at both sizes; sampled opacity travelled the full range from 0 to 1 and sampled position travelled from 30 px down to rest. The slow pale-grey-to-black darkening seen on load is this same fade, so no separate load effect is built. Second, the two stylesheet values that could not be assigned earlier, 800 ms and 1400 ms, are assigned: they belong to the footer line-drawn wordmark, whose container fades in over 800 ms with cubic-bezier(0.33, 1, 0.68, 1) while its five stroke groups slide from 40 px left and 40 px down into register over 1400 ms with the same easing, delayed by 0 ms, 80 ms, 160 ms, 200 ms, and 240 ms, recorded identically at both sizes. Third, link hover is measured live: on desktop, link opacity transitions of 200 ms ease fired 97 times during the hover pass, with sampled opacity dipping to 0.7, and the much shorter durations also recorded — around 0 ms and around 14 ms — are those same transitions interrupted as the pointer left, which also accounts for most of the 46 desktop cancellations; on mobile, link colour transitions of 400 ms ease fired 5 times, with interrupted durations around 10 ms and 28 ms. Fourth, the work-image colour change is only partly confirmed live: on mobile, four images recorded filter and opacity transitions of 400 ms ease with a 400 ms delay during scrolling, sampled opacity rising from about 0.49 to 1, while on desktop no image transition was recorded at all, because the hover pass kept landing on the fixed header rather than on the cards. The hover colour change therefore rests on the earlier direct observation — washed-out pale grey to full saturated colour, fast, under half a second, seen twice — together with the measured stylesheet value of 400 ms for the image transition. Several stylesheet values never fired in either capture: the 600 ms ease header-navigation opacity transition, the 300 ms carousel pagination opacity transition, and the 200 ms carousel bullet transitions, so none of those is built as live motion. The header's appearance after scrolling, the scattered hero letters, and the about view produced no separate timings: the header arrived with the universal rising fade, the letters never moved in capture, and the about view was not captured at either size, so its motion is built from the same universal fade and stated as such.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Universal rising fade | Load and scroll arrival | Header navigation, hero content, hero moving-image panel, hero wordmark, work section head, work moving-image panel, work cards, journal title, list items, view-all labels, footer column, barcode, social list, and copyright line | Opacity rises from 0 to 1 while the block rises from 30 px below its final position to rest; sampled opacity and position travelled their full ranges at both sizes | 1000 ms transform, 1200 ms opacity | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Transform and opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Footer wordmark assembly | Scroll arrival | The five stroke groups of the line-drawn footer wordmark | Each group slides from 40 px left and 40 px down into its final register; the five groups stagger | 1400 ms | 0 ms, 80 ms, 160 ms, 200 ms, and 240 ms | cubic-bezier(0.33, 1, 0.68, 1) | Transform only; one iteration | Measured in rendered capture on both viewports; built |
| Footer graphic fade | Scroll arrival | The container of the line-drawn footer wordmark | Opacity rises from 0 to 1 while the five groups assemble inside it | 800 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Link quietening | Hover or focus | Top-bar labels and other links | Opacity dips from 1 toward 0.7 and returns on leaving; recorded 97 times on desktop, with interrupted durations around 0 ms and 14 ms when the pointer left early | 200 ms | 0 ms | ease | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| Link colour change | Hover, focus, or tap | Links | Colour shifts alongside the quietening; recorded 5 times on mobile, with interrupted durations around 10 ms and 28 ms | 400 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on mobile; built as a subtle shift that keeps black text readable |
| Work-image colour return | Hover or focus on a work card | The card's placeholder image | The washed-out pale-grey field blooms into full saturated colour and drains again on leaving | 400 ms | 0 ms | ease | Filter and opacity only; one iteration | Observed directly and measured in the stylesheet; on mobile four images recorded filter and opacity transitions of 400 ms ease with a 400 ms delay during scrolling, while no desktop image transition was recorded because the hover pass stayed on the fixed header; built |
| Header appearance | Scrolling down from the top | The top bar | The bar, hidden behind the giant hero at the very top, appears with white highlight boxes behind its labels | Not recorded | Not recorded | Not recorded | Not recorded | Observed; exact trigger not verified and no separate timing recorded, the bar arriving instead with the universal rising fade; built visible with highlight boxes after its load fade |
| Scattered hero letters | Not recorded | The small tilted letters around the hero wordmark | No movement was observed in still views or in capture | Not recorded | Not recorded | Not recorded | Not recorded | Not verified whether they move; built static |
| Header navigation opacity | Scroll | The header navigation | Opacity transition | 600 ms | Not recorded | ease | Opacity only; one iteration | Measured stylesheet value, never recorded live; not built, the universal rising fade is used instead |
| Carousel pagination | Carousel pagination change | Carousel pagination | Opacity transition | 300 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value, no carousel observed on either view; not built |
| Carousel pagination bullet | Carousel pagination change | Carousel pagination bullet | Transform and position transition | 200 ms | Not recorded | Not recorded | Transform and position only; one iteration | Measured stylesheet value, no carousel observed on either view; not built |
| Scroll-arrow keyframes | Not recorded | No element identified | Defined keyframes with no usage found | Not recorded | Not recorded | Not recorded | Not recorded | Measured stylesheet definitions only; not built, and no scroll arrow exists in the build |

No other motion exists in the build: no parallax, no carousel autoplay, no marquee, no counter animation, no hover lift or shadow on the cards, no drifting hero letters, and no endless loop of any kind. The kinetic character is one soft rising fade repeated everywhere, colour withheld until a card is touched, links quietening under the pointer, and a line-drawn wordmark sliding into register at the foot of the page.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop size only and the about view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 5693 px tall on desktop and 5414 px tall on mobile, so the small-screen page is nearly as long as the desktop one rather than a compressed summary; the top bar keeps its small wordmark and all four labels spread across the width at mobile size, with no menu button and no overlay; the hero wordmark, hero content, and hero moving-image panel all arrive with the universal rising fade at both sizes; work cards, list items, the journal title, and the footer blocks use the identical rising fade at both sizes; the footer wordmark assembly and fade use identical timings at both sizes; link colour transitions of 400 ms were recorded on mobile where link opacity transitions of 200 ms were recorded on desktop; and view-all labels arriving with the rising fade were recorded on mobile. Build decisions for narrow screens: keep the top bar in one row with smaller type rather than collapsing it into a menu; let the giant wordmark shrink to fit the width while keeping the scattered letters at its edges; stack the introduction beneath the wordmark at full width; narrow the work grid to a single column of large cards in the same order, keeping the washed-out resting state and letting a tap or focus bring the colour back; keep the journal entry and view-all label stacked beneath the grid; and in the footer, keep the line-drawn wordmark centred, move the vertical column to the right edge at a smaller size, keep the barcode on the left, and let the social labels, copyright line, and cropped wordmark close the page exactly as on desktop. On the about view, stack the heading, categories, services, purpose, members, and company profile in one column in the same order. Nothing scrolls horizontally at either size.

## What does not exist

- No second-language text beside the English copy; it was never verified, so only the English wording in this prompt is built, with plain English secondary labels where one is needed.
- No moving or drifting scattered hero letters; they are static, because their motion was never verified.
- No separate pale-to-dark load effect; the darkening is the universal rising fade and nothing more.
- No timed header show-and-hide sequence; the bar fades in on load and stays visible with its white highlight boxes.
- No carousel, pagination bullets, scroll arrow, or preloader spinner anywhere on either view.
- No case-study pages behind the work cards; the cards colourise on hover or focus and lead nowhere.
- No filter, sort control, category tab, search field, or load-more button in the work grid.
- No journal article page, date, author, thumbnail, or second journal entry.
- No member portraits, biographies, or contact details, and no map, telephone number, or email address in the company profile.
- No working external links; the social labels and view-all labels are inert, and no addresses of any kind appear in the build.
- No real photography, film, or barcode; every image is a labelled placeholder box and the barcode is a striped placeholder panel.
- No shop, checkout, account, booking, newsletter field, or comment system.
- No banner, chat widget, award badge, or consent prompt on either view.
- No serif or italic type anywhere in the visible design.

## Build

Build one self-contained page with two views and no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic heavy rounded sans stack for the wordmark and a generic plain sans stack for everything else, small type for nearly all copy, and the largest size reserved for the hero wordmark. Use no hex values anywhere; describe white, black, pale grey, pitch green, yellow, red, and blue in words. Lay out the homepage in exact order: the thin top bar with the small "courtline" wordmark at the left and "About", "Work", "Journal", "Contact" spread across it on white highlight boxes, fading in on load and staying visible; the giant black "courtline" wordmark filling the width, with small static tilted letters scattered at its edges; the hero moving-image placeholder, labelled "Placeholder: wide moving-image panel of athletes training"; the introduction at the lower left, reading "We are a Kestrel Bay creative team specialising in sport. We work across all aspects of communication in sport, including storytelling, creative production, and design, as well as concept making, licensing, and other related areas."; the "Work" heading and the work moving-image placeholder, labelled "Placeholder: wide moving-image panel of a stadium crowd"; the two-column grid of twenty labelled placeholder cards in the exact title order specified, each washed out to pale grey at rest and blooming into its full named colour over 400 ms ease on hover or focus; the inert "View all" label; the "Journal" heading, the single entry "Journal 01 / Let's design in sport.", and its inert "View all" label; and the footer, with the large line-drawn "courtline" wordmark assembling from five groups sliding in from 40 px left and 40 px down over 1400 ms with cubic-bezier(0.33, 1, 0.68, 1) at delays of 0 ms, 80 ms, 160 ms, 200 ms, and 240 ms inside a container fading in over 800 ms with the same easing, the vertical introduction column on the right, the barcode placeholder on the left, the inert "Photo feed" and "Short posts" labels, the copyright line "© 2026 Courtline Studio. All rights reserved.", and the very large cropped "courtline" wordmark at the bottom edge. Every block on both views arrives with the universal rising fade — from invisible and 30 px below its final position, transform over 1000 ms and opacity over 1200 ms, both cubic-bezier(0.33, 1, 0.68, 1) — and links quieten toward 0.7 opacity over 200 ms ease on hover or focus, with a subtle colour shift over 400 ms ease. Choosing "About" moves to the about view: the heading "About courtline"; the four categories "Company service", "Purpose", "Member", and "Company Profile" with their plain English secondary labels; the "Services" heading and its fourteen items in exact order, ending with "PLAYED™", "Podcast", and "On nights when sport feels heavy"; the purpose statement "Our purpose is 'Drawing Creators In' — pulling makers toward sport."; the three members "Mara Ellison — CEO", "Jonas Feld — Designer", and "Priya Anand — Director"; the company profile lines "Courtline Studio Ltd.", "Founded 14 March 2023", "Fieldhouse Group", and "14 Lantern Row, Kestrel Bay"; and the same footer as the homepage. At small widths keep the top bar in one row, shrink the wordmark to fit, stack the introduction, narrow the work grid to one column, and stack the about view, with every recorded timing unchanged. Under reduced motion, rest every block settled and opaque, show work cards in full colour without a transition, change link states instantly, and rest the footer wordmark assembled.

## Verify

- The homepage fills the width at 1440 by 900 and at 390 by 844, with the top bar, giant wordmark, scattered letters, hero placeholder, and introduction all present in order.
- The top bar reads "courtline" at the left with "About", "Work", "Journal", "Contact" spread across it on white highlight boxes, stays visible after its load fade, and each label quietens toward 0.7 opacity over 200 ms on hover or focus.
- The hero wordmark reads "courtline" in heavy rounded black lowercase filling the width, the scattered letters rest static at its edges, and the introduction reads exactly as specified at the lower left.
- Every block arrives with the universal rising fade from invisible and 30 px below its final position, transform over 1000 ms and opacity over 1200 ms with cubic-bezier(0.33, 1, 0.68, 1), on both views and at both sizes.
- The work grid shows twenty labelled placeholder cards in the exact title order specified, each washed out to pale grey at rest and blooming into full named colour over 400 ms ease on hover or focus, with no lift, shadow, or navigation.
- The journal section shows the "Journal" heading, the single entry "Journal 01 / Let's design in sport.", and an inert "View all" label, matching the inert "View all" under the work grid.
- The footer line-drawn wordmark assembles from five groups sliding in from 40 px left and 40 px down over 1400 ms at delays of 0 ms, 80 ms, 160 ms, 200 ms, and 240 ms inside an 800 ms fade, with the vertical introduction column on the right, the barcode placeholder on the left, "Photo feed" and "Short posts" inert, the copyright line exact, and the cropped wordmark at the bottom edge.
- Choosing "About" moves to the about view, where the heading, four categories, fourteen services, purpose statement, three members, and company profile all read exactly as specified, in order, closing with the same footer.
- At 390 by 844 the top bar stays in one row with no menu button, the work grid narrows to one column, and nothing scrolls horizontally.
- No carousel, scroll arrow, banner, consent prompt, working external link, real photograph, or second-language text appears anywhere, and under reduced motion everything rests settled with work cards in full colour.
