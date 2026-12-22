---
title: Kiln Studio — Brand and Product Design, Built to Last
sourceUrl: https://clay.global/
siteType: Agency & Studio
author: agot
tags: design agency, work grid with video cards, capabilities accordion, logo wall, expo easing
---

# Kiln Studio — Brand and Product Design, Built to Last

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional global branding and user-experience design studio. The studio sells strategy, identity, digital products, websites, development, content, and applied artificial intelligence to large organisations, and the page must feel precise, confident, and fast: near-black ink on white, one restrained grey scale, very large grotesque headlines, a dense grid of case-study cards with moving previews, and a single expo easing curve driving almost every movement. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a slim header with wordmark, five navigation entries, an industries dropdown, and a contact action; a large hero headline with a supporting sentence; a capabilities accordion with six services and an image panel; a selected-work grid of fourteen case-study cards, many with video previews; a client logo wall; an industries preview band; a studio statement section; a featured-news row of three articles; a six-question frequently-asked-questions accordion; and a footer with a large talk-to-us headline, contact details, six office locations, navigation, and legal links. All copy, client names, project names, figures, and links in your build are invented for the fictional brand in the title above. Every photograph, product screenshot, logo, and video is a labelled placeholder box, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real studio name, client name, project name, person name, slogan, award name, statistic, address, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every case-study visual, product screenshot, client logo, portrait, and article image. A placeholder states what belongs there, for example a banking app case placeholder, and keeps the aspect ratio and framing specified below. The served homepage code contains eleven video elements inside work cards; reproduce those previews as labelled motion panels with a CSS-drawn play affordance and a subtle animated gradient, not real media files, and never autoplay sound.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@kilnstudio.example for new business enquiries. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere, even in the footer contact block.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, stagger steps, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page, waited, scrolled it in steps, and hovered its links and buttons, recording the animations the browser actually started; rows labelled CSS-measured or JS-measured were read from served code and were not triggered in that session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, four unique stylesheets, and JavaScript chunks, plus rendered capture sessions. A standard capture and a content-loaded capture both timed out waiting for full page load, so the successful sessions used a commit-stage navigation with media requests blocked, then waited, scrolled, and hovered. Those sessions recorded 54 and 228 genuine animation events. A mobile pass at 390 by 844 recorded a 40px headline, an 18px body size, no horizontal overflow, and a page height near 15624px, against a desktop headline of 86px and a page height near 24997px at 1920px wide. There was no freehand live browsing session, no form exists on the homepage, and no accordion was clicked open by hand; accordion motion was recorded as the page scrolled and hovered.
- Reduced motion is a first-class requirement. The served stylesheets ship no reduced-motion branch, so the fallbacks in section 8A and the global rule in the Responsive section are requirements of this build, not descriptions of the reference.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Navigation, dropdown, accordion, and footer actions are locally interactive only and must not send anything anywhere.

## §1 Palette and type

The palette is a disciplined neutral system defined as custom properties in the served CSS: near-black ink, a ten-step grey scale, white, and two sparing accents. Use these exact values:

- Ink black: #06070A, body text, headlines, and dark section backgrounds.
- Grey 900: #171921, dark panels and the scrolled header tint base.
- Grey 850: #252833, raised dark surfaces.
- Grey 800: #353945, dark borders and secondary dark text.
- Grey 700: #4E5361, secondary copy on light ground.
- Grey 600: #666C7A, captions and metadata.
- Grey 500: #7F8694, muted labels and placeholder text.
- Grey 400: #989FAB, hairlines on dark ground.
- Grey 300: #B2B8C2, borders and disabled states.
- Grey 200: #CBD0D6, card borders and dividers.
- Grey 100: #E6E8EB, quiet panel fills.
- Grey 5: #F3F4F6, alternating section ground.
- White: #FFFFFF, page background and text on ink.
- Signal red: #CF3723, sparing accent for one badge or marker at a time.
- Deep blue: #31356D, sparing secondary accent in case-card tints.
- Pale blue: #BACDFF, soft tint inside placeholder panels.

The header also uses translucent white and translucent dark fills at fifty percent strength for its over-hero and scrolled states; reproduce them as white and #171921 at half opacity with a backdrop blur.

