---
title: Terraline Group
sourceUrl: https://geon.au/
siteType: Real Estate & Architecture
author: agot
tags: property-developer, editorial-layout, video-hero, carousel, overlay-menu
---
# Terraline Group

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Terraline Group, a fictional property developer that designs, builds, leases, and manages residential and commercial places. The tone is quiet, editorial, and architectural: warm stone colours, large serif-and-grotesk typography, full-bleed imagery, and slow fades rather than bouncy motion. Every visual asset is a labelled placeholder box or a muted looping placeholder video panel; you never fetch, hotlink, or invent a real photograph, building render, logo, or portrait. All copy, project names, people, and contact details in this specification are fictional and must stay fictional in the build.

## Goal

Reproduce the feeling of a premium developer homepage: a full-viewport video hero with an oversized two-line headline, an introductory statement, a featured development, a grid of service pathways (living, asset management, syndicate investment, leasing), a now-leasing carousel with large imagery and arrow controls, a leadership teaser, a latest-news pair, a newsletter band, and a footer backed by a fixed looping video. Two full-height overlays sit above everything: a dark menu panel sliding from the right and a pale enquiry panel with a long form sliding over it. Motion is restrained: images fade in as they load and scroll into view, imagery slowly scales inside its frame, panels glide on long ease curves, and the carousel moves at a measured 1300ms per slide.

## Rules

- One page, no routing, no backend. Menu and enquiry overlays open and close on the same page; the form validates locally and shows a thank-you state without sending anything.
- Fictional brand only: the company is Terraline Group, short name Terraline, and every project, place, person, and article is invented for this build.
- Media is always a labelled placeholder: rounded rectangles with warm gradient fills and short centred labels such as "Placeholder: courtyard residence at dusk". Video areas are muted, looping, autoplaying placeholder panels with a subtle animated gradient and a label; never use a real video or image URL.
- No currency symbols or currency codes anywhere. If a figure is ever needed, write it in words.
- Contact details are fictional: an invented street address in an invented suburb, a clearly fictional phone number written with spaced digits, and an email on the reserved example domain, never as the last token of a sentence.
- Respect prefers-reduced-motion: disable the slow image scaling, panel glides become instant, the carousel stops autoplaying, and placeholder video panels become static gradients.
- Keep the page readable with JavaScript disabled: overlays reachable by anchor, all copy visible, carousel slides stacked.
- Do not add sections, awards, statistics, partner logos, or map embeds beyond what this specification lists.

# Replica Specification

## §1 Palette and type

The palette is warm mineral. The page background is taupe stone #867c73, which is also the muted text colour on pale surfaces. The pale surface is warm bone #f2eeea, used for the enquiry overlay, cards, and text on the taupe background. Deep panels use charcoal brown #353330 for the menu overlay, with near-black browns #292726, #474340, and #4e4946 for borders, secondary text, and hover states. Pure black #000000 appears only in scrims at partial opacity. Hairline borders are translucent bone or taupe at roughly 8 to 16 percent opacity. Buttons are frosted glass: bone at 10 percent opacity with a 65px backdrop blur, 5px radius, uppercase 12px text with 0.6px letter-spacing, 10px by 15px padding. Imagery sits inside frames with a brightness filter of 0.8 so pale text stays legible over it, and large media blocks use generous rounded corners.

Typography pairs a grotesk sans in the spirit of Monument Grotesk for interface text and headlines with a text serif in the spirit of GT Super Text for editorial accents and large statements. Base size is 15px with 0.01em letter-spacing and antialiased rendering. Scale: hero headline around 65px and larger on wide screens, section headlines 40px to 42px, sub-headlines 30px, card titles 24px, lead paragraphs 20px to 21px, body 15px to 16px, small copy 13px to 14px, micro labels 11px to 12px uppercase with wide tracking. Menu links are large, light-weight, separated by hairlines with 10px bottom padding and margin. Eyebrow labels are uppercase micro type in taupe. Headlines are tight and often uppercase for the second line of a pair, sentence case for the first, creating a calm editorial rhythm.

## §2 Header, menu overlay, enquiry overlay

A minimal fixed header floats over the hero: wordmark "Terraline" on the left, and on the right an "Enquire" frosted button and a "Menu" text button. The header content fades in on load over 200ms ease after a 1000ms delay, together with the footer video layer far below.

