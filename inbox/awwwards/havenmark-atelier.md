---
title: Havenmark
sourceUrl: https://provider.studio/
siteType: Agency
author: tole
tags: hospitality-branding, scent-design, typographic-hero, hotel-portfolio, profile-page
---

# Havenmark

## Role

You are a front-end developer building the website of Havenmark, a hospitality branding atelier that shapes how boutique hotels look, smell, and are remembered. The site has two views. The homepage is one long, very spacious page on a pale cream ground, and it is led by type rather than by imagery. At the top, two small groups of navigation sit at the far left and far right edges, a giant heavy wordmark reading HAVENMARK fills the full width of the page beneath them, a centred serif tagline sits below the wordmark with a short phrase picked out in italic serif, and a small cube-and-house mark sits centred below the tagline. Under the hero come two large side-by-side service panels, visual branding on the left and scent branding on the right, each with a large labelled placeholder field, a roman-numeral heading, a short two-sentence statement, and a plain list of five offerings. Below those sit a centred statement about who the atelier works with, a centred invitation to get in touch, and a four-item benefits list numbered with roman numerals, each item paired with its own placeholder field and only the first item carrying a description. Then come a work-with-us section with an email address, a section about the atelier's own design-led house with an outward-looking link line, a founders introduction with two columns for the two founders, a numbered collection of ten favourite design-led hotels each paired with a placeholder field, a section addressed to interior designers and architects, a monthly notes section with an email field and a subscribe button, and a footer led by a large heading with contact lines and a repeated navigation row. The second view, reached from the Profile navigation item, is a profile page in the same cream style: the same edge navigation and giant wordmark, an introductory statement, two side-by-side founder portrait placeholder fields, a line about other ventures with a row of six venture names rendered as plain text, a statement about two decades of brand building, a section about the house and what it proved, and closing sections about building brands and designing scents with three numbered items, then the same footer. The wordmark returns to the homepage. Every other control is inert, because where it leads or what it opens was never verified. No real photography or moving media is loaded anywhere: every image area is a labelled placeholder box describing, in words, the warm tan, brown, and soft blue photographic tones it stands in for.

## Goal

The site should feel like a quiet, confident editorial page for people who run beautiful places to stay: mostly cream paper, near-black ink, enormous type, and generous empty space, with photography imagined in warm tans, browns, and soft blues inside the placeholder fields. The cream ground does almost all of the work. Near-black carries the wordmark, headings, navigation, and body copy. A single measured deep red exists in the palette but has no recorded per-element home, so it appears, if at all, only as a tiny accent such as a required-field mark, never as a field of colour. A very large, heavy, plain sans-serif carries the wordmark at full page width. An elegant serif, italic for emphasis, carries the tagline and selected headings and gives the page its hospitality softness. A small plain sans-serif carries navigation, labels, lists, and body text. Roman numerals do the numbering throughout, which keeps the whole page feeling like a printed prospectus rather than a dashboard. Motion is gentle and mostly about arrival and hover: the page first rests as blank cream for several seconds and then its content fades in, photograph panels fade from transparent to full opacity over 400 ms as they load and enter view, link underlines sweep over 250 ms on hover, the subscribe label rolls over 300 ms on hover on wide screens, and a floating navigation bar fades in over 400 ms once scrolling is under way. Nothing bounces, nothing parallaxes in any recorded transition, nothing loops, no carousel advances, and every element ends settled and fully readable.

## Rules

- Use only the fictional brand, founders, ventures, hotels, places, and copy in this prompt. Invent no further hotels, clients, prices, dates, awards, statistics, or contact details.
- Keep the palette to the three measured hex values below, and say plainly in the build that only three measured values exist. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. The recorded timings are 400 ms image and floating-navigation fades, a 250 ms link-underline sweep, a 300 ms subscribe-label roll, and a 200 ms logo and floating-navigation opacity change, all with the plain ease curve. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The blank-cream load state and the scroll fade-and-rise are recorded behaviour; build the hero and every section so they end in their final visible state, and never leave content hidden if a reveal does not run.
- Only the Profile navigation item and the wordmark change the view. Services, Journal, and Contact, every footer link other than Profile, the outward-looking house link, the read-our-story line, every email line, and the subscribe button are inert.
- The benefits list keeps exactly one description, under the first item. The second, third, and fourth benefits have headings and placeholder fields only; do not write descriptions for them.
- Longer body paragraphs are built only in the wording given here. Do not complete, extend, or polish any sentence beyond what this prompt supplies.
- No cookie banner, consent prompt, pop-up, chat widget, menu overlay, back-to-top button, video, audio, map, booking engine, or shop exists anywhere on either view.
- Every image area is a labelled placeholder box with a short written description of the imagined photograph. Load no external image, font file, icon set, or media asset.
- Contact details use the single fictional email address given here, on an example domain, and the single fictional street address in the footer. No telephone number exists.
- Keep roman numerals for services, benefits, founders, favourite hotels, and profile items, exactly in the order given.
- Navigation remains reachable while scrolling through the floating bar that fades in over 400 ms, in the same two-group arrangement, on both views.