Typography is a single grotesque family in two weights, a medium for text and a bold for headlines, each with a headline cut; a free alternative with the same stance is Inter or Public Sans at weights 500 and 700. Body copy is 18px, which is also the recorded mobile body size, at line height near 1.5. The hero headline is 86px on desktop as recorded rendered, weight 700, line height near 1.05, letter spacing slightly tight, dropping to 40px on a 390px phone as recorded in the mobile pass. Section headlines run 52px to 64px on desktop. Card titles run 30px to 40px. Capability and accordion titles run 26px to 36px. Body and card copy run 16px to 22px, with 22px the most common size in the served CSS. Small labels, tags, and footer text run 14px to 16px. Navigation text is 16px to 18px medium weight, sentence case, never uppercase. Buttons are pill shaped with 16px medium text.

Spacing follows a wide editorial grid. Content caps near 1600px with 40px side padding on desktop and 20px on phones. Major sections use 96px to 160px of vertical padding. Work cards use 16px to 24px corner radii, image panels 12px to 16px, tags and buttons fully round. Shadows are almost absent; hairline one-pixel borders in #CBD0D6 or #E6E8EB and flat grey or ink panels do the structural work. The signature easing values, defined once as custom properties, are expo-out cubic-bezier(0.16, 1, 0.3, 1) for entrances and reveals, a sharper ease-out cubic-bezier(0.19, 1, 0.22, 1) for header, logo wall, and accordion height, expo-in cubic-bezier(0.7, 0, 0.84, 0) for exits, and a hard cubic-bezier(1, 0, 0, 1) reserved for full-screen wipes.

# Replica Specification

## §2 Header and industries dropdown

A slim header sits at the top of the page, full width, translucent white over the hero, settling to a solid or translucent dark bar with a hairline bottom border after scrolling; the header container itself transitions transform over 800ms with cubic-bezier(0.19, 1, 0.22, 1) when its scrolled state engages, as recorded rendered. From the left: an invented wordmark placeholder whose mark rises into place over 400ms expo-out on load, then navigation entries in the pattern of Work, Clients, Services, Industries, About, and Journal, then a contact action at the right as a pill button. On load the navigation items cascade in: each item transitions transform over 1200ms expo-out and opacity over 900ms expo-out with delays stepping 30ms, 60ms, 90ms, 120ms, 150ms, 180ms, and 210ms, exactly as recorded rendered, and a second pass recorded a quicker 200ms transform at a 75ms delay when the header re-settled after scrolling. Hovering a navigation entry draws an underline: a line-on keyframe animation runs 350ms and a line-off animation runs 350ms when the pointer leaves, both recorded rendered six times each, and the active entry holds its line with a 700ms line-active animation measured in CSS. The industries entry carries a dropdown listing invented sectors in the pattern of Financial Technology, Digital Assets, and All Industries; the dropdown wrapper transitions height over 700ms with cubic-bezier(0.19, 1, 0.22, 1), recorded rendered, and its chevron rotates over 350ms expo-out. The contact pill transitions background colour over 330ms expo-out on hover and its label colour over 150ms ease, both recorded rendered. On narrow screens the navigation collapses behind a menu control opening a full-screen ink panel with large links cascading on the same 900ms and 1200ms expo-out timing; the panel is described from markup and CSS because it was not opened in the rendered session.

## §3 Hero

The hero is a white section with 160px of top padding. An eyebrow or small label may sit above an 86px bold headline in the pattern of a global branding and product design studio, wrapping across two or three lines at desktop width and three lines at 40px on phones. Beneath it, a supporting sentence near 22px explains in invented words that the studio builds transformative digital experiences for ambitious organisations, followed by a pill contact action and a secondary text link in the pattern of See our work. Headline and paragraph use the fade-position reveal: opacity 0 and a small downward offset resolving over 900ms expo-out, with paragraph delays stepping 90ms, 120ms, and 150ms as recorded rendered on accordion-adjacent text, and the same pattern measured across heading classes in CSS. No hero image, video, parallax, or scroll indicator was recorded; the hero is typographic, and it must stay that way. A featured case banner may follow the hero as a full-width dark panel with a large headline in the pattern of the future of finance is intelligent and a product placeholder; treat it as the first work card at full width.

