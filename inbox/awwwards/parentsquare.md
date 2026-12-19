---
title: Yardletter Learning
sourceUrl: https://www.parentsquare.com/
siteType: Education
author: agot
tags: school communication, family engagement, saas, attendance, payments
---

# Yardletter Learning

## Role

You are a front-end developer and product designer rebuilding a school family-engagement platform marketing homepage. Recreate the page structure, section order, interactive controls, and measured motion described below, while using only the fictional company, districts, people, statistics, and contact details supplied in this specification.

## Goal

Build a bright, trustworthy, conversion-focused homepage for a fictional platform that unifies school communication, websites, attendance, and payments. The page should move from a research announcement and product hero through proof, audience tabs, use cases, platform cards, a demonstration call to action, resources, and a full footer. It must feel like a mature education software product: green-led, rounded, spacious, evidence-heavy, and calm rather than flashy.

## Rules

- Use only fictional company, district, school, person, award, and place names from this specification.
- Render every photograph, video frame, logo, award badge, app-store badge, and product screenshot as a clearly labelled placeholder box. The hero video area is a labelled moving-image placeholder with a play-state caption; do not fetch real footage of children, buses, schools, or families.
- Keep one top-level heading in the hero and a logical heading order below it.
- Do not add prices, a shop, a cart, checkout, a public phone number, or a pricing table. Demonstration requests are the conversion path.
- Contact and social destinations must be fictional, for example info@yardletter.example in a mail link, and demonstration forms must validate locally without sending data anywhere.
- Motion values labelled as rendered or measured must be reproduced exactly. Scroll-scrubbed hero motion uses timeline proportions rather than ordinary clock durations, and that distinction must remain clear in the implementation.
- Every menu, tab, carousel, card, and banner control needs keyboard operation, visible focus, and correct expanded, selected, or disabled states.
- Honour the reduced-motion kill switch described in the motion section: transitions and animations collapse to effectively zero duration, iteration count becomes one, and smooth scrolling becomes automatic.

# Replica Specification

## §1 Palette and type

The palette is led by a vivid schoolyard green scale: `#E5FAE0`, `#CCF5C1`, `#B3F0A2`, `#9AEB83`, `#81E664`, `#68E246`, `#56BC3A`, `#45962E`, `#347123`, `#224B17`, and `#11250B`. Primary actions and highlights use the middle greens around `#68E246` and `#56BC3A`; deep green `#224B17` carries announcement surfaces, highlighted cards, and footer-adjacent emphasis; near-black green `#11250B` is reserved for the darkest text-on-green moments. Supporting scales are pink from `#FEE3FA` through `#FC57E5` to `#541D4C`, blue from `#D7EFFF` through `#10A3FF` to `#053655`, orange from `#FFF3DB` through `#FFB82A` to `#553D0E`, and purple from `#F3E7FF` through `#BE77FF` to `#3E2655`. Neutral text is near-black `#202020`, secondary text sits near `#626262`, hairlines and quiet surfaces use `#F1F1F1` and `#E6E6E6`, and the page background is white `#FFFFFF`.

Headings use a variable grotesque in the spirit of Atyp BL, weight 500, letter spacing near negative 0.02em, and a line height near 1.1. The hero heading size is fluid, clamp from 2.5rem through a viewport-scaled middle value to 4rem. Body copy uses a variable humanist sans in the spirit of Inter, generally 16 to 18 pixels with generous line height. Eyebrow labels are uppercase, small, and letter-spaced. Buttons are pill-shaped with confident labels and a small arrow where specified. Cards use large radii, soft borders, and pale tinted backgrounds drawn from the green, pink, blue, orange, and purple scales. The overall rhythm is wide: a centred content column, large section padding, and alternating white and pale-tint bands.

## §2 Announcement bar and header

A deep-green announcement bar sits above the header with the message that new research explores what more than one thousand fictional caregivers want from school communication, followed by a Get the report link. The header contains the fictional Yardletter Learning wordmark on the left, primary navigation for Platform, Solutions, Resources and Support, and Company, and actions for Get demo and Sign in on the right. Sign in is a placeholder destination and must not collect credentials.

The Platform menu opens a dropdown panel listing Platform Overview, Intelligence, Communication, Engagement, Websites, Attendance, Payments, Forms, and Mass Notifications. The exact first hover-and-click toggle sequence was ambiguous during observation, so implement predictable behaviour: hover or focus opens on desktop, click toggles, Escape closes, and selecting an item closes the menu. Only Platform Overview and the demonstration page were opened during observation; the other destinations may be simple fictional placeholder panels or inert links with descriptive labels, but they must not pretend to be captured pages.

