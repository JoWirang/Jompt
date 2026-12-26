---
title: Verdant Dawn Foundation — Women's Education Grants
sourceUrl: https://www.uniquezanfoundation.org/
siteType: Nonprofit & Community
author: tole
tags: nonprofit, foundation, education, grants, green
---

# Verdant Dawn Foundation — Women's Education Grants

## Role

You are a front-end developer building a single-page homepage for a fictional grant-making foundation called the Verdant Dawn Foundation, which funds women's and girls' education and community health work. The page is a long, calm, editorial scroll: a transparent header over a full-viewport photographic hero, an endlessly drifting row of accomplishment cards, a centred three-card initiatives slider with arrow controls, a four-number facts band with count-up figures, a two-card education feature, a testimonial story slider, slowly scrolling columns of student portrait cards, a letter-of-inquiry call to action, a rotating quotation in the footer, and a pale-green gradient footer with link columns. Every photograph, portrait, logo, and icon is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a small, serious, humane foundation: deep forest green and pale mint, warm book-serif headlines, plain-spoken numbers, and photography doing the emotional work while the interface stays quiet. The visitor should immediately understand three things — the foundation invests in women's education, it gives grants to partner organisations rather than running programmes itself, and it can prove impact with concrete counts of families, women, and children reached. Motion is gentle and continuous rather than theatrical: content fades in over 700ms when it first appears, accomplishment cards drift sideways forever at a slow constant speed, portrait columns scroll vertically in a loop, and every hover answers within 200–300ms. Nothing flashes, bounces, or demands attention; the only strong contrast is white type over the shaded hero photograph and near-black buttons on white.

## Rules

- Fictional content only. The foundation is the "Verdant Dawn Foundation"; every partner organisation, student, teacher, town, region, and programme named on the page is invented. Do not use any real foundation, real charity, real school, real person, real place, or real publication name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — women studying together at a long table, warm window light]`, `[PORTRAIT PLACEHOLDER — student smiling at camera, classroom behind]`, `[LOGO PLACEHOLDER — foundation wordmark with small leaf mark]`. Placeholder boxes may carry a subtle neutral or green gradient so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `hello@verdantdawn.example` and `https://verdantdawn.example/projects`. Never show a real-looking phone number, postal address, charity registration number, or tax identifier.
- No cookie banner, consent dialog, privacy prompt, chat widget, newsletter popup, or tracking notice of any kind, even as a visual imitation. Nothing overlays the page on load except the header described in §2.
- No proprietary font names. Describe and implement type by character only (see §1): a warm book serif for headlines and a clean humanist sans for body text, using openly licensed equivalents or system stacks.
- Colour is restricted to the measured palette in §1. Do not invent accent colours; intermediate tones come from opacity over white, pale mint, or deep green, and from the photographic placeholders themselves.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- Statistics, grant totals, and student counts are fictional illustrative figures. Keep them plausible and modest in scale; never present them as real audited data.
- Keep the page as one column of full-width bands inside a 1260px content measure. Do not add pricing, donation checkout flows, event listings, or a blog grid; none exist here (see "What does not exist").

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- `#24402a` — deep forest green; the hero's base colour beneath the photograph and its shading gradient, and the darkest green surface on the page.
- `#45774b` — mid leaf green; secondary button text, small labels, links, and accents on pale backgrounds.
- `#edf5ee` — pale mint; secondary button fill, tinted section bands, and the lower stop of the footer gradient.
- `#0d0d0d` — near-black; primary button fill, headings on light ground, and the strongest text colour.
- `#fff` — white; page background, card fills, and all type over the hero photograph.
- `#666` — mid grey; body copy, captions, and secondary descriptions on light ground.
- `#e0e0e0` — light hairline grey; card borders, dividers, and quiet rules between bands.

Type pairs two voices. Headlines use a warm book serif — soft bracketed serifs, moderate contrast, slightly old-style proportions — set at regular weight, never bold: the hero headline is 64px on a 120% line-height with 0.64px letter-spacing, section headings are 48px on 135% with 0.48px spacing, sub-headings 32px on 130%, and card titles 24px on 135%. Body text uses a clean humanist sans with open apertures: 16px on 150% line-height as the base, 18px for medium paragraphs, 14px for small text and captions, and 12px for eyebrow labels, which are uppercase with wide tracking. Buttons are 16px sans, medium weight for the secondary style. The content measure is 1260px centred, with side gutters of at least 40px on desktop (growing beyond that on very wide screens so the measure stays centred) and 20px on smaller screens. Corners are softly rounded: 5px on buttons, 6px on cards, 8px on portrait cards; nothing is pill-shaped except small circular arrow controls. Section vertical padding is fluid, roughly 44–84px depending on viewport height, and the hero headline block sits low in a hero at least one viewport tall.

