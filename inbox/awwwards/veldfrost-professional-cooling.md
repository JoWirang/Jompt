---
title: Veldfrost — Professional Cooling, Quietly Precise
sourceUrl: https://experience.fusio.hr/
siteType: Product Landing
author: tole
tags: refrigeration, product, dark, scroll, catalogue
---
# Veldfrost — Professional Cooling, Quietly Precise

## Role
You are a senior front-end builder recreating a single-page, dark, scroll-driven product presentation for a fictional maker of professional refrigeration cabinets and cooling tables. Build a polished static page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for smooth in-page navigation, the cabinets/tables switch, the three range cards, scroll-triggered line reveals, a velocity-aware headline strip, and a catalogue request form that validates locally and never sends anything. Do not use a framework, a build step, external fonts, external images, analytics, or a backend. Every brand, person, place, address, number, and claim in this specification is fictional.

## Goal
Present Veldfrost as calm, exacting equipment for demanding professional kitchens. Within the first screen a visitor should grasp three things: this is refrigeration for professionals, the range covers cabinets and tables, and there is one clear next step — order or request the catalogue. The mood is near-black, spacious, and confident: very large extra-light display type, small uppercase tracked labels, white copy at reduced opacity, one hot red accent used sparingly, tall product imagery, and long quiet stretches of scroll (the reference page is roughly nine to ten thousand pixels tall on desktop) punctuated by feature chapters. Nothing should feel like a generic appliance shop; there are no prices, no cart, and no product grid with buy buttons.

## Rules
- Build one page only. Navigation scrolls to in-page sections; every other link points to a fictional `https://veldfrost.example/` path, and the only email shown is `hello@veldfrost.example`.
- Use labelled placeholder boxes for every product photograph, logo, icon, portrait, and background image, for example “Placeholder: stainless cooling cabinet, three-quarter view”. Never hot-link media and never leave an empty image frame.
- Do not add a cookie banner, consent dialog, chat widget, newsletter pop-up, countdown, fake notification, loading percentage screen, or social-proof toast.
- Keep the fictional brand name Veldfrost throughout. Do not introduce real companies, real refrigerant trade names, real certification bodies, or real people. Generic technical words such as stainless steel, insulation thickness, and airflow are fine.
- Motion must match the measured timings in §8A. Where a timing is marked “not recorded”, do not invent a duration; either omit that motion or make the state change immediate.
- Respect `prefers-reduced-motion`: stop the travelling line, the headline strip, and the split-line rises, and make fades immediate.
- Below the wide-screen threshold described in Responsive, show the larger-screen notice instead of squeezing the full presentation. This is deliberate behaviour, not a bug.
- Keep focus visible, make the cabinets/tables switch and range cards operable by keyboard, and give the form real labels, not placeholder-only labels.

# Replica Specification

## §1 Palette and type
Use only these measured colours, plus a pale grey and a deep green described in words where a neutral or a tick mark is unavoidable:
- Near-black ground: `#0b0b0b` — page background, darker cards, and the notice panel.
- Charcoal panel: `#171717` — raised panels and card separation on the near-black ground.
- Mid grey: `#474747` — secondary surfaces, hairlines that need more presence, and disabled-looking detail.
- Hot red accent: `#fe3629` — the single accent: small markers, the active switch state, ticks of emphasis, and the primary call to action. Use it sparingly; the page must never read as red.
- White: `#ffffff` — headings and primary copy, often at reduced opacity for body text.
- Off-white: `#fafafa` — the lightest text and the travelling line in the scroll indicator.

Body copy is white at roughly seventy percent opacity; labels and faded text drop to thirty to forty percent. Hairline borders are white at about ten percent opacity. Check marks sit in deep green discs described in words, at about seventy percent strength, so the checklist reads as quiet confirmation rather than decoration. Do not add gradients except a soft dark fade at the foot of tall imagery so captions stay legible, and do not introduce blue, purple, or pastel tints anywhere.

