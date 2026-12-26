---
title: Dotfield Studio
sourceUrl: https://accentra.it
siteType: Portfolio & Agency
author: tole
tags: digital-agency, lime-accent, fullscreen-menu, carousel, client-wall
---

# Dotfield Studio

## Role

You are a front-end developer building a one-page homepage for Dotfield, a fictional digital agency that has brought customers to its clients since 2012, with vertical know-how in online commerce and the performance work around it. The page is bold, sparse and typographic: white and black grounds, one acid-lime accent, large light-weight grotesque headlines with semibold words picked out, a lime highlighter sweep behind key words, looping muted video placeholders, a black services ticker band, an auto-advancing three-slide values carousel, a wall of client names scrolling vertically in columns, and a contact block that swaps to a form. A fixed header carries a small square logo block and a hamburger; the hamburger opens a full-screen menu whose background arrives as a curved wave, with oversized menu links, social links, and a bouncing dot motif. In live order the page is: fixed header and full-screen menu overlay; hero with video placeholder and the headline "we are a digital agency — we bring customers to our clients"; black services band listing eight services; an intro statement beginning "Since 2012…"; a three-slide carousel of working principles, each with a video placeholder; a quiet interlude reading "more" over a vertical line and "bla bla bla…"; a results statement "Size does not count, results do" beside three vertically scrolling columns of fictional client names and a "Our case histories" link; a contact split offering "Want to write to us?" and "Want to book a video call?", where choosing to write reveals a contact form; and a footer with contact details, legal links, a repeated sitemap and social links. That is the whole page. Add nothing beyond it: no pricing, no blog, no team grid, no testimonials, no newsletter, no chat widget, and no second page — every link is an in-page anchor or a .example address and goes nowhere.

## Goal

One self-contained page that feels like a confident agency poster: mostly white, interrupted by full-bleed black bands and the single lime accent, set in one geometric grotesque sans at light and regular weights with semibold emphasis, body copy around 22 px and display lines scaling up toward 60 px. Motion is theatrical but measured: a curved-wave menu opening, bouncing dots, a lime highlighter that sweeps in behind words, a services band that slides with scroll on desktop and marquees on mobile, a carousel advancing every three seconds, and client names endlessly stepping upward. Every timing in §8A comes from rendered capture, measured stylesheet values, or script literals; anything not recorded there rests settled. All photography and video are labelled placeholder panels. Load nothing external and play no audio; the video placeholders are silent, muted and looping in spirit only.

## Rules

- Use only the fictional brand, client names, copy and contact details in this prompt. No real brand, client, person, address or product name appears anywhere.
- Keep the palette to the five measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic geometric grotesque sans stack, with a generic monospace only where specified.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax or reveals.
- Respect reduced-motion preferences: show everything settled at once, stop the marquee, carousel autoplay and client columns, and open the menu instantly.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@dotfield.example and the form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted looping studio video, team at work".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The contact form is inert: fields and a send button only, no validation messages, success state or real submission is specified.
- Keep the eight services, the three carousel principles, and the client-name columns consistent wherever they repeat.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Acid lime #e0ff00: the accent — highlighter sweeps, the logo block, the dot motif, active states and small highlights on black.
- Black #000000: primary text on white, the services band and menu grounds, footer ground, and the hamburger bars.
- White #ffffff: page ground, text on black, and form fields.
- Warm dark grey #3c3c3b: secondary text and quiet rules on white.
- Pale grey #ededed: placeholder panel fills and hairline dividers.

No other colour appears: no link blue, no success green, no gradient except the two-stop hard-stop gradient that makes the lime highlighter sweep (transparent to lime, using only the values above). Hover states are expressed by movement, underlines and the lime accent, not by new colours.

Typography by character: a geometric grotesque sans with open apertures and even stroke, used light (300) for large statements, regular (400) for body, medium (500) for emphasised highlighted words, and semibold (600) for picked-out words inside headlines. Body copy is about 22 px; secondary copy steps down through about 20, 18 and 15 px; sub-headlines sit around 25 px; the main headline starts around 35 px and display statements scale toward 50–60 px on wide screens. Line height is tight on display lines and comfortable on body copy. A generic monospace appears only if a small technical label is needed; it is not a brand voice here. Hierarchy comes from size, weight contrast within a line, and black-versus-white ground changes — never from colour variety.

