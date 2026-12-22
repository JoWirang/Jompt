---
title: Sproutline Studio
sourceUrl: https://www.newvalleylabs.com/
siteType: Studio
author: tole
tags: startup-studio, tilted-wordmark, team-cards, resource-list, cream-and-orange
---

# Sproutline Studio

## Role

You are a front-end developer building a one-page site for Sproutline Studio, a fictional startup studio in the invented lakeside city of Lakehaven that helps founders who sit outside the usual mould turn early ideas into companies. The page is a single scrolling column: an oversized tilted hero wordmark over three character panels, an about statement with three value slogans, a five-person team section, a grouped founder-resources list, a contact panel beside a newsletter panel, and a footer with a giant monogram. Add nothing beyond this specification: no services grid, no portfolio section, no partner logo wall, no pricing, and no blog.

## Goal

One self-contained page that feels like a bright greenhouse noticeboard: a cream ground, deep brown text, burnt-orange accent headings tilted a few degrees with a hard offset shadow, and teal, gold, and soft pink character panels. Copy is the fictional copy written in this prompt. Motion is exact only where it was measured in rendered capture and in the measured stylesheet values: the accent headings reverse their tilt on hover at 200 ms. Everything else rests settled and readable, with hover emphasis changing plainly and no invented timing. Load nothing external and embed no real photography; every graphic is a labelled placeholder shape.

## Rules

- Use only the fictional studio name, people, organisations, places, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Mix those colours at partial opacity when a softer tone is needed.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a cursor follower, for scroll reveals, or for link and button hover emphasis.
- Respect reduced-motion preferences: when reduced motion is requested, accent headings keep their resting tilt and do not rotate on hover.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@sproutline-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: three illustrated founder characters in teal, gold, and pink".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The contact and newsletter panels are static and inert: labelled fields rendered as plain boxes, no working form, no submission, and no validation behaviour.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Off-white cream #e4d9ba: the page ground.
- Deep brown #4f291e: primary text and the giant footer monogram.
- Red-orange #d95130: accent headings, pill buttons, card borders, and hard offset shadows.
- Teal-blue #46a19e: the first character panel and small graphic accents.
- Yellow #f2bf3f: the second character panel and burst graphic.
- Soft pink #e79a96: the third character panel and highlight shapes.
- White #fff: team cards, resource cards, and the contact and newsletter panels.

Typography by character only, never by name. Display type is an extra-condensed, heavy sans-serif, set very large and tight for the hero wordmark and the accent section headings, which rest rotated a few degrees with a hard red-orange offset shadow. Body copy is a small, clean, humanist sans-serif at a comfortable reading size, with labels and pill buttons in uppercase with calm tracking. Corners are fully round on pill buttons and generously rounded on cards and panels. Text sizes step from small labels through body text and large buttons up to display headings several times the body size, with the hero wordmark larger still, spanning most of the viewport width.

## Hero

The hero fills the first viewport on the cream ground. At the top sits a slim bar with the studio mark at the left and three plain text links: "about", "portfolio", and "contact", pointing to in-page anchors; the portfolio link is an anchor only, because no portfolio section exists on the page. Below it, the wordmark "SPROUTLINE" is set in the extra-condensed display face at an oversized scale, tilted slightly, in deep brown with a hard red-orange offset shadow. A burst or starburst graphic in yellow sits near the wordmark as a labelled placeholder shape. Under the wordmark stand three tall character panels side by side, in teal-blue, yellow, and soft pink, each carrying a labelled placeholder for an illustrated character and one of the three link labels — about, portfolio, and contact — so the panels double as oversized navigation. A small back-to-top arrow control rests at the lower right edge of the viewport and stays available while scrolling.

## About

