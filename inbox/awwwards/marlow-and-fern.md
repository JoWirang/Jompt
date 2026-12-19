---
title: Marlow & Fern
sourceUrl: https://www.ouiwill.com/
siteType: Agency & Studio
author: tole
tags: digital-agency, brand-identity, selected-work, showreel, locations
---

# Marlow & Fern

## Role

You are a front-end developer building a one-page homepage, with a short second About view below it, for Marlow & Fern, a fictional full-service digital agency. The page opens at full screen: a slim top bar over a large hero image of a silver ring standing in a pale blue-grey tunnel, a centred white headline, and a showreel control. Scrolling continues through a second full-screen moving-image section showing an electric pickup truck crossing dust, a "Selected Work" two-column grid of five large project cards, a plain About statement, a client testimonial carousel numbered "01/04", a black Locations section with two very large dark clock dials, and a footer with navigation and a contact row. The About view repeats the tunnel image with the same headline and nothing beyond it. Build only what this specification describes: no pricing, no services list, no team grid, no news index, no contact form, and no extra project pages.

## Goal

One self-contained page that feels calm, spacious, and image-led: near-black and white fields, pale blue-grey and silver imagery, one warm orange project card and one dark green-black project card for contrast, large light-weight headlines, and small plain labels. Every photograph and moving image is a labelled placeholder box; load nothing external, embed no real video, and play no audio. Where the reference used footage, use a still placeholder panel with a visible label describing the intended footage, and keep its control as a plain labelled button. Motion is restrained and follows the measured values in the motion table exactly; anything marked not recorded stays still or changes state plainly.

## Rules

- Use only the fictional agency, client names, people, places, addresses, copy, and contact details written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Blue-grey, silver, orange, and dark green-black imagery is described in words and mixed from the measured colours at varying opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a hero fan-out duration, a carousel auto-rotation interval for the hero, a scroll-scrub timing, or a testimonial slide-change duration beyond the button colour change that was rendered.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero settled at once, stop any showreel panel sequence, make the navigation appear and disappear instantly, and present testimonials and work cards in their final state with no fades.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@marlow-fern.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: silver ring in a pale blue-grey tunnel".
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no small floating consent icon.
- The clock dials carry no numerals, no hands, and no times; they are large dark dial shapes only.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Near-black #060606: primary text, the Locations field, dark dial faces, and the darkest placeholder grounds.
- White #fff: the page ground, hero headline, text on dark fields, and pale card grounds.
- Warm grey #6b6c68: secondary text, project tags, inactive testimonial controls, and quiet metadata.
- Mid grey #878787: hairline rules, dial outlines, captions, and muted labels on pale fields.
- Pale grey #d9d9d9: placeholder fills, card grounds, dividers, and the silver cast described for the hero tunnel.
- Light grey #ececec: the testimonial field, soft section backgrounds, and the palest placeholder panels.

Imagery beyond these values is described in words only: the hero tunnel is pale blue-grey with a silver ring and soft reflections; one project card is warm orange; one is dark green-black; the truck footage is dusty and sunlit. Mix those casts from the measured colours and opacity rather than introducing new values. Dimming veils over imagery are near-black at reduced opacity, and muted text on dark fields is white at reduced opacity.

Typography by character only, never by name. A clean geometric sans is used throughout. The hero and About headlines are large and light in weight, centred, with tight tracking and a line height close to 1.1, sized fluidly so the sentence breaks over two or three lines on desktop and more on narrow screens. Section headings such as "Selected Work", "What clients say", and "Locations" are large, light, and plainly set. Body copy, navigation labels, project titles, and tags are a small plain sans, roughly 14 to 18 px, with generous line height for paragraphs. The testimonial counter "01/04", footer labels, and location addresses are small and quiet. Buttons and text controls are unboxed or barely outlined, with comfortable padding and no heavy borders; arrows, where used, are plain text glyphs such as ↗. Project cards are large rectangles with square corners and no visible border; titles and tags sit beneath each card rather than over it, except for the hover overlay described in the motion table.

