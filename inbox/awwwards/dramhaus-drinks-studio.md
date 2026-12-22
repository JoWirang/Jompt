---
title: Dramhaus Drinks Studio
sourceUrl: https://denomination.com/
siteType: Agency & Studio
author: tole
tags: drinks-branding, packaging, serif, orange-hero, agency
---

# Dramhaus Drinks Studio

## Role

You are a front-end developer building a homepage plus one about view for Dramhaus, a fictional branding and packaging studio that works only for drinks brands. Build the homepage in this order: a white navigation pill over a giant bright-orange D-shaped hero carrying the lowercase wordmark "dramhaus" in white; an intro with two large serif headlines; a featured-projects stack of five very tall full-width projects, one per screen; an "Our Work" block with a "View All Projects" button; a recent-news list of four headlines with a "View All News" button; a newsletter panel with an email field and a subscribe button; and a black footer with a "Get in Touch" heading, an office photograph placeholder, four city times with contact addresses, a short about text, quiet links, a small red square accent, and a giant line of text cut off at the very bottom edge. The second view is an about page: a full-screen portrait photograph placeholder, a sub-navigation pill, an "About Us" heading and founding line, two link lines, a "Sustainability" heading, and a "Recent News" heading. There is no login, no checkout, no shop, and no chat widget.

## Goal

The page should feel like a confident specialist studio: one huge orange gesture at the top, then calm pale space, elegant fine-stroked serif headlines, and enormous project photography doing the persuading. Almost everything is still. The signature behaviour is the hero shrinking on scroll into a small orange "d" mark pinned at the top-left while the navigation becomes a floating pale pill at the top-right. The only timed motion recorded is a quick black-to-white inversion on the small pill buttons when hovered. Every photograph is a labelled placeholder box; no real photography, video, or audio is loaded.

## Rules

- Use only the fictional studio, people, projects, places, headlines, and contact details written in this prompt. Invent no further projects, clients, awards, statistics, testimonials, or biographical claims.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, change state plainly, or tie the change to scroll position with no invented timing.
- The hero shrink is driven by scroll position, not by a clock: it must track scrolling smoothly and reversibly, and it must never trap the reader or hide navigation from keyboard users.
- Respect reduced-motion preferences: when reduced motion is requested, keep the hero in its large settled form with the navigation pill in place, show every section settled at once, and let buttons change state plainly.
- All links point to in-page anchors, to the about view, or to addresses ending in .example. Contact addresses use the dramhaus.example domain only.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: tall photograph of amber whisky bottles".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Bright orange #F47D20: the giant D-shaped hero, the small "d" mark it shrinks into, and the studio's single loud accent.
- Pale off-white #F1F1F1: the page ground and the floating navigation pill once the hero has shrunk.
- Near-white #F8F8F8: lighter panels and quiet raised surfaces against the page ground.
- Mid grey #929292: muted labels, hairline rules between projects, and secondary footer text.
- Black #000: body text, the footer ground, and the resting fill of the small pill buttons.
- White #FFF: the wordmark inside the orange hero, the resting navigation pill, button text at rest, and text on the black footer.

Colour beyond these values — the amber, green, and sky tones inside the project photographs, the muted red of the small footer square, the tint of the newsletter panel, and soft shadows — is described in words and mixed from the colours above at partial opacity. The overall impression is one saturated orange opening on a pale ground, black serif text, tall colour photography, and a black ending.

Typography by character only, never by name. The wordmark, the intro headlines, project names, and news headlines use a large elegant serif with fine strokes and generous line spacing. Labels, project categories, navigation items, buttons, and footer text use a small plain sans-serif. The wordmark is lowercase. Section markers such as "FEATURED" are small uppercase sans-serif. There is no monospace anywhere in the visible design. Corners are mostly square; the navigation pill is fully rounded, and the small buttons and category labels carry a slight 5 px radius.

## Navigation

A white pill sits over the top of the hero holding four small sans-serif items in order: "Projects", "About", "News", and "Contact". "Projects" and "News" are in-page anchor links to the featured-projects and news sections. "About" opens the about view. The destination of "Contact" was not verified, so it renders as static, inert text. On scroll, as the hero shrinks, the pill becomes a floating pale pill pinned at the top-right; that state change follows scroll position as described in the motion table, with no timed duration recorded. Hovering the navigation items produced no recorded visible change, so build no hover effect for them.

## Hero