## §4 Capabilities accordion

A capabilities section lists six services as an accordion in the pattern of Branding, Digital Products, Websites, Development, Content, and Generative Artificial Intelligence. Each row is a full-width button with a 26px to 36px title, a plus or chevron marker, and an expanding panel holding two or three sentences of invented copy in the pattern of a brand being more than a logo, products that feel human, websites where the brand comes to life, development that cares about looks and performance, content from words to visuals, and artificial intelligence used to work smarter. An image panel beside or inside the open row cross-fades between service visuals: the image container transitions transform over 350ms with cubic-bezier(0.19, 1, 0.22, 1) after a 150ms delay, recorded rendered six times, while the row height transitions over 700ms with the same curve, recorded rendered twelve times across accordion and dropdown heights. Only one row is open at a time; opening a row closes the previous with the same 700ms height timing. Row titles fade in on scroll over 900ms expo-out with 90ms, 120ms, and 150ms delays, as recorded. On phones the image panel stacks above the open row copy.

## §5 Selected work grid

The work section is the centre of the page: fourteen case-study cards in a two-column editorial grid with varied card heights, each card holding a large visual placeholder, a client name invented for this build in the pattern of a messaging platform, a bank, a streaming service, a social app, a coffee chain, a conservation centre, an asset manager, a payments platform, a games portal, a home retailer, a payables platform, an estate planner, and a nonprofit, plus a one-line description of the engagement and small tag pills naming the services. Eleven of the fourteen visuals are motion panels standing in for the video previews found in the served code; give those a subtle animated gradient and a play affordance, and give the rest still image placeholders. Hovering a card scales its image over 700ms expo-out, fades its video panel opacity over 350ms expo-out, and raises its tag row opacity over 700ms expo-out, all recorded rendered; a slower settle pass recorded image transform near 1275ms and panel opacity near 687ms as the pointer left, which is the same expo curve interrupted, so implement the clean 700ms values. Cards reveal on scroll with transform over 1300ms expo-out paired with opacity over 650ms ease, the pairing measured repeatedly in the served CSS, and text blocks fade over 500ms. A tooltip face pattern exists in the code for team or client faces, animating in over 670ms and out over 335ms with cubic-bezier(0.19, 1, 0.22, 1); include one small face-placeholder tooltip on a card or in the statement section so the timing has a home, labelled CSS-measured for the exit and rendered for the entry. On phones cards stack in one column with full-width visuals.

## §6 Logo wall, industries, and statement

A client logo wall presents twenty-one invented logo placeholders in a grid of muted grey wordmarks. As the wall scrolls into view each logo transitions filter and opacity over 1300ms with cubic-bezier(0.19, 1, 0.22, 1), recorded rendered twenty-eight times each, resolving from blurred and transparent to sharp and solid; interrupted passes recorded the same curve at shorter elapsed durations near 1038ms to 1142ms, which confirms the curve rather than replacing the 1300ms value. An industries preview band follows on ink or grey ground with a headline, two large sector links in the pattern of Financial Technology and Digital Assets, and a small arrow icon per link that transitions transform and colour over 250ms ease on hover, recorded rendered. A studio statement section then carries a 52px to 64px headline in the pattern of we transform companies through design innovation, two paragraphs of invented copy about a full-service creative team combining strategy, branding, user experience, and technology, and a row of three invented statistics written as plain numerals with no currency symbol or code. Headlines and paragraphs use the 900ms expo-out fade-position reveal. No marquee was recorded for the logo wall; logos settle once and stay still.

## §7 Featured news and questions

A featured-news section titled in the pattern of Featured News shows three article cards with image placeholders, category labels, serif-free bold titles in the pattern of an award listing, a guide to buttons in web design, and an industry honour, plus a visit-the-journal link. Cards reveal with the 1300ms expo-out transform and 650ms ease opacity pairing, and titles transition colour over 150ms ease on hover. A questions section titled in the pattern of Frequently Asked Questions lists six accordion rows with invented questions in the pattern of core services, what separates the studio, working across time zones, how project pricing works, working with startups, and redesigning enterprise software. Answers are two or three sentences of invented copy, pricing is described in words with no currency symbol or code, and the accordion reuses the 700ms height timing with cubic-bezier(0.19, 1, 0.22, 1). Only one answer is open at a time. No search, filter, or pagination was recorded for news or questions.