## Top bar

A slim top bar sits across the top of the viewport, over the hero at first and remaining reachable as the page scrolls. On the left is the wordmark "marlow & fern" in small lowercase plain type. In the centre are four navigation links in a row: Home, Work, About, and Careers, each an in-page anchor. On the right is a text control reading "Start a Project ↗". The bar is white or transparent over imagery with near-black or white text as contrast requires; keep it legible at all times. At most a faint underline appears under a hovered navigation link, with no clear colour change; that underline timing was not recorded, so either omit it or show it as a plain instant state, never with an invented duration. "Start a Project ↗" is a plain anchor to the footer contact row; no form opens from it.

The bar hides and returns as the visitor scrolls, and that behaviour was rendered in capture: hiding eases the bar and its large inner element with a 400 ms transform, with visibility switching after a 400 ms delay, while returning eases the same elements over 800 ms, all with the single easing used across the site, cubic-bezier(0.771, 0.029, 0.189, 1.007). On narrow screens the centre links and the right-hand control give way to a burger button; the burger and the large navigation element share the same timings, with an accompanying custom-property transition of 600 ms while opening or returning and 400 ms while closing. The open mobile menu presents the same four destinations plus "Start a Project ↗" in large plain type on a pale field, is closable by its own button and the Escape key, traps focus while open, and returns focus to the burger button. No separate mobile menu link stagger was recorded, so links appear together.

## Hero

The hero fills the first viewport. Its ground is a labelled placeholder panel, "Placeholder: silver ring standing in a pale blue-grey tunnel, soft reflections", mixed from pale grey and light grey with a blue-grey cast described in words. Centred over it, in large light white type, is the headline "Building the next generation of brands that endure." Beneath the headline sits a plain text control reading "Watch Showreel". In the bottom-right corner is a small rectangular next-slide thumbnail, also a labelled placeholder, suggesting the following hero image without showing a real photograph.

The hero is presented settled: the first slide, headline centred, thumbnail in place. A three-dimensional fan-out and tilt on load, with the headline fading and sliding up over a few seconds, was observed in the reference, but no rendered timing for that sequence was captured and no measured rule describes it beyond the hero panel values in the motion table, so do not invent a duration for it; either show the settled hero immediately or use the measured panel transitions listed. Whether the hero carousel rotates on its own was not determined, so the hero does not auto-rotate in this build and the thumbnail is a static panel. "Watch Showreel" is a plain labelled button; activating it may expand the showreel panel sequence described in the motion table over a still placeholder, but it plays no real footage and no sound.

## Moving-image section

Directly after the hero, a second full-viewport section carries a labelled placeholder panel, "Placeholder: electric pickup truck driving through sunlit dust", on a dark dusty ground mixed from near-black and warm grey. In the reference this footage is pinned and scrubs frame by frame as the visitor scrolls; that scrub is scroll-driven with no timed duration, and no rendered timing was captured for it, so in this build the panel is still, or at most shifts its placeholder label position plainly with scroll. Do not invent a scrub duration, a pin length in milliseconds, or a playback rate. A small play-bar control may sit at the foot of the panel as a plain labelled button; its measured scale transition is 300 ms with the site easing, and the related play control custom-property transition is 500 ms. No real video, audio, or external media is loaded.

## Selected Work

A section headed "Selected Work" in large light type presents five large project cards in a two-column grid on desktop, each card a labelled placeholder panel with its title and tags beneath it in small plain type, in this order:

1. "Halora" — "Identity, Digital Product, E-Commerce". Placeholder: warm orange field with a slim wearable ring.
2. "Vantor" — "Digital Product, Product Launch". Placeholder: dark green-black field with an electric pickup truck in profile.
3. "Pellin" — "Brand Identity, Product Strategy, Digital Product". Placeholder: light grey field with a small rounded handheld device.
4. "Framewell" — "Digital Product". Placeholder: mid grey field with a tall picture frame in a bright room.
5. "Artessa" — "Brand Identity, Digital Product, E-Commerce". Placeholder: silver field with framed artwork on a pale wall.