The about section opens with the accent heading "about us" in the tilted display style. Beneath it, a narrow centred column carries a short welcome line, a statement presenting the studio as a greenhouse where early companies are tended rather than rushed, and a mission paragraph: many capable founders in the region build with too few genuine resources, too little mentorship, and too few doors opened for them, and the studio exists to change that by pairing founders with operators, capital connections, and a working community. Three value slogan lines follow, each led by a small asterisk mark: "Grow at your own pace", "Roots before reach", and "Every founder belongs in the greenhouse". Two pill buttons close the section: "Meet the team" and "founder resources", linking to the team and resources sections below.

## Team

The team section opens with the accent heading "Our team". A short paragraph notes that the group brings more than thirty years of combined experience across product, engineering, operations, and early-stage investing. Five white team cards stand in a row, each with a red-orange border, a hard offset shadow, generous corner rounding, a labelled placeholder portrait shape in one of the panel colours, a name, and a role:

- Mara Ellison — Founder and Chief Executive
- June Okafor — Founder and Chief Operating Officer
- Tomas Lindqvist — Advisor
- Priya Raman — Advisor
- Felix Moreau — Technical Advisor and Investor

Each card also carries one small social-link placeholder pointing to an .example address. No biographies, no statistics, and no company logos appear in this section.

## Resources

The resources section opens with the accent heading "resources", a short invitation to browse the list and suggest additions, and a pill button reading "share a resource" that points to the contact section. Six grouped lists follow in two columns of white cards, each group under an uppercase display heading, and each entry an invented organisation name with a one-line descriptor:

- Founder-friendly groups: Lantern Founders Circle, a peer network for first-time founders; Open Door Angels, an angel group that reviews every application; North Pier Collective, a community of operators who mentor without charge.
- Local funding: Lakehaven Seed Fund, small first cheques for regional teams; Harborlight Ventures, pre-seed capital for software and services.
- Funding from further afield: Meadowbrook Capital, early cheques for underrepresented founding teams; Signal and Stem Fund, grants for climate and care startups.
- Partners: Bright Bench Studio, a brand and identity practice; Ledger and Lark, bookkeeping for young companies.
- Local venues: The Glasshouse Rooms, a meeting space above the market hall; Pier Nine Hall, an events room for demo nights.
- Other resources and friends: The Founder's Almanac, a monthly newsletter of deadlines and open calls; Greenhouse Radio, a podcast of founder interviews.

Entries are plain text with .example links at most; no external addresses, logos, or ratings appear.

## Contact and newsletter

The contact section opens with the accent heading "contact us", a warm one-line invitation to come and talk over a cup of tea, and the subheading "LET'S CHAT" in uppercase display type. Two white panels sit side by side. The contact panel shows labelled static boxes for name, email, pronouns, and a message, with a pill-shaped "send" label that does nothing. The newsletter panel carries a short line about a monthly letter of founder resources, a labelled static email box, and a pill-shaped "subscribe" label that also does nothing. Neither panel is a working form, accepts input, validates anything, or submits anywhere. The contact address hello@sproutline-studio.example appears as plain text beneath the panels.

## Footer

The footer repeats the navigation labels — About Us, Our Team, and contact — as plain anchor links, a copyright line for Sproutline Studio, and a small design credit reading "Site by Bright Bench Studio". Below that row, a giant monogram of the letters "S S" in the extra-condensed display face spans the full width of the page in deep brown, cropped by the bottom edge so it reads as a closing graphic rather than text to be read. Nothing else sits in the footer: no columns of links, no social icon row beyond the team cards, and no legal small print beyond the copyright line.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Accent heading tilt reverses | Hover | Oversized accent section headings | 200 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | Rendered capture at the mobile size recorded a transform transition of exactly 200 ms with this easing on an accent heading; measured stylesheet values agree, with the heading resting tilted about five degrees one way and rotating to about three degrees the other way on hover |
| 2 | Accent heading tilt at desktop size | Hover | Oversized accent section headings | not recorded | not recorded | not recorded | No animation start was recorded at the desktop size during capture, so no separate desktop timing is claimed; build the same measured 200 ms behaviour from row 1 at every size |
| 3 | Circular cursor follower grows | Pointer moves over links | Cursor follower disc | not recorded | not recorded | not recorded | A teal disc following the pointer and enlarging over links was observed in earlier observation, but no timing was measured in rendered capture or in the measured stylesheet values; do not build the follower |
| 4 | Cards and sections reveal | Scroll into view | Team cards, resource cards, and sections | not recorded | not recorded | not recorded | Reveals during scrolling were observed earlier, but rendered capture recorded no entrance animation for these elements and no measured duration maps to them; render everything settled |
| 5 | Link and button hover emphasis | Hover | Pill buttons, text links, and footer links | not recorded | not recorded | not recorded | Measured hover rules change shadow, style, and weight with no transition declared, so the change is instant; apply the emphasis plainly with no invented timing |