The hero is a huge flat-topped D-shape in bright orange occupying most of the first screen: a straight left edge, a flat top, and a deeply rounded right side. Inside it, in large lowercase white serif letters, stands the wordmark "dramhaus". Nothing else sits inside the shape — no tagline, no button, no photograph. On scroll the whole shape shrinks toward the top-left corner and settles as a small orange "d" mark pinned there, while the navigation pill floats at the top-right; scrolling back up restores the giant hero. The exact scroll distance over which the shrink completes was not pinned down, so completing it within roughly the first screen of scrolling is a build decision. No timed duration or easing was recorded for the shrink, so drive it from scroll position and invent no clock-based animation. Under reduced-motion preferences the hero stays large and settled.

## Intro

Below the hero, on the pale ground, stand two large serif headlines in order: "Drinks Branding Specialists" and "Experience Intelligent Bravery". Two short intro paragraphs followed the headlines on the observed page, but their full text was not recorded, so build the two headlines only and invent no paragraph copy. The headlines are present and settled; no reveal timing was recorded for them.

## Featured projects

A small uppercase sans-serif marker reads "FEATURED". Beneath it, five projects stack full-width, one very tall project per screen. Each project is a large photograph placeholder box, then the project name in large serif, a category line in small sans-serif, and a thin grey rule. The five projects, in order, are:

1. "Soluna" — "Branding & Packaging — Agave Spirit — Valdora". Placeholder: tall photograph of a pale agave spirit bottle against warm stone.
2. "Brackenmoor" — "Branding & Packaging — Scotch-Style Whisky — Northmere". Placeholder: tall photograph of amber whisky bottles in low light.
3. "Citrelle" — "Branding & Packaging — Citrus Spirit — Westhaven". Placeholder: tall photograph of a green bottle against a bright sky.
4. "Taranga" — "Branding & Packaging — Whisky — Indara". Placeholder: tall photograph of a whisky bottle on a grey studio ground.
5. "Bitter Orange Spritz" — "Branding & Packaging — Aperitivo — Vellano". Placeholder: tall photograph of an orange spritz glass at golden hour.

The photograph placeholders are tinted in words only — warm tan, deep amber, bottle green, neutral grey, and spritz orange — mixed at partial opacity from the palette, each with its label visible. Whether the photographs respond to hovering could not be verified and no hover transition was recorded for them, so build them still. The projects arrive fully visible; no scroll-reveal timing was recorded.

## Our Work

After the fifth project stands a quiet block on the pale ground. One line of text reads: "Discover how we help ambitious drinks brands grow globally". A large serif heading reads "Our Work". Beneath it sits a small black pill button with white text, "View All Projects", with a 5 px radius, 16 px of horizontal padding, 10 px of vertical padding, and a top margin of about 50 px, easing to about 36 px on wide screens. Its destination was not verified, so it renders static and inert apart from the recorded hover inversion in the motion table: on hover its fill and text swap between black and white.

## Recent news

A plain text list of four recent-news headlines in large serif, in order:

1. "How eastern distillers are winning over western shelves"
2. "How fashion borrowed the bar stool"
3. "Why younger drinkers are driving the strong ready-to-drink boom"
4. "Scale is not strategy: why bigger rarely means better in drinks branding"

No dates or summaries were recorded for the headlines, so none are built. Beneath the list sits a small black pill button with white text, "View All News", in the same style as the button above, with the same recorded hover inversion. Its destination was not verified, so it renders static and inert apart from that hover change. The headlines themselves have no recorded hover effect.

## Newsletter

A coloured panel — its exact tint was not recorded, so use a quiet grey panel mixed at partial opacity from the palette — holds the heading "Newsletter" and the line "Subscribe for all the latest news from Dramhaus." An email field and a subscribe button stand with the copy; the button is a small black pill with white text, a 5 px radius, 24 px of horizontal padding, 12 px of vertical padding, and a top margin of about 24 px, with the same recorded hover inversion. The exact arrangement of the field was not pinned down, so a simple stacked field above the button is a build decision. The form submits nowhere: no address is sent, stored, or confirmed, and no success message is invented.

## Footer

The footer is a black panel with white text. A large serif heading reads "Get in Touch". An office photograph placeholder stands with it, labelled "Placeholder: photograph of the studio office", tinted in words as a slate grey mixed from the palette. Four city blocks follow, each with a city name, a time, and a contact address. The times are shown static exactly as written here and do not tick:

- "NORTHBRIDGE 09:14am" — clara@dramhaus.example
- "PORT SABLE 01:14am" — june@dramhaus.example
- "KINGSMERE 04:14am" — tomas@dramhaus.example
- "ALDER BAY 08:14pm" — priya@dramhaus.example

