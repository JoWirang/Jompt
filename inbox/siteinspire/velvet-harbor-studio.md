---
title: Velvet Harbor Studio
sourceUrl: https://weareclubhouse.com/
siteType: Agency & Studio
author: tole
tags: creative-studio, fullscreen-slideshow, minimal, typography, fashion
---

# Velvet Harbor Studio

## Role

You are a front-end developer building a single-page website for a fictional independent creative studio. The whole experience is one full-viewport photographic slideshow with a quiet grid of small white text columns laid over it. There is no navigation bar, no hero headline, no scroll journey on desktop, and no separate pages. The photography does the persuading; the text is deliberately small, factual, and pushed to the edges so the image stays dominant. Build it as one self-contained page with fictional copy exactly as supplied below, labelled placeholder boxes standing in for the photographs, and the measured motion timings reproduced faithfully — including the parts that are intentionally instant.

## Goal

Recreate the feeling of a studio that trusts its work: a black page, a full-bleed campaign image that changes every five seconds with a hard cut, a soft black gradient at the top and bottom edges so white type remains legible, and six narrow columns of information across the top — studio name, about text, selected clients, two studio addresses, and a contact / openings / store column. A small social link sits at the bottom-left and a one-line credit caption for the current image sits at the bottom-right. On a phone the same content becomes a tall scrolling page: a large studio wordmark over the first screen, then the about text, then two side-by-side columns of contact and client information, while the slideshow and its caption continue behind and below. The visitor should understand in seconds that this is a small, confident practice with two locations and a short list of fashion and culture clients, and should be able to reach an email address, a phone number, a jobs link, and a store link without opening any menu.

## Rules

- Fictional content only. Use the studio name, client names, people, addresses, email, and phone number given in this specification. Do not invent real brands, real people, or real contact details.
- One page only. Do not add routes, a menu, a footer, a newsletter form, a cookie banner, a preloader graphic, a spinner, or a skeleton screen. None of those exist in the design.
- The slideshow is the background, not a carousel widget: no arrows, no dots, no thumbnails, no progress bar, no pause button, and no swipe affordance is specified.
- Slide changes are hard cuts. Do not add a crossfade, slide, zoom, Ken Burns pan, or any easing between images; the measured transition for a slide change is zero milliseconds.
- The only entrance motion is the whole page fading in once on load, over four seconds. Do not stagger columns, split headlines into letters, or animate text on scroll.
- Text is small and left-aligned everywhere. Do not enlarge body copy to conventional marketing sizes, do not centre anything, and do not add drop shadows, outlines, pills, cards, or rounded corners. Corner radius is zero throughout.
- Colour is black and white only. Do not introduce an accent colour, coloured links, or coloured hover states.
- Links inherit the surrounding text colour and have no underline. Hover behaviour beyond the browser default cursor is not recorded; do not invent underline, opacity, or colour hover effects.
- Email and web links in the build must use the fictional addresses given here, on reserved example domains. Never substitute a real domain.
- Photographs are labelled placeholder boxes in the build, one per slide, each labelled with its slide number and intended subject. Do not hotlink stock photography.
- Keep the desktop page exactly one viewport tall with no scrolling. Keep the mobile page scrollable with the column order given below.
- Respect reduced-motion preferences in the build by showing the page immediately and holding a single slide, even though that behaviour is a build requirement rather than an observed feature.

# Replica Specification

## §1 Palette and type

The palette is two measured colours and nothing else:

- `#000` — page background on desktop, gradient colour at the top and bottom edges of every slide, and body text colour in the mobile layout's light base.
- `#FFF` — all overlay text on desktop (columns, caption, social link), and the mobile base background behind the scrolling columns.

No accent, grey, border, or link colour is used. Legibility over photography comes from the black gradients, not from panels or shadows: a top gradient fading from solid black to transparent and a bottom gradient fading from transparent to solid black, each roughly the top or bottom third of the viewport on desktop and a shallower band on mobile. Their strength varies per slide — some slides use a faint gradient, one slide uses none at all — so treat gradient opacity as per-slide data, not a global constant.