Layout character: full-bleed sections, generous side padding (about 75 px on desktop), square corners almost everywhere — the logo block, bands, buttons and placeholder panels are sharp rectangles, with circles reserved for the dot motif, carousel indicators and the small bouncing point. The header is fixed and transparent over the hero, tightening when the page scrolls. Favour poster-like emptiness: one statement per screen area, lots of white around it.

## Fixed header

The header is fixed across the top, full width, with about 75 px padding on desktop, above everything else. On the left sits the logo: a 75 × 75 px square block — a lime square paired with a black square carrying the wordmark "dotfield" in small white lowercase with a lime dot. On the right, a hamburger of three black bars, each 6 px tall, stacked in a 32 × 26 px box. Once the page scrolls even slightly, the header takes a sticky state with reduced padding; that change animates (timing in §8A). The header itself has no visible background bar, no navigation links, and no call-to-action button — the hamburger is the only control besides the logo, which links to the top of the page.

## Full-screen menu overlay

Pressing the hamburger opens a full-screen black menu. The background does not simply fade: a curved wave shape sweeps down and flattens, like a curtain with a bulging lower edge settling into a rectangle (timing in §8A), and page scrolling locks while the menu is open. The hamburger is replaced by a close control whose bars rotate into a white cross. Inside, the layout is two areas: a main column of oversized menu links — "The agency", "What we do", "Success stories", "Marine division", "Contacts" — in large light white type, and a social column with "Facebook", "Instagram" and "LinkedIn" in smaller type. A lime dot drops in with a bounce beside the logo area. Menu links and social links arrive staggered from the right with a slight overshoot (timing in §8A). Hovering a menu link shifts it right and draws an underline beneath it; hovering a social link scales it slightly and drops a small lime point above it with a bounce (timings in §8A). Pressing the close control reverses the wave, restores the hamburger, and unlocks scrolling. All menu and social links are inert .example or in-page anchors.

## Hero

The hero fills the first screen. Behind or above the headline sits a full-bleed muted looping video, represented by a labelled placeholder panel: "Placeholder: muted looping agency showreel video". Overlaid or directly beneath it, the headline reads in large light lowercase grotesque with semibold words picked out: "we are a digital agency" on one line, then "we bring **customers** to our **clients**", with the emphasised words heavier and the word "customers" carrying the lime highlighter sweep once it activates. The composition is left-aligned with wide side padding and a great deal of empty space; there is no sub-headline paragraph, no button pair, and no scroll indicator beyond the page continuing. The hero text rests fully visible; no entrance timing for the headline itself was recorded, so it must simply be present.

## Black services band

Directly under the hero, a black band about 75 px tall carries one long line of services in white light type, with alternating words semibold: "e-commerce · marketing strategy · branding · apps · system integration · data analysis · crm · webapps", repeated so the line overflows the band on both sides. On desktop the line is scroll-driven: as the visitor scrolls, the line slides horizontally across the band, pausing while hovered (behaviour in §8A; it is scrubbed to scroll, so no fixed duration exists). On mobile the desktop band is replaced by a mobile band whose line marquees continuously in a loop (timing in §8A). The band has square corners, no heading, and no links; it is a typographic ticker, not navigation.

## Intro statement

A white section with one large light statement, left-aligned with wide padding: "Since **2012** we help brands obtain tangible, clear and analytical results on the web." followed by a second line: "We create tailored sites, campaigns and strategies with a single goal: your **performance**." The word "performance" carries the lime highlighter sweep, activating shortly after the first highlight in the hero (timing in §8A). Nothing else is in this section — no image, no statistics row, no button. The emptiness is the design.

## Principles carousel

A full-height white section containing a three-slide carousel. Each slide pairs a muted looping video placeholder on one half with text on the other: a headline around 25 px or larger and one short paragraph around 22 px. The three fictionalised principles, in order:

1. "We are number driven" — "We work with numbers all day. With us you will always have a clear, all-round analysis of performance." Placeholder: "Placeholder: muted looping video, dashboards and charts on screens".
2. "We are fluff free" — "We build what you need. Without going around in circles, we will clearly tell who you are and what you have to offer." Placeholder: "Placeholder: muted looping video, plain-spoken workshop at a table".
3. "Why the dot" — "We think of every need, from the marketing side to the technological side. We are always ready to implement any system on your site." Placeholder: "Placeholder: muted looping video, developer wiring a storefront".

