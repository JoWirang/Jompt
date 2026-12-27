---
title: Loosely Studio — Websites Built With Leading Designers
sourceUrl: https://baggy.studio/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, ecommerce, cream, carousel
---

# Loosely Studio — Websites Built With Leading Designers

## Role

You are a front-end developer building the homepage for Loosely Studio, a fictional small development studio that partners with independent designers to build original, conversion-focused commerce websites. The page is a long, quiet, editorial scroll on a warm off-white ground: a fixed pill-shaped header, a full-height hero carrying one large statement and one wide project visual, a featured-project case study, a draggable carousel of client work, a rotating testimonial panel, a four-part services explorer, a studio section with team locations, a journal article row, a social follow block, and a full-height footer with an oversized wordmark. Every client, designer, person, place, quote, article, and project is invented. Every photograph, film loop, logo, portrait, and product shot is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a calm, confident workshop rather than a loud agency billboard. The palette is almost entirely warm paper, deep espresso brown, and white, so the colour and energy come from the project imagery inside rounded frames. Type does the talking: large tight sans-serif statements at 42px on phones and 60px on wider screens, a light serif voice for longer editorial lines, and small mono labels for metadata. Corners are generous — 15px on cards and media, fully round on pills and buttons — while hairlines and 10px side padding keep the grid feeling precise. Motion is restrained and mechanical: media fades in over 300ms, arrows rotate over 500ms on hover, the menu panel slides over a full second on a steep exponential curve, and in-page jumps glide for 1600ms. Success means the page reads as spacious, warm, and meticulously organised, with nothing shouting and every interactive element answering with a small, exact movement.

## Rules

- Fictional content only. The studio is "Loosely Studio". Invent every client brand, design partner, testimonial author, team member, city pairing, article title, date, and statistic. Do not use any real studio, client, publication, person, or product name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — pendant lamps over a fictional dining table, warm daylight]`, `[VIDEO PLACEHOLDER — silent loop of a fictional skincare product page scrolling]`, `[LOGO PLACEHOLDER — fictional wordmark]`. Placeholder boxes may carry flat warm tones from the palette so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `hello@loosely.example` and `https://loosely.example/work`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation. A plain "Privacy Policy" text link in the footer is allowed; no banner accompanies it.
- No proprietary font names. Describe and implement type by character only (see §1) using openly licensed equivalents: a medium grotesque sans, a light book serif, and a plain mono.
- Colour is restricted to the measured palette in §1: warm off-white, espresso brown, white, and one dark umber used only for small cursor glyphs. Do not invent accent colours; saturated colour may exist only inside labelled placeholder artwork, never in chrome, text, or controls.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The page scrolls vertically as one document. Horizontal movement exists only inside the work carousel and the services explorer. Everything reachable by hover must also be reachable by tap, focus, and keyboard, and the layout must hold together on a 390px-wide phone.

# Replica Specification

## §1 Palette and type

Measured palette — four colours; everything else is opacity over these:

| Role | Hex | Usage |
|---|---|---|
| Warm paper | `#fcfcf8` | Page ground, light text on brown, theme colour |
| Espresso brown | `#2a160d` | Primary text, dark panels, pills, footer ground accents |
| White | `#ffffff` | Card grounds, text on brown, borders on dark |
| Dark umber | `#44311b` | Small left/right arrow cursor glyphs over the carousel only |

The screen is overwhelmingly warm paper with espresso text. Dark sections invert cleanly: espresso ground, paper or white text, hairline borders in the opposing colour at full or reduced opacity. Translucent variants are the same colours at reduced opacity — for example black at 10% behind the open menu, white at 0% becoming solid white for a status dot, and secondary labels at about 60% opacity. There is no accent colour anywhere in the chrome; if a button needs emphasis it goes solid espresso with paper text, or stays an outlined pill. Selection and focus states should invert within the same pair rather than introducing a new hue.

Type character, three voices:

- **Sans (primary).** A clean grotesque sans-serif at medium weight (500) for statements, headings, navigation, and buttons, with a bold (700) cut available for rare emphasis. Letter-spacing is tight: about −0.01em on large headings and body labels, −0.02em on serif display lines. Line-height is 1.0 on display sizes and about 1.3 on paragraph text.
- **Serif (editorial).** A light book serif at weight 300–400 for longer, softer lines: article headlines, testimonial-adjacent copy, and italic-feeling asides. It never carries navigation or buttons.
- **Mono (metadata).** A plain monospace at regular weight for small labels such as reading time, categories, and index numbers, typically 14px rising to 16px on wider screens.

