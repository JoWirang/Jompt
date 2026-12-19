---
title: Alder Vale Media Group
sourceUrl: https://www.weisslameraner.com/en
siteType: Art, Culture & Media
author: tole
tags: media-group, lifestyle, editorial, events, brand-studio
---

# Alder Vale Media Group

## Role

You are a front-end developer building a one-page homepage for Alder Vale Media Group, a fictional lifestyle media house that publishes magazines, runs a streaming channel, stages brand events, books public personalities for appearances, and operates an in-house brand studio. The page is long and conventional in structure, but it opens with scale: a slim fixed header, then a giant black wordmark filling the width of a white field, then a full-bleed dark photographic hero. Below that come a partner-brand logo grid, an about statement over imagery, a guide panel for prospective advertisers, three service columns, four media-brand cards, a black statistics band, a personalities section, three alternating text-and-image features covering events, the brand studio, and a wedding magazine, an office photo strip, a contact section with a form, and a black five-column footer. Add nothing beyond this specification: no pricing table, no shop, no article index, no testimonial carousel, and no newsletter block.

## Goal

One self-contained page that reads like a confident media sales deck: enormous typography, black and warm off-white fields, golden photographic warmth, thin light headings against heavy condensed display type, and restrained, measured motion. The first viewport must communicate the name before anything else. Every photograph, video frame, magazine cover, and logo is a labelled placeholder; load nothing external, embed no video, and play no audio. Where the reference used moving footage, use a still placeholder panel with a visible label describing the intended footage, and keep any pause control as a plain labelled button that toggles a still state rather than pretending to control real media.

## Rules

- Use only the fictional company, publication names, partner names, people, copy, statistics, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Photographic warmth beyond those colours is described in words and mixed from them.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a count-up for the statistics, a marquee loop for the partner grid, or a hover effect that is not listed.
- Respect reduced-motion preferences: when reduced motion is requested, skip the opening overlay and skeleton pulse, show every section settled at once, stop the bouncing scroll arrow, and make the header, menu, and image dimming change state instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@alder-vale.example and the telephone number is the fictional +1 555 010 2027.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: warm golden event crowd, softly blurred".
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no small floating consent icon.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm paper #fafaf9: the page ground, the header field, and pale section backgrounds.
- Near-black stone #0c0a09: the giant wordmark, the statistics band, the footer, the opening overlay, and primary text.
- Soft black #1c1917: the primary button resting state, dark panels, and secondary dark surfaces.
- Warm grey #57534e: secondary text, captions, inactive navigation labels, and quiet metadata.
- Pale stone line #e7e5e4: hairline rules, card borders, skeleton blocks, and dividers on pale fields.
- Signal red #e40014: the small underline accent near the partner heading and rare emphasis only; never a background field.
- Marigold #f99c00: warm highlights in placeholder imagery, small markers, and the golden cast described for event photography.

Photographs lean warm and golden against deep shadow; describe that cast in words and mix it from marigold, soft black, and warm paper rather than introducing new values. White text on dark fields is the warm paper colour at full strength; muted text on dark fields is the same colour at reduced opacity, and dimming veils over imagery are near-black stone at half opacity.

Typography by character only, never by name. The giant wordmark is a very heavy, tightly spaced, condensed black sans that fills the full width of its field, with the words "Media Group" beneath it in a thin, light, widely tracked sans. Section headings are thin and light with tight tracking and a line height near 1.2, large enough to feel editorial rather than corporate, with occasional bold words inside an otherwise light heading. Body copy is a plain, calm sans at roughly 16 to 18 px with generous line height. Eyebrows, card labels, and footer headings are small, semibold, uppercase, and widely tracked at roughly 11 to 12 px. Navigation labels are small and medium weight. Buttons are rectangular with square or barely softened corners, comfortable horizontal padding, and small medium-weight text; the primary button is soft black with pale text, and secondary buttons are outlined. Cards carry a hairline border and square corners. Arrows, where used, are plain text glyphs, and the scroll cue is a simple downward arrow.

## Header and giant wordmark

A slim header is fixed to the top of the viewport over a translucent warm-paper field with a backdrop blur. On the left sits a compact stacked wordmark reading "ALDER" over "VALE" in heavy black type. In the centre, seven navigation links in a row: About, Services, Media, Brand Events, Stars, Studio, and Media Data, each an in-page anchor to its section. On the right sit the fictional telephone number +1 555 010 2027, a soft-black button reading "Let's Talk" that anchors to the contact section, and a quiet language pair reading "DE  EN" with EN shown as the active choice. Inactive navigation labels rest in warm grey and darken on hover while a hairline underline scales in from the right and settles with its origin flipping to the left, at the measured timings in the motion table. The primary button lightens by one step on hover at its measured timing.

