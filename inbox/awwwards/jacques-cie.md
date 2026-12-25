---
title: Brenwick and Co Dental — Human, Precise Care for Every Smile
sourceUrl: https://jacques-cie.com/
siteType: Health & Wellness
author: agot
tags: dental clinic, soft blue palette, editorial typography, smooth scrolling, appointment booking
---

# Brenwick and Co Dental — Human, Precise Care for Every Smile

## Role

You are a senior front-end engineer and motion designer building a complete, polished marketing website for a fictional premium dental and implant clinic. You care about calm pacing, generous whitespace, exact typography, and motion that feels slow, weighted, and deliberate rather than bouncy or playful. Every number in this specification is intentional: use the stated pixel sizes, hex colours, millisecond timings, and easing curves exactly, and do not substitute a generic template rhythm.

## Goal

Build a multi-view single-page application for Brenwick and Co Dental, a fictional clinic offering general dentistry, implantology, orthodontics, cosmetic dentistry, and preventive care. The home view introduces the clinic with a large editorial hero, a service list, image-and-text banners with an animated words list, a team and portraits section, a guides section, accordions, a gallery, and a strong appointment call to action. Supporting views cover a services index, a service detail, a guides index, a guide detail, a portraits index, a portrait detail, a contact view, generic content pages, and a not-found view. A full-screen navigation overlay and a contact or appointment overlay are available from the header on every view. All names, people, copy, prices, and contact details are fictional; all photography is shown as clearly labelled placeholder boxes.

## Rules

- Use only fictional content. The clinic is Brenwick and Co Dental. Invent clinician names, guide titles, service descriptions, and testimonials; never use a real clinic, clinician, city, or brand name anywhere in the build.
- Every image, portrait, and gallery item is a labelled placeholder box that states what photograph belongs there, for example a wide placeholder labelled with a short description of a calm treatment room. Do not hotlink stock photography and do not draw faces.
- Contact details use reserved example addresses such as hello@brenwick.example and links to https://brenwick.example/contact, and an example address never ends a sentence, so a trailing punctuation mark can never be mistaken for part of the address.
- Write any amount of money in words, never with a currency symbol or currency code. In practice this design needs no prices at all; keep it that way unless a fee is described in words.
- Motion is part of the design, not decoration added at the end. Implement every row of the motion table in section 8A with its stated trigger, duration, delay, stagger, and easing.
- Respect reduced-motion preferences globally: when the visitor prefers reduced motion, all animation and transition durations collapse to effectively instant, smooth scrolling is disabled, and content is simply present.
- Keep the interface fully keyboard operable: a skip-to-content control, visible focus states, overlays that trap focus while open and return focus to their trigger on close, and accordions and menus built from real buttons.
- Do not add features the specification says do not exist. There is no online shop checkout, no patient login, no live chat, and no video hero.

# Replica Specification

## §1 Palette and type

The palette is a deep slate ink on warm off-white, with a five-step powder-blue ramp as the only saturated colour family. Use these exact values as design tokens:

- Ink, primary text and dark surfaces: #333347. A thirty-percent version of the same ink, rgba(51, 51, 71, 0.30), is used for hairlines and the overlay scrim at fifty percent, rgba(51, 51, 71, 0.5).
- Light, page background and text on dark: #ffffff.
- Blue 500, the strongest accent, used for the small brand mark, active states, and illustration details: #84B0E8.
- Blue 400: #9DC0ED. Blue 300: #B5D0F1. Blue 200: #CEDFF6. Blue 100, the palest wash behind panels and cards: #E6EFFA.
- Grey 500, secondary text: #6B6A75. Grey 400, muted captions: #A3A1A4. Grey 300, borders and dividers: #DBD8D3. Grey 200, the warm section background: #F7F3EB. Grey 100, the faintest warm panel: #FBF9F5.
- Faded text blue, used for descriptive copy on light blue panels: #526F9C.
- Warning tint #fcc582 and error tint #f7a6a6 appear only in form validation states; they never decorate marketing sections.
- Selection colour is light text #ffffff on ink #333347. The soft shadow token is 0 4px 12px rgba(0, 0, 0, 0.08); the dark shadow token is 0 0 12px rgba(0, 0, 0, 0.16).