## §2 Header and navigation

A header sits over the top of the hero, transparent at rest so the photograph shows through, with 20px vertical and 32px horizontal padding (16px on small screens). Left is the foundation wordmark as a labelled logo placeholder, rendered white over the hero. Centre-right are three dropdown groups — "About", "Our Work", and "Press" — each a 16px white text toggle with a small chevron; opening one reveals a white dropdown panel of plain text links: About contains Who We Are, FAQs, and Board; Our Work contains How We Grant and Projects; Press contains Foundation News and Press Releases. At the right end is a solid near-black primary button, "Contact Us", white text, 5px radius, about 14.5px by 24px padding, with a small arrow glyph. Hovering a dropdown toggle, the contact button, or the logo transitions colour, background, and a subtle filter over 300ms with an ease curve; the chevron rotates via a 200ms ease transform. On phone widths the dropdowns and button collapse behind a hamburger button of three stacked bars; opening it slides a full-height navigation panel in with a 400ms ease transform, the bars recolouring over 300ms. Dropdown panel open/close duration is not recorded. All links point to fictional `.example` destinations.

## §3 Hero — full-viewport photograph and statement

The hero fills at least the full viewport height. Its background is a full-bleed photographic placeholder — `[IMAGE PLACEHOLDER — women's centre courtyard, students and teachers gathered, late-afternoon light]` — over the deep forest green base, darkened by a vertical shading gradient that is strongest at the top (so the header stays legible) and again at the bottom (so the headline block stays legible), with a lighter middle. Content is bottom-aligned inside the 1260px measure: a small white eyebrow line naming a fictional women's centre and town, then the headline "Investing in Women's Education" in the book serif at 64px white, then one sentence of supporting copy in white sans: "Empowering women through education and health initiatives that promote peace and positive change in their communities." Beneath, a button row with a 12px gap: a solid near-black primary button "See Our Projects" with an arrow, and a pale-mint secondary button "How We Grant" with green text and an arrow. The headline column and hero image fade in on load over 700ms (see §8A). There is no scroll indicator, no search field, and no donation amount selector in the hero.

## §4 Accomplishments — endlessly drifting card row

The first band below the hero, on white, is headed "Our 2025 Accomplishments" in 48px serif, with a secondary button beside or beneath it reading "Read the 2025 Annual Report (PDF)". Below the heading runs a single horizontal row of ten white accomplishment cards that drifts sideways continuously in a seamless loop, never pausing on hover or focus. Each card is a white 6px-radius panel with generous padding (about 24px), a large serif figure or short phrase as its title at 24px, and one or two lines of 14px grey description. The ten fictional cards read, in order: "600 families received fresh vegetable packages"; "400 women joined psychosocial support activities"; "150 displaced families took part in group support sessions"; "450 children joined remedial education and recreational learning"; "200 women completed social and economic development training"; "20 women received micro-grants for small businesses"; "20 women received micro-grants to restart damaged businesses"; "1 partner organisation received solar panels to restore operations"; "3 organisations received operational support"; "35 volunteers received financial support to continue humanitarian work". Cards are auto-width with even gaps, the row is draggable with free momentum, and the drift speed is a slow constant (see §8A). The row bleeds to the viewport edges while the heading stays inside the content measure.

## §5 Latest initiatives — centred three-card slider

A tinted pale-mint band headed "Latest Initiatives & Awards" holds a centred slider of six initiative cards, three visible at a time on desktop with the middle card centred and emphasised, a 24px gap between cards, and circular arrow controls (previous/next) at the sides. Each card is a vertical stack: a photographic placeholder with 6px radius, an uppercase 12px eyebrow reading "INITIATIVE", a 24px serif title, two or three lines of 14px grey description, and a "Read more" text link with a small arrow. The six fictional initiatives are: a documentary film company telling girls' education stories; a women's university partnership; a community learning centre expanding low-cost schooling; a heritage-crafts regeneration programme; a mothers' mutual-aid network supporting an orphanage school; and a relief partner serving vulnerable families. Titles and descriptions are invented one-liners in that spirit, never real organisations. There is no pagination dot row. Arrow buttons transition background, transform, and outline over 300ms ease-out on hover and press; the slider track's height animates over 450ms when card heights change (see §8A). Slide-change duration itself is not recorded.

## §6 Foundation facts — count-up numbers