## §8 Footer

The footer is ink #06070A with white text. It opens with a very large headline in the pattern of let's talk, set near 64px to 86px bold, fading in over 900ms expo-out, followed by the contact email written so it is never the final token of a sentence, for example write to hello@kilnstudio.example for new projects and press. No telephone number appears. Below, six office blocks list invented city names with placeholder street addresses written as invented lines, in the pattern of a headquarters city, a second domestic city, two further domestic cities, and two international cities; every address is fictional and must not match a real studio address. A navigation column repeats Work, Clients, Services, Industries, About, Journal, and Contact, a social row holds four icon placeholders, and a bottom line carries invented copyright text with Privacy, Terms, and Sitemap links. Footer links transition colour over 150ms ease on hover, and a copy-email interaction may show a small copied confirmation fading over 300ms expo-out, measured in CSS. A newsletter signup pattern exists in the served code with a thank-you state; include a compact email field and subscribe action in the footer that confirms locally and sends nothing.

## §8A Motion Table

Trust order for every row: rendered capture first, then CSS-measured values, then JS-measured values. Durations are milliseconds. Interrupted transitions recorded at partial elapsed durations, such as logo-wall passes near 1038ms to 1142ms against the full 1300ms value, confirm the easing curve and are not separate rows. The 5000s autofill transition in the served CSS is a browser-quirk workaround, not motion, and is excluded.

| # | Element and trigger | From to | Duration | Delay and stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Header navigation items, page load | opacity 0 to 1, translateY offset to 0 | opacity 900ms, transform 1200ms | delays 30ms to 210ms in 30ms steps | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 2 | Wordmark mark, page load | rises into place | 400ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 3 | Navigation underline, hover in and out | line scaleX 0 to 1, then 1 to 0 | 350ms in, 350ms out | no delay | linear as recorded, expo-out in CSS keyframes | Rendered six times each |
| 4 | Navigation underline, active entry | line settles to full width | 700ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |
| 5 | Industries dropdown wrapper, hover or focus | height closed to open | 700ms | no delay | cubic-bezier(0.19, 1, 0.22, 1) | Rendered |
| 6 | Dropdown chevron, open state | rotate 0 to 180 degrees | 350ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 7 | Contact pill, hover | background colour shift | 330ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 8 | Plain links, hover | colour shift | 150ms | no delay | ease | Rendered six times |
| 9 | Header container, scrolled state engages | transform settle | 800ms | no delay | cubic-bezier(0.19, 1, 0.22, 1) | Rendered |
| 10 | Headline and paragraph fade-position, scroll into view | opacity 0 to 1, translateY offset to 0 | 900ms | delays 90ms, 120ms, 150ms on stacked text | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 11 | Capabilities accordion row height, click | height closed to open | 700ms | no delay | cubic-bezier(0.19, 1, 0.22, 1) | Rendered twelve times |
| 12 | Capabilities image container, row change | transform slide and fade | 350ms | 150ms delay | cubic-bezier(0.19, 1, 0.22, 1) | Rendered six times |
| 13 | Work card image, hover | scale 1 to 1.04 inside frame | 700ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 14 | Work card video panel and tags, hover | opacity shift | video 350ms, tags 700ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| 15 | Work and news card reveal, scroll into view | opacity 0 to 1, translateY offset to 0 | transform 1300ms, opacity 650ms | no delay | transform cubic-bezier(0.16, 1, 0.3, 1), opacity ease | CSS-measured pairing |
| 16 | Logo wall items, scroll into view | filter blur to sharp, opacity 0 to 1 | 1300ms | no delay | cubic-bezier(0.19, 1, 0.22, 1) | Rendered twenty-eight times each |
| 17 | Industries link arrow, hover | transform nudge and colour shift | 250ms | no delay | ease | Rendered |
| 18 | Face tooltip, hover in and out | opacity and position settle | 670ms in, 335ms out | no delay | cubic-bezier(0.19, 1, 0.22, 1) | Rendered entry, CSS-measured exit |
| 19 | Text block fade, scroll into view | opacity 0 to 1 | 500ms | no delay | ease | CSS-measured |
| 20 | Long image drift inside feature panels | transform slow settle | 1500ms | no delay | cubic-bezier(0.16, 1, 0.3, 1) | CSS-measured |