Typography is by character, not by named family. Display type is a clean geometric-humanist sans in an extra-light weight at enormous sizes: the giant headline treatment measures about thirteen rem (roughly two hundred and eight pixels) on wide screens and steps down to about sixty pixels in the narrow treatment. Headings use a medium weight of the same family; body copy uses the regular weight at about sixteen pixels with a twenty-four-pixel line height, rising to about eighteen pixels for lead paragraphs. Eyebrows and navigation labels are uppercase, medium weight, about fourteen pixels, with letter spacing near a tenth of an em; smaller labels are about twelve pixels with the same tracking. Buttons use the uppercase label treatment. Numbers in the range cards and statistics can use the extra-light display weight at large sizes. Line height is tight on display lines, generous on body copy, and headings should never be bold — weight contrast comes from size and lightness, not thickness.

Layout rhythm: a centred container with generous side padding, sections separated by large vertical space rather than rules, cards with a large corner radius of about twenty-four pixels and about forty pixels of internal padding, pills and the scroll indicator fully rounded. Product imagery is tall and centred, with copy blocks offset left or right so the scroll alternates. A fixed right-hand side rail carries small section markers on wide screens.

## §2 Header
A fixed header sits over the near-black ground with three zones. Left: a placeholder logo box labelled “Placeholder: Veldfrost wordmark” at about twenty-four pixels tall. Centre: uppercase text buttons “Introduction”, “Features”, and “Options”, widely spaced, scrolling smoothly to their sections. Right: a two-letter language label “EN” as a quiet text button, and a pill button “Order yours” in the hot red accent with white uppercase text, linking to the catalogue section. The header fades in on load with the fade treatment in §8A (1000 ms, after a 500 ms delay) and its centre navigation cross-fades opacity over 500 ms when its state changes. The logo scales slightly, to about one hundred and twenty-five percent, with a 500 ms transform transition in its scrolled state. On the narrow treatment the centre links are replaced by the larger-screen notice described in Responsive, so no hamburger menu is needed; do not invent one.

A fixed side rail on the right edge, vertically centred, shows small markers for the page sections. It fades opacity over 300 ms when it appears or recedes. Markers are decorative aids to orientation; each must still be a real button with an accessible name such as “Go to Features”, and the active marker uses the red accent.

## §3 Hero
The hero fills the first viewport on the near-black ground. A tall placeholder panel labelled “Placeholder: flagship cooling cabinet on dark ground” stands centre-right, lit as if in a dark studio, with a soft dark fade at its foot. Left of it, a small uppercase eyebrow reads “Veldfrost cooling units”, followed by the giant extra-light headline across two or three lines: “Refrigeration designed for professionals”. Beneath, one lead sentence: “Discover the latest Veldfrost cooling tables and cabinets.” A quiet text button with a downward arrow reads “Explore features” and scrolls to the introduction. At the bottom edge, a thin vertical scroll indicator: a short rounded track containing a white line segment that travels downward and fades, looping on the 2000 ms cycle in §8A. The hero container itself cross-fades opacity over 500 ms as the opening sequence settles. Headline lines rise into place with the split-line treatment in §8A; if reduced motion is preferred they are simply present.

Do not add hero statistics, star ratings, logos of clients, or a price. The hero is type, one product, one action, and the travelling line.

## §4 Introduction
Section label, uppercase and faded: “Introduction”. A large medium-weight heading: “Perfect for demanding environments, Veldfrost Master ensures reliability and simplicity in every detail.” A lead paragraph follows: “Veldfrost Master brings innovation to professional cooling, with a focus on ease of use, efficiency, and hygiene, built for seamless operation.” Beside or below the copy sits a wide placeholder panel labelled “Placeholder: kitchen pass with cooling tables in use”. A text button “Explore features” scrolls onward. Copy reveals line by line on scroll using the split-line treatment; the panel's own entrance timing is not recorded, so render it statically rather than inventing a parallax or zoom.

## §5 Feature chapters
Three chapters, each with the same anatomy: a small uppercase eyebrow “Key features”, a large heading, one paragraph, and — for the first and third — a short checklist of three or four items with deep-green tick discs. Alternate the alignment of copy and imagery between chapters, with a tall placeholder product panel in each.

Chapter one, heading “Smart connectivity and features”: “Equipped with advanced features, the Master line ensures seamless control and smart operation for your professional needs.” Checklist: “Self diagnostics”, “Programmable touch screen”, “Wi-Fi connectivity”. Placeholder: “Placeholder: touch-screen control panel close-up”.