As the visitor scrolls, the header compacts: its vertical padding shrinks, a soft shadow appears, and the compact wordmark narrows, all easing together at the measured 300 ms timing. On narrow screens the centre navigation and telephone number disappear and a menu button appears instead; activating it opens a full-screen soft-black menu overlay whose entrance, staggered link arrivals, and closing block follow the measured mobile timings. The overlay lists the same seven destinations in large pale type with the language pair and contact details below, is closable by its own button and the Escape key, traps focus while open, and returns focus to the menu button.

Below the header, on the plain warm-paper field, the giant wordmark "ALDER VALE" fills the width in heavy condensed black type, with "Media Group" in thin tracked type beneath it and a centred "Scroll down" cue with a downward arrow that bounces in the measured loop. While content loads, pale skeleton blocks pulse in place of the wordmark and imagery at the measured loop timing; once ready, the settled content replaces them. Under reduced motion there are no skeleton blocks and no bounce; the wordmark is simply present.

An opening overlay may precede the settled page: a full-screen near-black field holding a centred wordmark block roughly a third of the viewport wide on desktop and wider on mobile, a small uppercase eyebrow, and a short pale supporting line. Its entrance and release follow the measured timings in the motion table, it never blocks scrolling for more than its own animation, and it is skipped entirely under reduced motion or when scripting is unavailable.

## Hero

Directly below the wordmark field, a full-bleed dark hero panel carries the warmth of event footage: a labelled placeholder reading "Placeholder: warm golden event crowd, softly blurred, slow movement" over a deep shadowed ground. Large thin pale type states "Lifestyle media for your brand." and an outlined pale button reading "MEDIA DATA 2027" anchors to the statistics band. The supporting line beneath the heading, if shown, arrives with the measured delayed reveal. The hero is a still panel in this build; there is no real video, no autoplay, and no sound. A small circular back-to-top control appears at the lower right once the visitor has scrolled, fading and scaling in at the measured timing, and returns the page to the wordmark field when activated.

## Partner brands

On the warm-paper ground, a heading reads "BRANDS THAT WORK WITH US." with a short signal-red underline accent in the heading area. Beneath it, an eight-column grid on desktop holds thirty-two partner names as plain text labels in varied weights and cases, suggesting logos without reproducing any real mark: Maison Lueur, Northfield Motors, Casa Alba, Velvetine, Hartley & Co, Solstice Hotels, Brenner Watches, Lumière Beauty, Alto Eyewear, Fennel Foods, Orra Jewels, Paloma Travel, Kessler Audio, Ivory Lane, Hillcrest Estates, Renard Parfums, Birchwood Homes, Celesta Airlines, Dario Footwear, Elm & Ash, Fiora Skincare, Granite Bank, Helene Couture, Indigo Spirits, Jasmin Hotels, Kova Sport, Linden Chocolate, Mira Optics, Noma Living, Ondine Swim, Perrin Bags, and Quinta Wines. Each cell is separated by whitespace alone, with a hairline rule above staggered rows as they reveal on scroll. The grid is static: no marquee, no rotation, and no hover change is recorded, so none is built. On narrow screens the grid collapses to fewer columns while keeping every label legible; the exact collapse widths were not recorded.

## About

A full-width photographic panel, labelled "Placeholder: editorial team at work in warm window light", carries the heading "A media house for lifestyle." in large thin pale type. Beneath it, one paragraph in pale text: "Since 2011 we have taken brands to where their audience already is: into our four media brands LIVE BRIGHT!, VELA, ORCHARD, and VALE.TV, and onto the stages of our events." A text link reading "MORE ABOUT US" anchors to the services columns, and a small "Pause video" button sits in a corner of the panel as a plain labelled control that toggles the panel between its moving-footage description and a still state; it controls no real media. The heading, paragraph, and controls reveal on scroll with the measured opacity-and-rise timing.

## Brand guide panel