Measured size scale: 10, 12, 14, 16, 18, 20, 24, 32, 36, 42, 48, 50, 60, and 80px. In practice the homepage uses 14px body text on phones stepping to 16px at 800px and wider; 24px for card titles and service names; 36px serif article headlines stepping to 48px; and 42px section statements stepping to 60px at 800px. The footer wordmark is the largest element on the page and may use the 80px step or scale fluidly beyond it. Small pill labels sit at 10px on phones and 12px on wider screens. Page side padding is 10px on phones and 16px from 800px; the recurring gap unit is 10px, widening to 16px on larger screens. Media and card corners are 15px; small inner images may use 7–10px; pills, dots, and round buttons are fully round. Hairlines are 1px.

## §2 Fixed header, menu, and newsletter pill

A fixed header sits at the top of the viewport, full width, stacked above all sections, and is pointer-transparent except for its own controls, so it never blocks the page beneath. Its bar is 66px tall. On wide screens (1200px and up) the bar shows the studio wordmark at the left, a centred group of navigation links — "Work", "Studio", "Contact", "Careers" — and a round "Menu" pill at the right; below 1200px the bar compacts to wordmark and menu pill. A visually hidden "Skip to main content" link is the first focusable element. Navigation labels rest without underlines and gain an underline on hover; the underline change itself has no recorded duration, so treat it as instant unless estimated in code comments.

Activating "Menu" opens a full-width menu panel that slides down over the page. The panel's movement is the page's signature gesture: a transform transition of 1000ms on `cubic-bezier(0.87, 0, 0.13, 1)`, a steep exponential curve that starts slowly, rushes, and settles hard. Closed, the panel rests translated up by its full height plus the 66px header offset, so no sliver shows. Behind it on screens 800px and wider sits a full-screen dim layer of black at 10% opacity that acts as a close button; on phones the panel itself carries the close affordance. Inside the panel, the same four navigation links repeat at large size alongside an index list and a newsletter prompt reading "Interested in our newsletter?" with an email field in a fully rounded pill. Submitting the newsletter swaps the field content for a short confirmation or error line — fictional copy such as "Stoked, thank you!" or "Whoops, something went wrong." — fading in over 300ms, while the pill container slides horizontally over 800ms (see §8A). A small 13px round status dot beside the field transitions its background colour over 300ms between transparent and solid white as state changes. The menu must close on Escape, return focus to the Menu pill, and never trap scroll behind it on phones.

## §3 Hero

The hero fills the first viewport: its height is the viewport height minus the 66px header, so the statement and visual together exactly fill the opening screen. At the top, one large sans statement at 42px (60px from 800px), tight-tracked, reading in the fictional voice: "We collaborate with leading designers to build original, conversion-focused websites." A small underlined "Learn more" link sits with the statement and smooth-scrolls to the featured project. Below, a wide project visual fills the remaining width inside a 15px-rounded frame — a labelled placeholder for a warm interior photograph — with a caption row naming a "Featured Project", the fictional client, and a one-line description such as "Made-to-order lighting, bridging worlds old and new." The hero image is eager-loaded in spirit: it starts transparent and fades to full opacity over 300ms on `cubic-bezier(0.4, 0, 0.2, 1)` once ready, the same fade every image and video on the page uses. The statement itself is simply present, while the header wordmark lines settle on load: opacity over 300ms after a 500ms delay with a 700ms transform settle on the standard curve (see §8A). No split-text or parallax is specified. Side padding matches the global 10px/16px rule, and the caption text is 14px stepping to 16px.

## §4 Featured project