A white band headed "Foundation Facts" repeats the mission sentence as its description, then presents four fact cards in a row. Each card is centred text inside a 6px-radius panel with a hairline border: a very large serif figure above a small sans label. The fictional figures are "950 Grantees", "$1.3M Total Grants Awarded", "$100K Grants Distributed This Year", and "25 Active Projects". When the band first scrolls into view, each figure counts up from zero to its value once, over about one second, and then stays; it does not repeat on later scrolls. The dollar figures keep their suffix and one-decimal formatting during the count. No chart, progress bar, or comparison accompanies the numbers.

## §7 Education feature — two large cards

A band headed "Education Is a Human Right" carries a short paragraph about working with global partners so every child can reach safe, inclusive, quality education wherever they are born. Below are two large feature cards side by side, each dominated by a photographic placeholder with a caption line beneath and a 24px serif title: the first thanks a fictional global education partner and the foundation as major supporter of a fictional children's learning programme; the second names that programme's belief that education is a human right. Captions under the images are small grey text that cross-fades when the image changes, over 250ms linear (see §8A). Clicking a card may open a larger lightbox view of the placeholder; lightbox timing is not recorded. Keep the two cards equal height with the image taking most of the card.

## §8 Success stories — testimonial slider

A band headed "Success Stories" presents one student testimonial at a time in a looping slider with previous/next arrow buttons and 24px spacing. Each story is a first-person quotation in 24px serif — two short paragraphs about finishing secondary school while working, studying through a partner learning platform, and thanking the programme for tools and mentoring — followed by an attribution line such as "Amara, Class of 2022" in small sans. Write two or three invented stories in that voice; never quote a real student. The slider shows a single story, loops from last to first, and its slide-change duration is not recorded. No star ratings, avatars, or logos accompany the quotes.

## §9 Newest students — scrolling portrait columns

A band headed "Meet a Few of Our Newest Students" opens with a paragraph celebrating women's and girls' education and a short note about enrolment growth (for example, ninety-five additional waitlisted students enrolled in one term, bringing the total to 252). Below, twenty portrait cards are arranged in vertical columns that scroll slowly and continuously in a loop, neighbouring columns moving in opposite directions, easing their speed when direction reverses (see §8A). Each card is a 240:320 portrait placeholder with 8px radius and hidden overflow; a bottom gradient from transparent to black covers the lower half, and over it sit the student's first name in uppercase white serif and a small uppercase origin label beneath, for example "BUSHRA — NORTHERN VALLEY" style pairings, all invented names and invented region labels. Cards have 16px bottom spacing and about 16px left inset for the text. Under a reduced-motion preference the columns hold still. There are no profile links; the cards are a visual roll-call, not a directory.

## §10 Letter of inquiry — call to action

A quiet centred band headed "Send Us a Letter of Inquiry" explains in one paragraph that registered nonprofit organisations whose work fits the mission are welcome to write, that organisations in the foundation's regions of interest are especially encouraged, and gives the fictional contact address `hello@verdantdawn.example` inline as a green link. Beneath are two buttons: a pale-mint secondary "How We Grant" and a near-black primary "Contact Us", each with an arrow and the standard 300ms hover transitions. No form fields appear on the homepage; the letter itself happens by email.

## §11 Footer — rotating quotation and link columns

The footer sits on a soft gradient from pale blue-grey at the top to pale mint at the bottom, with about 120px top padding and 40px bottom padding on desktop. It opens with a large rotating quotation in fluid serif type (scaling roughly 24–48px with viewport width, 130% line-height), cycling through four short invented or generic inspirational lines about education and tolerance, each attributed to a fictional or clearly generic source such as "— A Teacher's Notebook"; never attribute words to a real named person. The quotation frame resizes to follow the current quote, and the changeover timing is not recorded. Beneath, a mission statement line repeats the foundation's purpose in serif. Then three link columns with small uppercase headings: "About" (Mission, Who We Are, FAQs, Board, Contact Us), "Work" (Projects), and "Press" (Foundation News, Press Releases). The footer closes with a small-print row: "© 2026 All Rights Reserved", a Privacy Policy link, and a "Powered by" credit naming a fictional studio. Footer links are 14–16px, near-black, transitioning colour over 300ms on hover. No newsletter field, social icon row, or address block appears.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Load / first scroll into view | Hero headline column, hero image, section headings | Opacity fades from near-zero to full | 700ms | cubic-bezier(.2,.7,.2,1) | CDP rendered + CSS animation |
| Hover | Dropdown toggles, contact button, logo, footer links | Colour, background, and filter shift | 300ms | ease | CDP rendered + CSS transition |
| Hover | Dropdown chevron | Rotates open/closed | 200ms | ease | CDP rendered |
| Hover / press | Initiatives slider arrow buttons | Background, transform, and outline shift | 300ms | ease-out | CDP rendered + CSS transition |
| Slide change | Initiatives slider track | Height animates to new card height | 450ms | cubic-bezier(.2,.7,.2,1) | CSS transition |
| Continuous | Accomplishments card row | Seamless sideways auto-scroll loop, no pause on hover/focus; speed value 0.5 in slider units | not recorded | linear (constant speed) | JS literal |
| Scroll into view (once) | Four foundation-facts figures | Count up from zero to final value | 1000ms | not recorded | JS literal |
| Image change | Education feature captions | Caption opacity cross-fades | 250ms | linear | CDP rendered |
| Continuous | Student portrait columns | Vertical loop scroll, alternating direction per column | not recorded | linear (constant speed) | JS literal |
| Direction reversal | Student portrait columns | Scroll time-scale eases to reversed direction | 800ms (100ms delay); settle 1000ms; quick adjust 100ms | power1.out | JS literal |
| Click | Mobile hamburger | Navigation panel transform slides in/out; bars recolour | 400ms panel; 300ms bars | ease | CDP rendered |
| Click | Header dropdowns | Panel opens/closes | not recorded | not recorded | Markup interaction |
| Auto / click | Success-stories slider | One story replaces another, looping | not recorded | not recorded | JS slider config |
| Auto | Footer quotation | Rotates through four quotations, frame resizes | not recorded | not recorded | Markup interaction |
| Hover | Buttons and read-more arrows | Arrow nudges / colour shift | 300ms | ease | CDP rendered + CSS transition |