A pale panel with generous padding asks, in a small eyebrow, "To the guide for brands", then in large type "WHAT DO YOU WANT TO ACHIEVE?" with the supporting line "Discover how to reach your audience with us." The panel is an invitation rather than a tool: it contains no form, no quiz, and no selectable goals, and its single link anchors to the contact section. Its text reveals on scroll at the measured timing.

## Services columns

Three text columns stand side by side on the warm-paper ground, each headed by a small semibold uppercase label above a hairline rule: "MEDIA & REACH", "EVENTS & EXPERIENCES", and "CONTENT & PRODUCTION". Short fictional supporting lines sit beneath each heading: "Print, digital, and streaming placements across four owned brands."; "Launches, award nights, and roadshows staged end to end."; "Editorial, photo, and film produced by an in-house team." The columns reveal in a left-to-right stagger on scroll. There are no icons, cards, or links inside the columns.

## Media brands

A section headed "Our media brands" presents four image cards in a row on desktop. Each card is a tall placeholder panel with a hairline border, a small uppercase label, and a short line of text: "VELA Magazine" with "Placeholder: fashion magazine cover, warm studio portrait"; "ORCHARD Magazine" with "Placeholder: countryside lifestyle magazine cover"; "LIVE BRIGHT!" with "Placeholder: glossy weekly cover, bold masthead"; and "VALE.TV" with "Placeholder: streaming show still, golden stage light". Cards arrive on scroll in a measured stagger, their image panels revealing more slowly than their text, and a half-opacity near-black veil over each image eases at the measured timing when the card is hovered or tapped, deepening the image without moving it. On narrow screens the cards stack in one column; the exact stacking width was not recorded.

## Statistics band

A full-width near-black band headed "Our media. Your stage." in thin pale type presents three large figures with small uppercase labels beneath: "84,200" labelled "Copies per issue, distributed circulation of LIVE BRIGHT!"; "486" labelled "Stores nationwide where LIVE BRIGHT! is distributed"; and "92,000" labelled "Average viewers per VALE.TV episode". The figures are shown at their final values as plain text; no count-up was recorded, so none is built. An outlined pale button reading "ALL MEDIA & MEDIA KITS" anchors to the contact section. Rows of the band reveal on scroll with the long measured stagger described in the motion table.

## Stars

On the warm-paper ground, a large thin heading reads "Mara Linden and Jonas Feld. A star for your event." with a short supporting line, "Presenters, performers, and personalities booked through one desk, with production handled by our events team." A button reading "VIEW STARS" anchors to the contact section. No portrait grid, biography, or booking calendar exists in this section; the two fictional names and the invitation are the whole content.

## Events

A two-column feature with text on the left and imagery on the right. The heading reads "Events for brands and companies." with a supporting paragraph, "From a forty-guest salon to a full award night, one team plans, stages, and films the evening, then carries the story into our magazines." A button reading "LEARN MORE" anchors to the contact section. The right column is a labelled placeholder, "Placeholder: award-night stage in golden light", whose image veil eases on hover or tap at the measured timing.

## Brand studio

A second two-column feature in the same rhythm. The heading reads "Vale Studio. Made to measure for your brand." with the supporting paragraph, "A small studio inside the media house for campaigns, branded editions, and content series that need an editorial hand." A button reading "DISCOVER THE STUDIO" anchors to the contact section, and the right column is a labelled placeholder, "Placeholder: studio desk with magazine proofs and fabric swatches".

## Wedding magazine

A third two-column feature completes the set. The heading reads "Your love story as a magazine." with the supporting paragraph, "Couples commission a printed edition of their own day: photography, interviews, and a cover that belongs on a newsstand." A button reading "DISCOVER THE MAGAZINE" anchors to the contact section, and the right column is a labelled placeholder, "Placeholder: wedding magazine cover with a couple in evening light". No order form, price list, or sample gallery exists here.

## Office strip

A heading reading "Inside our office" introduces a strip of five placeholder photographs across the full width, each labelled in turn: "Placeholder: editors around a long table", "Placeholder: photo studio with softbox light", "Placeholder: magazine wall in the lobby", "Placeholder: recording corner with microphones", and "Placeholder: terrace at golden hour". The strip has no captions, controls, or lightbox, and on narrow screens it wraps or scrolls horizontally without causing page-level horizontal scrolling; its exact small-screen behaviour was not recorded.

## Contact