Typography uses one humanist sans family for both headings and body, in a regular weight only; hierarchy comes from size and line height, never from bold display weights. The reference family is a geometric-humanist sans comparable to Aeonik; a free alternative with a similar feel is Inter or Public Sans, set with slight negative letter spacing on display sizes. The root font size is 10px, scaling to clamp(10px, 0.532vw, 12px) on very wide screens, so the rem values below read as tens of pixels at the base size.

- Display heading: 52px at small widths, fluid between 420px and 1200px viewport width following calc(52px + (104 - 52) * (100vw - 420px) / (1200 - 420)), capped at 104px, line height 0.9, weight 400.
- Heading one: 52px rising fluidly to 74px across the same 420px to 1200px range, line height 1.0.
- Heading two: 30px rising fluidly to 52px, line height 1.0, maximum width 15ch so headings break into short stacked lines.
- Heading three: 26px rising fluidly to 37px, line height 1.1.
- Body paragraph: 16px, rising to 18px at 1024px and above, line height 1.2 to 1.4 depending on context; long-form article copy uses the 1.4 line height with paragraph spacing of one full line.
- Caption and label text: 14px, line height 1.2. Small metadata may go to 12px.
- Type scale tokens for reference: small 14px, regular 16px, medium 18px, large 22px, extra large 26px, double extra large 30px.

Layout tokens: the container is max(1648px, 95.37vw) wide, capped by the viewport minus twice the container gap; the gap is 20px on small screens and 40px from tablet widths upward. The grid is 4 columns on phones, 8 columns from 768px, and 12 columns from 1024px, always with a 20px gutter. Spacing scale: extra small 5px, small 10px, medium 20px, large 40px, extra large 80px. Radii: pill shapes use 40px, medium cards 10px, large panels 20px. Media ratios: landscape 1.35, portrait 0.875, square 1. Stacking order: dropdowns at 100, header at 200, modal overlays at 300, and the full-screen loader at 500.

## §2 Header, navigation overlay, and loader

The header is fixed and transparent over the hero, carrying the wordmark on the left in ink, a short three-line descriptor beside it on wide screens, and two pill controls on the right: a Menu button and a Contact button. The descriptor is three short stacked lines of 14px text, each line entering on load with the staggered fade and rise described in the motion table; this is the signature entrance of the whole site, so reproduce it faithfully. The Menu and Contact buttons are outlined pills with a 40px radius; on hover their background fills with ink and their text turns light, or the inverse on dark sections, over 300ms.

Opening the menu reveals a full-screen navigation overlay in the warm grey 200 background, #F7F3EB, with large navigation items set at heading-two size, each item able to expand a sub-navigation list of smaller links. A particulars table at the foot of the overlay lists the clinic address, phone description, and opening hours in two columns, with the label in grey 500 and the values in ink. A round close button with a cross icon sits at the top right. The page behind the overlay is dimmed by a fixed scrim in rgba(51, 51, 71, 0.5) that fades in over 800ms, and body scrolling is locked while any overlay is open.

The Contact button opens a contact overlay rather than navigating: a panel split into a left column with address and appointment particulars and a right column with a short enquiry form or the list of ways to book. The overlay content scrolls internally when it exceeds the viewport height, with a thin custom scrollbar. A language switcher control appears in the header area on wide screens, offering two fictional language options in a dropdown popover; switching it only changes the control label in this build, since all copy stays in English.

On first load a full-screen loader in the light background shows a small circular spinner, 600ms per rotation, linear, infinite, centred above the wordmark. The loader is a brief brand moment only: it must never block content for more than a moment, and under reduced motion it does not spin. A skip-to-content button is the first focusable element, visually hidden until focused, then shown as an ink pill at the top left.

## §3 Home hero

The home hero is a full-viewport editorial composition. A small surtitle line with a tiny blue icon sits above a display heading of two or three short lines at up to 104px, for example a fictional headline about gentle, precise dentistry in plain words. Below the heading, a paragraph of at most three lines at 18px in grey 500 introduces the clinic, followed by two pill buttons: a primary ink-filled appointment button and a secondary outlined services button. A large landscape placeholder image, ratio 1.35, occupies the right portion or the lower two thirds of the hero depending on width, with 20px rounded corners and a slow parallax drift as the page scrolls. An overlay gradient in ink at low opacity keeps any text over the image legible. The hero copy enters with the same slow fade used across the site, while the image scales very slightly from 1.04 to 1 over the long house transition.