The carousel auto-advances every three seconds and also offers previous/next controls and dot indicators; pressing a dot jumps to that slide. Slides move horizontally with the measured transform timing in §8A. There are exactly three slides, no captions beyond the headline and paragraph, and no links inside slides. On narrow screens each slide stacks: video placeholder above, text below.

## Interlude — more, bla bla bla

A quiet white interlude: the word "more" in small type, a short vertical line about 50 px tall growing beneath it, and the phrase "bla bla bla…" fading in — a self-aware joke about agency talk. The line grows and the phrase fades with the measured timings in §8A, triggered as the section approaches. A matching second line-and-text pair exists lower on the page with the same treatment. Nothing else occupies this section; keep it sparse and centred or left-aligned with the page padding, matching the surrounding rhythm.

## Results statement and client wall

A white section headed by a large light statement with semibold emphasis: "Size does not count, **results** do". Beside or beneath it, three vertical columns of fictional client names scroll endlessly upward, each column a framed strip one name tall (about 50 px per name) stepping through its list and looping. Use invented names only, for example: "Harbour Yachts", "Betty Concept Store", "Blue Sails", "Northgate Motors Service", "Clarissa Beauty", "Energrid", "Formy Living", "Ida Ceramics", "Saint Paul Institute", "Funky Kitchen", "Medispa", "Chef Mario", "Frankie Garage", "I Am Studio", "Iceberg Clothing", "Pit Phones", "Prestige Lazio", "Rizzardi Boats", "Pronto Parcels", "Fausto Shoes", "Scataglini Fabrics", "Ydeo", "Paul Tailor", "Italia Camp", "Federica Jewels", "Metal Works", "Paola Boots", "Bio Living", "Timone Yachts". The same list repeats across the three columns so the wall reads as a dense roster; names are plain text in regular grotesque, no logos, no links, no hover state recorded. The stepping behaviour and its timing are in §8A. Under the wall, a single prominent link reads "Our case histories", inert, pointing to a .example address. Hovering the animated container around this area scales it very slightly and drops a lime circle in with a bounce (timing in §8A) — a playful dot motif echoing the menu.

## Contact split and form

A contact section offering two large choices side by side on desktop, stacked on mobile: "Want to **write** to us?" and "Want to book a **video call**?" Choosing the video-call option is an inert .example link. Choosing to write slides the choice row out to the left while fading it, then fades in a contact form in its place and grows the section height to fit (timings in §8A). The form is headed "Contact us" and contains labelled fields in order: Name, Email, Phone, Notes, a privacy line with a consent checkbox labelled "I consent to the processing of my personal data" beside a "privacy policy" .example link, and a Send button. Fields are plain white rectangles with hairline grey borders and square or near-square corners; labels sit above fields in regular type. The form is inert and posts to a .example address; no validation, error or success state is specified. There is no map, no office photograph, and no opening-hours block in this section.

## Footer

The footer closes the page on a black or white ground consistent with the section above it, containing: the wordmark "dotfield"; contact lines "tel: +39 06000 000000" and "email: hello@dotfield.example"; a fictional address line "Via Example 9, 00100 Rome"; legal links "Privacy Policy", "Cookie Policy", "Terms and Conditions", "Preferences" and "Data requests", all .example; a company registration line "VAT 00000000000"; a sitemap column repeating "home / the agency / what we do / case histories / work with us / contacts"; and social links "Facebook / Instagram / LinkedIn". A square back-to-top control returns smoothly to the top when pressed; its scroll duration was not recorded as a fixed value, so use the browser's smooth scrolling and claim no timing. The footer repeats once only in this build, however the live page assembles it.

## §8A Motion Table

