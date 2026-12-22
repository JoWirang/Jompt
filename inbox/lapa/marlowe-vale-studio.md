---
title: Marlowe Vale
sourceUrl: https://www.breeonanechole.com/
siteType: Portfolio
author: tole
tags: portfolio, branding, web design, creative direction, interactive
---

# Marlowe Vale

## Role

You are a front-end developer building a single-page portfolio for a fictional independent brand designer and web developer. Build the page described below as a self-contained, responsive web page with placeholder media boxes instead of real photography or artwork. Every name, project, testimonial, date, and address in this specification is invented; use them exactly as written and do not substitute real people, companies, or places.

## Goal

Recreate the feel of an expressive, seasonally colour-blocked designer portfolio: a huge split-name hero, dotted decorative motifs that drift as the visitor scrolls, a services manifesto, a grid of case-study dossiers, a short journal strip, a three-step process, a testimonial slider, an archive of older work, and a warm oversized contact footer. The page should feel hand-made and editorial rather than corporate: cream paper tones, deep teal ink, olive and blush section washes, pill-shaped controls, and constant small dot ornaments marking roles, categories, and list items.

## Rules

- Use only the fictional copy supplied in this specification. Do not invent additional clients, awards, statistics, prices, or biographical claims.
- Use only the seven measured colours listed in §1. Do not introduce extra hex colours anywhere, including shadows, borders, gradients, and placeholder boxes; derive tints with opacity on those colours instead.
- Describe and implement type by character only: an elegant high-contrast serif for display headings, a clean neutral grotesque sans for body and interface text, and a loose handwritten script used very sparingly for playful annotations. Do not load or name any proprietary typeface.
- Every image, portrait, project cover, logo, and illustration is a labelled placeholder box (for example, "[Placeholder: portrait of the designer in a studio]") with a soft tinted fill, a thin dashed or solid border in the ink colour at low opacity, and centred small caption text. Never hotlink or fabricate real imagery.
- All links point to in-page anchors or to .example addresses such as hello@marlowevale.example. Never link to a real website, social profile, or email domain.
- Motion timings come only from the Motion Table in §8A. Where a timing is marked "not recorded", either leave that interaction static or use a plain instant state change; do not invent a duration.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, preloader, or loading spinner. None of those belong in the build.
- Keep the layout usable with keyboard navigation: visible focus outlines, logical heading order, and alt-style captions on every placeholder box.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum for the whole build:

- Paper cream #fffef6 — the dominant page background and the light text colour on dark sections.
- Deep teal ink #263d42 — primary text, borders, dots, and dark section backgrounds.
- Pale spring wash #f3f7ec — hero, about, and journal section backgrounds.
- Olive #7c7c26 — process section background and accent fills.
- Khaki sand #cbc29c — secondary accent panels, tag fills, and placeholder tints.
- Blush #eed4db — testimonial and archive section washes and hover fills.
- Signal red #e04122 — tiny accents only: quote marks, single dots, and the smallest annotation details. Never use it for large areas or body text.

Type character:

- Display serif: high contrast between thick and thin strokes, tight letter-spacing, used for the split hero name, section headings, and project titles. Hero name lines reach roughly 6.5rem on desktop; major section headings sit around 4rem, stepping down to about 3rem for secondary headings and 2rem for card titles.
- Body sans: a neutral grotesque with even stroke weight, set around 0.9rem to 1rem for paragraphs, 0.875rem for secondary text, and 0.75rem to 0.8rem for labels, tags, and footer small print. Line height is generous, roughly 1.5 for paragraphs.
- Handwritten accent: a casual marker script for one or two short annotations per section at most, never for navigation or body copy.
- Labels and eyebrows are uppercase sans with wide letter-spacing. Buttons and tags use pill shapes with a fully rounded radius (about 50px); cards and panels use a modest radius around 10px; dots are perfect circles.

Layout constants: side padding of about 20px on all sections, section vertical padding of roughly 3rem at the top and 8rem at the bottom for content sections, and grid gaps between 20px and 60px depending on the section. The hero occupies at least 90vh and aligns its content to the bottom edge.

## Header and menu