Directly under the hero, a featured-project section presents one case study in depth. A metadata row in small type lists "Project", the fictional client name, "Design Partner", two or three invented designer names, and a season such as "Summer 2024", arranged in a twelve-column grid on wider screens and stacked on phones. A short paragraph in 16–20px text explains the engagement — for example, that the client is a contemporary lighting studio whose expansive catalogue created structural challenges the team solved — followed by an underlined "Learn more" link. Beside or below the text, a cluster of media placeholders shows the project: one large frame and smaller supporting frames, each 15px-rounded, each fading in over 300ms with the standard curve. Hovering a linked frame reveals a small circular arrow badge whose arrow rotates 48 degrees over 500ms; the badge itself fades with the group-hover opacity rule in §8A. The section ground stays warm paper; a hairline separates it from the hero caption. Nothing autoplays with sound; any film placeholder is a silent muted loop.

## §5 Our Work — title block and project carousel

A title section introduces the work index: an oversized two-word heading, "Our" and "Work", set at 42px/60px and pushed to opposite ends of the row so the words frame the full width, with a supporting sentence beneath — "We build and deploy innovative user experiences, find solutions to complex technical requirements, and enable growth." — in 16–24px text. The same title pattern repeats later for services and studio, so build it as one reusable block.

Below it, the project carousel is the page's main interactive surface: a horizontally draggable strip of tall portrait cards. Each card is a 15px-rounded media frame (portrait ratio, roughly 400×679 at desktop sizes) with the client name and category beneath or overlaid — fictional entries in the pattern of "Skincare", "Apparel", "Home", "Food & Drink", "Haircare" — plus a small "Learn more" or "Open in new tab" affordance. Some cards carry a silent looping video placeholder instead of a still; video and image crossfade with the same 300ms opacity rule. On phones each card spans about 85% of the viewport width so the next card peeks in; from 800px roughly three cards show, and from 1200px roughly four. Dragging uses grab and grabbing cursors on fine pointers, and hovering the left or right half of the strip swaps in a small custom arrow cursor glyph in dark umber pointing in the scroll direction. Card arrow badges rotate 48 degrees over 500ms on group hover, and secondary labels rest at 60% opacity, rising to full on hover over 300ms. A closing card or trailing link asks "Want to work with us?" with a "Say hello" pill. The carousel must also work with keyboard arrows when focused and with native swipe on touch; its drag physics and snap timing were not recorded, so any easing there is an estimate to be marked in code.

## §6 Testimonials

A reviews section presents client quotes one at a time in a tall panel — full viewport height on phones, about 621px tall from 800px — on the warm paper ground. Each testimonial pairs a large quote in 24–36px text with an attribution block: invented author name, invented city, and a "Client" label with the fictional brand. Four testimonials rotate in the measured pattern, praising responsiveness, organisation, front-end craft, and long-term support, each in the studio's fictional voice. A round "Next" button advances the quote; the outgoing and incoming quotes crossfade or slide — the exact transition was not separately recorded, so implement a 300ms opacity crossfade with the standard curve and mark it as an estimate. The panel keeps generous empty space around the quote; there are no star ratings, logos row, or progress dots specified. Advancing past the last quote wraps to the first. The Next button is a real button with a visible focus ring, and the quote region announces changes politely to assistive technology.

## §7 Our Services — four-part explorer

The services title block repeats the §5 pattern: "Our" and "Services" at opposite ends of the row, with the sentence "We offer technical scoping, top-notch development, and uninterrupted ongoing support all in one place." Below, four service tabs — "Scope", "Strategy", "Build", "Support" — act as an explorer: selecting one shows its panel while the others rest as labelled rows or pills. Each panel contains an "About" label, two paragraphs of fictional service copy in 14–16px text, and two example project cards (name plus category, with "Open in new tab" affordances) followed by the prompt "Interested in seeing more work within this service type?" and a "See more" link. The copy pattern is: Scope clarifies objectives, technical strategy, and budget for teams with a vision but no route; Strategy helps teams decide where to invest and what standards to set, including sustainability and carbon-footprint stewardship; Build is the comprehensive ground-up development offering covering front-end interface and content management, with regular status updates; Support nurtures long-lasting relationships, structural integrity, and performance after launch. Panels change with a horizontal slide in the measured implementation; the slide duration was not recorded, so use the 500ms step as a marked estimate. On phones the tabs stack and panels read as a single column; from 800px the example cards sit side by side. Only one panel is open at a time, tabs are real buttons with selected state exposed, and arrow keys move between tabs.

## §8 Our Studio, journal, and follow block

