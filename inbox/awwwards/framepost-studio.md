---
title: Framepost Studio
sourceUrl: https://gridos-template.webflow.io/
siteType: Agency & Studio
author: tole
tags: design-studio, pill-navigation, numbered-sections, black-services-panel, work-cards
---

# Framepost Studio

## Role

You are a front-end developer building the website of Framepost Studio, a fictional design-led studio. The site has two views. The homepage is the primary build: a centred pill navigation floating over a pale warm-grey page ruled with faint thin lines, a very large light-weight hero headline above a large still panel, a row of client names, content sections introduced by numbered labels at the left edge, a black full-width services panel, a row of work cards, a showreel still panel, a large statement heading, a numbered list of reasons to hire the studio, a partner name row, a client-feedback heading, and a footer with a bold closing line, an email address, a link row, small media placeholders, and an inert newsletter input. The second view is an About page, reached from the navigation: a large heading, mission and vision statements, a numbered six-step process list, a six-person team list, and the same footer. No real photography, video, or artwork is loaded anywhere: every image area is a labelled placeholder box in a flat tone, and no video or audio element exists.

## Goal

The site should feel like a well-kept drawing board. The ground is pale warm grey, almost off-white, ruled with faint thin lines that quietly suggest graph paper without ever competing with the content. Black text does nearly all the talking, set in one clean plain sans-serif voice: very large and light for the hero headline, with wide letter spacing, small and uppercase for labels, and calm and regular for body copy. White cards sit on the grey ground, one black panel cuts across the full width of the page for the services, and a single bright orange square in the navigation is the only saturated accent on the page, small enough to read as a registration mark rather than decoration. Numbered labels — "01", "02", and so on — sit at the left edge of each section like coordinates, giving the long page a measured, indexed rhythm. Motion is restrained: navigation links shift colour, background, and outline quickly under the pointer, footer elements carry a short visibility transition, and on narrow screens the menu panel slides down from above. Everything else rests settled and fully readable; the hero, sections, work cards, and services panel are all presented in their final visible state.

## Rules

- Use only the fictional studio name, client names, project names, people, and copy in this prompt. Invent no further clients, statistics, prices, dates, awards, testimonials, or contact details.
- Keep the palette to the two measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The hero renders in its final visible state. No letter-by-letter headline entrance and no hero panel fade-in are built.
- Sections render in their final visible state. No scroll fade, rise, parallax, pinning, or scrubbing is built.
- The work cards render straight, in their final state. No tilt, skew, or straightening motion is built.
- The services panel renders as a static black panel. No slide-in is built.
- The showreel area is a still placeholder panel. No video element and no lightbox are built, and activating it does nothing.
- The only working movements are opening the About view from the navigation, returning to the homepage via "Home" or the wordmark, and, on narrow screens, opening and closing the menu panel. "Works", "Services", "Careers", "Pages", the hero button, the view-all links, the footer links, the media placeholders, and the newsletter input and its submit button are all inert and navigate nowhere and submit nothing.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Only two measured colours were recorded for this site, both oranges, and they carry the whole accent identity:

- `#e77b2a` — warm amber-orange, one of the two recorded accent tones, used for the small accent square in the navigation.
- `#f35422` — brighter red-orange, the second recorded accent tone, kept as the hotter companion to the first and used sparingly where a second orange moment is needed.

Everything else is a colour word, never a further hex value. The page ground is pale warm grey, close to off-white, ruled with faint thin lines in a slightly deeper grey at partial opacity. Text on the light ground is black. Cards are white. The services panel is a full-width black block with white text. Placeholder panels use soft beige and soft blue flat tones described in words only, echoing the calm photographic tones of the layout without loading any image. The footer rests on the same pale ground as the rest of the page, with black text. Placeholder labels sit centred on their panels in black or white at partial opacity, whichever reads against the tone.

Type speaks in one clean, plain sans-serif voice throughout. The hero headline is very large and light in weight, with wide letter spacing, so it reads as a calm announcement rather than a shout. Section headings are large but quieter, left-aligned, and plain. Labels are small and uppercase, including the numbered section labels at the left edge and the client-row heading. Body copy is regular, small, and unadorned, with generous line spacing. Navigation links are small and plain. The footer closing line is large and bold enough to feel like a sign-off, while the email address and footer links stay small. Corners are mostly square; the navigation is the exception, shaped as a long rounded pill, and the work cards and placeholder panels keep sharp, poster-like edges.

## Header and navigation