A slim fixed header sits over the hero with three zones. On the left, a pill-shaped "View Menu" button with a small dot before the label. In the centre, a quiet text link reading "Contact for opportunities, collaborations, and more", pointing to hello@marlowevale.example. On the right, a pill toggle labelled "creative (mode)" with the three words "Brand. Design. Development." stacked or spaced beside it, suggesting a playful mode switch; in the build it is a decorative toggle that flips its own pressed state and swaps the accent wash of the hero between the pale spring wash and the blush, with no other side effects.

Opening the menu reveals a full-screen overlay in deep teal ink with cream text: a "close" pill button at the top, then a vertical list of large serif links — Atrium, Insight, Dossiers, Journal, Tactics, Melange — each preceded by a small cream dot, followed by a "Contact" link and a small line repeating the contact invitation. The overlay links scroll to the matching sections of this single page. The open and close animation timing was not recorded, so the overlay appears and disappears instantly or with a plain opacity change using the recorded 200ms ease transition from §8A; do not add sliding panels with invented timings.

A small custom cursor dot follows the pointer on desktop: a filled circle in deep teal ink that trails slightly behind the native pointer, growing a little over links and buttons. It must never hide the native cursor entirely for accessibility; keep the system pointer visible alongside it. On touch devices the custom cursor is absent.

## Hero

The hero fills at least 90vh on the pale spring wash, content anchored to the bottom, with generous empty space above. A short eyebrow line near the top reads "Brand. Design. Development." The designer's name is split across two enormous serif lines with wide internal spacing, like letterpress blocks: the first line reads "M a r l o w e" aligned left, the second line reads "V a l e" pushed toward the right, so the two halves of the name bracket the viewport. Between and around the name lines sits a placeholder portrait box, portrait orientation, captioned "[Placeholder: studio portrait, designer laughing beside a wall of printed proofs]", partially overlapping the type.

Beneath the name, a single-sentence positioning statement in large sans: "Turning small brands into unforgettable experiences through expressive design and hand-built websites." A row of small dots in olive, khaki sand, blush, and signal red punctuates the statement. Decorative dot clusters drift in the hero background; their movement is governed by the 200ms ease transform transitions in §8A as the page scrolls, producing a gentle lagging parallax rather than any looping animation. There is no hero call-to-action button; the invitation to scroll is implied by the bottom-anchored layout and a small downward arrow glyph beside the positioning statement.

## About and introduction

Directly under the hero, still on the pale spring wash, a two-column introduction. The left column carries a placeholder box captioned "[Placeholder: desk with sketches, colour swatches, and a laptop]" and a handwritten annotation reading "start with the soul of it". The right column holds three short paragraphs in the fictional designer's voice:

"A creative designer with more than five years of practice. My focus is not only on making brands and websites that look beautiful and work well, but on drawing out the essence of a brand so the result truly represents the company behind it."

"Branding is often the first point of contact with customers and fans. I aim to create an experience that makes people feel seen, heard, and cared for."

"Through collaboration and close attention to detail, I work with clients to create something that not only looks right, but reflects their values, mission, and the one thing that makes them different."

A pill button labelled "Learn more about Marlowe" links to the process section. Small dot ornaments separate the paragraphs, alternating olive and khaki sand.

## Services

A section headed by the large serif words "Creative Direction", introduced by a paragraph: "Cultivating a brand's essence through creative direction means shaping a harmonious visual and verbal identity: defining personality, values, and objectives, then guiding the design and messaging of every asset, from logos and packaging to advertising and websites."

Below, three service blocks in a row on desktop, each with a numbered dot, a serif title around 2rem, and a paragraph:

1. "Distinctive Branding" — "The art of crafting a memorable identity that stands apart from competitors: finding the unique proposition, then forging a personality and visual language that connects deeply with the audience."
2. "Interactive Designs" — "Websites that actively respond to their visitors. Animation, hover effects, and user-triggered moments create an immersive, responsive experience that lifts engagement and keeps people exploring."
3. "Immersive Development" — "Building sites that deliver a captivating journey: considered design paired with modern technology, fostering an engaging experience that turns visits into enquiries."

Each block sits on a cream card with a 10px radius and a thin ink border at low opacity. On hover, the card background shifts toward the blush wash using the recorded 200ms ease transition; no lift, shadow bloom, or scale effect is added, because none was recorded.