The studio section opens with the title pattern again — "Our" and "Studio" framing the row — followed by a paragraph describing a small team of developers and project managers whose technical skill is complemented by creative problem solving and attention to detail. A statistics row states three fictional figures in large type: "6 Employees", "4 Locations", "4 Countries". Beneath, a team list pairs invented first names with invented cities — six entries in the pattern of "Lily, Leeds" but with fully fictional name-and-city combinations — each row separated by a hairline, with small portrait placeholder thumbnails that fade in over 300ms. A horizontal fade mask softens the left edge of any scrolling row in this section, grading from the paper ground to transparent over the first 5% of width.

The journal block presents article cards: a serif headline at 36px stepping to 48px with −0.02em tracking, a mono metadata line with category, date, and reading time such as "Learning — 16 April 2026 — 15–18 minutes of reading", a "See article" link, and a portrait image placeholder (roughly 300×376) with 15px corners. Article excerpt text clamps to four lines on phones and three lines from 800px, with an ellipsis. Headlines follow the pattern of craft essays — accessibility practice, preparing designs for development, headless versus templated commerce — with invented titles and authors. A follow block then asks visitors to stay up to date, with a "Find us on" label and a social link pill; the link target is fictional and uses a `.example` address. No embedded social feed, follower counts, or third-party widgets appear.

## §9 Banner and footer

A banner section carries one last call to action — "Want to work with us?" with a "Say hello" pill — before the footer. The footer is a full-viewport-height panel on phones and about 660px tall from 800px, on the warm paper ground with espresso text. It contains the navigation repeated ("Studio", "Work", "Contact", "Careers"), the contact prompt, a copyright line in the pattern "All Rights Reserved. © Loosely Studio, LLC.", a "Privacy Policy" text link, and an oversized wordmark spanning the width at the bottom, set in the medium sans at the largest scale on the page. The wordmark is text, not an image, and it may crop slightly at the baseline for effect. Footer links underline on hover with no recorded duration. There are no sitemap columns, newsletter form repeats, award badges, or social icon rows beyond the single follow link in §8. The page ends at the wordmark; nothing floats above it except the fixed header, which remains available throughout the scroll.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Loading, font-swap, and consent-machinery transitions observed during capture are artifacts and are excluded from the genuine motion counts and from this specification; no consent UI is replicated.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Images and video placeholders, ready / in view | Opacity 0→1 fade-in | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop + mobile |
| 1a | Header wordmark lines, load | Opacity fade with transform settle | 300 opacity; 700 transform | 500 on opacity | cubic-bezier(0.4, 0, 0.2, 1) | Rendered desktop + mobile |
| 1b | Card overlay label row, hover / reveal | Opacity fade | 300 | 0 | ease | Rendered desktop |
| 1c | Slider track (services / testimonial), advance | Transform slide | 700 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Rendered mobile |
| 2 | Card secondary labels, group hover | Opacity 60%→100% | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet measured |
| 3 | Card arrow badge, group hover | Arrow rotates 48 degrees | 500 | 0 | not recorded | Stylesheet measured |
| 3a | Plus/minus toggle icon, open / close | Icon bar rotates 90 degrees | 500 | 0 | ease | Rendered desktop |
| 4 | Menu panel, open / close | TranslateY slide over page, closed offset −100% − 66px | 1000 | 0 | cubic-bezier(0.87, 0, 0.13, 1) | Rendered desktop + mobile |
| 5 | Newsletter pill container, state change | Horizontal slide | 800 | 0 | not recorded | Rendered desktop + script literal |
| 6 | Newsletter confirmation / error line, submit | Opacity fade-in | 300 | 0 | not recorded | Script literal |
| 7 | Newsletter status dot, state change | Background colour transparent↔white | 300 | 0 | not recorded | Stylesheet measured |
| 8 | In-page anchor jump (Learn more, nav) | Smooth scroll to section | 1600 | 0 | not recorded | Script literal |
| 9 | Navigation and footer links, hover | Underline appears | not recorded | 0 | not recorded | Observed state change only |
| 10 | Work carousel, drag / swipe | Horizontal strip movement, grab cursors, arrow cursor glyphs | not recorded | 0 | not recorded | Observed behaviour only |
| 11 | Testimonial Next button | Quote change | not recorded | 0 | not recorded | Observed state change only |
| 12 | Services tab selection | Panel slide / swap | not recorded | 0 | not recorded | Observed state change only |
| 13 | Accordion-style rows, where used | Height open / close | 200 | 0 | ease-out | Stylesheet measured |
| 14 | Marquee strip, where used | TranslateX 0→−100%, linear, infinite, pause on hover | not recorded | 0 | linear | Stylesheet measured |
| 15 | Reveal-on-scroll elements | Opacity 0→1 as sections enter | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet measured |
| 16 | Reduced-motion preference | Durations collapse toward 0 | 0 | 0 | — | Stylesheet measured |