Beneath the hero, a narrow strip repeats the three descriptor lines or a short list of trust points, such as same-week appointments, transparent treatment plans described in words, and a calm, unhurried chairside manner, separated by hairlines in grey 300.

## §4 Service list section

The services section opens with a heading-description block: a surtitle, a heading two limited to 15ch, a paragraph, and a tertiary text button with an arrow. Below it, a list of services is presented as large rows rather than small cards. Each row shows a small square or landscape placeholder thumbnail, the service title at heading-three size, a one-line description, and an arrow icon at the right edge. Rows are separated by hairlines. On hover, the thumbnail image scales gently, the title colour shifts toward the faded blue #526F9C, and the arrow translates a few pixels right, all over the timings in the motion table. Fictional services include preventive care and hygiene, dental implants, orthodontics with clear aligners, cosmetic dentistry and veneers, root canal therapy, and care for anxious patients. A compact variant of the service card, with image above title, is used inside grids and at the foot of detail pages.

## §5 Image-and-text banner and animated words list

A full-bleed banner section layers a background placeholder image under an ink overlay, with a content column holding a surtitle, heading, and paragraph in light text, plus a secondary placeholder image offset to one side. A three-image variant arranges a main image with two smaller images overlapping its corners. Inside this banner, or directly beneath it, sits the animated words list: a short stack of large words, each word masked inside an overflow-hidden line and sliding up into place. The standard variant runs each word over 1100ms with ease-in-out and delays of 0ms, 300ms, and 600ms; the long variant starts each word 50px below its line at near-zero opacity and runs 1000ms with delays of 0ms, 200ms, and 400ms. The words themselves are fictional values such as gentle, precise, and unhurried. The list animates when it enters the viewport and then rests; it does not loop.

## §6 Text, image, and two-column blocks

Content pages are assembled from a small block system, and the home view uses several of these blocks in sequence. A text-and-image block pairs a copy column, with surtitle, heading, rich text, and an optional footer description, against a portrait placeholder image with parallax. A two-column text block sets two columns of rich text side by side, each column optionally carrying small pill badges above its copy. A boxed-text block places copy inside a pale blue #E6EFFA or warm grey panel with 20px radius and generous padding. A heading block and a heading-with-description block provide section introductions. A spacer block adds either 40px or 80px of vertical rhythm. An embedded-content block reserves a 16 by 9 labelled placeholder for an external embed and never loads third-party frames in this build. Rich text inside any block uses 18px copy, 1.4 line height, underlined links that shift colour on hover over 300ms, and lists with small blue markers.

## §7 Team, portraits, and human overlay

The team section presents clinicians as portrait cards in a masonry or grid arrangement. Each card shows a portrait-ratio placeholder, ratio 0.875, the clinician fictional name at heading-three size, and a role caption in grey 500. Selecting a card opens a human overlay: the left side is a full-height portrait placeholder, and the right side is a scrollable column with the name, role, biography paragraphs, areas of focus, and a button to book with that clinician. The overlay uses the same scrim, close button, and entrance motion as the navigation overlay. A portraits index view lists all clinicians with category badges for filtering, and a portrait detail view gives one clinician a full page with a large hero, biography blocks, and a push section of related guides. Filtering the grid animates cards in and out with the list-order transition described in section 8A.

## §8 Guides, gallery, accordions, and products push

The guides section pushes three guide cards in a grid under a heading row. Each guide card shows a landscape placeholder, a date caption, category badges, and a title; on hover the image scales and the title colour shifts. The guides index view adds badge filtering and a denser grid; the guide detail view is a reading layout with a hero, rich-text blocks, a share button that copies a fictional example link, and related guides at the foot.

A gallery block arranges placeholder images in a masonry rhythm with small legend captions under selected items. An accordions block lists frequently asked questions as collapsible rows: each row is a button with the question at 18px and a plus icon that rotates to a cross when open, and the answer panel expands its maximum height over 500ms with the house easing fallback described in the motion table. Only one answer needs to be open at a time, and the first may start open. A products push block, used sparingly, lists a few fictional care products with a location note; it is a showcase only, with no prices in symbols and no checkout.

## §8A Motion Table