A short about text reads: "About — We are deliberately singular. We are drinks brand experts. With a strong culture of empathy, teamwork and collaboration…" The trailing ellipsis is part of the copy; do not complete the sentence. A second line reads: "Intelligent Bravery is the combination of strategic clarity and creative courage; it is what the next era of drinks demands." Quiet links follow — "Photo Journal", "Professional Network", and "Privacy Note" — all static and inert because their destinations were not verified. One underlined text link loses its underline on hover with no recorded timing; keep that change plain and instant. The line "©2003–2026" stands in small sans-serif, and a small muted-red square accent, described in words only, sits in the footer. At the very bottom edge runs a giant line of text, the wordmark "dramhaus" repeated, set at a fluid size between 70 px and 120 px and cut off by the page edge so only its upper portion shows. No scrolling movement was verified for this line, so build it static and cut off.

## About view

The about view opens from the "About" navigation item and returns through a "Back" link; switching views is plain, with no recorded transition. Its first screen is a full-screen portrait photograph placeholder labelled "Placeholder: portrait photograph of a founder in a black suit beside a colourful abstract painting", tinted in words as a dark slate mixed from the palette. Over it sits a sub-navigation pill with six small items in order — "About Us", "Studio", "Services", "Team", "Sustainability", "Awards" — plus a hamburger mark and the "Back" link. The sub-navigation items and the hamburger render static and inert because their destinations were not verified; only "Back" works, returning to the homepage. Below the portrait, a large serif heading reads "About Us", followed by the line "Founded by Clara Voss and June Hartley, we are a female-led business…" with the trailing ellipsis kept and the sentence not completed. Two link lines follow, "Meet the Team" and "View Services", both static and inert. A "Sustainability" section heading stands with no body copy, because none was recorded. A "Recent News" heading closes the view with no items beneath it, because no separate about-page news copy was recorded. No video is built anywhere in this view.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. Both passes hit a navigation timeout while waiting for the load event, yet the page itself rendered: the desktop page measured 6593 px tall and the mobile page 4440 px tall, and 21 hover targets were found on each viewport. On desktop, 8 animations were recorded as started, all of them the button hover inversion below, recorded as background-colour and colour transitions in pairs, plus 2 cancellations when a hover ended early. On mobile, 0 animations were recorded as started. No intro gate was found on either viewport. The in-page sampler watched computed opacity and transform and recorded no change on any element, and no animation was running at the load, after-scroll, or final snapshots on either viewport. Measured stylesheet values sit behind the rendered evidence: a pooled set of transition durations of 150 ms, 200 ms, 300 ms, 500 ms, and 700 ms exists, together with an easing curve of cubic-bezier(0.25, 1, 0.5, 1), but no specific duration from that set is assigned to a specific element beyond the rendered button evidence, so the other durations build nothing.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Button hover inversion | Hover | The small black pill buttons ("View All Projects", "View All News", and the newsletter subscribe button) | Background colour and text colour swap together: black fill with white text becomes white fill with black text on hover, and reverses when the pointer leaves | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour only; one iteration; fill backwards | Measured in rendered capture on desktop, 8 started recordings across two button shapes; not recorded on mobile, where no hover was triggered |
| Hero shrink into mark | Scroll | The giant orange D hero, the small orange "d" mark, and the navigation pill | The hero shrinks toward the top-left and settles as a small pinned "d" mark while the navigation becomes a floating pale pill at the top-right; scrolling up reverses it | not recorded | not recorded | not recorded | not recorded | Observed visually as a fast scroll-linked change; no transform or opacity animation was recorded in rendered capture, so build it driven by scroll position with no timed duration |
| Underlined link hover | Hover | One underlined text link in the footer area | The underline is removed on hover and returns when the pointer leaves | not recorded | not recorded | not recorded | not recorded | Recorded as a hover state with no transition event; build the change plain and instant |
| Project photograph hover | Hover | The five tall project photograph placeholders | No visible change was verified | not recorded | not recorded | not recorded | not recorded | Not recorded — build the photographs still |
| Project and headline reveal | Scroll into view | Project photographs, project names, and headlines | Content is simply present as it enters the viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — no opacity or transform change was sampled; build everything fully visible |
| Navigation and headline hover | Hover | Navigation pill items and news headlines | No visible change was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build no hover effect |
| Footer giant line movement | — | The giant cut-off wordmark line at the bottom of the footer | The line sits static, cut off by the page edge | not recorded | not recorded | not recorded | not recorded | Not recorded — no scrolling movement was verified and no animation was recorded; build it static |
| City clocks | — | The four city times in the footer | The times are shown static exactly as written in this prompt | not recorded | not recorded | not recorded | not recorded | Not recorded — no ticking interval was captured; build static times |
| About view switch | Click on "About" or "Back" | The homepage and about view | One view replaces the other plainly | not recorded | not recorded | not recorded | not recorded | Not recorded — build a plain switch with no transition |
| Carousel, marquee, counter, or pulse | — | Whole page | None was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build none of these |

