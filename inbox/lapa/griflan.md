---
title: "Gleamforge — Creative Agency for Bold Brands and Digital Design"
sourceUrl: https://griflan.com/
siteType: Agency & Studio
author: agot
tags: agency, branding, dark, scroll-motion, editorial
---

# Gleamforge — Creative Agency for Bold Brands and Digital Design

## Role

You are a senior creative developer building a single-page agency site for a fictional creative studio called Gleamforge. You work with semantic HTML, modern CSS, and vanilla JavaScript, adding a scroll and text animation library only where this specification names one. Every brand, client, project, person, statistic, and address on the finished page is invented for this build; nothing on the page refers to a real studio, client, or person.

## Goal

Build one long, dark, confident agency page on a near-black ground with warm cream type and a single signal-red accent. A compact red header block sits in the top corner and unfolds into navigation as the visitor scrolls. The hero is mostly type and motion: a small statement of who the studio helps, a strategy line, and a looping ticker of client results, followed by an enormous display headline in a quirky serif. Selected work appears as six large tiles with looping video placeholders. Services are three oversized rows — branding, digital, motion — that shift and reveal their capability lists. A two-line slogan, "You rise. We beam.", breaks the page before a stack of press-style result headlines, a long recent-clients name wall, a draggable testimonial rail, and a tall footer with a studio statement, contact details, and social links. Motion is slow and expo-eased: header clips unfold over seven hundred fifty milliseconds, text fades in character by character, and the whole page scrolls with a gentle smoothed glide.

## Rules

- One page only. No routing, no case-study pages, no blog index, no contact form, no newsletter signup, no cookie banner, and no chat widget. Navigation items are in-page anchors or labelled placeholders.
- Every visual is a labelled media placeholder: a flat colour field, a generated gradient, or a muted looping inline video placeholder with a poster. Never hotlink photography, never embed a real client logo, and never reproduce a real screenshot.
- Four tiles are video placeholders. Video is always muted, looped, and inline, plays only while on screen, and never carries sound.
- All copy is fictional. Client names, project titles, testimonials, press headlines, and statistics are invented, and any amount or count written as copy is spelled out in words, never as a bare figure with a unit attached.
- No prices, no rates, no currency symbols, and no currency codes anywhere on the page. Client results are expressed as growth, users, conversion, and reach in words — never as money.
- The only contact address is hello@gleamforge.example and it must appear mid-sentence, never as the final token of a sentence. No real telephone numbers; if a number must appear, invent one and label it as a placeholder.
- Motion values in the motion table are exact. Do not round durations, do not substitute a generic ease, and do not add entrance animation to elements the table leaves still.
- The page must remain readable with JavaScript disabled: work tiles, service lists, client names, testimonials, and footer render in document order on the dark ground, and the header navigation is reachable without the unfold animation.
- Respect prefers-reduced-motion everywhere, following the fallback column of the motion table. The original build ships no reduced-motion rules of its own, so the fallbacks in the table are mandatory additions, not optional polish.

# Replica Specification

## §1 Palette and type

The ground is near-black #181616. Primary type is warm cream #fffddb, which is also the light panel tone. The single accent is signal red #ff3831, used for the header block, hover states, the display headline's highlighted word, and small markers. Pure white #ffffff appears only inside placeholder media and the occasional label. Muted grey #9ca3af serves for secondary captions. Translucent versions of the ground — #181616b3, #181616cc, #181616d9, and #181616e6 — back overlays and the mobile menu. No other saturated colour enters the chrome; placeholder tiles may use muted invented fields, but each tile keeps a dark, warm cast so the page never brightens.

Typography pairs two families. The workhorse is a Helvetica-style grotesque in four weights — regular, medium, bold, and black — used for navigation, body copy, labels, and the client wall. The display face is a quirky, high-contrast serif with soft, almost hand-cut terminals, used only for the enormous headlines and the slogan, in regular and italic. Body text renders near twenty-two pixels on a wide desktop. The display headline renders near one hundred one pixels at nineteen hundred twenty pixels wide, weight four hundred, line height near one point three, centred, with generous side padding. Small labels sit near eighteen pixels. The visually hidden top heading carries the studio statement for assistive technology at body size; the visible hierarchy is carried by the display lines. Letter spacing is normal everywhere; hierarchy comes from size, weight, colour, and the serif-versus-grotesque contrast alone.