A centred pill navigation floats at the top of both views. Inside the pill, from left to right, sit the wordmark "Framepost", the links "Home", "About", "Works", "Services", and "Careers", and a final control labelled "Pages" beside a short black bar carrying one small bright orange square. The pill ground is white against the pale warm-grey page, its text is black, and its outline is a hairline in grey at partial opacity. The wordmark is set slightly bolder than the links so the studio name anchors the bar.

"About" opens the About view. "Home" and the "Framepost" wordmark return to the homepage view. "Works", "Services", "Careers", and "Pages" are inert: activating them does nothing and navigates nowhere. Hovering a navigation link shifts its colour, its background colour, and its outline width together over 200 ms with a linear timing, and the same shift runs in reverse when the pointer leaves; this is the fastest and most definite motion on the page, and it applies to the link labels inside the pill, not to the pill itself. The current view's link may rest in its shifted state. Nothing in the header shrinks, sticks, or changes shape on scroll on wide screens; it scrolls away with the page like ordinary content, and there is no search field anywhere in it. On narrow screens the pill gives way to the wordmark and a menu button, and the menu panel slides down from above, as described under Responsive.

## Hero

The homepage opens with the hero. A very large, light-weight headline reads "A clearer frame for what comes next", set with wide letter spacing across the width of the page. Beneath it sits the subheading "A design-led studio shaping brands, websites, and digital products people remember." and a button labelled "START A PROJECT". Below the text stretches a large still panel, a labelled placeholder box in a soft beige tone with the label "Hero image" centred on it at partial opacity, wide enough to dominate the first screen.

The hero renders in its final visible state from the moment the page appears. No letter-by-letter entrance, no tightening letter spacing, and no fade-in of the headline or the panel are built; both simply rest where they belong, fully readable. Hovering the "START A PROJECT" button produces no clear change: the button renders static, with no colour shift, movement, or underline claimed, and activating it does nothing and navigates nowhere. The composition is deliberately plain — headline, one sentence, one button, one large quiet panel — so the scale of the type and the calm of the ground carry the first impression.

## Trusted by leading brands

Directly below the hero, a small uppercase heading reads "TRUSTED BY LEADING BRANDS". Beneath it, a single row of six client names spreads across the page in plain lettering: "HALDEN", "ORISON", "Sable — Sable & Co", "MERIT", "JUNE'S", and "ATLAS". The names are text only; no logos are drawn, no images are loaded, and none of the names is a working link. The row is quiet and evenly spaced, a strip of borrowed confidence between the hero and the first numbered section, and it rests completely still: no marquee drift, no fading rotation, and no hover effect are built for it.

## 01 Our Services

The first numbered section is introduced at the left edge by the label "01 Our Services". The section itself is a black panel that runs the full width of the page, edge to edge, breaking the pale ground with the single darkest moment on the homepage. Inside it, an intro line reads "We shape identities, digital experiences, and brands that hold their own in a crowded market." and four service names are listed in large white lettering: "Branding", "Web Design", "Web Development", and "Motion Design". Each service name is plain text; there are no icons, no prices, and no links behind them.

The panel renders as a static black block in its final position. No slide-in, wipe, or reveal is built for it, and its contents rest fully visible from the start. The contrast is the whole effect: pale ruled ground, then a band of black carrying four white words, then the pale ground again. Nothing inside the panel moves on hover, and nothing in it can be activated.

## 02 Our Works

The second numbered section is introduced at the left edge by the label "02 Our Works", with a link reading "View All Works" placed with the section heading. Below, three work cards stand in a row. Each card is a white card carrying a still placeholder panel in a soft beige or soft blue tone, labelled with the project name, and a caption beneath it giving the project name and its categories: "JUNE — Brand Identity, Digital", "ATLAS — Web Design, Build", and "Sable — Web Design, Motion". Under the row sits a further link reading "SEE ALL WORKS" in small uppercase lettering.

The cards render straight, upright, and in their final state, evenly aligned in their row. No tilt, skew, perspective lean, or straightening motion is built for them, and hovering a card produces no claimed change: no zoom, blur, lift, or caption swap exists. The cards are not working links and activating one does nothing. "View All Works" is likewise inert. Hovering "SEE ALL WORKS" underlines it, and the underline appears instantly and disappears instantly when the pointer leaves, with no timed transition claimed; activating it does nothing and navigates nowhere. The placeholder panels carry no invented imagery, only their centred labels at partial opacity.

## 03 Play Reel