# Replica Specification

## §1 Palette and type

Only three measured hex values are available for this site, fewer than a full palette, so the build uses only those three and describes everything else in colour words. Do not invent additional hex values to fill the gaps.

- Pale cream `#ece8e1` — the page ground on both views, the blank load screen, and the resting field behind every section. It is warm rather than white, and large areas of it are left completely empty.
- Near-black `#1f1f1f` — the wordmark, headings, navigation, body copy, list text, hairline rules at partial opacity, and the subscribe button ground.
- Deep red `#b3261e` — a measured value with no recorded per-element mapping. Treat it as a reserved accent only: a required-field asterisk, a tiny index mark, or nothing visible at all. Never use it for headings, buttons, panels, or backgrounds, and never present it as the brand colour.

All other colour is described in words. The imagined photography carries warm tan, mid brown, dark walnut brown, soft blue, muted sage, and pale stone tones. Placeholder fields may be filled with those named colours at low strength, or with cream darkened by black at partial opacity, so they read as quiet photographic stand-ins rather than as coloured blocks competing with the type. There is no bright accent colour, no gradient, and no coloured section background anywhere on either view.

Type is described by character only, with no named typefaces. The wordmark is a very large, heavy, plain sans-serif, set in capitals, tight enough that HAVENMARK spans essentially the full width of the page with small margins at both edges; it is the single largest element on either view and it scales with the viewport width. The tagline and selected headings use an elegant serif with a refined, slightly old-style feel; italic serif is used for emphasis inside otherwise upright lines, most importantly the short italic phrase inside the hero tagline. Navigation, labels, roman numerals, lists, body copy, form text, and footer lines use a small plain sans-serif at a comfortable reading size with generous line spacing. Section headings are larger than body text but remain modest beside the wordmark; the footer heading is the second-largest type on the page.

## Navigation and hero

The top of both views is almost entirely typographic. Two small navigation groups sit at the left and right edges of the page on one line: Services and Profile on the left, Journal and Contact on the right, all in small plain sans-serif near-black text with comfortable space between the two items in each group and a wide empty centre. As scrolling gets under way a floating navigation bar fades in at the top over 400 ms, so navigation remains reachable down the long page; its exact contents beyond the same destinations were not separately recorded, so it repeats the same four items in the same two-group arrangement. Only Profile does anything: it switches to the profile view. Services, Journal, and Contact are inert and lead nowhere.

Beneath the navigation, the wordmark HAVENMARK fills the full width in the heavy plain sans-serif, capitals, near-black on cream, with no tagline, badge, or decoration attached to it. It is a single line and it never wraps. Clicking or tapping the wordmark returns to the homepage view, including from the profile view. Below the wordmark, centred, is the tagline in elegant serif: "We shape hotel brands that stir desire before guests arrive, and stay with them long after they leave." The words "stay with them" are set in italic serif; the rest of the sentence is upright. The tagline is centred, wraps over at most two or three lines on a narrow screen, and keeps a clear margin of cream above and below it. Centred below the tagline sits a small cube-and-house mark: a simple geometric line drawing suggesting both a cube and a pitched-roof house, drawn in near-black line work at small size, with no word attached. It is decorative and inert.

On load, on reload, and on opening the profile view, the page first rests as a blank cream screen for several seconds before the wordmark, tagline, mark, and panels fade in. The build records this behaviour in the motion table and ends in the final visible state; content must never remain hidden. There is no hero photograph, no hero button, no scroll indicator, and no announcement bar.

## Services