Type is a single neutral grotesque sans-serif, system-stack in character: plain, even stroke, no distinctive letterforms, similar to a default Helvetica/Arial-style stack. Use a generic sans-serif stack; do not load a display face. Only two weights appear: bold for the small column titles and the studio name, regular for everything else. Titles are set in uppercase by the layout except the studio name, which keeps its title case. Letter-spacing is normal; there is no tracked-out eyebrow style.

Measured sizes, desktop at large widths: column titles about 12–13px on a matching 12–13px line-height, body text about 13px on a 17px line-height, caption and social link about 13px on a 13px line-height. At narrower desktop widths these step down slightly, to roughly 9–11px titles, 11px body on 13px leading, and 11px caption/social. Body text in a column is capped at a narrow measure, about 220px at mid widths and 264px at large widths, so paragraphs break into many short lines. On mobile the scale jumps up: the studio wordmark is large, about 32px bold on a 32px line-height in the tight layout (larger in the fluid layout), section titles about 20px, body about 15–30px depending on block, and the caption about 10–20px. The mobile caption and social link remain the smallest text on the page. Do not smooth these jumps into a single fluid scale; the two layouts are genuinely different type systems sharing one family.

Spacing is viewport-relative on desktop: side padding of about 1.46vw, column gutter padding of about 0.73vw on each side, top padding matching the side padding, and about 0.95vw between stacked blocks inside a column. At a 1366px-wide viewport these resolve to roughly 20px, 10px, and 13px respectively. The caption and social link sit about 14px above the bottom edge at that width. Mobile uses a 20px side padding in the tight layout, with large vertical gaps — about 40px before the wordmark block, 70px before the about block, and 138px before the two-column contact area in the fluid measurements, plus about 82px of bottom padding.

## Fullscreen slideshow background

The background layer is fixed to the viewport: full width, full small-viewport height, positioned at the top-left, behind everything else. It holds two stacked slide layers that alternate. Each slide is absolutely positioned to fill the layer, its image set to cover the whole area, centred, never repeated, with separate desktop and mobile image crops supplied per slide. Only the active slide is visible at full opacity; the inactive layer is transparent and sits one stacking level below. When the timer advances, the incoming image is loaded into the hidden layer, the active flag swaps, and the new image appears instantly — the measured opacity transition on a slide is 0ms with no delay, so the change reads as a hard cut, like a projector advancing. There are eight slides in the rotation. Each slide carries its own caption text and its own four gradient strengths (desktop top, desktop bottom, mobile top, mobile bottom), expressed as opacity values between 0 and about 0.4. One slide in the set uses zero gradient everywhere, trusting a darker image; most use a faint top gradient around 0.15–0.25 and a bottom gradient around 0–0.2 on desktop, with a stronger mobile bottom gradient around 0.4 to keep the caption readable.

Fictional slide set for the build — eight placeholder boxes, each labelled, with these captions shown in turn:

1. Placeholder: "Slide 1 — tailored campaign, studio portrait". Caption: "Velvet Harbor for Marlowe & Fern. Styled by June Calloway."
2. Placeholder: "Slide 2 — tailored campaign, detail shot". Caption: "Velvet Harbor for Marlowe & Fern. Styled by June Calloway." This is the slide with no gradient.
3. Placeholder: "Slide 3 — athletic campaign, runner at dawn". Caption: "Velvet Harbor for NorthPeak Athletics. Shot by Rosa Lindqvist. Styled by Theo Marchetti."
4. Placeholder: "Slide 4 — athletic campaign, track portrait". Caption: "Velvet Harbor for NorthPeak Athletics. Shot by Elias Vane. Styled by Theo Marchetti."
5. Placeholder: "Slide 5 — heritage sneaker campaign". Caption: "Velvet Harbor for NorthPeak Originals."
6. Placeholder: "Slide 6 — tailored campaign, street scene". Caption: "Velvet Harbor for Marlowe & Fern. Styled by June Calloway."
7. Placeholder: "Slide 7 — outdoor campaign, mountain ridge". Caption: "Velvet Harbor for Alder Outdoor. Shot by Casa Verde Studio."
8. Placeholder: "Slide 8 — outdoor campaign, camp at dusk". Caption: "Velvet Harbor for Alder Outdoor. Shot by Casa Verde Studio."