## Work dossiers

The work section switches to the cream background and opens with the huge serif heading "dossiers" in lowercase, followed by six project rows. Each row pairs a wide placeholder cover box with a text column: a set of role tags, each tag preceded by a dot (for example "Direction. Branding. Web Design."), a large serif project title, and a pill link reading "View the full project now" pointing to a .example address. Alternate the cover and text sides row by row.

The six fictional projects, in order:

1. "Harbour & Fern" — Direction, Branding, Web Design. Placeholder: "[Placeholder: coastal guesthouse website on a tablet]".
2. "The Paper Observatory" — Direction, Branding, 3D, Packaging, Web Design, Web Development. Placeholder: "[Placeholder: printed star charts and packaging]".
3. "Nursefern Collective" — Direction, Branding. Placeholder: "[Placeholder: soft green identity cards for a care collective]".
4. "Marlowe Vale Studio" — Direction, Branding, Merchandise, Web Design, Web and Game Development. Placeholder: "[Placeholder: studio merchandise and sticker sheet]".
5. "Wrenfield Animal Sanctuary" — Direction, Web Design. Placeholder: "[Placeholder: sanctuary homepage with illustrated animals]".
6. "A Day for June" — Direction, Web Design. Placeholder: "[Placeholder: celebratory one-page site with confetti dots]".

Hovering a cover box applies a slight filter change (a gentle saturation or brightness shift) with the recorded 200ms ease transition. A centred pill button under the rows reads "View all work" and links back to the top of the dossiers section. Project detail pages do not exist; the pill links are placeholders to .example addresses.

## Journal strip

On the pale spring wash again, a section headed "Thoughts" in large serif. Four article cards in a row, each with a placeholder thumbnail, a category tag with a dot, and a serif title around 1.5rem to 2rem:

1. "Choosing between freelancing and an agency" — Design.
2. "Choosing between freelancing and an agency" — Branding. (The repeated title across categories is intentional; keep it.)
3. "Harbour & Fern, a showcase" — Showcase.
4. "Choosing between freelancing and an agency" — Flourish.

Cards use cream fills and 10px radii. A pill button labelled "View all posts" sits below. Article pages do not exist; every card links to a .example address. Hover behaviour matches the service cards: a background wash change over 200ms ease.

## Process

The process section inverts to the olive background with cream text, headed "tactics" in huge lowercase serif. An intro paragraph reads: "As a solo creative designer and developer, I mostly work with clients and companies from brand to build. The process starts with onboarding, moves into extraction, and ends with execution."

Three numbered stages follow, each with a large serif title, a letter marker (a, b, c), and supporting copy:

1. "Extraction" — "Discovery. A detailed workshop to learn about the company, product, and market, covering mission, vision and purpose, competitors, target personas, messaging, visual keywords, manifesto, and core values." Then a sub-block: "Direction. With a deeper understanding of the audience, the visual design begins to come together, using colour, typography, and composition to solve the problem. We may explore several art directions or hone in on one idea."
2. "Design" — "Once the direction is chosen, the designing begins, where the hard work and the magic come together. I work closely with clients and users so the message lands clearly."
3. "Execution" — "With the brand complete, it is applied into an interactive experience: UX, web design, visual concepts, interactions, development, integrations, testing, and launching." Present that list as dot-separated inline items.

Stage blocks are separated by thin cream rules at low opacity. Decorative cream dots drift at the section edges with the same scroll-linked 200ms ease transform behaviour as the hero.

## Testimonials

A blush-washed section headed "testimonials" in lowercase serif, containing a slider of five quotes. Each slide shows a large signal-red quotation mark, the quote in serif at around 1.5rem to 2rem, then the person's name in bold sans and their role in smaller text. Prev/next pill buttons and dot indicators sit beneath the slider; the slide-change animation timing was not recorded, so slides swap instantly or with the recorded 200ms ease opacity transition only.

The five fictional testimonials:

1. "Marlowe has taken our little community by storm. She works so hard and inspires so many people. Very easy to work with, with a mind that is beyond comprehension." — June Okafor, owner of a fictional events studio.
2. "Marlowe is the great one here. She knows how to take feedback in the best possible way, with a professional attitude to everything she does. Very creative, very skilled designer and developer." — Tomas Lindqvist, freelance motion designer.
3. "Her brand and design style is bursting with ideas most creatives would think impossible with their skill set. She creates taste instead of curating it for others to catch up." — Priya Raman, freelance illustrator.
4. "A rare breed: a highly creative thinker with an extremely organised mind. The delivery is always flawless, on time, and detailed in its documentation." — Marta Vidal, freelance producer.
5. "A breath of creative, fresh air. Any time I get the opportunity to connect with her, I leave inspired and learn something new. Thankful to call her a friend." — Henry Ashworth, owner of a fictional print shop.

## Archive melange

A cream section headed "Melange" in large serif, introduced by the line "View other projects I have collaborated on and completed over the years." Four archive entries in a grid, each with a placeholder cover, a serif title, a category word, and a year:

1. "Nursefern branding" — Branding, 2023.
2. "Poppy website" — Website, 2022.
3. "Kit website design" — Website Design, 2023.
4. "Jollybrook" — Website, 2022.

A pill button labelled "View more work" links to a .example address. Hover on a cover uses the same gentle filter shift over 200ms ease as the dossiers.

## Contact footer

The final section returns to deep teal ink with cream text. A huge lowercase serif heading reads "let's chat", followed by the question "Are you ready to turn your brand into a unique and unforgettable experience?" Below, the email address is displayed as two stacked oversized lines, "hello@" and "marlowevale.example", as a single mailto link to hello@marlowevale.example. A row of small pill links lists fictional social profiles — LinkedIn, Twitter, Behance, Instagram, YouTube — every one pointing to a .example address. The footer closes with the line "Marlowe's world, by Marlowe Vale" and "© 2025 All rights reserved" in 0.75rem uppercase sans. A handwritten annotation near the heading reads "say hello, no pressure".

## §8A Motion Table

Evidence summary: rendered capture at desktop (1440×900) and mobile (390×844) viewports, reconciled against the homepage's own linked stylesheet and inline styles. Raw capture totals were 4,039 events on desktop and 809 on mobile; genuine started animations, after excluding consent, spinner, and preloader artifacts (none were present), were 2,001 on desktop and 415 on mobile. Nearly every genuine event is the same primitive: a 200ms ease CSS transition with zero delay, fired repeatedly as scroll- and pointer-linked inline styles update. No keyframe animation was observed running in either viewport, and no click targets were exercised, so menu, slider, and toggle timings beyond the shared transition are not recorded.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Custom cursor dot following the pointer (desktop) | Transform updates trailing the pointer; occasional opacity change | 200ms | ease | Rendered capture, the single most frequent event |
| Decorative dot clusters in hero and section edges, on scroll | Transform drift / gentle parallax lag | 200ms | ease | Rendered capture, both viewports |
| Hero top and bottom blocks, on load and scroll | Transform and opacity settle into place | 200ms | ease | Rendered capture, both viewports |
| Links, pills, and cards on hover | Background colour, colour, filter, and opacity shifts | 200ms | ease | Rendered capture plus stylesheet transition declarations of 0.2s |
| A small number of elements on hover/scroll | Filter change (saturation/brightness) | 200ms | ease | Rendered capture, minor share of events |
| One desktop element | Zero-duration state change | 0ms | ease | Rendered capture, single event; treat as instant |
| Menu overlay open/close | Full-screen overlay appears/disappears | not recorded | not recorded | No click exercised; use instant or the 200ms ease opacity transition |
| Testimonial slider change | Slide swap | not recorded | not recorded | Not exercised; use instant or the 200ms ease opacity transition |
| Mode toggle in header | Accent wash swap | not recorded | not recorded | Not exercised; use instant or the 200ms ease transition |
| Smooth scrolling behaviour | Eased page scroll | not recorded | not recorded | A smooth-scroll library is loaded but its settings were not measured; native scrolling is acceptable |
| Looping or keyframe animation | None observed | not recorded | not recorded | No keyframe animation ran in either viewport; do not add looping motion |
| Page-load intro sequence | No distinct intro beyond hero settle | not recorded | not recorded | Do not invent a preloader or staged reveal |