The third numbered section is introduced at the left edge by the label "03 Play Reel". Its heading reads "Watch our Showreel", and beneath the heading sits one large still panel, a labelled placeholder box in a soft blue tone with the label "Showreel still" centred on it at partial opacity. The panel is wide and calm, the second large quiet rectangle on the page after the hero panel.

The panel is a still image area only. No video element is built, nothing autoplays, no play button animates, and no lightbox opens: activating the panel does nothing. No duration, progress bar, or playback control exists anywhere in the section. The heading and the still panel rest fully visible, and the section's whole job is to hold a pause in the page between the work cards and the statement that follows.

## The Future of Digital Experiences

Between the showreel section and the fourth numbered section stands a single large heading: "The Future of Digital Experiences". It is set in the same plain sans-serif voice as the other section headings, large, left-aligned, and alone on the pale ruled ground with generous space around it. There is no body copy beneath it, no image beside it, and no link attached to it. It rests completely still and functions as a chapter title for the second half of the homepage, announcing the argument that the following sections make in list form.

## 04 Why Us

The fourth numbered section is introduced at the left edge by the label "04 Why Us". Its heading reads "Design is Our Business", and beneath it a numbered list of four items runs down the page in plain lettering: "01 Design That Converts", "02 Creative Direction", "03 Technology That Performs", and "04 Strategy That Works". Each item is a single line, number first, with hairline rules between the rows in grey at partial opacity.

The list is text only. There are no expanding rows, no accordion behaviour, no icons, and no body copy under any item; activating an item does nothing. Nothing in the section moves on scroll or hover. The rhythm is the design: four short claims, evenly spaced, in the same measured indexing voice as the section labels at the page's left edge.

## 05 Partners

The fifth numbered section is introduced at the left edge by the label "05 Partners". Beneath it, a row of six partner names spreads across the page in plain lettering: "Orison", "Sable", "Merit", "Halden", "Atlas", and "June's". As with the client row near the top of the page, the names are text only: no logos are drawn, no images are loaded, and none of the names is a working link. The row rests completely still, with no marquee drift, rotation, or hover effect, and it deliberately echoes the earlier client row so the page feels bookended by the same quiet strip of names.

## 06 Client Feedback

The sixth numbered section is introduced at the left edge by the label "06 Client Feedback". Its heading reads "What Our Clients Say", and a link reading "View All Feedback" sits with the heading. That is the whole section: no testimonial quotes, no reviewer names, no star ratings, and no portrait panels are built, and none should be invented to fill the space. The heading and the link rest on the pale ruled ground with generous space around them, and "View All Feedback" is inert, navigating nowhere when activated and carrying no claimed hover change. The emptiness is honest and intentional: the section promises feedback without fabricating any.

## Footer

The homepage closes with a footer on the same pale warm-grey ground. A large closing line reads "Let's make something unmistakable." Beneath it sits the email address "hello@framepost.example" in small plain lettering, and a copyright line reading "© 2026 Framepost". A row of small footer links repeats the site's main destinations as plain text labels, a small row of media placeholder boxes sits beside them, and an inert newsletter field — a single text input with a submit button — completes the footer. The input accepts typing but submits nothing, the submit button does nothing, the footer links and media placeholders navigate nowhere, and the email address is plain text rather than a working mail link.

Footer elements carry a short visibility transition of 350 ms: the media placeholders and the newsletter field and its submit button use the timing curve cubic-bezier(0.455, 0.03, 0.515, 0.955), while the footer links use a plain ease. The transition governs visibility only; no fade, rise, or movement is claimed for the footer, and every footer element rests fully visible in its final state. Nothing in the footer loops, counts up, or drifts.

## About heading

The second view is the About page, opened from the "About" link in the pill navigation and left again via "Home" or the "Framepost" wordmark. It keeps the same pale warm-grey ruled ground, the same pill navigation, and the same footer as the homepage. Its heading reads "A Design-Led Studio for Branding & Web", set large and plain, and beneath it an intro line reads "About Framepost — A design-led studio shaping brands, websites, and digital products people remember." The heading and intro rest fully visible; no entrance motion is built for the About view, and switching between the two views is an instant change of content with no page-transition effect claimed.

## Our Mission and Our Vision

Below the About intro, two statements stand as a pair. The first is headed "Our Mission" and reads "Design with purpose". The second is headed "Our Vision" and reads "Create digital experiences that inspire and perform". Each statement is a short heading over a single line, set in the same plain sans-serif voice, with generous space around the pair and hairline rules in grey at partial opacity separating them from the sections above and below. There is no further body copy under either statement, no image beside them, and nothing to activate; both rest completely still.

## How We Work