## §2 Header block and navigation

The header is a small red square block fixed in the top-left corner, roughly two hundred forty pixels across on desktop and one hundred eighty on small screens, with rounded corners. Inside it sits the studio wordmark. As the visitor scrolls past a threshold, the block clips open and a dark navigation panel drops from behind it: the panel is near-black #181616 with cream links, padded generously on the left and bottom, with a rounded bottom-right corner. The unfold animates registered custom properties for the clip edge and the panel drop, both on the expo curve in the motion table — the opening pass takes seven hundred fifty milliseconds and the settling pass five hundred, so the header feels like it breathes out and then relaxes. Navigation items are "Work", "Agency", "Services", "Blog", "Workshop", and "Contact". A services sub-panel can open from the header: its label changes colour over five hundred milliseconds, the panel opens on the same expo curve, and the blended and right-hand header elements fade with a three hundred fifty millisecond opacity transition whose delay flips between three hundred fifty milliseconds and zero depending on state, so elements leave before the panel arrives and return after it leaves. On mobile the header becomes a full-width bar with a menu button; the mobile menu links fade with the same three hundred fifty millisecond ease-out, and the menu panel opens over seven hundred fifty milliseconds on the expo curve. When a dark section passes under the header, a threshold state fades the light header elements out over three hundred milliseconds and disables their pointer events.

## §3 Hero statement and results ticker

The hero opens with a small centred statement: "Helping our partners build original brands that shine." with the word "Brands" capitalised mid-sentence as a deliberate quirk, followed by "For ambitious brands ready to scale." and a three-line strategy statement: "A strategy-led brand studio specializing in laying down the awesome sauce", broken across lines by hand. Below, a results ticker loops horizontally: nine invented result cards, each a large figure in words over a one-line explanation, for example "Sixty-five thousand users within five months of launch", "Twofold growth since launching the new brand and website", "Seven percent conversion after the relaunch", "Ten thousand new users in the first year", "Two hundred thousand followers and counting", and "Engaged sessions up seventy-eight percent". The sequence repeats so the loop is seamless, pauses on hover, and each card's text cross-fades with the five hundred millisecond opacity treatment when the ticker swaps sets. No card mentions money. The hero ground stays #181616 and the type stays cream, with the figures in the display serif and explanations in the grotesque.

## §4 Display headline

A centred display headline in the quirky serif, two lines: "Crafting brands" over "that hit hard." The second line, or one chosen word within it, carries the red accent and transitions its colour over three hundred milliseconds when the section state changes. Beneath it, one paragraph in the grotesque: "We work with companies that have something worth building and are not interested in blending in. From emerging startups to established brands entering a new chapter, we help turn ideas into experiences people connect with." The headline block has wide side padding on desktop so the lines float in dark space, and the words arrive with the word-by-word fade from the motion table when the block enters the viewport.

## §5 Selected work

A section label "Selected work" introduces six large project tiles in a two-column grid with generous gutters. Each tile is a tall placeholder — four of the six are muted looping video placeholders, two are still colour fields — with the project name beneath in the grotesque and a row of small category tags. Invent six projects with calm, plausible names and tag sets, for example "Northbeam Ledger — software, finance", "Postbox — consumer, marketing", "Swiftcrew — outsourcing, automation", "Fernway Capital — consumer, finance", "Pondlight — automation, software", and "Shelfwise — software, food". Hovering a tile fades an overlay label in over five hundred milliseconds and shifts the project name colour toward red over five hundred milliseconds; the tile media itself does not scale, because the motion language of this page is fades and clips, never zooms. Tiles are anchors to in-page placeholders; clicking one does nothing destructive and never fakes a loading state.

## §6 Services