The menu overlay is a fixed panel, 50vw wide on desktop, full viewport height, charcoal brown #353330, anchored to the right edge, initially translated 100 percent off-canvas. Opening slides it to rest over 850ms ease; a full-viewport scrim of black at 50 percent opacity fades in over 500ms ease and closes the menu when clicked. Inside, 30px padding: a "Close" text button top right, then a vertical list of large light links with hairline separators — Our Story, Our Team, Development Projects, Terraline Living, Asset Management and Leasing, Maintenance Requests, Syndicate Opportunities, Leasing Opportunities, Career Opportunities, Articles — followed by an "Enquire" row, then a bottom block with "Socials" and three fictional social links separated by dots, and a fictional copyright line. Menu links are taupe #867c73 and brighten to bone on hover over 300ms ease, with a small arrow glyph fading in at the right edge. Column links elsewhere on the page share the same 300ms colour transition.

The enquiry overlay is a fixed panel, 80vw wide on desktop, full height, bone #f2eeea background, its own vertical scroll, sliding from translateX(100 percent) over 1200ms ease — noticeably slower and more ceremonial than the menu. Its heading pair reads "Let's Shape Tomorrow." and "Connect With Terraline." in taupe, followed by fictional address, phone, and email blocks, then the form: a hidden honeypot field labelled "Do not fill this out", "Your Details" required text field, "Enquiry Type" required select with fictional options (General Enquiry, Project Enquiry, Leasing Enquiry, Property Management Enquiry, Syndicate Management Enquiry, Terraline Living Enquiry, Contact Our Team), "Preferred Contact Method" radio pair (Phone, Email) with custom circular checkboxes whose inner dot scales from 0 to 1 over 300ms ease, "Company Details" field, "Your Message" required textarea, a consent checkbox for updates, and a submit button whose colour and background cross-fade over 250ms ease-in-out on hover. Fields are separated by hairlines with 50px gaps; the form fades over 500ms ease when submitted and a thank-you message fades in over the same duration: "Thank you for submitting the form, we will be in touch soon". A close button returns the panel off-canvas.

## §3 Hero

The hero is a full-viewport-height block: a muted, looping, autoplaying placeholder video panel fills the frame at brightness 0.8 with rounded corners, labelled "Placeholder: aerial video of a new precinct". Over it, bottom-left, the headline in two lines: "Shaping" in serif sentence case, then "EXTRAORDINARY" in uppercase grotesk, with a small eyebrow "FOR 20 YEARS" beside or beneath. Beneath, a paragraph in bone: "Terraline redesigns and reimagines urban spaces to create socially responsive residential and commercial solutions. Our multi-disciplined team ensures every project we craft, manage or lease is exceptional and fosters the community it belongs to." A frosted "Learn More" button sits under the paragraph. The hero image layer fades from opacity 0 to 1 over 500ms as it becomes ready, and the inner image fades over 250ms linear. On scroll, the hero imagery scales slowly inside its frame — scale transition 1250ms ease for the slow variant, 650ms ease for the standard image-zoom treatment — giving a gentle push-in without parallax libraries. Page-level entrance: the whole inner page fades in with fadeIn keyframes, 650ms, after a 450ms delay, forwards.

## §4 Developments and service pathways

First, an "Our Developments" section header row with a "See All" link. A featured block labelled "Featured": a large placeholder image, project name "Harbourline Exchange", tagline "A New Era For The Quarter.", and an "Explore" button with an arrow that fills on hover. Then a sequence of full-width pathway blocks, each with an eyebrow, a two-line headline, a large placeholder image with the slow scale treatment, and a button:

- Eyebrow "Terraline Living", headline "People Focused. Urban Innovation.", button "Learn More".
- Eyebrow "Management Services", sub-label "Asset Management", headline "Expert Management. Genuine Performance.", button "Explore".
- Eyebrow "Syndicate Opportunities", headline "Smarter Actions. Greater Returns.", button "Explore".

Images in these blocks fade in over 500ms for the frame and 250ms linear for the inner image as they load and enter the viewport; hovering a block scales its image gently over 650ms ease. Text blocks sit on the taupe background in bone, or on bone cards in taupe, alternating to keep the long page rhythmic. Arrow buttons show a circular arrow glyph that fades in over 400ms ease on hover when centred over imagery.

## §5 Now-leasing carousel

A section headed "Leasing Opportunities" with a "See All" link, containing a one-slide-at-a-time carousel. Each slide: eyebrow "Now Leasing", a project name, a one-line description, a "View Opportunity" button, and a large placeholder image. Three fictional slides: "Marigold and Co — Your lifestyle destination", "The Wren Collective — A vibrant community hub", and "Northgate Centre — A go-to shopping destination". Slide transitions run at 1300ms per move with ease timing on the track transform; pagination bullets are clickable, the active bullet widening, bullet transforms transitioning over 200ms. Previous and next arrow buttons fade their opacity over 250ms ease, dimming to a disabled state at the ends. Autoplay advances the carousel on a calm interval and pauses on hover, focus, or touch. The carousel must be keyboard navigable and announce slide changes politely. On mobile it remains one slide per view with swipe support and smaller imagery.