Below the hero, two large service panels sit side by side with a narrow gutter of cream between them, visual branding on the left and scent branding on the right. Each panel begins with a large labelled placeholder field describing an imagined warm-toned hotel photograph: the left field describes a calm hotel interior in warm tan and brown with soft daylight, and the right field describes fragrance bottles and natural materials in brown, stone, and soft blue tones.

Under the left field, a roman-numeral heading reads "I. Visual Branding", followed by the statement "Capture the feeling of being there. True to the guest experience, felt before arrival." and then a plain vertical list of five offerings, one per line: Storytelling; Identity Design; Art Direction and Photography; Website Design; Wayfinding. Under the right field, the heading reads "II. Scent Branding", followed by "Create your signature scent. Distinct to place, enduring in memory." and a plain vertical list of five offerings: Scent Design; Packaging Design; In-house Amenities; Retail Ranges; Production. The lists have no bullets, icons, prices, or links. Neither panel is a link; hovering a panel itself starts no recorded transition, while text links elsewhere carry the 250 ms underline sweep recorded in the motion table.

## Who we work with and Get in Touch

The next section is centred and mostly empty space. A modest heading reads "Who we work with", and beneath it one centred sentence: "We partner with design-led hotels to create immersive guest experiences." Nothing else belongs to this section: no logos, no client names, no photograph, and no button. The sentence is set larger than body text, in the elegant serif or a quiet sans-serif, and the cream around it is part of the design.

Below it, a second centred block carries the heading "Get in Touch" and the sentence "We will help you build a brand that captures the mood of your hotel so the right guests feel it, from first click to final checkout." Hovering "Get in Touch" was checked twice and produced no distinct colour, size, or position change, so the heading itself renders static and inert, with no arrow and no button styling; the 250 ms underline sweep belongs to text links, not to this heading.

## Benefits

The benefits section is a list of four items numbered with roman numerals, each item paired with its own labelled placeholder field describing an imagined hotel photograph in warm tan, brown, stone, or soft blue tones. The items read, in order: "I. Earn more direct bookings"; "II. Stand out from the crowd"; "III. Attract the right guests"; "IV. Build lasting loyalty". Only the first item carries a description, set beneath its heading: "Be known by name, not by an internet search. When guests book directly, you own the relationship, creating long-term value for your hotel." The second, third, and fourth items have headings and placeholder fields only. No description was recorded for them and none is to be invented, however tempting the symmetry; the empty space under those headings is faithful.

The four items keep a steady rhythm down the page with generous cream between them, each placeholder field the same family of proportions, and the roman numerals aligned so the list reads as one numbered argument. There are no icons, no tick marks, no statistics, no percentages, and no links in this section.

## Work with us and the house

The work-with-us section carries the heading "Work with us", the sentence "For project enquiries and to learn more about how we can help you build a brand that deepens the guest experience, please get in touch.", and the email address hello@havenmark.example set plainly as text. Whether any email link works was never verified, so the address renders static and inert: no mailto behaviour is claimed, and no contact form, telephone number, or booking calendar accompanies it.

Below it, the house section carries the heading "Havenmark House", a labelled placeholder field describing the atelier's own design-led stay in warm timber, stone, and soft daylight, the sentence "Our design-led stay that taught us how to craft a memorable guest experience.", and the outward-looking link line "View on The Dwelling Review ↗". The arrow is part of the line. The line is inert in the build, because its destination was not verified as a build behaviour; it carries no other badge, rating, price, or availability information.

## Founders introduction

The founders introduction opens with the statement "Havenmark is a hospitality branding atelier, led by Mira and Jonas. We craft sensory brands that shape how a place is seen, felt, and remembered." followed by the line "Read our story", which is inert in the build and opens nothing. Beneath it, two columns present the founders. The left column is headed "I. Mira Ellison" with the text "Mira is a maker, drawn to craft since childhood. A trip to Japan in 2016 changed everything." The right column is headed "II. Jonas Feld" with the text "Jonas is an award-winning brand designer who loves the art of visual storytelling." The columns are equal in width, aligned at the top, and separated by cream. On the homepage these columns are text only; the founder portrait placeholder fields belong to the profile view.

## Favourite hotels

A heading reads "A collection of our favourite design-led hotels", and beneath it a numbered list of ten hotels, each item paired with its own labelled placeholder field describing an imagined photograph of that place in warm tan, brown, stone, sage, or soft blue tones. The items read, in order:

- I. Villa Serena — Alto Verde, Italy
- II. Corte Oliva — San Vito, Italy
- III. Petal House — Isla Clara, Spain
- IV. Pine Lake Lodge — Alder Falls, Canada
- V. Casa Marina — Brine Bay, Australia
- VI. Stone House Antica — Valle Alta, Sardinia
- VII. House of Cedars — Hill Town, Japan
- VIII. Casa do Porto — Maré Alta, Portugal
- IX. Cliff House Hotel — Iso Bay, Japan
- X. Garden Court House — Old Town, Japan

Each line keeps the roman numeral, the hotel name, an em dash, the town, a comma, and the country, in that order, in small plain sans-serif or a quiet serif. The ten placeholder fields keep a consistent proportion so the collection reads as a calm catalogue rather than a gallery wall. No item is a link, no price, rating, review, or booking control appears, and hovering a line starts no recorded transition of its own.

## For interior designers and architects

A section headed "For Interior Designers and Architects" carries one sentence: "We collaborate with interior designers and architects to ensure their vision is carried through a hotel's brand." It is set with the same spacious cream around it as the other centred statements, with no photograph, no list of collaborators, no testimonial, and no button.

## Havenmark Notes

The notes section is headed "Havenmark Notes" and carries the sentence "Once a month, three things for the people building design-led hotels: a hotel getting its brand right, a stay we loved, and one branding tip you can use." Beneath it sits a simple form: an email field labelled or placeholdered "Email address" and a button reading "Subscribe", the button set in cream text on near-black. Under the form, a small note reads "Opt-out at any time. Zero spam. We will never share your details." On wide screens, hovering the button rolls its label: two stacked copies of the word Subscribe translate vertically over 300 ms with the plain ease curve, the resting copy rolling away as the hover copy rolls in, and the roll reverses when the pointer leaves. Whether the subscribe button works was never verified and nothing was submitted, so the form itself renders static and inert: submitting it goes nowhere, shows no success message, and stores nothing. The label roll was not recorded on the narrow screen. There is no name field, no frequency choice, no archive of past issues, and no subscriber count. The deep red measured value may appear here only as a tiny required-field mark if one is needed; it must not colour the button or the heading.

## Footer

The footer, shared by both views, opens with a large heading: "Sensory branding for design-led hotels & hospitality". It is the second-largest type on the page after the wordmark, set in the elegant serif or heavy sans-serif character, near-black on cream, wrapping over two or three lines. Beneath it sit the contact lines in small plain sans-serif: the email address hello@havenmark.example; the word Instagram; the address line "Havenmark, 14 Larch Lane, Millbrook"; and the word Email. A final navigation row repeats Services, Profile, Journal, and Contact in that order. Every footer line is static and inert except Profile, which switches to the profile view, exactly as in the top navigation. There is no copyright line, no legal links row, no social icon set, no back-to-top control, and no newsletter form in the footer, because none of those was recorded.

## Profile second view

The profile view keeps the same cream ground, the same two edge navigation groups staying visible at the top, and the same giant HAVENMARK wordmark filling the full width, with the wordmark returning to the homepage. It opens with the introductory statement "Havenmark is a hospitality branding atelier, led by Mira and Jonas. We craft sensory brands that shape how a place is seen, felt, and remembered." Beneath it, two side-by-side founder portrait placeholder fields sit as a matched pair, the left describing a portrait of the first founder in warm natural light and the right describing a portrait of the second founder in the same light, headed "I. Mira Ellison" and "II. Jonas Feld" respectively.

Below the founders, a line reads "You may know us from our other ventures." followed by a row of six venture names rendered as plain text, standing in for a row of past venture and publication marks: Havenmark Store; Havenmark House; Northlight Travel Journal; The Quiet Project; The Dwelling Review; For Craft Design Lab. A statement follows: "Between us, two decades of building brands, and a lifetime of seeking out the places worth travelling for."

The house section on this view carries the heading "Havenmark House", a labelled placeholder field for the house in warm timber and stone, and the sentence "Havenmark House is proof that thoughtful details create unforgettable stays." Two detail lines follow: "Scent design inspired by the surrounding eucalypt bushland and Japanese design." and "A retail range allowed our guests to take a memory of their stay home with them." The view closes with three headed movements — "Who we work with", "Building Brands", and "Designing Scents" — and three numbered items: "I. Grand Arcade Hotel"; "II. Cedar Spring Inn"; "III. House Fragrances". Each numbered item may sit beside a small labelled placeholder field in the same warm photographic tones. The same footer closes the view. Opening this view showed the same blank-cream-then-fade-in load behaviour as the homepage, recorded in the motion table, and the view ends in its final visible state. Nothing on this view beyond the navigation and wordmark is interactive.