The house easing is cubic-bezier(0.66, 0, 0.34, 1), a slow, symmetrical curve used for almost every transition. The house duration is 1300ms, applied as a transition of all properties on reveal elements; shorter interactions use 200ms, 300ms, 600ms, or 800ms as listed. Smooth scrolling is provided by a Lenis-style scroller; the free alternative is native scrolling with scroll-behavior smooth, accepting a less weighted feel. Scroll-linked parallax and reveals are driven by GSAP with ScrollTrigger; the free alternative is an IntersectionObserver plus CSS transitions, which covers every reveal below except scrubbed parallax. Source labels show where each value was measured: CDP rendered means observed in a rendered capture, CSS measured means read from the stylesheet, and JS literal means read from script values. Rows that could not be triggered in the rendered capture are labelled honestly as untriggered there and are specified from CSS or JS measurement instead.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Header descriptor line one, opacity and transform | Opacity 0.0001 and translateY 30px to opacity 1 and translateY 0 | Fade 2000ms, rise 1000ms, delay 600ms | cubic-bezier(0.66, 0, 0.34, 1) | None, runs once on load | CSS keyframes, no library needed | Instant, fully visible | CDP rendered |
| 2 | Page load | Header descriptor line two, opacity and transform | Same from and to as line one | Fade 2000ms, rise 1000ms, delay 700ms, so 100ms stagger after line one | cubic-bezier(0.66, 0, 0.34, 1) | None | CSS keyframes | Instant | CDP rendered |
| 3 | Page load | Header descriptor line three, opacity and transform | Same from and to as line one | Fade 2000ms, rise 1000ms, delay 800ms, 100ms stagger | cubic-bezier(0.66, 0, 0.34, 1) | None | CSS keyframes | Instant | CDP rendered |
| 4 | Scroll into view | Reveal elements generally, all properties | Opacity 0 and translateY 40px to opacity 1 and translateY 0 | 1300ms, no delay, stagger 100ms between siblings where grouped | cubic-bezier(0.66, 0, 0.34, 1) | Triggered once when the element enters the viewport | GSAP ScrollTrigger, free alternative IntersectionObserver | Instant, visible | CSS measured, untriggered in rendered capture |
| 5 | Scroll | Placeholder image parallax wrapper, transform | translateY -24px to translateY 24px across the section | Scrubbed to scroll position, no fixed duration | Linear scrub | Continuous while the section crosses the viewport | GSAP ScrollTrigger scrub, free alternative a scroll listener with requestAnimationFrame | No parallax, image centred | CSS measured and JS literal, untriggered in rendered capture |
| 6 | Hover | Primary and secondary pill buttons, colour, background, padding, gap | Outlined ink on transparent to ink fill with light text, arrow gap widening slightly | 300ms, no delay | cubic-bezier(0.66, 0, 0.34, 1) | None | CSS transition | Instant colour change | CSS measured |
| 7 | Hover | Text links and nav items, colour | Ink #333347 to faded blue #526F9C | 300ms | ease | None | CSS transition | Instant | CSS measured |
| 8 | Hover | Service row and card images, transform and opacity | Scale 1 to scale 1.05, overlay opacity easing in | Transform 600ms, opacity 800ms | cubic-bezier(0.66, 0, 0.34, 1) for transform, ease for opacity | None | CSS transition | No scale | CSS measured, untriggered in rendered capture |
| 9 | Click Menu or Contact | Overlay panel and scrim, opacity and transform | Scrim rgba(51, 51, 71, 0) to rgba(51, 51, 71, 0.5); panel opacity 0 and translateY 24px to opacity 1 and translateY 0 | Scrim 800ms, panel 800ms | cubic-bezier(0.66, 0, 0.34, 1) | Body scroll locked while open | CSS transitions with a focus trap, free alternative the native dialog element | Instant appearance, still focus trapped | CSS measured, untriggered in rendered capture |
| 10 | Click close or press Escape | Overlay panel and scrim | Reverse of row 9 | 800ms scrim, 600ms panel | cubic-bezier(0.66, 0, 0.34, 1) | Scroll restored, focus returned to trigger | CSS transitions | Instant | CSS measured, untriggered in rendered capture |
| 11 | Scroll into view | Animated words list, standard variant, transform | translateY 100 percent inside a masked line to translateY 0 | 1100ms per word, delays 0ms, 300ms, 600ms | ease-in-out | Once on entering the viewport | CSS keyframes | Words simply present | CSS measured, untriggered in rendered capture |
| 12 | Scroll into view | Animated words list, long variant, transform and opacity | translateY 50px and opacity 0.0001 to translateY 0 and opacity 1 | 1000ms per word, delays 0ms, 200ms, 400ms | ease-in-out | Once on entering the viewport | CSS keyframes | Instant | CSS measured, untriggered in rendered capture |
| 13 | Click accordion header | Accordion answer panel, maximum height | 0 to the panel content height | 500ms, no delay | ease, with the house curve acceptable as the declared fallback | None, page reflows below | CSS transition, free alternative the native details element with a height animation | Instant open and close | CSS measured |
| 14 | Filter change | Card grid items entering and leaving, opacity and transform | Entering from opacity 0 and translateY 16px; leaving to opacity 0 | 300ms transform, 300ms opacity | Default ease | None | CSS list transitions, free alternative manual class toggling | Instant swap | CSS measured, untriggered in rendered capture |
| 15 | Route change | View container, opacity and transform | Outgoing view fades and shifts slightly, incoming view fades in from opacity 0 | 200ms opacity and 200ms transform for the slide-fade pair | ease | Scroll resets to top on navigation | Router transition classes, free alternative a simple fade on view swap | Instant swap | CSS measured |
| 16 | Page load | Full-screen loader spinner, rotation | Rotate 0deg to rotate 360deg | 600ms, infinite | linear | None, loader dismisses once content is ready | CSS keyframes | No spin, static mark | CSS measured, loader artefact not counted as site motion |
| 17 | Hover | Icon buttons and social items, fill and colour | Grey 500 to ink, icon fill following | 300ms | ease | None | CSS transition | Instant | CSS measured |
| 18 | Scroll | Header background and logo tone | Transparent over hero to light background with ink logo once scrolled | Background colour 800ms | cubic-bezier(0.66, 0, 0.34, 1) | Toggles after the first viewport fraction | CSS class toggle on scroll | Instant toggle | CSS measured, untriggered in rendered capture |
| 19 | Focus or hover | Dropdown popover, opacity and transform | Opacity 0 and translateY 8px to opacity 1 and translateY 0 | 200ms opacity, 200ms transform | ease | None | CSS transition | Instant | CSS measured |
| 20 | Submit | Form button loading state and toast | Button label fades to a spinner, then a toast slides up | Spinner 600ms linear infinite, toast 300ms | ease for the toast | None | CSS keyframes | Static label, toast appears instantly | CSS measured, untriggered in rendered capture |