Chapter two, heading “Premium build quality”: “Crafted for durability and hygiene, the Veldfrost Master line features advanced insulation with replaceable seals, premium stainless steel, and rounded edges for easy cleaning and long-lasting performance.” No checklist in this chapter; let the paragraph and a placeholder labelled “Placeholder: rounded stainless door edge detail” carry it.

Chapter three, heading “Advanced energy-efficient cooling”: “Engineered for sustainability, Veldfrost cooling systems feature energy-efficient technology, automatic defrost, and precise airflow control for optimal performance and reduced energy consumption.” Checklist: “Environmentally friendly refrigerant”, “Reduced energy consumption”, “Automatic defrost”, “Airflow control”. Placeholder: “Placeholder: airflow diagram over cabinet interior”.

Checklist items are plain rows with a tick disc and white text; they are not links or accordions. Their entrance timing is not recorded — render them with their chapter, statically.

## §6 Headline strip
Between the feature chapters and the options section, place a full-width strip repeating the phrase “Refrigeration designed for professionals” in large extra-light type, separated by generous space, travelling horizontally in a seamless loop. The strip is velocity-aware: its speed responds to page scroll through a spring, measured in §8A, and it contains four copies of the phrase so the loop never shows a gap. The strip is decorative repetition of the hero headline, so hide the duplicated copies from assistive technology and provide the phrase once in visually hidden text. Under reduced motion, show a single static centred line instead. Do not put links, logos, or calls to action in the strip.

## §7 Options and ranges
Section label: “Options”. Heading: “Versatile sizes and configurations”. Paragraph: “Whether you need cooling cabinets, tables, or specialised units, the Veldfrost series adapts to meet your professional demands with precision and flexibility.” A second label reads “Our series”, with the heading “Veldfrost product series”.

A two-option switch, “Cabinets” and “Tables”, sits above three range cards. Switching changes the card imagery labels and the category word on each card; the outgoing card content fades out over 300 ms and the incoming content rises and fades in over 800 ms, travelling about fifty-five pixels upward, per §8A. The switch must be two real buttons with pressed states, or a tab pattern with arrow-key support.

The three ranges, in order, each on a charcoal or near-black card with about forty pixels of padding and a twenty-four-pixel radius, a placeholder product panel at the top, the range name in large type with the word “Series” beneath it, the category word (“Cabinets” or “Tables”), a short paragraph, an uppercase “Features” label, a one-line summary, and a checklist with tick discs:

1. “Essential Series” — “Reliable cooling solutions built for everyday performance. Crafted with durable materials and straightforward controls.” Summary line: “Stainless steel, 60 mm insulation, easy maintenance, automatic defrost.”
2. “Connected Series”, carrying a small red tag reading “Most popular” — “Designed for maximum freshness, the Connected Series features user-friendly smart functions that adapt seamlessly to daily demands, ensuring food stays as fresh as possible.” Summary line: “Stainless steel, 75 mm insulation, easy maintenance, automatic defrost.”
3. “Master Series” — “Combining advanced cooling technology with intuitive design, these units support high hygiene standards and efficient operation in highly professional kitchens.” Summary line: “Premium stainless steel, 75 mm insulation, easy maintenance, automatic defrost.”

Each card's checklist contains the same fifteen generic items, in this order: “Left/right door opening”, “Optional wheels”, “Standard gastronorm sizing”, “Low-impact refrigerant”, “Reduced energy consumption”, “Self diagnostics”, “Precisely guided airflow”, “Glass door and dual temperature variants”, “Touch screen”, “Optional lock”, “Smart connectivity and hygiene-log ready, Wi-Fi”, “Rounded edges”, “Completely flat sealed front for easy cleaning”, “Programmable air exchange cycles”, and one closing item, “Replaceable door seals”. Keep the checklist as a single column of quiet rows; do not collapse it behind a “show more” control, and do not add prices, dimensions tables, or buy buttons to the cards.