Implementation guidance: give interactive and decorative elements a single shared transition of all properties over 200ms with ease, and drive cursor, dot, and hero movement by updating transforms on pointer move and scroll. That one primitive reproduces the observed feel. Respect prefers-reduced-motion by disabling the cursor trail, dot drift, and transitions.

## Responsive

Measured breakpoints in the stylesheet are 991px, 767px, and 479px (with a large-screen adjustment from 1440px). Both desktop (1440×900) and mobile (390×844) viewports were captured and rendered the full page, so the behaviours below are grounded at those two sizes; the tablet range between them is inferred from the breakpoints rather than directly captured, and should be treated as breakpoint-inferred.

- Desktop (above 991px): three service cards in a row, four journal cards in a row, alternating dossier rows, split hero name bracketing the viewport, custom cursor active, centre header link visible.
- Tablet (768px to 991px, breakpoint-inferred): service and journal grids drop to two columns, dossier rows keep alternating but with narrower text columns, hero name scales down proportionally, centre header link may hide to protect the pill controls.
- Mobile (767px and below, confirmed at 390px wide): single-column stacking throughout, hero name lines stack left-aligned at reduced size, dossier cover above text, journal and archive cards full width, header reduces to the menu pill and mode toggle, custom cursor absent, section bottom padding stays generous but side padding remains about 20px.
- Small phones (479px and below): display headings step down again (section headings toward 3rem, card titles toward 1.5rem), pill buttons may stretch full width, and the stacked email lines in the footer shrink to fit without wrapping mid-word.

Text must never overflow its card or placeholder box at any width, and tap targets stay at least 44px tall on touch viewports.

## What does not exist

- No project detail pages, article pages, or separate about/process pages; this is one page with in-page anchors and .example placeholder links.
- No contact form, newsletter signup, booking calendar, shop, cart, or pricing table.
- No real photography, logos, client marks, or social feeds; every visual is a labelled placeholder box.
- No cookie banner, consent dialog, pop-up, chat widget, preloader, or spinner.
- No search, filtering, sorting, or account system.
- No looping background video, audio, or autoplaying media of any kind.
- No statistics counters, award badges, or client logo wall; the testimonials and project list carry the credibility.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main with one section per heading above, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not hardcode additional hex values. Implement the shared 200ms ease transition as a utility applied to links, pills, cards, dots, hero blocks, and the cursor. Drive the cursor and dot drift with pointer and scroll listeners that update transforms, throttled with requestAnimationFrame, and disable them under prefers-reduced-motion and on coarse pointers. The menu overlay, testimonial slider, and mode toggle are small self-contained scripts with proper aria-expanded, aria-label, and focus management; the overlay traps focus while open and returns focus to the menu button on close. Placeholder boxes are divs with role="img" and an aria-label matching their caption. All copy comes from this specification verbatim, including the repeated journal title.

## Verify

- Header block present with the fictional title, the exact sourceUrl, a canonical siteType, author tole, and at most five plain tags.
- No real brand, person, company, place, or domain name appears anywhere outside the sourceUrl line; every link is an in-page anchor or a .example address, and the only email is hello@marlowevale.example.
- At most seven distinct hex colours in the entire build, matching §1, with tints made by opacity.
- Hero shows the split name, portrait placeholder, positioning statement, and dot row within a 90vh bottom-anchored section.
- All sections appear in order: header/menu, hero, about, services, dossiers with six projects, journal with four cards, process with three stages, testimonials with five slides, archive with four entries, contact footer.
- Motion matches §8A: 200ms ease transitions for cursor, dots, hero settle, and hover states; nothing loops; unrecorded interactions are instant or use only that transition; no invented durations anywhere.
- No cookie banner, preloader, spinner, pop-up, or chat widget exists in the build.
- Layout holds at 1440px, 991px, 767px, 479px, and 390px widths with no horizontal scroll, no overflowing text, and tap targets at least 44px on touch sizes.
- Keyboard-only navigation reaches every link and button with a visible focus outline, the menu overlay traps and returns focus correctly, and prefers-reduced-motion disables drift and transitions.