Notes: two curves carry the whole page. The everyday curve is `cubic-bezier(0.4, 0, 0.2, 1)` at 300ms for every fade — media, labels, reveals — so the page feels uniformly soft. The ceremonial curve is `cubic-bezier(0.87, 0, 0.13, 1)` at 1000ms, reserved for the menu panel, and it should feel noticeably more dramatic than everything else. The 1600ms smooth-scroll glide is the longest everyday motion and must not be shortened to a native jump. Arrow rotation at 500ms sits between the two registers: slower than a fade, faster than the menu. Anything marked "not recorded" is a deliberate gap, not an invitation to present an estimate as fact.

## Responsive

Measured breakpoints: 400px, 600px, 800px, 1000px, 1200px, and 1400px, plus hover-capability and pointer-type queries. The 800px step is the main layout change; 1200px changes the header; the others adjust spacing, card counts, and maximum widths.

- **800px and wider**: body text steps 14px→16px; section statements 42px→60px; serif headlines 36px→48px; side padding 10px→16px; gaps 10px→16px; featured metadata becomes a twelve-column grid; testimonial panel height settles near 621px; footer height near 660px; menu dim layer appears; carousel shows about three cards; article excerpts clamp to three lines.
- **Below 800px**: single-column stacking throughout; carousel cards span about 85% of viewport width with the next card peeking; testimonial and footer panels are full viewport height; hero height is viewport minus 66px; pill labels at 10px; excerpts clamp to four lines.
- **1000px and wider**: centred content columns gain breathing room, with larger vertical padding around title blocks and the option of centred narrow text columns flanked by flexible space.
- **1200px and wider**: header shows the full centred navigation group; below it, wordmark plus Menu pill only. Carousel shows about four cards.
- **1400px and wider**: editorial text columns widen slightly (for example a serif headline measure growing from about 450px to about 530px); proportions otherwise hold.
- **Pointer capability**: grab cursors, custom arrow cursors, arrow-badge rotation, and label brightening apply under hover-capable fine pointers. On coarse pointers every action remains reachable by tap — menu, carousel swipe, testimonial Next, service tabs — and no content is hover-only.
- **Reduced motion**: fade and slide durations collapse to 0, the menu appears without travelling, smooth-scroll jumps become instant, marquee strips rest, and silent video placeholders show their poster frame. Content must never depend on animation to become visible.
- Honest limits: behaviour in landscape phones, foldables, split-screen windows, and very short desktop windows was not separately verified. Carousel drag physics, testimonial transition timing, and services panel slide timing were not recorded and remain estimates. The capture traversed the full page height at desktop and phone widths and hovered visible controls, but it did not submit forms, complete a newsletter signup, or traverse every tab and testimonial state, so those end states are specified from structure rather than observed completion.

## What does not exist

- No cookie or consent banner, no privacy notice overlay, no chat widget, no tracking prompt, no exit-intent modal.
- No hero headline animation, split-text reveal, parallax background, or scroll-jacking; the document scrolls natively.
- No accent colour, gradient chrome, drop shadows on cards, or dark-mode toggle; paper, espresso, and white only.
- No pricing table, checkout, cart, search field, filter tabs for work, or client logo wall.
- No star ratings, review scores, follower counts, embedded social feed, or third-party widgets.
- No real photography, real logos, real client or designer names, or real contact details — labelled placeholders and fictional copy only.
- No autoplay sound; film placeholders are silent muted loops with poster frames.
- No sitemap footer columns, award badges, or back-to-top button; the oversized wordmark ends the page.

## Build