## §8A Motion Table

Motion is reconciled in this order of trust: rendered behaviour observed in the browser first, then measured stylesheet values, then script literals, then general impression. Rendered observation replaces the older all-unrecorded table: every measured shorthand duration now has a rendered home. Photograph panels fade in opacity over 400 ms, link underlines sweep in transform over 250 ms, the subscribe label rolls in transform over 300 ms, and logo and floating-navigation opacity changes run over 200 ms, every one with the plain ease curve, no delay, one iteration, and no keyframes. No script-driven animation was recorded at load, after scrolling, or at the end of either pass, and no transform was recorded on any photograph panel, so the older impression of blocks sliding as they enter view is not built: panels fade only. Where a duration is still not recorded, the build keeps the element settled or changes it instantly. Unobserved motion is recorded as not recorded, never invented.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Blank-cream load fade-in | Load and reload | Wordmark, tagline, mark, and panels | The page rests as a blank cream screen for several seconds, about five seconds, before the wordmark, tagline, and panels fade in; the build ends in the final visible state and never leaves content hidden | not recorded | not recorded | not recorded | not recorded |
| Profile load fade-in | Opening the profile view | Profile wordmark, portraits, and sections | The same blank-cream rest, then a fade-in, as on the homepage | not recorded | not recorded | not recorded | not recorded |
| Photograph fade-in | Panel loads and enters view while scrolling | Every photograph placeholder field, fifteen recorded across services, benefits, founders, collection, and notes areas | Opacity fades from transparent to full; no transform, rise, or scale was recorded on any panel, replacing the older fade-and-slide impression | 400 ms | 0 ms | ease | none, a transition |
| Floating navigation fade-in | Scrolling under way | Floating navigation bar at the top | Opacity fades from transparent to full as the bar becomes visible, with a shorter 200 ms opacity change also recorded for the same bar as it settles or hides; navigation remains reachable down the long page | 400 ms, then 200 ms | 0 ms | ease | none, a transition |
| Profile view switch | Click or tap Profile, or the wordmark to return | Whole view | The homepage and profile views replace one another with no recorded transition animation | not recorded | not recorded | not recorded | not recorded |
| Link underline sweep | Hover, and leaving hover | Text links across navigation, sections, and footer, through an underline pseudo-element | The underline transforms in and back out, a sweep whose exact direction and resting length were not separately recorded; the link text itself does not move, resize, or change opacity | 250 ms | 0 ms | ease | none, a transition |
| Logo hover dim | Hover, and leaving hover | Small cube-and-house logo link | Opacity eases down only slightly, sampled no lower than 0.95, and returns to full; no movement or resize | 200 ms | 0 ms | ease | none, a transition |
| Get in Touch hover | Hover, checked twice | "Get in Touch" heading | No distinct colour, size, or position change; it renders static, and the underline sweep belongs to text links rather than this heading | not recorded | not recorded | not recorded | not recorded |
| Services, Journal, Contact | Click or tap | Navigation items | Inert; no destination or movement was recorded | not recorded | not recorded | not recorded | not recorded |
| Footer lines other than Profile | Click or tap | Email, Instagram, address, Email, Services, Journal, Contact | Inert; no destination or movement was recorded | not recorded | not recorded | not recorded | not recorded |
| House outward link line | Click or tap | "View on The Dwelling Review ↗" | Inert in the build; no destination behaviour was recorded | not recorded | not recorded | not recorded | not recorded |
| Read our story | Click or tap | Founders introduction line | Inert; opens nothing that was recorded | not recorded | not recorded | not recorded | not recorded |
| Email lines | Click or tap | Work-with-us and footer email address | Static text; whether any email link works was not verified | not recorded | not recorded | not recorded | not recorded |
| Subscribe label roll | Hover on a wide screen, and leaving hover | Two stacked copies of the Subscribe label inside the button | Both copies translate vertically together over the same timing, the resting copy rolling away as the hover copy rolls in, then reversing; not recorded on the narrow screen | 300 ms | 0 ms | ease | none, a transition |
| Subscribe submit | Submit | Notes email field and Subscribe button | Static and inert; nothing was submitted and no success state was recorded | not recorded | not recorded | not recorded | not recorded |
| Measured stylesheet shorthands | As above | Panels, links, subscribe label, logo, floating navigation | The four measured shorthand durations, 200 ms, 250 ms, 300 ms, and 400 ms, are each confirmed in rendered behaviour with the plain ease curve and no keyframes, as mapped in the rows above; nothing measured remains unassigned | 200 ms, 250 ms, 300 ms, 400 ms | 0 ms | ease | none recorded |