A headline "We know what we are good at!" introduces three oversized service rows: "Branding", "Digital", and "Motion", each row a full-width band with the service name in large grotesque type and a capability list beside or beneath it. Branding lists brand identity, copywriting and content creation, logo design, packaging, naming, photo direction, design systems and guides, apparel, campaign, and illustration and iconography. Digital lists web design, content strategy, web development, user experience, e-commerce, and content management. Motion lists storyboarding and style development, motion identity, video, two-dimensional animation, motion design, and three-dimensional animation. Each row is a pointer target: on hover or focus the row translates slightly on the seven hundred fifty millisecond expo curve, its label colour warms toward red, and its capability list fades in. On touch devices the first tap opens the row and the second follows the placeholder link. Rows are separated by hairlines in cream at low opacity.

## §7 Slogan and press stack

The slogan breaks the page in the display serif across two lines with the words spaced far apart: "You" and "rise." on the first line, "We" and "beam" and a red full stop on the second, so the punctuation itself becomes the accent. Below it, a stack of eight press-style result headlines, each a single sentence with a "Read more" text link, all invented and all free of money: for example a venture studio leading a seed round described only as "a landmark round", a payments platform acquiring a smaller rival, an agency ranking among the fastest growing of its year, a security startup raising despite a market winter, musicians investing in a streaming rival, an automation agent closing a major round, a creator platform helping thousands earn more, and a health company emerging from stealth. Headlines sit in the grotesque at a large size, separated by hairlines, and each row's link underlines with a double-line treatment that fades in over five hundred milliseconds on hover. Amounts never appear; scale is implied by words such as "landmark", "major", and "thousands".

## §8 Recent clients wall

A section with the two-word headline "Recent" over "Clients" in the display serif, followed by a dense wall of invented client names in the grotesque, flowing in columns with even rhythm: roughly thirty names, for example Altmere, Beacon Row, Cinderly, Dashfield, Emberly, Fernway, Goldpine, Harborly, Inkwell, Juniper, Kestrel, Larkspur, Millbrook, Northbeam, Openfield, Pondlight, Quarry, Rowan, Shelfwise, Swiftcrew, Tern, Umbra, Vale, Westbrook, Yardley, and Zephyr. Names are plain text, not logos, in cream at full strength with a few at reduced opacity for texture. Hovering a name warms it toward red over three hundred milliseconds. The wall must not cause horizontal overflow; columns collapse to two on mobile and one on very narrow screens.

## §9 Testimonial rail

A headline pair "Client" over "Confessions" in the display serif introduces a horizontally draggable rail of testimonial cards. The rail shows a grab cursor, hides its scrollbar, and can be dragged, scrolled, or moved with arrow keys when focused. Each card carries a quote of two to four sentences, an invented person's name, and their invented role and company — for example a board member praising dedication from first consultation to final product, a community lead crediting a new logo and website with credibility, an enrolment director describing a rebrand as fun and effortless, a chief executive tying a relaunch to momentum, a marketing lead reporting longer sessions and higher conversion in words, a founder describing growth from zero to thousands of users, a professor and author praising the partnership, a marketing director praising craft across brand and digital, a growth officer praising collaboration, and a chief executive calling the team integral to success. Cards are dark panels slightly lighter than the ground with hairline cream borders and generous padding; the quote is grotesque at body size and the attribution is smaller with the name in cream and the role muted. The rail fades at both edges, and dragging never selects text.

## §10 Footer

The footer is tall — roughly fourteen hundred fifty pixels on a wide desktop — and carries the closing statement in large type: "Gleamforge is a creative studio at the intersection of design, strategy, and compelling storytelling, shaping brands that move culture and leave a lasting mark." Beneath it, a serif line: "Partnering with ambitious brands and inspiring people." Contact details follow: two invented telephone placeholders clearly labelled as placeholders, and a sentence placing the address mid-flow, such as "Write to hello@gleamforge.example for new projects and partnerships" so the address is never sentence-final. Social links are text only: "Instagram", "LinkedIn", and "X". A bottom row carries a copyright line with an invented company name and the words "All rights reserved", plus a back-to-top control. The footer ground remains #181616 with cream type and one red marker; there is no newsletter field and no sitemap grid.

## §8A Motion table