No looping animation, marquee, carousel, parallax, page transition, or load-in sequence was recorded at either captured size, and none is built. A spinning loader exists in the measured stylesheet values only on a component that never appears on the page, so no spinner is built either.

## Responsive

Two viewport sizes were captured: a desktop size of 1440 by 900, where the page runs to roughly six thousand pixels tall, and a mobile size of 390 by 844, where it runs taller, to roughly seven thousand pixels, as columns stack. At the desktop size the three character panels stand side by side, the five team cards form a row, the resource groups sit in two columns, and the contact and newsletter panels sit side by side. At the mobile size the character panels narrow into a row of three slim columns under the wordmark, team cards and resource groups stack toward a single column, the contact and newsletter panels stack, and display type shrinks while keeping its tilt and offset shadow. Measured breakpoint steps exist at tablet, phone-landscape, and phone widths; behaviour between the two captured sizes follows those steps but was not separately verified, so keep the layout fluid between them rather than inventing intermediate arrangements.

## What does not exist

- No portfolio section, project grid, or case-study pages; "portfolio" is a navigation label only.
- No services cards, pricing, partner logo wall, testimonials, or statistics band.
- No working contact form, newsletter signup, search, account, or checkout of any kind.
- No cursor follower, scroll-triggered reveal choreography, marquee, carousel, video, canvas scene, or audio.
- No consent or cookie banner, popup, chat widget, or award badge.
- No real photography, real logos, real people, or real organisation names; every graphic is a labelled placeholder shape and every name is invented.
- No blog, news list, events calendar, or separate resources page; the resource groups live on this single page.

## Build

Build one self-contained page with no external requests: cream ground, slim top bar, tilted oversized wordmark with a yellow burst placeholder, three character panels carrying the navigation labels, the about section with its three asterisk-led slogans and two pill buttons, five team cards, six resource groups in two columns, the static contact and newsletter panels, and the footer with its giant cropped monogram. Use only the seven measured colours and describe type by character with a generic extra-condensed display stack and a generic humanist sans stack. Accent headings rest tilted about five degrees with a hard red-orange offset shadow and rotate to about three degrees the other way on hover over 200 ms with cubic-bezier(0.77, 0, 0.175, 1). Link and button hover emphasis is instant. Everything else renders settled in its final readable state, placeholders labelled, links anchored in-page or ending in .example.

## Verify

Check that the page contains exactly the sections specified, in order, with no portfolio section and no extra blocks. Confirm only the seven measured hex values appear anywhere in the build, that no proprietary font is named, and that every person, organisation, and place is the fictional one written here. Hover each accent heading and confirm the tilt reverses over 200 ms with the specified easing, and that reduced-motion settings suppress the rotation. Confirm pill buttons and links change emphasis instantly with no transition, that no cursor follower or scroll reveal exists, and that the contact and newsletter panels accept no input and submit nothing. Resize between the desktop and mobile captured sizes and confirm the character panels, team cards, resource columns, and panels stack as described with the wordmark and monogram still spanning the width. Finally, confirm there is no banner of any kind, no external request, and no audio.