## §8 Distribution
A quieter section on the near-black ground. Eyebrow: “Distribution partners”. Heading: “Where to buy?” A red pill button reads “Become a distributor” and links to `https://veldfrost.example/distributors`. Beneath, three region rows separated by hairlines, each a large extra-light word: “North”, “Central”, and “Rest of the continent”. These rows are plain text, not links to real places, and carry no addresses, maps, or partner logos. Their hover behaviour is not recorded; keep them static.

## §9 Catalogue request and footer
Eyebrow: “Specs and prices”. Heading: “Request product catalogue”. A line of copy: “Or talk to us directly”, followed by the fictional email `hello@veldfrost.example` and a fictional phone number written as `+000 00 000 0000`, both as plain links to the example domain or a tel link with that fictional number. Supporting copy: “Send us your info and we will send you a digital version of our product catalogue.”

The form has four fields with visible labels: “Name and surname”, “Company”, “Email”, and “Phone number”. Fields are transparent on the near-black ground with a hairline bottom border and white text; focus moves the border to the red accent with no invented timing beyond the general 150 ms colour transition in §8A. Two checkboxes follow, with exact fictional wording: “I agree to receive promotional emails from Veldfrost” and “I agree to the privacy policy”. A red pill submit button reads “Request catalogue”. Submitting validates locally: name, company, and a well-formed email are required, the privacy checkbox must be ticked, and errors are announced beside their fields. On success, replace the form with a short thank-you line; nothing is transmitted anywhere.

Footer: a hairline top border, the placeholder wordmark, “© Veldfrost 2026. All rights reserved”, and two quiet text buttons, “Privacy policy” and “Cookie policy”, linking to example-domain paths. No social icons, no newsletter field, no address block.

## §8A Motion Table
Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as not recorded and must not be given an invented duration. Loader, spinner, and consent artifacts from the reference are excluded from this table and from the design.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Header navigation, on load | Fade in after a 500 ms delay | 1000 ms | linear at effect level | Rendered |
| Hero container, opening settle | Opacity cross-fade | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| Centre navigation state change | Opacity cross-fade | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| Logo, scrolled state | Scale to about 125 percent | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| Right side rail, appear/recede | Opacity fade | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| Scroll indicator line, ambient | Travels down its track, fading in then out, looping indefinitely | 2000 ms | linear | Rendered |
| Range card content, switching out | Opacity fade out, held at end state | 300 ms | linear at effect level | Rendered |
| Range card content, switching in | Rise about 55 px while fading in | 800 ms | not recorded | Measured stylesheet |
| Headline and chapter lines, on scroll into view | Split lines rise from 100 percent below, fading in, staggered by 100 ms per line, triggered when the block top reaches about 80 percent of viewport height | 1200 ms | power4.out character (strong ease-out) | Script literal |
| Headline strip, ambient | Horizontal travel, four copies, speed coupled to scroll velocity through a spring of stiffness 400 and damping 50 | continuous | spring, not a fixed easing | Script literal |
| General interactive colour changes | Colour and background-colour transition | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Secondary transitions | Opacity or transform change | 200 ms / 300 ms / 500 ms / 900 ms / 1000 ms variants exist | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Pulsing marker, if used | Opacity dip to one half at midpoint, looping | 2000 ms | cubic-bezier(0.4, 0, 0.6, 1) | Measured stylesheet |
| Product imagery entrance | Any zoom, parallax, or reveal | not recorded | not recorded | Not observed; render statically |
| Checklist item entrance | Any stagger or tick draw | not recorded | not recorded | Not observed; render statically |
| Region row hover | Any colour or slide change | not recorded | not recorded | Not observed; keep static |
| Form success change | Any fade or slide | not recorded | not recorded | Not observed; swap immediately |
| Page-to-page transition | Any overlay or wipe | not recorded | not recorded | Single page; do not add |

The travelling scroll-indicator line is an orientation cue, not a loading indicator, and must be labelled as decoration in code comments so nobody rebuilds it as a spinner. No percentage counter or loading screen is part of this design.

## Responsive
One rendered viewport anchors this specification: a wide desktop around 1440×900, where the full presentation runs. Measured stylesheet breakpoints cluster at about 767 pixels, about 1023 pixels, and — decisively — about 1350 pixels: at or below roughly 1350 pixels wide, the reference replaces the whole presentation with a larger-screen notice. A narrow phone rendering could not be completed, so treat the notice behaviour as measured from the stylesheet, not as separately verified on a handset, and do not claim a verified mobile layout for the full page.