The header is sticky in effect and changes state while scrolling. Rendered capture confirmed header transitions firing during scroll even though a slower live scroll did not make the change obvious. Implement scrolled and navigation-direction states that adjust the header top offset, background colour, and transform using the measured values in the motion table.

## §3 Hero with floating labels and video placeholder

The hero opens with the single top-level heading: The school family engagement platform built to reach every family. The supporting line says one unified platform covers communication, websites, attendance, and payments, built to reach every family without barriers. Two actions follow: Explore the platform and Get a demo. Around a central labelled video placeholder, six floating labels read Intelligence, Websites, Notifications, Communication, Engagement, and Attendance. The placeholder caption describes a cheerful school-bus scene in words; no real children or vehicles are shown.

Below the first hero panel, a second panel and a statistics row participate in a pinned scroll sequence described in the motion table. Fictional statistics may state that more than thirty-eight thousand fictional schools trust the platform and that contactability passes ninety-eight percent within weeks. Keep the numbers clearly part of the fictional copy. The hero video placeholder appears to play and replays after reload; in this replica, a subtle labelled placeholder state is enough, and any animated shimmer must stop under reduced motion.

## §4 Connection proof section

A section headed We help schools connect with families, all of them, introduces Yardletter Learning as a leading fictional family-engagement platform for student success. Copy explains that the unified platform reaches very high contactability within weeks of implementation. Pair the text with a labelled product-dashboard placeholder and two or three proof points. Keep the layout editorial: heading and paragraph on one side, visual proof on the other, then a row of short supporting statements.

## §5 Outcomes section

A section headed Engaged families lead to confident, successful students presents outcome bullets, including every family engaged with no login or application required, and assistant-powered insights that drive action. Use check-mark or leaf-like markers in green, short bold lead-ins, and plain supporting sentences. A labelled placeholder visual shows a fictional family message thread without real names, photographs, or message content from any real service.

## §6 Trusted-by marquee and testimonial carousel

A proof band headed Family engagement infrastructure trusted by more than thirty-eight thousand fictional schools contains a continuously scrolling marquee of fictional district name placeholders. Names such as Alder Creek Unified, Bramble County Schools, Cobalt City District, and Fern Hollow Public Schools repeat enough times to fill the track, with clones added until the track is wider than the viewport. The marquee is decorative proof, so duplicate names should be hidden from assistive technology after the first readable set.

Below or beside the marquee, a testimonial carousel shows one large quote at a time with previous and next arrow buttons and a counter beginning at 01 of 05. The first fictional quote says Yardletter Learning transformed the way a fictional school interacts with families, attributed to a fictional superintendent at a fictional district, with a fictional ranking badge. Next advances the counter to 02 of 05; Previous is disabled at the first card. Reloading resets the carousel to the first card. Cards move through a horizontally scrolling container, and the arrow buttons scroll by one card width plus a 16 pixel gap with smooth behaviour unless reduced motion is active.

## §7 People tabs

A section labelled People is headed Built for schools, designed for families. Introductory copy says the fictional company was founded by caregivers who experienced fragmented school communication firsthand. Five tabs follow: Superintendents, Teachers and staff, Communications leaders, Technology leaders, and Families and students. Selecting Teachers and staff changes the panel heading to Simple tools for busy teachers and staff. Each panel pairs text with a labelled placeholder image. Tab buttons, panel text, and panel image use the measured timings in the motion table. Only one panel is visible at a time, arrow keys move between tabs, and the selected tab is visually unmistakable without relying on colour alone.

## §8 Use-case cards

A section labelled Use cases is headed Made for how schools actually work. Six cards cover improving contactability and keeping it current, being the source families rely on, making involvement easier, reducing costs while increasing impact, improving attendance across a district, and reducing friction so staff can focus. Cards use pale tinted backgrounds, a short heading, one or two sentences, and a small arrow affordance. They are informational cards rather than a pricing or feature-comparison table.

## §9 Platform feature cards

A section headed The platform behind family engagement, with the supporting idea that all tools live in one platform, explains that families are met through text, application, and real-time messaging. Six feature cards follow: Caregiver and community engagement, Attendance improvement, Classroom communications, Mass alerts and notifications, School websites, and Yardletter Intelligence. Hovering the Classroom communications card produces a dark-green highlighted state with light text. Other cards may share that hover treatment. Card and arrow motion use the measured values below.