The About page continues with a process section headed "How We Work". Beneath the heading, a numbered list of six steps runs down the page in plain lettering: "01 Discovery", "02 Strategy", "03 Design", "04 Development", "05 Launch", and "06 Support". Each step is a single line, number first, separated from its neighbours by hairline rules, in the same measured indexing voice as the homepage's numbered sections. The list is text only: no expanding rows, no descriptions under the steps, no icons, and no hover or scroll motion. Activating a step does nothing.

## The People Behind the Work

The About page closes, before the shared footer, with a team section headed "The People Behind the Work". Beneath it, six people are listed by name and role in plain lettering: "Maren Holt — Founder & Creative Lead", "Tomas Reyes — Creative Director", "Ines Duarte — Lead Designer", "Paul Okafor — Project Manager", "Lena Fischer — Web Developer", and "Jonas Lindqvist — Motion Designer". The list is text only: no portrait panels, no biographies, no social links, and no hover effects are built, and activating a name does nothing. The names rest in a calm single column, and the shared footer follows with its closing line, example email address, link row, media placeholders, and inert newsletter field exactly as on the homepage.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Navigation link hover shift | Hover | "Home", "About", "Works", "Services", "Careers" links in the pill navigation | Link colour, background colour, and outline width shift together under the pointer and shift back on leave | 200 ms | 0 ms | linear | not recorded |
| Footer media and form visibility | Load and scroll, recorded during capture; exact trigger not isolated | Footer media placeholders, newsletter input, and submit button | Visibility transition only; no fade, rise, or movement claimed, and every element rests fully visible | 350 ms | 0 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | not recorded |
| Footer link visibility | Load and scroll, recorded during capture; exact trigger not isolated | Footer text links | Visibility transition only; no fade, rise, or movement claimed, and every link rests fully visible | 350 ms | 0 ms | ease | not recorded |
| Narrow-screen menu panel | Click | Menu panel on narrow screens | Panel slides down from above the viewport into place, and slides back up when closed | 400 ms | 0 ms | ease | not recorded |
| Hero headline entrance | Load | Hero headline "A clearer frame for what comes next" | A letter-by-letter fade with tightening spacing was observed only in general terms and no per-element timing was recorded, so it is not built; the headline rests in its final visible state | not recorded | not recorded | not recorded | not recorded |
| Hero panel arrival | Load | Large hero placeholder panel | A fade-in after the headline was observed only in general terms and no timing was recorded, so it is not built; the panel rests in its final visible state | not recorded | not recorded | not recorded | not recorded |
| Section scroll reveal | Scroll | Homepage and About sections | A fast fade-and-rise into view was observed only in general terms and no timing was recorded, so it is not built; sections rest in their final visible state | not recorded | not recorded | not recorded | not recorded |
| Work card tilt | Scroll | The three work cards | A tilted arrival that straightens on scroll was observed only in general terms and no timing was recorded, so it is not built; the cards rest straight in their final state | not recorded | not recorded | not recorded | not recorded |
| Services panel arrival | Scroll | Black full-width services panel | A slide-in as a black block was observed only in general terms and no timing was recorded, so it is not built; the panel rests static in its final position | not recorded | not recorded | not recorded | not recorded |
| "SEE ALL WORKS" hover underline | Hover | "SEE ALL WORKS" link under the work cards | Underline appears on hover and disappears on leave, instantly, with no timed transition claimed | not recorded | not recorded | not recorded | not recorded |
| "START A PROJECT" hover | Hover | Hero button | No clear change was observed, so the button renders static with no hover effect | not recorded | not recorded | not recorded | not recorded |
| Showreel activation | Click | "Watch our Showreel" still panel | No playback or lightbox opening was verified, so nothing is built; activating the panel does nothing | not recorded | not recorded | not recorded | not recorded |
| Spinning element | Not identified | Unidentified element | A spin keyframe rule exists among the measured stylesheet values but its element was not identified, so it is not built and nothing on the page rotates | not recorded | not recorded | not recorded | spin |

Further stylesheet transition durations of 100 ms, 300 ms, and 800 ms were measured, but none could be mapped to a specific element, so none is built and no element is given one of those timings. Under reduced motion, the navigation hover shift and the menu panel slide become instant state changes, the footer visibility transitions are removed, and everything else already rests in its final state.

## Responsive

Responsive behaviour was verified only in part. A narrow-screen pass at phone width confirmed that the pill navigation gives way to the wordmark and a menu button, and that activating the menu button slides a full menu panel down from above the viewport over 400 ms with an ease timing, covering the screen until it is closed again. Beyond that, no breakpoint values are claimed, and the exact widths at which rows wrap were not recorded.