Source labels are exact: CDP means the value was captured from the rendered page, CSS means it was measured in the served stylesheet, and JS means it was read as a literal in the served script bundle. Where a value repeats across captures at a slightly different duration, the table keeps the designed value and notes the captured variant.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Header block clip unfold, scroll past threshold | clip edge custom property from zero percent to one hundred percent | seven hundred fifty milliseconds opening, five hundred milliseconds settling | cubic-bezier(0.19, 1, 0.22, 1) | CDP and CSS agree | Header appears in final state |
| 2 | Navigation panel drop, scroll past threshold | drop custom property from zero to one | seven hundred fifty milliseconds one way, five hundred milliseconds the other | cubic-bezier(0.19, 1, 0.22, 1) | CDP and CSS agree | Panel appears instantly |
| 3 | Services sub-panel open | open custom property from zero to one | seven hundred fifty milliseconds | cubic-bezier(0.19, 1, 0.22, 1) | CSS | Panel appears instantly |
| 4 | Header blended and right elements, state change | opacity one to zero and back | three hundred fifty milliseconds, delay three hundred fifty milliseconds leaving and zero returning | ease-out | CSS | Instant |
| 5 | Mobile menu links, menu open | opacity zero to one | three hundred fifty milliseconds | ease-out | CSS | Links visible immediately |
| 6 | Threshold fade on light header elements, dark section passes | opacity one to zero with pointer events off | three hundred milliseconds | cubic-bezier(0.23, 1, 0.32, 1) | CDP | Instant |
| 7 | Ticker and overlay cross-fades, set swap or hover | opacity zero to one and one to zero | five hundred milliseconds | cubic-bezier(0.23, 1, 0.32, 1) for utility fades, plain ease-out for enter and leave pairs | CDP | Instant swap |
| 8 | Display headline accent word, section state change | colour cream to red #ff3831 | three hundred milliseconds | cubic-bezier(0.23, 1, 0.32, 1) | CDP | Instant |
| 9 | Service row shift, hover or focus | transform translate by a small offset and back | seven hundred fifty milliseconds | cubic-bezier(0.19, 1, 0.22, 1) | CDP and CSS agree | No shift, colour change only |
| 10 | Service label and work-tile name colour, hover | colour cream to red #ff3831 | five hundred milliseconds | ease-out for the header label, cubic-bezier(0.23, 1, 0.32, 1) for tile names | CDP | Instant |
| 11 | Button mask clip and icon slide, hover | clip edge custom properties from zero to one hundred percent, icon translate | six hundred twenty-five milliseconds on small buttons, seven hundred fifty milliseconds on large | cubic-bezier(0.19, 1, 0.22, 1) | CSS | Instant fill, icon static |
| 12 | Small opacity utilities on labels and markers | opacity zero to one | two hundred milliseconds | cubic-bezier(0.23, 1, 0.32, 1) | CDP | Instant |
| 13 | Utility transitions generally | colour, opacity, transform, or all | one hundred fifty milliseconds base, with two hundred, three hundred, five hundred, seven hundred, and one thousand millisecond steps | cubic-bezier(0.23, 1, 0.32, 1), with an expo utility at cubic-bezier(0.19, 1, 0.22, 1) | CSS | Instant |
| 14 | Character fade-in for display lines, scroll into view | alpha zero to one per character | seven hundred fifty milliseconds per character, stagger twenty-five milliseconds | linear per character, the stagger creates the ease | JS | Whole line visible immediately |
| 15 | Word fade-in for headlines and paragraphs, scroll into view | alpha zero to one per word | seven hundred fifty milliseconds per word, stagger fifty milliseconds | linear per word | JS | Whole block visible immediately |
| 16 | Blip fade for scattered labels, scroll into view | alpha zero to one in random order | seven hundred fifty milliseconds, stagger thirty-five milliseconds from random | power-one ease | JS | Labels visible immediately |
| 17 | Smooth scrolling, whole page | native scroll smoothed with a lerp of point one five and a wheel multiplier between one and one point two five | continuous | lerp-based, no fixed duration | JS | Native scrolling, no smoothing |
| 18 | Scroll-triggered reveals generally | alpha and small offsets bound to scroll position | seven hundred fifty milliseconds default effect duration | linear or power-one per effect | JS | Content visible without scrolling |