On mobile, captions break onto two lines at a fixed point — the credit line drops below the client line — rather than wrapping freely. Implement the mobile caption as two stacked lines with the break after the client name.

The rotation interval is 5000ms per slide, looping back to the first slide after the eighth. The next image is preloaded while the current one shows. There is no interaction with the slideshow: clicking, hovering, or scrolling does not pause, advance, or scrub it, as far as was observed; any such behaviour is not recorded and must not be added.

## Desktop column grid

Above the slideshow, at desktop widths, sits a single row of six columns spanning the full viewport width, each column the full height of the viewport, content aligned to the top. Column widths as proportions of the row: studio name 25%, about 25%, selected clients 12.5%, first studio address 12.5%, second studio address 12.5%, and a final stacked column 12.5% holding contact, openings, and store blocks. The first column's text is white; the remaining columns' text is also rendered white over the image in practice, kept legible by the top gradient. There is no header bar, logo image, or horizontal rule — the studio name is plain bold text, "Velvet Harbor Studio", title case, at the same small size as the other column titles, sitting at the top-left.

Column contents, fictional copy for the build:

- Column 1 — studio name only: "Velvet Harbor Studio" in bold. Nothing else in this column; the rest is empty image.
- Column 2 — title "ABOUT", body: "Velvet Harbor is an independent creative practice in Bristol and Porto." followed by a blank line, then "Our multidisciplinary studio is dedicated to producing thoughtful, beautiful creative with intention. Transcending platform and medium, our vision is driven by a desire for craft, experimentation, collaboration, and meaningful human dialogue."
- Column 3 — title "SELECTED CLIENTS", body as a plain list, one name per line, no bullets and no links: "NorthPeak", "Harbor Denim Co.", "Marlowe & Fern", "Atelier Sorrel", "Alder Outdoor", "Faraway Market", "Casa Verde", "Lumen Beauty".
- Column 4 — title "BRISTOL", body lines: "Velvet Harbor Bristol", "Floor 5 — Verse Building", "18 Brunswick Place", "BS1 4QT". This is a fictional address; keep it as written.
- Column 5 — title "PORTO", body lines: "Velvet Harbor Porto", "Rua das Flores, 47", "Loja dois. 4050-262". Fictional; keep as written.
- Column 6 — three stacked blocks. "CONTACT": an email link "hello@velvetharbor.example" and below it a phone link "+44 20 7946 0958" (a reserved fictional-range number). "OPENINGS": a link reading "Click here to view current openings »" pointing to "https://jobs.velvetharbor.example/". "VELVET HARBOR — STORE": a link reading "Visit the store to see our latest projects »" pointing to "https://store.velvetharbor.example/".

Titles sit directly above their body text with about 4–5px of padding below the title. Stacked blocks in the final column are separated by the standard inter-block gap of about 13px at large widths. Nothing is boxed, divided, or underlined. The overall impression is a contents page printed over a photograph: dense information, tiny type, generous empty image below the first third of the screen.

## Caption and social link

Two single-line items anchor the bottom edge. Bottom-left: the social link, the word "Instagram" as a plain text link to "https://social.velvetharbor.example/" in the build, white, same small size as the caption. Bottom-right: the current slide's caption, white, right-aligned to the side padding, changing instantly with each slide cut — the caption has no fade of its own recorded; it swaps with the image. Both sit about 14px above the bottom edge at large desktop widths, aligned with the column grid's side padding. Neither has an icon, arrow, or underline. On mobile the social link moves to the top-right, about 40px from the top and 20px from the right in the tight layout, and the caption moves to the bottom-left, about 30px above the bottom and 20px from the left, with a right margin keeping it clear of the edge. The mobile caption is the two-line variant described above.