Two script-side values were measured as literals and should be honoured where they apply: a 500ms duration for a short interface tween and a 1200ms duration for a long scroll-linked tween, both with the house easing family; an ease named power4 and an ease named expo appear in the script bundle for emphasis moments, and where you use them, keep them on large hero or banner movements only, never on small controls.

## §9 Services index and service detail

The services index opens with a hero in the same pattern as the home hero but smaller, followed by the full service list, a boxed-text block about treatment planning, and the appointment push. The service detail view opens with a surtitle naming the category, a heading one, an introductory paragraph, and a landscape placeholder; the body is assembled from text-and-image, two-column, gallery, and accordion blocks, ending with compact service cards for related treatments and the appointment call to action. Breadcrumb-style back links use the tertiary button pattern.

## §10 Guides index, guide detail, and portraits

The guides index pairs a heading block with badge filters and a three-column card grid on wide screens, two columns on tablet, and one column on phones. The guide detail is a narrow reading column, at most eight grid columns wide, with a date and category caption row, a share button, rich-text blocks, a pull-quote style boxed text, and related guides. The portraits index mirrors the guides index with portrait cards and category filtering; the portrait detail combines a split hero, biography blocks, a list of focus areas as badges, and related guides. All card grids use the list-order transition from row 14 of the motion table when filtering.

## §11 Contact view and appointment flow

The contact view presents the particulars table at large size, a placeholder map panel labelled as a map placeholder with no real geography, opening hours, and an enquiry form with name, contact detail, preferred treatment as a dropdown, and a message field. Fields are pill or 10px-radius inputs with grey 300 borders; focus brings an ink border and a soft shadow; validation messages use the error tint #f7a6a6 background with ink text, and a warning state uses #fcc582. Submitting shows the button loading state, then a toast confirming the fictional enquiry, and never sends data anywhere. The footer appointment block repeats the booking call to action with a newsletter signup field that behaves the same way.

## §12 Footer