## Responsive

Measured breakpoints are 991px, 767px, and 479px, with additional large-screen steps at 1280px and 1440px. At or below 991px the hero headline steps from 64px to 54px, hero top padding shrinks, side gutters narrow to 20px, and the initiatives slider shows fewer cards. At or below 767px the headline steps to 42px, the header collapses behind the hamburger with its 400ms panel, the facts cards and feature cards stack, the initiatives slider shows two cards then one (its own steps are 768px and 480px), and body paragraphs step from 16px to 14px. At or below 479px the headline steps to 32px, hero buttons stack full-width with centred labels, and section padding tightens to its minimum. The accomplishments row and portrait columns keep drifting at every width; the portrait cards keep their 240:320 ratio; the footer top padding reduces from 120px to about 64px and its quotation scales fluidly. Both a 1440×900 desktop capture and a 390×844 mobile capture rendered the full page successfully, so these behaviours are observed at both ends, not extrapolated.

## What does not exist

- No cookie banner, consent dialog, privacy prompt, or chat widget of any kind.
- No donation amount picker, checkout, or payment form on the homepage.
- No newsletter signup field or mailing-list popup.
- No blog grid, news article cards, or event calendar on the homepage.
- No pricing, membership tiers, or merchandise.
- No FAQ accordion on the homepage (FAQs are a separate linked page).
- No search field, language switcher, or account login.
- No social-media icon row or embedded social feed.
- No map, office address block, or phone number.
- No pagination dots under any slider.

## Build

Build a single static page with semantic landmarks: a header with dropdown navigation over a full-viewport hero section, then main bands in order — accomplishments drift row, initiatives slider, foundation facts, education feature, success stories, student portrait columns, letter of inquiry — and a gradient footer with rotating quotation and link columns. Use CSS custom properties for the seven palette values, a 1260px centred measure with fluid gutters, the book-serif/humanist-sans pairing by character only, and the three measured breakpoints. Implement the fade-in with an intersection observer adding a shown class that runs the recorded 700ms opacity animation; the accomplishments row and portrait columns as duplicated-content loops translating at constant speed (comment the speed as an estimate matching the recorded slider value); the facts count-up once on first view over 1000ms; sliders with arrow controls, three/two/one cards per view, and no pagination dots. Respect reduced-motion by holding the drifting rows and columns still. Where the Motion Table says "not recorded", pick a calm value (for example 400–600ms for slide changes) and comment it as an estimate. All links are fictional `.example` addresses and all media are labelled placeholders.

## Verify

Check at 1440px and 390px widths: the header is transparent over a full-viewport shaded hero with a 64px (desktop) / 32px (phone) serif headline and two buttons; ten accomplishment cards drift sideways in a seamless loop without pausing on hover; the initiatives slider centres one of three visible cards with working arrows and no dots; four fact figures count up once to 950, $1.3M, $100K, and 25; two education feature cards sit side by side on desktop and stack on phone; one testimonial shows at a time with arrow navigation; twenty portrait cards scroll in alternating vertical columns and hold still under reduced motion; the inquiry band shows only text, a `.example` email, and two buttons; the footer gradient, rotating quotation, and three link columns close the page; no cookie banner, real organisation, real person, real place, or non-`.example` link appears anywhere; and every motion duration in code either matches the §8A table or is commented as an estimate where the table says "not recorded".