## Mobile stacked layout

At and below the mobile breakpoint the six-column row is replaced by a separate stacked arrangement over the same slideshow, and the page becomes scrollable — roughly two viewport heights of content. The base background in this layout is white with black text for the scrolling columns, while the first screen still shows the slideshow image with the wordmark over it. The order is:

1. A full-height first block holding only the short wordmark "VH . S" in large bold type at the top, title case preserved, with the rest of the first screen left as image. The caption and social link overlay this screen as described.
2. The about block, full width, with its title hidden on mobile — the paragraph stands alone, set larger than desktop body text, with a large gap above it. Use the same fictional about copy as the desktop column.
3. A two-column area: a wider left column (about 54% in the fluid layout, about 46% in the tight layout) stacking the Bristol address, the Porto address, and the selected clients list; a narrow empty spacer column; and a right column (about 38%, or 50% in the tight layout) stacking contact, openings, and store. This area has the largest top gap on the page and generous bottom padding, and its type is the tight scale: titles about 10px, body about 13px on 17px leading in the tight layout.

Scrolling on mobile simply moves the text columns over and past the fixed slideshow background; no parallax, fade-on-scroll, or sticky header was observed, and none should be added. The slideshow keeps advancing on its five-second timer while the visitor scrolls.

## §8A Motion Table

Motion was reconciled from rendered observation first, then measured styles, then script literals. Only two motions exist in the whole design. Everything else is static or instant.

| Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|
| Page load, once | Whole page container | Opacity fades from 0 to 1, revealing slideshow and columns together | 4000ms | 50ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered on desktop and mobile; sampled opacity rising 0 to 1 |
| Timer, every 5000ms | Background slide layers | Active flag swaps between two stacked layers; new image appears as a hard cut; caption and gradient strengths swap with it | 0ms | 0ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) declared but irrelevant at zero duration | Measured style plus script timer literal of 5000 |
| Hover on any link | Email, phone, openings, store, social links | No visual change recorded | not recorded | not recorded | not recorded | Links observed; no hover style measured |
| Scroll (mobile) | Text columns over fixed background | Plain scrolling, no parallax or reveal recorded | not recorded | not recorded | not recorded | Observed page height about two viewports; no scroll-linked animation rendered |
| Click anywhere | Slideshow | No pause, advance, or navigation recorded | not recorded | not recorded | not recorded | No click targets in the slideshow area |

Notes on honesty: the four-second fade is the page's entrance reveal, not a loading spinner — there is no spinner, progress indicator, or skeleton anywhere. The slide timer value of 5000ms comes from the site's data; whether the first slide also waits a full interval before the first cut was not separately timed and is not recorded. No keyframe animations exist in the measured styles at all; the two transitions above are the complete motion inventory. Do not add easing to the slide cut to "improve" it — the hard cut is the design.

## Responsive

Two layouts, switched at a measured breakpoint: desktop at 1024px and above, mobile at 1023px and below. Desktop is a fixed, non-scrolling, one-viewport composition with the six-column row; the page height equals the viewport height exactly. Mobile is a scrolling stacked page about twice the viewport height at phone size, with its own column arrangement, larger type, hidden about title, short wordmark, and relocated caption and social link. Within the desktop layout, type and spacing step at around 1366px: above it the larger small sizes apply (13px body, 264px measure), between 1024px and about 1365px the smaller sizes apply (11px body, 220px measure). Within mobile, a further tight layout applies at small phone widths with fixed 20px side padding and fixed pixel type sizes. Tablet behaviour was not separately observed: at tablet widths the measured breakpoint means the mobile stacked layout applies at 1023px and below and the desktop grid above it, so a portrait tablet gets the stacked layout and a landscape tablet gets the column grid — this is breakpoint-inferred, not directly verified. Both desktop and mobile were rendered and observed, including the entrance fade on each. Image crops differ per layout: each slide supplies a desktop crop and a mobile crop, so the build's placeholder boxes should likewise swap aspect per layout rather than merely cropping one box. Nothing reflows into a hamburger menu at any width; there is no menu to collapse.