The footer sits on the ink background #333347 with light text, or on warm grey where the preceding section is dark; choose ink for the home view. It contains a large wordmark and descriptor, a main navigation column, a legal navigation column, the particulars with address and contact rows, social media icon buttons, the appointment and newsletter block, and a copyright line with a fictional year written in words or plain digits. A wide placeholder image may crown the footer on the home view. Footer links hover from light to blue 300 #B5D0F1 over 300ms. Credits, if shown, name a fictional studio and link to an example address.

## §13 Not-found and generic pages

The not-found view is calm and typographic: a display heading, one sentence of guidance, and buttons back to the home view and to services. Generic content pages use the block system from section 6 with a simple hero, so legal and informational pages share the same rhythm as the rest of the site. A preview banner component exists in the design system for draft states; in this build it stays hidden unless a query flag requests it, and it never appears in normal browsing.

## Responsive

Breakpoints follow the measured grid: 420px, 576px, 768px, 1024px, 1200px, 1440px, 1728px, and 1920px, with a maximum content consideration at 2000px. Below 768px the grid is 4 columns, the container gap is 20px, display type starts at 52px, the header descriptor lines are hidden, the Menu and Contact pills shrink to compact labels, service rows stack thumbnail above title, card grids are one column, the human overlay becomes a single scrolling column with the portrait at the top, and the footer stacks into one column. Between 768px and 1023px the grid is 8 columns, card grids are two columns, and the hero image moves below the copy. From 1024px the grid is 12 columns, body text rises to 18px, the descriptor lines appear beside the wordmark, and overlays use their split layouts. From 1200px the fluid type caps out. At 1728px and above the container keeps its 95.37vw measure with the root font scaling toward 12px, so the whole composition grows gently rather than stretching. No horizontal scrolling is permitted at 390px width; test the header, overlays, and card grids at that width specifically. Touch targets are at least 44px tall, and hover-only effects always have a focus equivalent.

## What does not exist

There is no video anywhere in this design: no video hero, no embedded player, and no autoplaying media; every moving element is CSS or script-driven interface motion. There is no online booking calendar with real availability, no patient portal or login, no payment or checkout, no live chat widget, no cookie-driven personalisation, and no map with real geography. There are no prices with currency symbols, no real clinician photographs, and no real clinic name, city, or address. The language switcher does not translate the site in this build. The products push is a showcase without a cart. Anything not described in this specification should not be invented.

## Build

Build a single-page application with a component structure that mirrors the sections: a header with navigation and contact overlays, a loader, a footer, view components for home, services index and detail, guides index and detail, portraits index and detail, contact, generic page, and not-found, and block components for accordions, boxed text, gallery, heading, heading with description, image banner, image-and-text banner, push guides, push portraits, push products, service list, spacer, text-and-image, and two-column text. Define the palette, type, spacing, radius, and shadow tokens from section 1 as CSS custom properties and reference them everywhere; do not hard-code hex values inside components. Implement smooth scrolling with a Lenis-style scroller and scroll reveals with GSAP and ScrollTrigger, or the stated free alternatives, but keep the timings identical either way. Route changes reset scroll, move focus to the view heading, and run the slide-fade transition. All content lives in local fictional data structures so the site works fully offline. Placeholder boxes carry a subtle diagonal pattern in blue 100 and grey 200 with a centred label in grey 500, the correct aspect ratio, and 20px or 10px radii matching their context.

## Verify

Check the finished build against this list before calling it done. The palette tokens match section 1 exactly, including #333347, #84B0E8, #E6EFFA, #F7F3EB, and #526F9C. Display type reaches 104px and caps correctly, body text is 16px rising to 18px at 1024px, and headings never use a bold weight. The three descriptor lines enter with delays of 600ms, 700ms, and 800ms, fading over 2000ms and rising over 1000ms with cubic-bezier(0.66, 0, 0.34, 1). Reveal elements transition over 1300ms with the same curve. Buttons and links respond over 300ms, overlays and the scrim over 800ms, accordions over 500ms, and the words list matches both variants in rows 11 and 12. Reduced-motion mode makes every animation effectively instant and disables smooth scrolling. At 390px width there is no horizontal overflow, the overlays are fully usable, and focus is trapped and returned correctly. Every image is a labelled placeholder, every name and address is fictional, example addresses never end a sentence, no currency symbol or code appears anywhere, and no video element exists in the page.