Two honest limits belong with this table. First, the blank-cream rest before the fade-in is an observed wait of several seconds, not a transition duration: the first recorded fade begins only after that rest, and the fade itself is the 400 ms panel fade, so no long duration is assigned to the wordmark or tagline. Second, the underline sweep is recorded as a transform on an underline pseudo-element without its exact geometry, so the build sweeps a simple underline in and out over 250 ms and claims no particular direction or resting length. No parallax, marquee, loop, count-up, carousel movement, or script-driven animation was recorded on either screen size, and none is built.

## Responsive

At a wide desktop size, around 1440 by 900, the page is a single very long cream column: edge navigation groups with a wide empty centre, the wordmark filling the width on one line, the two service panels side by side, founder columns side by side, profile portrait fields side by side, and centred statements with large margins of empty cream. At a narrow phone size, around 390 by 844, the same content stacks in one column and the page grows roughly two-thirds taller: the wordmark still fills the width on one line at a smaller size, the tagline wraps over more lines, service panels, founder columns, and portrait fields stack one above another, the favourite-hotel collection and benefits run as a single numbered column, the venture names wrap onto more than one line, and the footer heading wraps over more lines. The navigation groups stay at the two edges and the floating navigation bar still fades in while scrolling. Motion timings match across sizes: photograph panels fade over 400 ms, link underlines sweep over 250 ms, and logo and floating-navigation opacity changes run over 200 ms, all with the plain ease curve. The one recorded difference is the subscribe label roll, seen on the wide screen over 300 ms and not recorded on the narrow screen, where there is no hover to trigger it. Exact breakpoint widths, the precise stacking order inside every paired block, and the profile view at phone size were not separately recorded, so the build stacks paired blocks in reading order, keeps every section in the same sequence, and claims no specific breakpoint values. Nothing is hidden, truncated, or replaced by a menu at the narrow size, and no horizontal scrolling occurs at either size.

## What does not exist

- No cookie banner or consent element exists on either view, and none is built.
- No video, audio, animation loop, carousel, slider, marquee, or auto-advancing element exists.
- No menu overlay, hamburger menu, search field, language switcher, or back-to-top button exists.
- No booking engine, room listing, rate, availability calendar, shop, cart, or checkout exists; the house is presented as proof of practice, not as a property for sale or rent.
- No contact form exists; the only form on the site is the static notes email field with its inert Subscribe button, and no success or error state exists for it.
- No working email link exists; the address is static text on an example domain, and no telephone number exists anywhere.
- No destinations exist for Services, Journal, or Contact, in the top navigation or the footer; only Profile switches views and only the wordmark returns home.
- No descriptions exist for the second, third, or fourth benefits; only the first benefit carries a description, and the empty space is intentional.
- No completed or extended versions of the longer body paragraphs exist; the copy in this prompt is the whole of it.
- No client logo wall exists; the six venture names on the profile view are plain text, and no drawn logos are built.
- No testimonials, ratings, review scores, statistics, awards list, press row, or social feed exists.
- No real photography, portrait, logo artwork, icon set, map, or external asset exists; every image area is a labelled placeholder box and the cube-and-house mark is simple line work.
- No bright accent colour, gradient, coloured section background, or dark mode exists; the deep red measured value is a reserved accent only.
- No copyright line, legal links, or privacy row exists in the footer, because none was recorded.
- No hover effect exists on the "Get in Touch" heading, the service panels, the favourite-hotel lines, or the venture names beyond the recorded 250 ms text-link underline sweep, 200 ms logo dim, and 300 ms subscribe label roll.

## Build