Library note: JavaScript chunks carry duration literals of 500ms, 800ms, 850ms, 1000ms, 1450ms, 2000ms, and 2300ms and intersection thresholds from 0.05 to 0.5, consistent with observer-driven reveals, but no animation library name was found in the chunks and no spring or scroll-linked motion was recorded, so this build needs no animation library; plain CSS transitions with an intersection observer at threshold 0.1 reproduce every row. A free alternative if a library is preferred is a small hand-written observer, which is what this build should use. Reduced-motion fallback for every row: navigation, headlines, cards, logos, and panels appear in final state immediately, accordions and the dropdown open instantly, underlines appear without drawing, and hover changes apply instantly.

## Responsive

Breakpoints measured in the served CSS are min-width 575px, 768px, 1250px, 1440px, 1550px, 1900px, 2048px, 2380px, 2560px, 2940px, and 3840px, a fluid scale that keeps growing type and spacing on very wide screens; implement the layout shifts at 768px and 1250px, cap content near 1600px, and let fluid type cover the rest. The hero headline steps from 86px on desktop to 40px at 390px wide, body copy holds 18px, and the recorded mobile pass showed no horizontal overflow with a page height near 15624px against 24997px on desktop. The work grid goes two columns to one, the logo wall goes six across to three, capabilities and questions stay full-width accordions with stacked image panels, office blocks go three across to two to one, and the header navigation collapses behind a menu control below 1250px. Touch targets stay at least 44px tall, and hover-only card effects must have a tap equivalent that simply opens the card link. Under prefers-reduced-motion, disable every transition, keyframe, and reveal, show all content in final state, and keep accordions and the dropdown instant.

## What does not exist

No contact form, pricing table, booking flow, account area, search, filter, pagination, language switcher, theme toggle, live chat, map embed, testimonial carousel, statistics count-up, marquee, parallax, custom cursor, preloader, or back-to-top button was recorded or is required. The eleven video previews are labelled motion panels, never real media files, and nothing autoplays with sound. No telephone number, currency symbol, or currency code appears anywhere in the build. The reference address appears only in the sourceUrl header field.

## Build

Build one self-contained HTML document with inline styles and scripts, no external assets, no network calls, and no real media files. Structure it as header, hero, featured case banner, capabilities accordion, work grid, logo wall, industries band, statement, featured news, questions, and footer, in that order. Write a small script that observes reveal elements at threshold 0.1, runs the two accordions with one row open at a time, handles the industries dropdown and mobile menu panel, and confirms the footer newsletter locally. Use labelled placeholder boxes with the exact palette, type scale, spacing, and motion values above. Keep every invented client, project, city, address, and figure clearly fictional, and keep the contact email written so it is never the final token of a sentence.

## Verify

Check the built page at 1920px, 1250px, 768px, and 390px widths: headline sizes 86px and 40px at the extremes, body 18px throughout, no horizontal overflow at 390px, work grid two columns then one, and the menu control present below 1250px. Confirm navigation items cascade with 900ms opacity and 1200ms transform in 30ms delay steps, underlines draw over 350ms, the dropdown and accordions open over 700ms with cubic-bezier(0.19, 1, 0.22, 1), work cards scale over 700ms expo-out, logo wall items resolve filter and opacity over 1300ms, and headlines fade over 900ms expo-out. Confirm accordions keep one row open, the newsletter confirms locally and sends nothing, and reduced-motion shows everything in final state instantly. Search the build for the reference studio and client names, for any currency symbol or code, for any telephone number, and for the reserved example domain at the end of a sentence; all searches must return nothing outside the sourceUrl header field of this specification.