Single-page site with a fixed 66px header and a native vertical scroll. Structure in order: skip link, header (wordmark, centred nav from 1200px, Menu pill), sliding menu panel with dim layer and newsletter pill, hero (statement, Learn more, wide visual, featured caption), featured project (metadata grid, paragraph, media cluster), Our Work title block, draggable project carousel, testimonial panel with Next button, Our Services title block, four-tab services explorer, Our Studio title block with statistics and team list, journal article cards, follow block, call-to-action banner, and full-height footer with oversized wordmark. Coordinate state through a small store: `menuOpen`, `newsletterState`, `activeTestimonial`, `activeService`, plus carousel scroll position.

Implementation notes: every image and video placeholder fades from opacity 0 to 1 over 300ms on `cubic-bezier(0.4, 0, 0.2, 1)` when ready or entering view; secondary card labels rest at 60% opacity and brighten on group hover over the same 300ms; arrow badges rotate 48 degrees over 500ms. The menu panel transitions transform over 1000ms on `cubic-bezier(0.87, 0, 0.13, 1)` between its closed offset of −100% − 66px and rest, with a black-at-10% dim layer from 800px. Newsletter state changes slide the pill container horizontally over 800ms, fade the confirmation line in over 300ms, and transition the 13px status dot's background over 300ms. In-page jumps animate scroll over 1600ms rather than jumping natively. The carousel is a native horizontal scroller enhanced with pointer drag, grab/grabbing cursors, and directional arrow cursor glyphs in dark umber on fine pointers. Type: medium grotesque sans for statements and UI, light book serif for editorial lines, plain mono for metadata; 14px body stepping to 16px at 800px, statements 42px→60px, serif headlines 36px→48px, tracking −0.01em to −0.02em. Palette restricted to the four measured colours plus opacity. Corners 15px on media and cards, fully round on pills. Respect `prefers-reduced-motion` as specified in Responsive. Keyboard: skip link first, menu traps focus while open and closes on Escape, carousel and tabs are arrow-key navigable, testimonial Next is a real button, focus is visible against both paper and espresso grounds. Performance: lazy-load below-fold placeholders, pause off-screen video loops, and never let fades block interaction. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: warm paper ground, fixed 66px header, hero statement at 42px on a phone and 60px at desktop width, wide hero visual fading in over 300ms, featured caption beneath; nothing overlaps the header.
2. Menu: Menu pill slides the panel down over 1000ms on the steep exponential curve; dim layer appears from 800px; Escape and dim-layer activation close it and return focus; newsletter pill slides over 800ms on state change with a 300ms confirmation fade and status-dot colour change.
3. Featured and work: metadata grid lists project, design partner, and season; Our Work title words frame opposite ends of the row; carousel drags and swipes with grab cursors and directional arrow glyphs, cards about 85% wide on phones, three across from 800px, four from 1200px; arrow badges rotate 48 degrees over 500ms on hover; labels brighten from 60% over 300ms.
4. Testimonials and services: Next advances through four quotes and wraps; four service tabs switch panels with About copy, two example cards, and a See more prompt; only one panel open at a time; tabs work by keyboard.
5. Studio and journal: statistics row, six team rows with hairlines, serif article headlines at 36px/48px with mono metadata and clamped excerpts, follow block with a `.example` link, no embedded feed.
6. Footer: banner call to action, repeated navigation, copyright line, Privacy Policy text link, oversized wordmark ending the page; footer about 660px tall from 800px and full-height on phones.
7. Motion audit: everyday fades are 300ms on `cubic-bezier(0.4, 0, 0.2, 1)`; menu is 1000ms on `cubic-bezier(0.87, 0, 0.13, 1)`; anchor jumps glide 1600ms; estimates for unrecorded timings are marked as estimates in code, never presented as measured.
8. Responsive: at 390px everything stacks, padding is 10px, statements are 42px, and no horizontal page scroll appears; at 1440px the header shows centred navigation, statements are 60px, and the carousel shows four cards; reduced motion collapses durations and rests marquees and video loops.
9. Content audit: palette contains only the four measured colours plus opacity; no real studio, client, designer, or person names anywhere; every email and link is `.example`; every image, film, logo, and portrait is a labelled placeholder; no consent, newsletter-modal, or chat UI exists beyond the menu's own newsletter pill.