Wide screens above about 1350 pixels: fixed header with centre navigation, side rail visible, giant headline at full size, alternating chapter layout, three range cards in a row, distribution regions as wide rows, catalogue form in two columns where space allows. Nothing may scroll horizontally at 1440 pixels wide; test the headline strip and the range cards especially.

At or below about 1350 pixels: show only the notice panel on the near-black ground — placeholder wordmark at the top, the headline “Refrigeration designed for professionals” at the reduced sixty-pixel display size, the line “Open this site on a larger screen for the full presentation.”, a faint placeholder background panel at low opacity, and one quiet button, “Visit our corporate website”, linking to `https://veldfrost.example/`. The notice fills the viewport, centres its content, and scrolls internally only if the viewport is very short. Do not squeeze the chapters, cards, or form into this width, and do not add a hamburger menu to compensate.

## What does not exist
There is no price list, no cart, no checkout, no product detail page, no dimensions or specification table, no comparison tool, no client logo wall, no testimonial, no star rating, no blog or news grid, no search box, no account or login, no language menu beyond the single quiet label, no dark/light mode toggle, no chat widget, no cookie or consent banner in the replica, no loading percentage screen, and no real photograph or real contact detail. There is also no cursor follower, magnetic button, or page-transition overlay. Do not invent any of these to fill space; the page's character comes from scale, darkness, the red accent, the travelling line, and the velocity-aware strip.

## Build
Create a single HTML file with embedded CSS in the head and a small script at the end of the body, or three plain files if the host prefers; either way there is no build step. Structure: notice panel, header, side rail, main with hero, introduction, three feature chapters, headline strip, options with switch and range cards, distribution, catalogue form, then footer. Use CSS custom properties for the six palette colours. Draw tick discs, arrows, and the scroll-indicator track with inline SVG or CSS shapes; keep decoration `aria-hidden`. The headline strip duplicates its phrase to four copies for a seamless loop and couples its speed to scroll velocity with a spring of stiffness 400 and damping 50, falling back to a slow constant travel if that coupling is unavailable. JavaScript responsibilities, in order: smooth scrolling for header, side-rail, and explore controls; split-line reveals at 1200 ms with 100 ms stagger when a block reaches about eighty percent of the viewport; the cabinets/tables switch with its 300 ms out and 800 ms in treatments; active side-rail marker tracking; local form validation and the thank-you swap. All links use `https://veldfrost.example/` paths; the only email shown is `hello@veldfrost.example`.

## Verify
Before calling the page done, check each item and fix failures rather than describing them away:
- At about 1440 pixels wide the hero, introduction, three chapters, strip, range cards, distribution rows, form, and footer match the sections above, with no horizontal scrolling.
- At or below about 1350 pixels wide only the larger-screen notice shows, centred, with its single corporate-website button, and none of the full presentation leaks through.
- The scroll-indicator line loops at 2000 ms, the header fades in at 1000 ms after its 500 ms delay, navigation and hero cross-fades take 500 ms, and the side rail fades at 300 ms.
- Switching between Cabinets and Tables fades card content out at 300 ms and rises the new content in at 800 ms, works by keyboard, and updates every category word and placeholder label.
- Split lines rise at 1200 ms with 100 ms stagger on scroll; the headline strip travels seamlessly with four copies and responds to scroll velocity; both stop under reduced motion.
- Nothing marked “not recorded” has been given an invented animation, and there is no loading screen, spinner, or consent banner anywhere.
- The form validates name, company, email, and the privacy checkbox locally, announces errors beside fields, and transmits nothing.
- Every image-like element is a labelled placeholder box; there are no external requests, no real brand names, no real people or places, and no links outside the fictional example domain.
- Colour use stays within the six measured palette values plus the pale grey and deep green described in words, and the red accent stays sparing.
- Headings form a sensible outline, interactive elements have accessible names and visible focus, and the page remains readable with JavaScript disabled except for the switch, reveals, strip motion, and form validation.