## What does not exist

- No navigation menu, hamburger, header bar, or footer.
- No logo image or wordmark graphic; the studio name is plain text.
- No hero headline, tagline, call-to-action button, or scroll indicator.
- No portfolio grid, project pages, case studies, or work index — the slideshow captions are the only trace of the work.
- No about page, team list, services list, or client logos; clients are plain text names.
- No contact form, newsletter signup, map, or opening hours.
- No carousel controls: no arrows, dots, counter, progress bar, or pause.
- No cookie or consent banner, and none must be replicated.
- No preloader, spinner, skeleton screen, or percentage counter.
- No search, language switcher, theme toggle, or social icon row — one text social link only.
- No hover effects, link underlines, accent colours, rounded corners, shadows, or cards.
- No scroll-triggered animation, parallax, marquee, or cursor follower.
- No prices, products, or shop grid on this page; the store is an outbound text link only.

## Build

Build a single static page. Structure: a page container that starts at opacity 0 and transitions to opacity 1 over 4000ms after a 50ms delay with cubic-bezier(0.19, 1, 0.22, 1) once content is ready; inside it, a fixed slideshow layer with two alternating slide layers, each containing a labelled placeholder box filling the viewport plus top and bottom black gradient overlays whose opacity is set per slide; a desktop column row shown at 1024px and above; a mobile stacked column set shown at 1023px and below; and the caption and social link positioned per layout. Drive the slideshow with a 5000ms timer: preload the next placeholder, swap the active layer with a 0ms opacity change, and update caption text (two-line variant on mobile) and gradient opacities in the same instant. Loop after the eighth slide. Use the fictional copy, client list, addresses, email "hello@velvetharbor.example", phone "+44 20 7946 0958", openings link "https://jobs.velvetharbor.example/", store link "https://store.velvetharbor.example/", and social link "https://social.velvetharbor.example/" exactly as specified. Set the desktop page to exactly one viewport tall with overflow hidden; let the mobile page scroll naturally. Use a generic sans-serif stack, bold titles, regular body, black and white only, zero border radius everywhere. Honour prefers-reduced-motion by skipping the fade and holding the first slide. No external fonts, libraries, or images are required; the placeholder boxes should be neutral labelled rectangles that make the layout and timing easy to judge.

## Verify

- On load, the whole page fades from invisible to full opacity over about four seconds, once, with no spinner or skeleton before it.
- The background image cuts to a new slide every five seconds with no fade, slide, or zoom; the caption changes in the same instant; after the eighth slide it loops to the first.
- One slide in the rotation shows no top or bottom gradient; the others show faint black gradients, stronger at the mobile bottom.
- Desktop at 1440px wide: six columns across the top in the proportions 25 / 25 / 12.5 / 12.5 / 12.5 / 12.5, small white text, social link bottom-left, caption bottom-right, no scrolling, no menu, no footer.
- Desktop text sizes are genuinely small — body around 13px — and the about paragraph breaks into short lines within its narrow measure.
- At 1023px and below: stacked layout, large short wordmark on the first screen, about paragraph without a title, then the two-column contact/clients area; the page scrolls; the social link is top-right and the two-line caption bottom-left.
- Links are white or inherited, never underlined, with no colour change; email, phone, openings, store, and social links all point to the fictional example addresses.
- No cookie banner, carousel controls, accent colour, rounded corner, shadow, or hover animation appears anywhere.
- With reduced motion enabled, the page appears immediately on a single held slide.
- Search the build output for any real brand, person, or domain name: there must be none; only the fictional names in this specification appear.