## §10 Demonstration call to action

A prominent call-to-action band is headed Take the first step toward an all-in-one solution. Supporting copy offers a personalised look at how Yardletter Learning can work for a fictional school or district. The button reads Schedule a demo and leads to the demonstration panel described later. Keep this band visually distinct with deep green or a pale green field, large type, and one clear action rather than competing links.

## §11 Resources

A section headed Latest insights and resources lists three fictional resources: a webinar about improving communication from the top down, a case study claiming ninety-nine point five percent family contactability across nearly eighteen thousand fictional households, and a crisis-communications guide for school leaders. Each item has a category label, heading, short summary, and labelled placeholder image. Hover motion affects the list, image transform, and arrow using the measured timings. Resource destinations are fictional placeholder panels, not real reports.

## §12 Footer

A footer call to action asks whether the visitor is ready to see what Yardletter Learning can do for their district, followed by a Let's talk action. Footer columns are headed Platform, Features, About, and Support. Include a fictional postal address in the invented town of Bramble Bay, the fictional email info@yardletter.example inside a sentence, labelled app-store badge placeholders, and links for Artificial Intelligence Info, Privacy Policy, Terms, and Accessibility. Social icons are labelled placeholders for five fictional profiles. The copyright line names Yardletter Learning, Incorporated, with all rights reserved. No telephone number appears anywhere on the page.

## §13 Platform overview and demonstration panels

Two supporting destinations were observed and should be represented as simple routed views or large panels. Platform Overview has the heading The family engagement platform for schools, the line One platform, every tool, every family reached, and copy about unifying communication, engagement, websites, and student support. Feature headings include Reach every family, Make your district more visible, Give families easy access to everything, and One platform, one experience. A testimonial carousel there begins at 01 of 04, an awards row has a next-card control, and a use-case tab panel offers links for communicating with families, engaging families, managing attendance, communicating at scale, coordinating operations, and managing logistics. Award names and testimonial attribution must remain fictional placeholders.

The demonstration view has the heading See how Yardletter Learning fits your school. Copy promises help with family engagement, saved time, aligned communication, and expert support. Bullets cover one connected platform, time-saving communication tools, design for district success, and support from day one. Fictional partner logos appear as labelled placeholders. A request form area sits on the right; because its exact fields were not enumerated during observation, build a conventional fictional form with name, work email, organisation, role, and message fields, validate locally, and show a received state without transmitting anything. A closing line asks whether the visitor is ready to reach every family.

## §14 Cookie banner

A cookie banner appears on first visit with copy explaining that cookies improve the browsing experience and that continuing means agreeing to their use. It offers Read More and OK. Activating OK dismisses the banner, and it does not reappear after navigation or reload in the same browser state. Read More may open a short fictional privacy summary. The banner slides using the measured bottom transition, and its link and text use their own measured timings. Under reduced motion, dismissal is instant.

## §8A Motion Table

Trust order for every row is rendered capture first, then measured stylesheet values, then script literals, then live impression. Rendered capture recorded six animation events: a header top transition, an arrow-button background-image transition, a marquee animation lasting 33930 milliseconds, and header top, background-colour, and transform transitions in the scrolled state. The marquee duration resolves a stylesheet formula that multiplies track width by ten milliseconds per pixel; at capture time the rendered cycle was 33930 milliseconds, linear and infinite. Script inspection confirmed a scroll-driven hero timeline with pinning, scrub value 1, an end point two hundred percent beyond the trigger, blur and scale crossfades, a video-placeholder morph, and staggered statistics. It also confirmed that marquee clones are added until the track fills the viewport and that carousel arrows scroll by card width plus 16 pixels.