Cards are large, generously spaced, and square-cornered, with the fifth card occupying the first column of its row and the second column left empty. Hovering or focusing a card fades an overlay panel over the image at the rendered 600 ms opacity timing with the site easing; the overlay carries no extra copy beyond the project title, and it lifts again when the pointer leaves. That hover fade was confirmed in rendered capture on desktop, repeatedly starting at the full 600 ms and reversing early when the pointer moved on, which is ordinary interruption rather than a separate shorter timing. On narrow screens the grid becomes one column and the overlay responds to tap and focus as a plain state with the same 600 ms fade. Cards are anchors to in-page sections only; no case-study pages exist.

## About statement

On the white ground, a short statement in large light type reads: "Marlow & Fern is a full-service digital agency. We combine strategy, design and technology to build meaningful brands and products for the world's most ambitious companies." Beneath it, a plain text link reads "See how we work" and anchors to the Selected Work section. The statement is given generous vertical space, left-aligned or centred consistently with the section rhythm, and reveals settled; no scroll-reveal timing was recorded for it, so it must not fade or rise with an invented duration. There are no statistics, client logos, service lists, or team photographs in this section.

## Testimonials

A full-width section on the light grey field is headed "What clients say" in large light type, with a small counter reading "01/04" indicating the first of four slides. Two quotations are shown in full, as a static row on desktop and stacked on narrow screens:

- "Marlow & Fern went above and beyond to help us bring the new Halora Ring 4 to life." — Mara Ellison, Senior Brand Manager at Halora.
- "Marlow & Fern truly went above and beyond to help us bring the new Vantor R2 to life." — June Calloway, Senior Brand Manager at Vantor.

Small plain buttons beneath or beside the quotations indicate the four slide positions, with the active position shown in near-black and the rest in warm grey. Changing position eases the button colour over the rendered 300 ms with the site easing; in desktop capture those colour transitions recurred exactly 6000 ms apart, consistent with an automatic advance, but only that single interval was observed, so treat 6000 ms as an observed spacing rather than a guaranteed rotation period, and pause any automatic change on hover, focus, or reduced-motion preference. The slide change itself, and the background fade whose measured stylesheet value is 600 ms, were not rendered as a complete transition in capture, so quotations swap plainly or cross-fade only at that measured 600 ms background value, with no invented slide distance. The remaining two slides are not built: the counter still reads "01/04", the four position buttons remain as indicators, and no further quotations or attributions are invented.

## Locations

A black section, using the near-black measured colour, headed "Locations" in large light white type, presents two offices side by side on desktop and stacked on narrow screens. Each office is paired with a very large dark clock dial: a big circle in near-black with a mid grey outline, occupying much of the section height, with no numerals, no hands, and no time shown. Beside or beneath each dial, in small white type:

- "Solana Bay" — "128 Harbor Lane", "Solana Bay, CA 92000, USA".
- "Parcville" — "5 Place des Lilas,", "75000 Parcville, France".

The trailing comma in the second address is kept as written. The dials are decorative shapes with a text alternative naming the office; they do not tick, rotate, or update, because no dial motion or reading was recorded. There is no map, no directions link, and no office photograph.

## Footer

The footer returns to the white ground with near-black text. A navigation row lists Home, Work, About, Contact, Awards, Photo Feed, Professional Network, and "Portfolio ↗", each an in-page anchor or an address ending in .example. A contact row reads "Let's talk :" followed by hello@marlow-fern.example as an ordinary link. A legal row lists "Terms & Conditions" and "Privacy Policy" as plain anchors. The footer is quiet and spacious, with small plain type and hairline rules in pale grey where separation is needed. There is no newsletter form, no social icon row, and no back-to-top control recorded, so none is built.

## About view