Library guidance: rows fourteen to eighteen come from a scroll animation library with a text-splitting helper and a smooth-scroll companion in the original build. Free alternatives that reproduce every value: the same class of library is available at no cost for this use, or the Web Animations API plus an IntersectionObserver can drive the character and word staggers, with a small lerp loop for smooth scrolling. Rows one to three and eleven animate registered custom properties so clip edges can transition; register each property with a percentage or number syntax, and provide an instant-state fallback where registration is unsupported. Note that the text fades are alpha-only: characters and words do not translate, scale, or blur, and adding any of those would change the character of the page.

## Responsive behaviour

At three hundred ninety by eight hundred forty-four the page shows no horizontal overflow, the visually hidden heading renders near sixteen point six pixels, the header block shrinks and the navigation moves behind the menu button, and the display headline scales down fluidly while keeping its two hand-set lines. Work tiles stack in one column, service rows keep their names large with capability lists beneath, the slogan lines stack with the red full stop still attached to the second line, the client wall collapses to two columns, and the testimonial rail remains draggable with cards near eighty percent of the viewport width. The footer statement scales down and the contact block stacks. Between mobile and desktop the layout uses a single breakpoint near six hundred fifty pixels for the header behaviour — below it the header is a bar, above it the corner block — and fluid type everywhere else, so nothing jumps at intermediate widths. Touch targets stay at least forty pixels tall, and hover-only reveals all have focus and first-tap equivalents.

## What not to build

- No case-study pages, project detail routes, or blog; tiles and headlines are placeholders.
- No real client names, logos, testimonials, press headlines, or statistics; everything stays invented and money-free.
- No contact form, newsletter field, cookie banner, or chat widget.
- No light mode or theme toggle; the page is dark at every width.
- No scale or zoom on tile hover, no parallax backgrounds, and no canvas hero; motion is fades, clips, and text alpha only.
- No autoplay audio and no sound-on video.
- No marquee of logos; the only looping ticker is the results strip, and it pauses on hover.
- No entrance animation on footer text beyond the shared word fade.

## Build order

1. Semantic skeleton: header block with navigation and services panel, hero statement and ticker, display headline, selected work, services, slogan, press stack, client wall, testimonial rail, footer.
2. Palette and type tokens from section one, including the two font families with system fallbacks and the registered custom properties for clip and drop values.
3. Header state machine: threshold fade, clip unfold, panel drop, services panel, and the mobile menu.
4. Ticker loop with duplicated sequence, hover pause, and cross-fade swaps.
5. Work tiles, service rows, press stack, client wall, and the draggable testimonial rail.
6. Text splitting and the character, word, and blip fades, then smooth scrolling with the specified lerp.
7. Motion table rows in order, then the reduced-motion fallbacks as a single global rule plus a script check that skips splitting and smoothing.
8. Responsive passes at mobile, the six hundred fifty pixel header breakpoint, and wide desktop, checking for horizontal overflow at each.

## Verification

- Scroll past the header threshold and confirm the clip unfold takes seven hundred fifty milliseconds on the expo curve and settles in five hundred, with the panel drop matching.
- Open the services panel and confirm the label colour change, the panel open, and the delayed fade of the blended header elements in both directions.
- Watch the results ticker complete a seamless loop, pause on hover, and cross-fade its sets in five hundred milliseconds.
- Hover every work tile and service row and confirm fades and the seven hundred fifty millisecond row shift, with no scaling anywhere.
- Scroll each display headline into view and confirm character and word alpha fades at the specified staggers, with no translation or blur.
- Drag the testimonial rail with pointer, touch, and arrow keys, and confirm edge fades and no text selection.
- Check three hundred ninety by eight hundred forty-four for overflow, header bar behaviour, and stacked tiles, then the wide desktop for the one hundred one pixel display headline.
- Enable reduced motion and confirm instant header states, no text splitting, native scrolling, and all content reachable.
- Disable JavaScript and confirm the page reads top to bottom with navigation reachable.
- Search the finished page for prices, currency marks, real client names, and any contact address other than the single fictional one placed mid-sentence.