| Movement | Trigger | Element and property | From to values | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|
| Header state change | Scrolling down, then scrolling in the scrolled state | Header top offset | Resting offset to navigation-direction offset and back | 250 milliseconds, no delay | ease-in-out | Fires during page scroll | CDP rendered |
| Header scrolled surface | Entering the scrolled state | Header background colour and transform | Unscrolled surface to scrolled surface | 250 milliseconds each, no delay | ease for background colour, ease-in-out for transform | Fires during page scroll | CDP rendered |
| District marquee | Page load, continuously | Marquee track transform | Start position to one full track width, then repeat | 33930 milliseconds at capture, no delay, infinite; stylesheet formula is track width times 10 milliseconds per pixel | linear | Independent of page scroll | CDP rendered, formula CSS measured and script confirmed |
| Testimonial arrow state | Carousel state or hover change | Previous arrow background image | Resting arrow surface to changed arrow surface | 300 milliseconds, no delay | ease | No page scroll required | CDP rendered |
| Hero pinned crossfade | Scrolling through the hero trigger | Intro, floating labels, and logos opacity, filter, and scale | Opacity 1 to 0, blur 0 to 15 pixels, scale 1 to 0.85, centred origin; pointer events switch off at the end | One timeline unit inside a scrubbed sequence ending 200 percent beyond the trigger; scrub value 1 | Timeline easing not separately recorded for this tween | Pinned while scrubbing | JS literal |
| Hero second panel entrance | Same pinned hero scroll | Second panel opacity, filter, and scale | Opacity 0 to 1, blur 15 to 0 pixels, scale 1.15 to 1, centred origin | One timeline unit, starting at timeline position 0 | Not separately recorded | Pinned while scrubbing | JS literal |
| Hero media morph | Same pinned hero scroll | Video placeholder position, size, and corner radius | Initial box to target box computed from live rectangles; radius scales with the box | One timeline unit, starting at timeline position 0 | power2.inOut | Pinned while scrubbing | JS literal |
| Hero statistics entrance | Near the end of the pinned hero sequence | Statistic items transform and opacity | Vertical offset 30 pixels and opacity 0 to resting position and opacity 1 | 500 milliseconds each, 100 millisecond stagger, timeline position 0.6 | Not separately recorded | Scrubbed with the hero timeline | JS literal |
| Cookie banner slide | Banner appears or OK is activated | Banner bottom offset | Hidden below the viewport edge to resting position, reverse on dismissal | 300 milliseconds, no delay | cubic-bezier(0.17, 0.04, 0.03, 0.94) | Fixed to viewport | CSS measured, dismissal observed live |
| Cookie banner link and text | Hover or focus inside the banner | Link and text properties | Resting to interactive state | Link 300 milliseconds, text 200 milliseconds | ease | Fixed to viewport | CSS measured |
| Testimonial card movement | Previous or Next arrow | Card transform inside the rotator, with smooth container scrolling | Current card position to adjacent card position | Transform 300 milliseconds; scroll distance is card width plus 16 pixels | cubic-bezier(0.25, 1, 0.5, 1) for transform | Horizontal container scroll, page position unchanged | CSS measured, counter change observed live, distance script confirmed |
| Arrow button general state | Hover, focus, or disabled change | Arrow button properties | Resting to interactive or disabled state | 300 milliseconds, no delay | ease | No page scroll | CSS measured, carousel use observed live |
| People tab button | Selecting a tab | Button properties and colour | Unselected to selected state | 250 milliseconds, no delay | Not recorded in the measured declaration | No page scroll | CSS measured, tab change observed live |
| People panel image | Selecting a tab | Panel image properties | Previous panel image state to new panel image state | 300 milliseconds, no delay | cubic-bezier(0.25, 1, 0.5, 1) | No page scroll | CSS measured |
| People panel text | Selecting a tab | Panel text opacity and visibility | Hidden to visible, reverse for the outgoing panel | 250 milliseconds each, no delay | Not recorded in the measured declaration | No page scroll | CSS measured |
| Feature card hover | Pointer hover or keyboard focus | Feature card surface and arrow | Pale card to dark-green highlighted card; arrow shifts or recolours | Card 250 milliseconds, arrow 300 milliseconds | Card easing not recorded, arrow ease | No page scroll | CSS measured, dark-green state observed live |
| Resource list and image hover | Pointer hover or keyboard focus | Resource list properties and image transform | Resting to hover state; image scales or shifts within its frame | 250 milliseconds each, no delay | Not recorded in the measured declaration | No page scroll | CSS measured |
| Testimonial video button | Hover, focus, or activation | Video button pseudo-element | Resting to interactive state | 250 milliseconds, no delay | Not recorded in the measured declaration | No page scroll | CSS measured |
| Primary button and arrow | Hover or focus | Button properties and arrow pseudo-element | Resting to interactive state | Button 250 milliseconds, arrow 300 milliseconds | Button easing not recorded, arrow ease | No page scroll | CSS measured |
| Navigation trigger and caret | Opening the Platform menu | Trigger properties and caret | Closed to open state, caret rotates or recolours | Trigger 250 milliseconds, caret 400 milliseconds | Not recorded in the measured declarations | Header remains at the top | CSS measured, menu opening observed live |
| Navigation panel slide | Opening the Platform menu | Navigation panel right offset | Closed offset to open offset | 300 milliseconds, no delay | ease | Header remains at the top | CSS measured |
| Floating label drift on a different hero variant | No observed trigger on this homepage | Floating tag transform in an unused hero variant | Gentle vertical drift defined in the stylesheet | 3800, 4000, 4500, and 5000 millisecond variants, infinite | ease-in-out | Not applicable | CSS measured, not observed; homepage labels were unchanged between sampled frames, so do not add drift to this hero |
| Awards and case-study movement | Controls on supporting views | Awards track, award image, case-study panel and text | Card or panel state changes | 700, 500, 600, 300, and 200 millisecond values exist, with 200 and 400 millisecond delays in one case-study pattern | cubic-bezier(0.23, 1, 0.32, 1), ease, and cubic-bezier(0.25, 1, 0.5, 1) depending on element | Supporting view only | CSS measured, movement not isolated live |