Below the footer, or reachable from the About navigation link as a second view, the About page repeats the hero treatment: the same labelled placeholder panel, "Placeholder: silver ring standing in a pale blue-grey tunnel, soft reflections", filling the viewport, with the heading "Building the next generation of brands that endure." centred in large light white type. Nothing else is built for this view: no body copy, no team section, no history, and no further imagery, because none was recorded beyond the heading. The top bar remains available so the visitor can return to the homepage sections.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 20 started animations and the mobile capture at 390 by 844 recorded 29, across page heights of about 8258 px and 7312 px respectively. Together they confirm the navigation hide and return, the work-card hover overlay, the testimonial button colour change, and a mobile showreel panel sequence that stylesheet inspection alone had not timed. They did not capture the hero load fan-out, any section scroll reveal, or the scroll-pinned footage scrub, which produced no started animations in either pass and therefore remain not recorded. One easing, cubic-bezier(0.771, 0.029, 0.189, 1.007), is used for every stylesheet transition below unless another easing is named.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Top bar and its large inner element, hiding | Transform eases away; visibility switches after the delay | 400 ms, visibility 0 ms with 400 ms delay | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Scroll | Top bar and its large inner element, returning | Transform eases back into place | 800 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Scroll or click | Burger button and large navigation element, opening or returning | Transform with an accompanying custom-property transition | 800 ms transform, 600 ms custom property | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Scroll or click | Burger button and large navigation element, closing | Transform and custom property ease away; visibility switches after the delay | 400 ms, visibility 0 ms with 400 ms delay | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Hover or focus | Work-card overlay | Overlay opacity fades in over the card image, reversing early if the pointer leaves | 600 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Auto or click | Testimonial position buttons | Active and inactive button colours swap; recurred 6000 ms apart once in desktop capture | 300 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Showreel sequence, mobile | Showreel mask and inner layers | Layer transforms settle as the panel opens; first observed pass | 1300 ms | linear |
| Showreel sequence, mobile | Showreel mask and inner layers | Same layers settle; second observed pass | 1150 ms | linear |
| Showreel sequence, mobile | Showreel panel surface | Transform scale settles from about 1.3 toward about 1.15 as sampled | 1600 ms | sampled linear() curve, ease-out in character |
| Showreel sequence, mobile | Showreel footage surface | Surface settles inside the panel; 1000 ms on the first pass, 1600 ms on the second | 1000 ms, then 1600 ms | sampled linear() curve, ease-out in character |
| Load | Hero panel | Max-height transition measured in the stylesheet; not rendered in capture | 2000 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Load | Hero grid-cell divider | Transform transition measured in the stylesheet; not rendered in capture | 400 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Load | Hero active-panel divider | Transform transition measured in the stylesheet, with delay; not rendered in capture | 1000 ms with 100 ms delay | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Hover or focus | Showreel play control | Custom-property transition measured in the stylesheet | 500 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Hover or focus | Moving-image control bar and showreel play bar | Scale transition measured in the stylesheet | 300 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Hover or focus | Buttons generally | Background colour, text colour, and opacity transition measured in the stylesheet | 300 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| State change | Navigation menu container | Transform transition measured in the stylesheet | 400 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| State change | Navigation wordmark | Custom-property transition measured in the stylesheet | 400 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| State change | Testimonial background | Opacity transition measured in the stylesheet; not rendered as a complete fade in capture | 600 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Hover or focus | Work list button | Colour transition measured in the stylesheet | 350 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Load | Project gallery image | Opacity transition measured in the stylesheet | 600 ms | cubic-bezier(0.771, 0.029, 0.189, 1.007) |
| Load | Hero fan-out and tilt, headline rise | Images fan out and tilt into place over a few seconds in the reference; no rendered timing captured | not recorded | not recorded |
| Auto | Hero carousel rotation | Whether the hero rotates on its own was not determined; the hero stays on the first slide | not recorded | not recorded |
| Scroll | Pinned footage scrub | Footage scrubs with scroll position; scroll-driven with no timed duration | not recorded | not recorded |
| Scroll | Section fade and slide-in | Sections appeared settled in capture with no started animations; keep them still | not recorded | not recorded |
| Hover | Navigation link underline | At most a faint underline; no timing recorded | not recorded | not recorded |
| Click or auto | Testimonial slide change | Quotations swap plainly; only the button colour timing above was rendered | not recorded | not recorded |
| Auto | Clock dials | Dials are static shapes with no numerals, hands, or ticking | not recorded | not recorded |