## §6 Leadership, news, newsletter

A "Terraline Leadership" teaser: a wide placeholder group portrait panel labelled "Placeholder: leadership team portrait", with a caption and a link to meet the team; the panel uses the slow 1250ms scale treatment. Then "Latest News" with a "See All" link and two article cards side by side, each with a placeholder image, a location eyebrow such as "Riverside District", the label "Terraline Insights", a headline — "Building Momentum into 2027." and "Terraline Strengthens Regional Presence." — and a "Read More" link with the arrow treatment. Card images fade in over 500ms and 250ms as above and scale over 650ms ease on hover.

A newsletter band on bone: heading "Stay Up To Date", subheading "Sign Up For Our Newsletter", an email field with the same honeypot pattern, and a submit button; on submit the form fades over 500ms ease and the message "Thank you for signing up for our newsletter" fades in. No real address is collected or sent anywhere.

## §7 Footer over fixed video

The footer sits over a fixed, full-bleed placeholder video panel at brightness 0.8 with rounded corners, labelled "Placeholder: dusk video of completed precinct", which fades in over 200ms ease after a 1000ms delay once the page entrance completes, and fades out over 200ms ease when an overlay transition begins. Footer content in bone: fictional address block, contact block with fictional phone and example-domain email, socials row (three fictional network names separated by dots), a fictional copyright line, "Privacy, Terms of use" link, and a small credit line "Site by Studio North" with a code glyph. Column links transition colour over 300ms ease on hover. The footer is tall enough that the fixed video reads as a closing scene, roughly a full viewport of scroll.

Page-transition behaviour, for completeness: when navigating between pages in a multi-page build, the outgoing inner page fades out with fadeOut keyframes over 650ms ease forwards, the incoming page fades in over 650ms ease after a 450ms delay, and the footer video and footer fade to opacity 1 over 200ms ease after a 1000ms delay. In this single-page build, apply the fade-in half on first load only.

## §8A Motion Table

| Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Inner page, opacity (fadeIn keyframes) | 0 → 1 | 650 / 450 / 0 | linear as rendered | CDP |
| Page load | Header block, opacity | 0 → 1 | 200 / 1000 / 0 | ease | CDP |
| Image ready / in view | Image frame, opacity | 0 → 1 | 500 / 0 / 0 | linear as rendered | CDP |
| Image ready / in view | Inner image, opacity | 0 → 1 | 250 / 0 / 0 | linear | CDP |
| Scroll / hover | Slow image zoom, scale | 1 → slight push-in | 1250 / 0 / 0 | ease | CDP |
| Hover | Standard image zoom, scale | 1 → slight push-in | 650 / 0 / 0 | ease | CSS |
| Autoplay / arrows / swipe | Carousel track, transform | slide → next slide | 1300 / 0 / 0 | ease | CDP |
| Slide change | Carousel arrow buttons, opacity | enabled ↔ disabled dim | 250 / 0 / 0 | ease | CDP |
| Slide change | Pagination bullets, transform | rest → active width | 200 / 0 / 0 | ease (default) | CSS |
| Load | Footer video panel, opacity | 0 → 1 | 200 / 1000 / 0 | ease | CDP |
| Click Menu | Menu overlay, transform | translateX(100 percent) → 0 | 850 / 0 / 0 | ease | CSS |
| Click Menu | Scrim, opacity | 0 → 1 (black at 50 percent) | 500 / 0 / 0 | ease | CSS |
| Click Enquire | Enquiry overlay, transform | translateX(100 percent) → 0 | 1200 / 0 / 0 | ease | CSS |
| Hover | Menu and column links, colour | taupe #867c73 → bone #f2eeea | 300 / 0 / 0 | ease | CSS |
| Hover | Centred arrow button, opacity | 0 → 1 | 400 / 0 / 0 | ease | CSS |
| Hover | Social buttons, background | transparent → tinted | 300 / 0 / 0 | ease | CSS |
| Hover / focus | Submit button, colour and background | rest → inverted | 250 / 0 / 0 | ease-in-out | CSS |
| Select | Radio checkbox dot, transform and opacity | scale 0 / 0 → scale 1 / 1 | 300 / 0 / 0 | ease | CSS |
| Submit | Form and thank-you message, opacity | form 1 → 0, message 0 → 1 | 500 / 0 / 0 | ease | CSS |
| Page leave (multi-page only) | Inner page, opacity (fadeOut keyframes) | 1 → 0 | 650 / 0 / 0 | ease | CSS |
| Scroll reveal (available pattern) | Reveal elements, opacity and transform | fade / slide 20 percent / zoom 0.5 or 1.1 → rest | 200 default, steps of 50 up to 2000; delay steps of 50 up to 1000 | ease default; named curves available | CSS |