A suitable implementation uses CSS transitions for the measured interface states, a CSS keyframe animation for the marquee with its duration computed from track width, and GSAP with ScrollTrigger or an equivalent free scroll-animation library for the pinned hero. A free alternative to the scroll library is a scroll listener driving the same opacity, blur, scale, and box-morph values with requestAnimationFrame, provided the pin, scrub proportion, and reduced-motion behaviour match. No spring, stiffness, or damping values were found. Under reduced motion, the measured kill switch sets animation and transition durations to zero, limits iteration count to one, makes scroll behaviour automatic, and reduces cookie-banner timing to 0.01 milliseconds; the pinned hero should present its final readable state without scrubbed blur or scale.

## Responsive

Rendered mobile capture at 390 by 844 pixels reported no horizontal overflow, a hero heading size of 34 pixels, and a long scrolling page. Stylesheet breakpoints cluster at 460, 560, 660, 680, 760, 860, 960, and 1060 pixels. At and below 960 pixels, replace the desktop navigation with a menu toggle whose icon bars use 400 millisecond transitions, stack header actions sensibly, and keep Get demo visible. At and below 860 and 760 pixels, stack two-column proof and tab panels, reduce section padding, and let feature and use-case cards move from three columns to two and then one. At and below 660 and 560 pixels, keep the hero heading near the captured mobile size, place hero actions full width or in a tight two-button row, shrink floating labels so they never cover the heading, and make testimonial arrows at least 44 pixel targets. The marquee must recompute clones and duration after resize so its speed stays near ten milliseconds per pixel of track width. Footer columns collapse to two columns and then one, with the demonstration call to action remaining above them.

## What does not exist

There are no prices, currency amounts, pricing tables, shop, cart, checkout, public telephone number, or telephone link on the observed homepage and supporting views. There is no accordion on the visited pages. The floating-label drift animation belongs to a different hero variant and must not be added to this homepage hero. Sign-in, demonstration submission, application-store destinations, most navigation destinations, and the cookie Read More destination were not exercised, so this specification treats them as fictional placeholders. No real district logos, family photographs, children, school-bus footage, award badges, or testimonial identities should be reproduced.

## Build

Build the homepage as semantic sections in the order specified, with reusable components for buttons, cards, tabs, carousels, the marquee, the cookie banner, and placeholder media. Keep carousel state, tab state, menu state, banner dismissal, header scroll state, and demonstration-form state explicit. Persist only cookie-banner dismissal. Recompute marquee clones after fonts and layout settle and again on resize. The pinned hero must clean up its scroll trigger on unmount and refresh measurements after load and resize. Placeholder boxes need visible captions, consistent aspect ratios, and alt-text equivalents that describe the intended fictional visual without claiming it is a real photograph. Form validation must be local, error messages must be associated with fields, and the success state must state that the demonstration request is fictional.

## Verify

Verify the section order, single hero heading, announcement bar, dropdown contents, floating labels, fictional statistics, marquee repetition, testimonial counter behaviour, People tab change, feature-card dark-green hover, demonstration call to action, resources, footer columns, and cookie dismissal persistence. Check the rendered motion values: header transitions at 250 milliseconds, arrow background-image at 300 milliseconds, and a marquee cycle computed from track width at ten milliseconds per pixel, which produced 33930 milliseconds during capture. Confirm the pinned hero crossfade, blur, scale, media morph, and staggered statistics, then confirm reduced motion removes scrubbed blur, collapses transitions, stops the marquee, and disables smooth carousel scrolling. Test keyboard operation for the menu, tabs, carousel, cards, banner, and form. Finally, confirm that no price, telephone number, real organisation, real person, or real media appears anywhere in the finished page.