Motion is specified exactly where it was measured. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 loaded the full page (about 4477 px tall on desktop, 4823 px on mobile) and recorded 39 genuine started animations on desktop and 30 on mobile after excluding one consent-banner fade in each viewport, which is not replicated. The dominant rendered families were the carousel slide transform (600 ms ease-in-out), the lime highlighter background sweep (1000 ms ease-out), the sticky-header padding transition (1000 ms ease), and on mobile the services marquee (32000 ms linear, infinite). Script literals supply the menu wave, stagger, bounce, carousel interval and client-column stepping; measured stylesheet values supply the hamburger bars. Rows state only what those sources support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Lime highlighter sweeps behind word | Timed after load | Highlighted word in hero | 1000 ms | 2000 ms after load | ease-out | Rendered capture both viewports; stylesheet background-position transition; script timer |
| 2 | Second lime highlighter sweeps | Timed after load | Highlighted word in intro statement | 1000 ms | 3000 ms after load | ease-out | Rendered capture both viewports; stylesheet transition; script timer |
| 3 | Header tightens to sticky state | First scroll | Fixed header padding and width | 1000 ms | 0 ms | ease | Rendered capture both viewports; stylesheet transition |
| 4 | Carousel slide moves horizontally | Autoplay every 3000 ms, dots, prev/next | Incoming and outgoing slides | 600 ms | 0 ms | ease-in-out | Rendered capture, dominant family both viewports; script interval 3000 ms |
| 5 | Services line marquees | Continuous on mobile | Mobile black band line, translating from -50% to 0 | 32000 ms | 0 ms | linear, infinite | Rendered capture on mobile; stylesheet keyframes |
| 6 | Services line slides with scroll | Scrolling on desktop; pauses on hover | Desktop black band line, to -350% horizontal | not recorded (scroll-scrubbed, scrub value 12) | 0 ms | linear | Script literals |
| 7 | Menu wave background sweeps and flattens | Pressing hamburger; reverses on close | Full-screen menu curved shape, two phases | 600 ms then 300 ms | 0 ms | ease-in then ease-out (power2 family) | Script literals |
| 8 | Menu and social links stagger in | Menu opening | Menu links, then social links, from 100 px right and transparent | 500 ms each | 200 ms stagger between items; groups start about 1000 ms after press | back ease-out (overshoot) | Script literals |
| 9 | Lime dot drops in | Menu opening | Dot beside logo, from 50 px left and transparent | 1000 ms | starts about 700 ms after press, offset 200 ms in its timeline | bounce ease-out | Script literals |
| 10 | Hamburger bars become cross | Menu opening | Three bars rotate/translate, middle fades | 350 ms | cross state about 1000 ms after press | ease | Measured stylesheet transition; script timers |
| 11 | Menu link hover shift and underline | Hover | Menu link moves 20 px right; underline grows to full width plus 20 px | 500 ms shift; underline 500 ms lead with 1000 ms duration value | 0 ms | not recorded | Script literals |
| 12 | Menu link hover release | Hover ends | Link returns; underline shrinks to zero | 500 ms shift back; underline as row 11 | 0 ms | not recorded | Script literals |
| 13 | Social link point drops | Hover | Social link scales to 1.1; lime point falls 50 px and fades in | 500 ms | 0 ms | bounce ease-out for the point | Script literals |
| 14 | Client-area container hover | Hover | Container scales to 1.1; lime circle falls 100 px and fades in | 500 ms | 0 ms | bounce ease-out for the circle | Script literals |
| 15 | Vertical line grows | Section approaching, after 1800 ms timer | Interlude line, height 0 to 50 px | 1200 ms | 1800 ms timer | linear | Script literals with scroll trigger |
| 16 | Interlude phrase fades in | Section approaching, after 3200 ms timer | "bla bla bla…" text opacity 0 to 1 | 1200 ms | 3200 ms timer | linear | Script literals with scroll trigger |
| 17 | Client names step upward | Continuous | Each of three columns, one 50 px name per step, looping; total cycle value 110 s divided by names per column (about 3667 ms per step at 30 names) | about 3667 ms per step | 0 ms | linear | Script literals |
| 18 | Contact choices slide out | Pressing "Want to write to us?" | Choice row moves 1000 px left and fades | 600 ms | form appears after 1200 ms | linear | Script literals |
| 19 | Contact form fades in | After choices leave | Form opacity 0 to 1 | not recorded | 1200 ms after press | linear | Script literals; no duration value recorded |
| 20 | Back-to-top smooth scroll | Pressing square control | Page scrolls to top | not recorded | 0 ms | not recorded | Script literal smooth scroll only |
| 21 | Hero headline entrance | Page load | Hero headline | not recorded | not recorded | not recorded | No timing measured; headline rests visible |
| 22 | Video placeholder playback | Continuous | Hero and carousel video panels | not recorded | not recorded | not recorded | Muted looping placeholders; no timing specified |