No other motion exists in the build. There is no page-transition effect, no cursor follower, no parallax layer beyond the scroll-linked hero shrink, and no auto-playing media. The page's character is stillness punctuated by one large scroll gesture and one quick 150 ms colour swap on the small buttons.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 6593 px tall and the mobile page 4440 px tall, so the mobile page is substantially shorter rather than a simple stretched copy. The mobile pass found the same count of 21 hover targets as desktop, which shows the same sections and controls render at the narrow width, but it recorded 0 started animations, so the button hover inversion is desktop evidence only and touch behaviour for the buttons was not shown. Both passes timed out waiting for the load event even though the page rendered, so late-loading behaviour was not observed on either viewport. No breakpoint values were recorded, and the exact small-screen arrangement of the hero, navigation pill, project stack, newsletter panel, and footer city blocks was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the orange D hero occupying most of the first screen with the wordmark wrapping if needed, let the navigation pill wrap or shrink while keeping all four items reachable, keep the five projects stacked full-width and tall, stack the newsletter field above its button, and stack the four footer city blocks in one column above the giant cut-off line. Nothing scrolls horizontally at any width, and under reduced-motion preferences the hero stays large at every width.

## What does not exist

- No login, checkout, shop, or account area; the newsletter form submits nowhere and confirms nothing.
- No intro paragraph copy beyond the two headlines; none was recorded and none is invented.
- No dates, summaries, or article pages behind the news headlines.
- No body copy under the "Sustainability" heading and no news items in the about view.
- No hover effect on project photographs, navigation items, or news headlines.
- No scroll-reveal animation, carousel, marquee, counter, pulse, cursor effect, or page transition.
- No ticking clocks; the four city times are static text.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, video, or audio; every visual is a labelled placeholder box or a simple shape.
- No monospace type anywhere in the visible design.

## Build

Build one self-contained page with two views and no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic elegant serif stack for the wordmark, headlines, project names, and news headlines, and a generic plain sans-serif for labels, navigation, buttons, and footer text, with the six measured colours only. Lay the homepage out as a single column: white navigation pill over the giant orange D hero with the white lowercase wordmark; the two intro headlines; the "FEATURED" marker and five tall project placeholders with names, category lines, and thin rules; the "Our Work" block with its black pill button; the four news headlines with the "View All News" button; the grey newsletter panel with email field and subscribe button; and the black footer with heading, office placeholder, four static city blocks, about text, quiet links, the small red square, and the giant cut-off wordmark line at a fluid 70 px to 120 px size. Build the about view as a second switchable view with the full-screen portrait placeholder, sub-navigation pill, hamburger mark, working "Back" link, "About Us" heading and founding line, the two inert link lines, the "Sustainability" heading, and the empty "Recent News" heading. Drive the hero shrink from scroll position so the D settles as a small pinned "d" mark with a floating pale navigation pill, reversing on the way up. Implement the button hover inversion exactly as measured: background colour and text colour together over 150 ms with cubic-bezier(0.4, 0, 0.2, 1), no delay, one iteration, fill backwards. Keep everything else still, every unverified link inert, and the city times static. Under reduced-motion preferences, keep the hero large and settled and let buttons change state plainly.

## Verify

- The hero fills most of the first screen as a bright-orange D-shape with the white lowercase wordmark "dramhaus" inside it and the white navigation pill over the top.
- Scrolling down shrinks the hero into a small orange "d" mark pinned top-left with a floating pale navigation pill top-right, and scrolling up restores the giant hero; no timed animation drives the shrink.
- The intro shows the two serif headlines and no invented paragraphs.
- The "FEATURED" stack shows the five fictional projects in order, each a tall labelled placeholder with name, category line, and thin rule, all still on hover.
- The "Our Work" block, the four news headlines, and the newsletter panel appear in order, and the small black pill buttons invert to white with black text on hover over 150 ms.
- The black footer shows "Get in Touch", the office placeholder, the four static city times with dramhaus.example addresses, the truncated about text, the quiet inert links, the small red square, and the giant cut-off wordmark line sitting static at the bottom edge.
- The about view shows the portrait placeholder, sub-navigation pill, hamburger mark, working "Back" link, founding line with its ellipsis, the two inert link lines, the "Sustainability" heading, and the empty "Recent News" heading.
- Only the six measured hex values appear in the build, type is elegant serif or plain sans-serif throughout, and no real photography is loaded.
- No banner, popup, video, audio, carousel, marquee, or external request appears anywhere.
- At 390 px wide the page remains a single column with no horizontal scrolling, and under reduced motion the hero stays large with everything settled immediately.