## Responsive

The layout was rendered at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and both captures completed, with page heights of about 8258 px on desktop and 7312 px on mobile. The mobile capture confirms the burger button replacing the centre navigation, the same navigation hide and return timings, the showreel panel sequence, and single-column stacking of the work grid, testimonials, and locations. Exact breakpoint widths, the work grid column count at intermediate sizes, the hero thumbnail size on small screens, and footer row wrapping were not recorded and must not be claimed as verified. Make conservative choices that preserve the hierarchy: wordmark and burger on the first line without overlap, the hero headline scaling fluidly without horizontal scrolling, the next-slide thumbnail staying inside the hero corner, work cards stacked with titles and tags beneath, testimonial quotations stacked with the counter still visible, each clock dial scaling to the viewport width above its office address, and footer rows wrapping cleanly. Hover-only behaviour, the card overlay and any navigation underline, must degrade to plain tap and focus states on touch screens. Keep every control comfortably tappable at 390 px wide.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, or chat widget anywhere.
- No real video, audio, photography, logos, or external media; labelled placeholders and text labels only.
- No hero auto-rotation, invented fan-out timing, scroll-scrub duration, or section reveal timing beyond the motion table.
- No contact form, project enquiry form, or file upload; "Start a Project ↗" anchors to the footer contact row.
- No case-study pages, services list, team grid, news index, pricing, or shop.
- No third or fourth testimonial quotation; the counter reads "01/04" and two quotations are shown.
- No clock numerals, hands, times, ticking, map, or directions link in Locations.
- No About body copy beyond the repeated heading and tunnel placeholder.
- No additional sections, clients, people, or figures beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a top bar, a main region holding the hero, moving-image section, Selected Work, About statement, testimonials, and Locations in the order specified, the footer, and the About view. Custom properties hold the six measured colours, fluid clamp sizing sets the hero headline and section headings, and transform and opacity carry all animation. The navigation hide and return, burger state, card overlays, testimonial position buttons, and showreel panel sequence honour the durations, delays, and easings in the motion table; with scripting disabled every section is simply present and settled, the hero shows its first slide, both quotations are readable, and navigation links remain ordinary anchors. The mobile menu traps focus while open, closes on Escape and on its own button, and returns focus to the burger. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with images absent because placeholders are labelled panels rather than image elements.

## Verify

Check the finished page against this prompt: top bar with lowercase wordmark, four centre links, and "Start a Project ↗", hiding over 400 ms with visibility delayed 400 ms and returning over 800 ms; burger and large navigation element opening at 800 ms with a 600 ms custom property and closing at 400 ms; full-viewport hero placeholder of a silver ring in a pale blue-grey tunnel with the centred headline "Building the next generation of brands that endure.", "Watch Showreel" control, and static next-slide thumbnail, with no auto-rotation and no invented fan-out timing; full-viewport truck placeholder with no real footage and no invented scrub duration; "Selected Work" two-column grid of Halora, Vantor, Pellin, Framewell, and Artessa with the exact titles and tags above and overlays fading at 600 ms; About statement with "See how we work"; "What clients say" with the "01/04" counter, the two quotations and attributions above, and position buttons changing colour at 300 ms; black Locations section with Solana Bay and Parcville addresses exactly as written and two very large dial shapes without numerals, hands, or times; footer navigation, "Let's talk :" with hello@marlow-fern.example, and the legal row; About view repeating only the tunnel placeholder and headline; mobile showreel layers settling at 1300 ms and 1150 ms with the panel surface at 1600 ms; only the six measured hex values anywhere; no external media, no real brand or people names, and no addresses other than .example; reduced-motion mode showing everything settled with no fades or panel sequence; and a conservative 390 px layout with no horizontal scrolling and no claim of verified breakpoint fidelity.