A closing section on the warm-paper ground carries the heading "Want your brand to be seen? Let's talk in person." with the supporting line "One contact for everything, from the advertisement to the event." Beneath it sits a simple form with labelled fields for name, company, email address, and a message, and a soft-black submit button reading "BOOK A MEETING". The heading, supporting line, and form reveal in sequence at the measured ease-out timing. The form is a front-end artefact only: submitting it shows a plain confirmation line in place and sends nothing anywhere. The address hello@alder-vale.example and the fictional telephone number also appear here as ordinary links.

## Footer

A near-black footer in five columns closes the page. The first column holds the stacked wordmark, the line "We make lifestyle. And brands desirable.", and the sentence "Print, online, TV, events, and brand studio, from one house." The second column is headed "BRANDS" and lists the four media brands as anchors. The third is headed "COMPANY" and lists About, Services, Stars, and Media Data. The fourth is headed "CONTACT" and lists the .example address and fictional telephone number. The fifth is headed "LOCATIONS" and lists three fictional addresses: "Northgate House, 12 Lantern Street", "Orchard Yard, 4 Mill Lane", and "Riverside Rooms, 28 Quay Walk". A legal row beneath reads "© 2026 Alder Vale Media Group". Footer rows reveal with the same long stagger as the statistics band when scrolled into view. There is no social row, sitemap beyond these columns, or secondary newsletter form.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 565 started animations and the mobile capture at 390 by 844 recorded 121, and together they confirm motion that stylesheet inspection alone had left unverified: the skeleton pulse, the bouncing scroll arrow, the navigation underline, the compacting header, the staggered scroll reveals, the image veils, the mobile menu sequence, and the opening overlay. Consent-related overlay motion seen during capture is deliberately excluded from this build, which contains no consent banner of any kind.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Opening overlay | Full-screen near-black field releases to reveal the page | 800 ms | cubic-bezier(0.83, 0, 0.17, 1) |
| Page load | Opening overlay wordmark block | Centred block settles as the overlay releases | 400 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Opening eyebrow | Small uppercase line fades and rises, delay 100 ms | 800 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Opening supporting line | Pale paragraph fades and rises, delay 550 ms | 800 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Skeleton blocks | Pale placeholder blocks pulse while content loads | 2000 ms loop | cubic-bezier(0.4, 0, 0.6, 1) at midpoint |
| Auto | Scroll-down arrow | Arrow bounces continuously beneath the wordmark | 1000 ms loop | cubic-bezier(0.8, 0, 1, 1) and cubic-bezier(0, 0, 0.2, 1) |
| Scroll | Header | Vertical padding shrinks and shadow appears as the header compacts | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Compact wordmark | Wordmark width narrows with the compacting header | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Navigation links | Label colour darkens from warm grey to near-black | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Navigation underline | Hairline underline scales in, origin flipping from right to left | 400 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover | Primary button | Background lightens by one step | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Section headings and paragraphs | Opacity and rise of about 40 px into place | 800 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Eyebrows and small labels | Opacity and rise of about 16 px, delays from 0 ms upward | 800 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Ruled rows in statistics band and footer | Opacity and rise of about 40 px, staggered in 70 ms steps from 120 ms to 1030 ms | 800 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Media-brand cards | Cards fade and rise, staggered at 0 ms, 120 ms, and 240 ms across a row | 800 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Card image panels | Image panel reveals more slowly than its card text, delays 100 ms, 220 ms, and 340 ms | 1200 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Card labels and text | Opacity and rise of about 16 px, delays stepping by 60 ms within each card | 800 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | List items | Opacity and rise of about 40 px, staggered at 0 ms, 120 ms, and 240 ms | 800 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Contact heading, line, and form | Opacity and rise of about 20 px in sequence, delays 0 ms, 50 ms, and 100 ms | 800 ms each | ease-out |
| Scroll | Large display heading | Heading settles with a transform transition | 500 ms | cubic-bezier(0, 0, 0.2, 1) |
| Scroll | Large supporting paragraph | Paragraph settles after the heading, delay 200 ms | 500 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover or tap | Card and feature image veil | Half-opacity near-black veil over imagery deepens or lifts | 500 ms | cubic-bezier(0, 0, 0.2, 1) |
| Scroll | Back-to-top control | Control fades and scales from about 0.8 to full size | 200 ms | ease-out |
| Click | Mobile menu overlay | Full-screen soft-black menu fades in | 300 ms | ease-in-out |
| Click | Mobile menu links | Links fade and rise staggered in 70 ms steps from 100 ms to 590 ms | 400 ms each | ease-out |
| Click | Mobile menu closing block | Contact and language block fades and rises, delay 300 ms | 350 ms | ease-out |
| State change | Mobile header controls | Menu-side controls fade as the header compacts | 250 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Auto | Hero footage | Moving golden event footage in the reference; still placeholder in this build | not recorded | not recorded |
| Scroll | Statistics figures | Figures shown at final values; no count-up recorded | not recorded | not recorded |
| Hover | Partner grid and secondary buttons | No hover change recorded; keep the resting appearance | not recorded | not recorded |
| Auto | Partner grid marquee | No marquee motion verified; the grid stays static | not recorded | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and both captures completed. The mobile capture confirms the compact header with a menu button, the full-screen menu overlay with its staggered links, single-column stacking that makes the page roughly twice the desktop height, tap-driven image veils, and the same scroll-reveal system at small widths. Exact breakpoint widths, the partner grid column count at intermediate sizes, the office strip behaviour on small screens, and footer column wrapping were not recorded and must not be claimed as verified. Make conservative choices that preserve the hierarchy: wordmark and menu button on the first line without overlap, the giant wordmark scaling to the viewport width without horizontal scrolling, partner labels in at least two columns, service columns and media cards stacked, the three features stacked with imagery after text, statistics figures stacked with their labels, and footer columns wrapping into two or one. Hover-only behaviour, the navigation underline and image veils, must degrade to plain tap and focus states on touch screens. Keep every button and menu link comfortably tappable at 390 px wide.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, or chat widget anywhere.
- No second page: About and every other navigation item anchor to sections of this one page, and there is no error page in the build.
- No real video, audio, photography, logos, or external media; labelled placeholders and text labels only.
- No statistics count-up, partner-grid marquee, or hover effect beyond those listed in the motion table.
- No pricing, media-kit download, shop, article index, testimonial, or client case-study section.
- No portrait grid or biography for the personalities section, and no booking calendar.
- No order form or price list for the wedding magazine, and no lightbox for the office strip.
- No social row in the footer, and no contact route beyond the form, the .example address, and the fictional telephone number.
- No additional sections, people, partner names, or figures beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a fixed header, a main region holding the wordmark field, hero, and each section in the order specified, and the black footer. Custom properties for the seven measured colours, fluid clamp sizing for the giant wordmark and thin section headings, and transform and opacity for all animation. Scroll reveals use an intersection observer that adds a settled class once, honouring the measured durations, easings, and stagger delays; with scripting disabled every section is simply present and settled, the opening overlay and skeleton blocks never appear, and the mobile menu links are reachable as ordinary anchors. The mobile menu traps focus while open, closes on Escape and on its close control, and returns focus to the menu button. The contact form validates its email field natively, shows an in-place confirmation on submit, and sends nothing. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with images absent because placeholders are labelled panels rather than image elements.