The build therefore keeps a centred layout that holds up at narrow widths without claiming measured breakpoints: the hero headline scales down while keeping its light weight and wide spacing, the large hero and showreel panels stay full-width, the client and partner name rows wrap into fewer names per line, the black services panel stays edge to edge with its four service names stacked, the three work cards settle into a single column of full-width cards with captions beneath, the numbered lists stay single lines with their hairline rules, and the footer's closing line, email address, link row, media placeholders, and newsletter field stack in reading order. The About view stacks the same way: heading, intro, mission and vision, process list, and team list in a single column. Nothing is hidden on narrow screens apart from the pill navigation's link row, which lives inside the sliding menu panel instead.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; the hero panel, work card panels, and showreel panel are still labelled placeholders, and no lightbox opens from any of them.
- No hero entrance choreography: no letter-by-letter fade, no tightening letter spacing, and no hero panel fade-in.
- No scroll motion: no fade-and-rise reveals, no parallax, no pinning, no scrubbing, and no services panel slide-in.
- No work card tilt, skew, straightening, zoom, blur, or lift, on scroll or on hover.
- No marquee drift or rotation in the client row or the partner row.
- No hover effect on the "START A PROJECT" button, the work cards, the service names, the numbered list items, or the team names.
- No navigation behind "Works", "Services", "Careers", "Pages", "START A PROJECT", "View All Works", "SEE ALL WORKS", "View All Feedback", the footer links, or the media placeholders; they are inert.
- No working newsletter: the footer input submits nothing and its button does nothing.
- No testimonial quotes, reviewer names, star ratings, or portrait panels in the client-feedback section, and none invented to fill it.
- No logos drawn for clients or partners, no prices, no statistics, and no awards anywhere.
- No rotating or spinning element, despite the unidentified spin keyframe rule among the measured stylesheet values.
- No further hex colours beyond the two measured oranges, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the About view, switching between them instantly when "About", "Home", or the "Framepost" wordmark is activated, with the pill navigation and footer shared by both. Use the two measured orange hex values exactly as given — the warmer amber-orange for the navigation accent square, the brighter red-orange only sparingly — and colour words for everything else: pale warm-grey ruled ground, black text, white cards and pill, black services panel with white text, and soft beige and soft blue placeholder tones. Set everything in one clean plain sans-serif voice: very large, light, and widely spaced for the hero headline; large and quiet for section headings; small and uppercase for labels; regular and small for body copy. Render every image area as a labelled placeholder box in a flat tone with its label centred at partial opacity. Implement only the recorded motion: the 200 ms linear colour, background, and outline shift on navigation link hover, the 350 ms footer visibility transitions with their two timing curves, the instant underline on "SEE ALL WORKS" hover, and, on narrow screens, the 400 ms ease slide of the menu panel down from above. Keep every other element settled in its final visible state, keep all inert controls inert, and honour reduced motion by making the hover shift and menu slide instant and removing the footer transitions.

## Verify

Check that the pill navigation carries the wordmark, the five links, and the "Pages" control with its black bar and orange square, and that hovering a link shifts its colour, background, and outline over 200 ms linear; that the hero headline, subheading, static "START A PROJECT" button, and large labelled placeholder panel rest fully visible with no entrance motion; that the client row shows the six fictional names as plain text; that "01 Our Services" introduces the static black full-width panel with its intro line and four service names; that "02 Our Works" shows three straight work cards with their captions, an inert "View All Works", and a "SEE ALL WORKS" link that underlines instantly on hover; that "03 Play Reel" shows the "Watch our Showreel" heading over a still placeholder panel that does nothing when activated; that the lone "The Future of Digital Experiences" heading follows; that "04 Why Us" lists its four numbered items under "Design is Our Business"; that "05 Partners" repeats six fictional names as plain text; that "06 Client Feedback" shows only its heading and inert "View All Feedback" link with no quotes invented; and that the footer carries the closing line, the example email address, the copyright line, the inert link row, media placeholders, and newsletter field with their 350 ms visibility transitions. On the About view, check the heading, intro, mission and vision statements, the six numbered process steps, and the six fictional team names with roles, with the same navigation and footer. On a narrow screen, check that the menu button slides the menu panel down over 400 ms ease and back up again. Confirm no banner, video, audio, lightbox, extra hex colour, proprietary typeface name, or invented copy appears anywhere, and that nothing on either view loops, drifts, tilts, or reveals on scroll.