Build one self-contained page with two views, homepage and profile, switched in place with plain script and no transition animation, the Profile navigation item opening the profile view and the wordmark returning home. Keep the navigation in its two edge groups, visible at the top while scrolling, on both views. Set the wordmark so HAVENMARK fills the page width on one line at every viewport size, the tagline centred beneath it with "stay with them" in italic serif, and the small cube-and-house line mark centred below the tagline. Follow the section order exactly: services as two equal side-by-side panels with five-item lists; the centred who-we-work-with statement; the centred Get in Touch block; four roman-numeral benefits with placeholder fields and only the first description; work with us with the example-domain email as static text; the house section with its inert outward link line; the founders introduction with two equal text columns; ten favourite hotels with placeholder fields; the designers-and-architects statement; the notes section with a static email field and inert Subscribe button; and the shared footer with its large heading, contact lines, and repeated navigation. On the profile view, follow its order exactly: introduction, two founder portrait placeholder fields with their headings, the other-ventures line with six plain-text venture names, the two-decades statement, the house section with its two detail lines, the three closing headings with three numbered items, and the same footer.

Use only the three measured hex values, and name every other colour in words or as black or white at partial opacity. Describe type by character only: heavy plain sans-serif for the wordmark, elegant serif with italic emphasis for the tagline and selected headings, small plain sans-serif for everything else, with no named typefaces and no loaded font files. Make every image area a labelled placeholder box whose label describes the imagined warm-toned photograph. Keep all copy exactly as given, roman numerals in order, and the benefits descriptions absent where this prompt leaves them absent. Motion follows the motion table: the blank-cream load rest ends in the final visible state, photograph panels fade in opacity over 400 ms with no rise or scale, text-link underlines sweep over 250 ms, the subscribe label rolls over 300 ms on wide screens, the logo dims over 200 ms, and the floating navigation fades in over 400 ms, all with the plain ease curve, while unrecorded durations stay settled or instant. Everything other than Profile and the wordmark is inert.

## Verify

- The homepage shows Services and Profile at the left edge and Journal and Contact at the right edge, staying visible while scrolling, with only Profile changing the view.
- HAVENMARK fills the full page width on one line, the centred tagline reads exactly as given with "stay with them" in italic serif, and the small cube-and-house mark sits centred below it.
- The two service panels sit side by side, visual branding left and scent branding right, each with a labelled placeholder field, its roman-numeral heading, its two-sentence statement, and its five offerings in order.
- "Who we work with" and "Get in Touch" appear as centred statements with their exact sentences, and hovering "Get in Touch" changes nothing.
- Four benefits appear in roman-numeral order, each with a placeholder field, and only "I. Earn more direct bookings" carries its description.
- "Work with us" shows its sentence and the example-domain email as static text, and the house section shows its sentence and the inert "View on The Dwelling Review ↗" line.
- The founders introduction shows its statement, the inert "Read our story" line, and the two founder columns with their exact short texts.
- Ten favourite hotels appear in order with roman numerals, names, towns, and countries exactly as given, each with a labelled placeholder field and no link, price, or rating.
- "For Interior Designers and Architects" shows its single sentence with nothing interactive.
- "Havenmark Notes" shows its sentence, the "Email address" field, the inert "Subscribe" button, and the opt-out note, and submitting shows no success state.
- The footer shows the large heading, the email, Instagram, the fictional street address, Email, and the repeated Services, Profile, Journal, Contact row, with only Profile active.
- The profile view shows the same navigation and wordmark, the introduction, two founder portrait placeholder fields with their headings, the six plain-text venture names, the two-decades statement, the house section with both detail lines, the three closing headings, the three numbered items, and the same footer, and the wordmark returns home.
- Only the three measured hex values appear anywhere; the deep red is at most a tiny accent, and all other colour is named in words or partial-opacity black or white.
- No cookie banner, consent prompt, pop-up, chat widget, menu overlay, video, audio, carousel, booking control, shop, map, real photograph, or external asset appears on either view.
- Motion matches the table: content ends fully visible after the blank-cream load rest and after scrolling, panels fade over 400 ms without rising, underlines sweep over 250 ms, the subscribe label rolls over 300 ms on wide screens, the floating navigation fades in over 400 ms, unrecorded timings are settled or instant, and nothing bounces, loops, or parallaxes.
- At around 390 by 844 everything stacks in one column in the same order with the same fade and sweep timings, the subscribe label does not roll, and nothing scrolls sideways.