## Verify

Check the finished page against this prompt: fixed translucent header with stacked wordmark, seven navigation links, fictional telephone number, "Let's Talk" button, and language pair; navigation underline scaling in at 400 ms and labels darkening at 150 ms; header compacting with padding, shadow, and wordmark width easing at 300 ms on scroll; giant "ALDER VALE" wordmark with thin "Media Group" beneath and a scroll arrow bouncing at 1000 ms; skeleton blocks pulsing at 2000 ms while loading and an opening overlay releasing at 800 ms with its eyebrow and supporting line delayed at 100 ms and 550 ms; dark golden hero placeholder with thin heading and outlined "MEDIA DATA 2027" button; partner heading with signal-red accent and thirty-two fictional labels in eight desktop columns, static with no marquee; about panel with pause control as a plain labelled button; brand guide panel with its large question; three service columns with hairline rules; four media-brand cards revealing in stagger with image panels at 1200 ms and veils easing at 500 ms; black statistics band with 84,200, 486, and 92,000 at final values and no count-up; personalities heading with two fictional names; events, studio, and wedding features with text left and labelled imagery right; five-placeholder office strip; contact heading, supporting line, and form revealing at 800 ms ease-out in sequence; black five-column footer with fictional locations and legal row; ruled rows staggering in 70 ms steps from 120 ms to 1030 ms; mobile menu overlay fading at 300 ms with links staggering from 100 ms to 590 ms; only the seven measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode showing everything settled with no overlay, skeleton, bounce, or stagger; and a conservative 390 px layout with no horizontal scrolling and no claim of verified breakpoint fidelity.