Source labels: CDP means the animation was recorded running in a real browser engine during capture; CSS means measured from the stylesheet. The menu and enquiry overlay glides are CSS-measured: the triggers were not successfully operated during capture, so their durations come from the stylesheet, not from live observation. The scroll-reveal pattern row describes a utility system present in the stylesheet with duration and delay steps; no element on the captured homepage carried its attributes, so treat it as an available pattern for below-fold blocks rather than observed behaviour, and prefer the image fade rows above for this page. Named easing curves available in that system include ease-out-expo cubic-bezier(0.19, 1, 0.22, 1), ease-out-quart cubic-bezier(0.165, 0.84, 0.44, 1), and ease-in-out cubic-bezier(0.645, 0.045, 0.355, 1); the page itself overwhelmingly uses plain ease.

Library guidance: build the carousel with Swiper (free) configured for one slide per view, speed 1300, clickable pagination, navigation arrows, and autoplay; the free alternative is a hand-rolled track with CSS transform transitions at the same 1300ms ease and button controls. Overlays, fades, and image scaling need no library: CSS transitions plus a small script toggling classes, with IntersectionObserver for in-view fades. Placeholder video panels can be animated gradients; if a real muted looping video is ever supplied by the owner, keep the same brightness filter, rounded frame, and fade timings, with a smaller rendition on mobile.

Reduced-motion fallback: with prefers-reduced-motion, panels appear instantly without translation, image scaling is removed, carousel autoplay stops and slide changes are instant, placeholder video panels become static, and all fades collapse to immediate final states while content order and layout stay identical.

## Responsive

Breakpoints at 1300px, 1270px, 1200px, 1024px, 970px, 920px, 768px, 650px, and 400px. The content column caps around 1800px and centres. At 1024px and below, pathway blocks stack image above text and the news cards go one per row. At 768px and below, the menu overlay widens toward full width, the enquiry overlay takes the full width with 20px padding, hero headline steps down, and multi-column footer blocks wrap. At 650px and below, form rows stack, radio options go full width, and carousel imagery shortens. At 400px, micro labels and button padding tighten but touch targets stay at least 44px. On a 390 by 844 phone there is no horizontal overflow, the page scrolls to roughly seven thousand pixels of content, and the hero still fills the first viewport. The footer video panel uses its smaller rendition treatment on mobile.

## What does not exist

No real photography, building renders, drone footage, or portraits. No map, no suburb guide, no property listings with prices, and no availability tables. No awards strip, partner logos, or statistics counters. No blog index, article pages, team directory, or any second route — menu links are inert anchors. No working form submission, account, or newsletter delivery. No chat widget, cookie banner, or pop-up. No dark-mode toggle; the taupe and bone scheme is the only scheme. No currency symbols, no yields, no return figures, and no claims beyond the fictional copy specified here.

## Build

Build one self-contained page: fixed header, main with hero, developments, pathways, carousel, leadership, news, and newsletter sections, footer over the fixed video panel, plus the two overlays and scrim as siblings above everything. Use CSS custom properties for the palette. Placeholder media are divs with warm gradient fills, rounded corners, brightness treatment where text overlays, and visible text labels; video placeholders add a slow animated gradient drift that stops under reduced motion. Implement overlays with class toggles, focus trapping, Escape to close, and scroll locking. Implement the carousel with Swiper or the hand-rolled alternative at 1300ms ease. Fonts: a grotesk sans and a text serif from a public font CDN with system fallbacks; never embed a commercial font file.

## Verify

Check at 1920 by 1000 and 390 by 844: no horizontal overflow at either size; hero fills the viewport with the two-line headline legible over the placeholder video; images fade in at 500ms and 250ms as they arrive; slow image zoom runs at 1250ms; carousel advances at 1300ms per slide, arrows dim at the ends, autoplay pauses on hover; menu glides in over 850ms with the scrim, enquiry over 1200ms, both close by button, scrim, and Escape; form shows the thank-you state without sending; newsletter behaves the same; footer video panel fades in after its delay; every placeholder is labelled; no currency symbol, real brand name, real place, real person, or external media appears anywhere; with reduced motion emulated, all content is visible, panels are instant, and nothing autoplays.