No other motion exists in this specification. There is no parallax beyond the scroll-scrubbed services line, no counting-up statistics, no page-transition effect, and no scroll-jacking. Anything not listed rests in its final state, and under reduced-motion preferences every row above must settle at once, with autoplay, marquee and client columns stopped.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 (about 4477 px tall) and mobile 390 × 844 (about 4823 px tall) — with measured stylesheet steps at about 1920, 1440, 1024, 768 and 575 px, plus framework steps at 576, 768, 992, 1200 and 1400 px. Intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: header padding about 75 px, logo block 75 × 75 px, hero and statements left-aligned with wide padding, the desktop services band scroll-slides, carousel slides split half video and half text, the contact choices sit side by side, and the client wall shows three columns. At narrow widths: padding tightens, display type steps down, the desktop services band is replaced by the mobile marquee band (75 px tall, line overflowing and looping), carousel slides stack video above text, the contact choices stack with a mobile-specific write option, the form reveal uses the same slide-out treatment, and the menu remains full-screen with the same wave, stagger and bounce. The hamburger, logo block and dot motif remain at every width. The build may choose its own breakpoint values within the measured steps as long as no width breaks, overlaps or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No pricing, packages, quote calculator or checkout anywhere.
- No blog, news list, team grid, testimonial slider or logo-image wall; client names are plain scrolling text.
- No newsletter signup, search box, account area or login.
- No consent or cookie banner of any kind, and no popup, toast, chat widget or award badge.
- No embedded real video, audio, map or social feed; every moving image is a labelled placeholder panel.
- No colour beyond the five measured values; no gradients except the hard-stop highlighter sweep.
- No second page: agency, services, stories, marine and contacts links are inert anchors or .example addresses.
- No form validation, success message or real submission; the contact form is fields and a button only.
- No real brand, client, person, address, phone or registration details anywhere; every name and address is the fictional one given here and ends in .example where it is an address.

## Build

Build one self-contained page with embedded styles and minimal script only for the menu wave and stagger, highlight timers, services band behaviour, carousel autoplay and controls, interlude line and fade, client columns, contact form reveal, sticky header state and back-to-top. With scripting disabled, the header, hero, services line, intro, all three carousel slides stacked readably, interlude, client names as a static list, contact choices with the form reachable, and footer must still read correctly. Load no external fonts, images, scripts or stylesheets. Use a generic geometric grotesque sans stack. Use only the five measured hex values; never write any other colour as hex. Render every video as a labelled placeholder panel. Keep all copy, service order, slide order, client names and addresses exactly as written. Honour reduced-motion preferences by settling everything immediately and stopping all loops.

## Verify

Check the finished page against this list before calling it done:

- The page opens on the fixed header over the hero video placeholder and the "we bring customers to our clients" headline, with no banner, badge or popup.
- The hamburger opens the full-screen black menu with the curved wave, staggered oversized links, social column and bouncing lime dot; the close cross reverses it and scrolling locks while open.
- The black services band lists the eight services in order, scroll-sliding on desktop and marqueeing on mobile.
- The intro statement and hero highlight sweep lime behind the key words at the §8A delays and 1000 ms ease-out timing.
- The carousel shows the three principles in order, auto-advancing every 3000 ms with 600 ms ease-in-out slide moves, and dots plus prev/next work.
- The interlude line grows to 50 px and "bla bla bla…" fades in at the §8A timings.
- The client wall steps fictional names upward in three looping columns under "Size does not count, results do", with the case-histories link beneath.
- "Want to write to us?" slides the choices out in 600 ms linear and fades the inert form in after 1200 ms, with Name, Email, Phone, Notes, consent checkbox and Send in order.
- The footer carries the fictional contact lines, legal .example links, sitemap and social links, and back-to-top smooth-scrolls.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling, overlap or clipped text, and reduced motion settles everything with loops stopped.
- No external request, embedded media, consent banner or real name exists anywhere, and every address ends in .example.
