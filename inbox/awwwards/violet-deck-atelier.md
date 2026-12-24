---
title: Violet Deck Atelier — Presentation Design Agency
sourceUrl: https://laboiteaslides.fr/
siteType: Agency & Studio
author: tole
tags: presentation design, agency, bold typography, violet, motion
---

# Violet Deck Atelier — Presentation Design Agency

## Role

You are a senior creative developer building a single-page marketing site for a fictional presentation-design agency. The page must feel like a poster that learned to scroll: enormous condensed uppercase headlines, a saturated violet-and-deep-navy palette with candy accent colours, rounded pill geometry everywhere, glassy floating badges, and long, luxurious ease-out motion on almost every reveal. Nothing on the page is timid — type is oversized, spacing is generous, cards are fat and rounded, and the copy speaks in confident superlatives about turning ordinary presentation software into a business weapon.

## Goal

Recreate the structure, visual system, and motion character of the reference homepage as an original fictional brand: a presentation-design studio that sells strategy, design, templates, training, and interactive formats to large organisations. A visitor should leave understanding four things within one scroll: the studio is a specialist (one tool, mastered completely), it is certified and process-rigorous, it has proof (repeat clients, volume, zero missed deadlines), and the next step is a quote request. Every section exists to stack one more layer of that proof before the final contact call to action.

## Rules

- All brand names, people, clients, places, statistics, dates, prices, and copy are fictional. Invent them in the same spirit; never reuse real-world names or claims.
- Media are labelled placeholder boxes with descriptive captions (for example `[Placeholder image: team applauding in a bright studio]`), never external image URLs.
- Contact links use `.example` addresses only, for example `hello@violetdeck.example`.
- Do not build a cookie or consent banner of any kind.
- Motion timings in §8A are measured values; implement them as written and do not invent additional millisecond figures. Where a row says "not recorded", choose a tasteful default and do not present it as measured.
- Honour `prefers-reduced-motion` by collapsing reveals to simple fades.
- The layout is a fluid 12-column grid on desktop collapsing to a single column under roughly 768 px; root font size scales fluidly with viewport width so the giant display type shrinks proportionally instead of wrapping awkwardly.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours maximum, use exactly these):

- Primary violet `#6630ff` — buttons, headline accents, hover fills, selection colour, the dominant brand field.
- Deep navy `#120042` — body text, dark section backgrounds, footer field; also used at low opacity for hairlines and soft shadows.
- White `#fff` — page background and text on dark fields.
- Sky cyan `#29daff` — secondary accent for badges, highlights, and one expertise category.
- Magenta pink `#ff61f8` — secondary accent for stickers, highlights, and one expertise category.
- Signal green `#70f74a` — secondary accent for success states, badges, and one expertise category.
- Pale lilac `#f5f1ff` — tinted panel background behind editorial text blocks and cards on white.

Colour behaviour: the page alternates white fields, pale-lilac panels, saturated violet blocks, and deep-navy blocks. Accent colours appear in small, loud doses — a sticker, a category tag, a highlight swipe behind a word — never as large quiet backgrounds. Translucent white and translucent navy overlays create the glass effect on floating badges, combined with a strong backdrop blur (measured blur values step from a light 7 px up to a heavy 90 px for large glass panels; 24 px is the common card value).

Typography, by character only:

- Display face: a tall, condensed, poster-like grotesque with tight apertures and heavy weight, always uppercase, line-height at or just below 1, slight negative letter-spacing. It carries every headline, the giant footer wordmark, section labels, and big numerals. A size scale is defined in the system roughly equivalent to 52 / 56 / 64 / 96 / 112 / 164 / 252 px at full desktop width; the hero statement uses the top of that scale and section headlines sit around 60–120 px.
- Text face: a neutral humanist sans, regular to medium weight (400–600), comfortable 1.3–1.4 line-height for paragraphs, used for body copy, navigation, buttons, and captions. Small labels are 12–15 px, often uppercase with wide tracking for eyebrows and tags.
- Numerals in statistics are set in the display face so figures read as headlines, not data.

Geometry: corners are generously rounded throughout — cards and panels around 32 px radius, buttons and pills around 24 px (fully pill-shaped at typical heights), small chips around 16 px. Buttons are 56 px tall pills with 32 px horizontal padding; round icon buttons are 56 px circles. Gaps follow an 8 px rhythm, most commonly 8 / 16 / 24 / 32 / 48 / 56 px. Section vertical padding is lavish, commonly 152–200 px on desktop. Content text columns cap around 930 px measure inside the 12-column grid with wide side margins (about 48 px desktop, 16–25 px small screens).

## Header and full-screen menu

A fixed header floats over the page: wordmark at the left (display face, compact), a pill "Request a quote" button and a round menu trigger at the right, plus a small language switcher (two-letter codes). The header hides on scroll down and returns on scroll up (see §8A). The menu trigger icon rotates into a close state when open. Opening the menu reveals a full-screen overlay in deep navy or violet containing: primary navigation in huge display type (Home, Work, About, Method, Resources, Contact, Careers), a featured panel promoting an interactive-conference offer with a "Discover" link, a white-paper card ("Four ways to win attention in one minute"), a featured case-study card, a list of office cities in small text, social links, and an "Expertise" column listing seven services (Presentations, 360 Communication, App-like Navigation, Motion Decks, VR Seminars, AI Solutions, Training & Coaching). The overlay content items stagger in; closing fades the whole menu out.

## Hero

The hero fills the first viewport on white, with an animated abstract canvas layer behind the type (soft violet/cyan/green shapes drifting — placeholder: a labelled canvas region with a note describing slow-moving gradient blobs). The statement is set in the display face at maximum scale across several lines, mixed colour: most words deep navy, key words violet, one phrase underlined or highlighted with an accent swipe. Fictional copy in the same spirit, for example: "THE BEST IDEAS SHAPE TOMORROW — WHEN THEY ARE PRESENTED WELL", followed by a smaller supporting line claiming the studio is the only quality-certified agency devoted entirely to presentation software and turns it into a lever for business impact. Floating glass badges (certification mark, review stars, specialist badge) hover at the edges of the type block, slightly rotated like stickers. A rotating circular scroll indicator sits near the bottom, its ring text turning continuously. Headline lines reveal with a masked line-rise (see §8A); badges and supporting copy fade/scale in on a long staggered timeline.

## Proof strip and impact statement

Directly under the hero, a statement block pairs a medium display headline ("A presentation agency and impact activator") with two columns of editorial body text explaining the specialism: one universal tool, mastered completely, rivalling full-service agencies. Inline highlighted phrases in violet break up the paragraphs. This is followed by a proof headline about repeat business (fictional figure, e.g. "Proof it works: 82% of clients come back") with a paragraph naming long-running fictional client relationships and a pill link to the work index. A second proof block covers delivery volume (fictional, e.g. "400+ decks a year, zero late") with supporting copy about process rigour.

## Three poles of the studio

A section explaining the studio's structure in three parts — Project pole (client liaison and scheduling), Studio pole (designers and motion specialists), Direction pole (founders and operations) — presented as an interactive track: three large labels, and selecting or scrolling activates one at a time, its background colour washing in while its definition list expands. Include fictional team composition numbers (for example a core team of fourteen growing to a network of forty specialists). Each pole gets a short paragraph; the active pole is visually dominant and the others recede.

## Use cases — "You need a presentation agency for…"

Six need-based cards in a grid, each with a question headline and a short paragraph: sales presentations, conventions and seminars, press conferences, financial presentations, any other communication support, and creating a live experience (polls, gamification, live camera). Cards are pale-lilac or white with fat rounded corners, a small accent-coloured icon or number, and a closing line underneath stating that whatever the objective, audience, or message, the studio accompanies every project. Hovering a card lifts its accent treatment (timing not recorded — keep it subtle).

## Templates and training

Two editorial sections with the same anatomy: display headline, two-column body copy with highlighted phrases, and a supporting visual placeholder. The first sells fully bespoke presentation templates (standardise communications, save teams time, preserve brand identity). The second sells training and coaching: a bulleted list of four course topics (writing help, template onboarding, clear and captivating design, animation), a named fictional trainer with a short biography line, a two-hour basics format, and a call to action for programmes.

## Complete offer index

A dense index section listing the full offer in two groups. First group, deliverable types in a tag cloud or ruled list: sales, corporate, financial, event, marketing, HR, and pitch presentations, template design, motion decks, live interaction, immersive VR, training. Second group, the ten-plus combined skills per deliverable: project management, editorial direction, art direction, layout, animation, video, image retouching, generative AI, 3D modelling, on-site delivery, speaking coaching. Items are pills or list rows with hairline dividers; hovering a row shifts its label colour.

## Selected work

A work grid of eight fictional case cards. Each card: a large rounded image placeholder (labelled with the scene, e.g. "audience member using an interactive deck on a touch table"), client name in display type, and a category tag (Corporate, Template, Sales, Event, Marketing, Finance). Cards alternate sizes in an editorial rhythm rather than a uniform grid, and the image inside each card scales slowly on hover while the title colour transitions. A headline above the grid reads, in spirit, "One tool, infinite possibilities", with a pill link to all work. Client names, sectors, and imagery are all invented.

## Statistics marquee and quality badges

A repeating marquee strip in display type separated by bullet dots, fictionalised, for example: "SINCE 2004 ● QUALITY CERTIFIED ● 5/5 CLIENT REVIEWS ● 8,500+ PROJECTS ● 82% REPEAT CLIENTS ● CERTIFIED SPECIALISTS". The strip scrolls continuously (exact period not recorded). Below it, a technology statement block ("Use the latest technology and AI to amplify your most important messages") and four stat cards: only certified specialist agency, repeat-client percentage, review score, certified specialists — each with a one-line explanation covering on-time delivery, budget stability, and renewal trust. Three badge placeholders (review stars, quality certification, software specialist) sit in a row with captions and fictional years.

## Expertise router

A list of expertise routes — Presentations, 360 Communication, App-like Navigation, Motion Decks, VR Seminars, AI Solutions, Training & Coaching — each row a large display-type label with a small index number. Hovering a row fades its label and reveals a floating image preview that scales in slowly beside the cursor side of the list; leaving reverses it. A headline frames the section, in spirit "Push past every limit of presentation software", with an "Learn more" pill. On touch devices the rows simply stack with static thumbnails.

## Team statement and resources

A short manifesto block: a display headline in the spirit of "Always rigorous. Never formulaic.", one paragraph about a team combining reflection with a taste for the unexpected, and a team photograph placeholder. Then a resources section: headline "Our latest resources", a "See all resources" pill, and three article cards with category tag, fictional date, and title (for example gamification in training decks, a sales-presentation case study, gaining autonomy with templates). Cards show a skeleton shimmer only while loading; do not ship a permanent shimmer.

## Testimonials

A "They trust us" section with six fictional testimonial cards: quote, first name plus initial, and role/company-type line. Cards sit in a masonry or offset grid on a tinted field, quotes in text face at reading size, names in medium weight, roles in muted small caps. No star graphics inside cards; the review proof already lives in the badges section.

## FAQ

A two-column FAQ: left column holds the headline "Questions? We answer." and a contact pill; right column is an accordion of roughly a dozen fictional questions covering collaboration process, what to send for a fast quote, client types, timelines, pricing model (day-rate based), confidentiality and NDAs, why choose the studio, large-event capacity, content editing, client control over files, other software, main contact, one-week and 48-hour turnarounds, revisions, and free creative work. One answer open at a time; the disclosure icon rotates and the answer region expands smoothly. A "See more questions" control reveals the remainder.

## Final call to action and footer

A closing block on violet or deep navy: giant display headline in the spirit of "Ready to transform your impact?", a white pill "Contact us" button, and a row of presentation-type words (sales / corporate / event / pitch / HR / marketing / financial) as large outlined or muted labels. The footer continues the dark field: giant wordmark spanning the width, columns for navigation, expertise, office cities, and contact email (`hello@violetdeck.example`), social links, legal links (legal notice, privacy policy), and a copyright line with a fictional year. Footer labels fade on hover.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; "not recorded" means no measured value was observed.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Headline lines on load / scroll into view | Masked line rise, translateY 130% → 0, stagger 110 ms per line | 3700 ms | Custom ease-out curve (fast start, very long soft settle, slight overshoot past 1.0 before resting) | Script literal |
| Supporting copy group fade | Opacity 0 → 1, delay 1000 ms, stagger 150 ms | 7000 ms | Same custom ease-out | Script literal |
| Hero intro elements | Scale/translate/opacity settle, stagger 50–90 ms, offsets 150–400 ms | 1700–2700 ms | Same custom ease-out | Script literal |
| Intro progress strokes | Progress 0 → 1, offset 200 ms apart | 2900 ms | Same custom ease-out | Script literal |
| Word/character reveal on scroll | TranslateX 100% → 0 with opacity, stagger 50 ms | 1700 ms | Same custom ease-out | Script literal |
| Generic block reveal on scroll | TranslateY 25% + scale 0.95 → rest, stagger 100 ms | 700 ms | not recorded | Script literal |
| Word swap (rotating headline words) | Words translateY ±100% through a line mask, staggered | 2500 ms | Same custom ease-out | Script literal |
| Button hover fill | Violet fill sweeps in via animated background position (0% → 50% on enter; → 100% then reset on leave) | 2500 ms enter / 400 ms leave | Custom ease-out enter; leave not recorded | Script literal |
| Button label colour on hover | Colour to white | 250 ms | ease-out | Rendered capture + measured stylesheet |
| Button background on hover/state change | Background-colour transition | 370 ms | ease-out | Rendered capture |
| Header wordmark colour | Colour transition when header state changes | 370 ms | ease-out | Rendered capture |
| Header hide / show on scroll | TranslateY −100% + scale 0.95 ↔ rest | 500 ms | Strong ease-out (power2-style) | Script literal |
| Menu trigger appearance | Opacity fade, delay 700 ms | 500 ms | ease-out | Rendered capture + measured stylesheet |
| Menu trigger icon open/close | Rotate to 31° with a 15° / scale 0.9 midpoint (reverse on close) | 200 ms | ease-out | Rendered capture + measured stylesheet |
| Menu trigger label clip | Clip-path wipe | 400 ms | ease-out | Measured stylesheet |
| Menu overlay close | Whole-menu opacity fade | 700 ms | ease-in | Measured stylesheet |
| Main content swap | Opacity fade | 300 ms | ease-out | Measured stylesheet |
| Work card image hover | Image transform scale settle; opacity snap | 2000 ms transform / 30 ms opacity | cubic-bezier(0.06, 0.93, 0.07, 0.93) | Measured stylesheet |
| Work card title hover | Colour transition | 300 ms | ease-out | Measured stylesheet |
| Expertise row image reveal | Preview image transform settle; opacity snap | 2000 ms transform / 30 ms opacity | cubic-bezier(0.06, 0.93, 0.07, 0.93) | Measured stylesheet |
| Expertise row label hover | Label opacity fade | 200 ms | not recorded | Measured stylesheet |
| Scroll indicator ring | Rotate one turn while translating down 20 px, infinite | 2000 ms | cubic-bezier(0.36, 0.84, 0.72, 0.28) | Rendered capture + measured stylesheet |
| Three-poles active background | Background-colour wash | 770 ms | ease-out | Measured stylesheet |
| Three-poles definition expansion | Max-height expand | 370 ms | ease-in-out | Measured stylesheet |
| FAQ call-to-action fade | Opacity | 230 ms | ease-out | Rendered capture + measured stylesheet |
| Dropdown region | Max-height expand | 270 ms | ease-out | Measured stylesheet |
| Disclosure icon line | Transform rotate | 270 ms | ease-out | Measured stylesheet |
| Modal open | Opacity fade | 170 ms | ease-in | Measured stylesheet |
| Tooltip bubble | Opacity fade | 200 ms | ease-out | Measured stylesheet |
| Footer label hover | Opacity fade | 200 ms | ease-out | Measured stylesheet |
| Draggable widget follow / release | Follow pointer in 100–150 ms steps; on release elastic settle | 700 ms | Elastic ease-out (amplitude 1.5, period 0.3) | Script literal |
| Smooth scrolling | Inertial scroll smoothing, lerp factor 0.09 | continuous | — | Script literal |
| Hero canvas background | Slow drifting gradient shapes | not recorded | not recorded | Observed element, timing not recorded |
| Statistics marquee | Continuous horizontal loop | not recorded | not recorded | Observed content, timing not recorded |
| Testimonial / use-case card hover | Subtle lift or accent shift | not recorded | not recorded | Not measured |

Loader, skeleton-shimmer, and form-alert animations exist in the reference system but are loading/feedback artifacts; do not reproduce them as page motion. A skeleton shimmer (1500 ms linear infinite) may be used only as a genuine loading state for resource cards.

## Responsive

Desktop layout is a 12-column fluid grid with roughly 48 px side margins; the root font size scales with viewport width (clamped roughly between 7 px and 10.3 px), so rem-based display type, spacing, and card geometry all shrink proportionally on narrower windows. Below about 768 px width (or under about 435 px height) the layout switches to its compact form: single-column stacking, side margins around 16–25 px, grid gaps tighten to 8–16 px, hero type remains multi-line display but at the small end of the scale, the expertise router becomes stacked rows with static thumbnails, work cards go full-width in one column, FAQ columns stack with the headline above the accordion, and the footer wordmark scales to fit the width. The header keeps wordmark, quote pill, and menu trigger; the full-screen menu becomes a single scrolling column. Touch targets stay at least 44 px. Honesty note: the reference was observed rendered at desktop size (1440×900) only; the small-screen behaviour above is specified from its measured breakpoint rules (the roughly 768 px width / 435 px height switch, fluid root size, and compact margins), not from a rendered small-screen pass, so treat exact small-screen spacing as to-be-verified. Verify at 1440×900 and 390×844; intermediate widths should interpolate via the fluid root size rather than jump.

## What does not exist

- No pricing table or per-plan prices; pricing is discussed as a day-rate model in the FAQ only.
- No e-commerce, cart, checkout, or account/login area.
- No blog index on this page — only three resource cards linking out.
- No video player embedded in the page body.
- No cookie or consent banner.
- No chat widget specification beyond an optional draggable assistance badge; if included, it is a labelled placeholder.
- No dark-mode toggle; dark sections are fixed design fields, not a theme.
- No search function.

## Build

Build as a single static page (semantic HTML, one stylesheet, one script) or an equivalent component framework page. Structure: fixed header, menu overlay, main with hero, proof, poles, use cases, templates, training, offer index, work, statistics, expertise router, team, resources, testimonials, FAQ, final CTA, footer. Implement the custom ease-out as a cubic-bezier approximation with a fast start and long settle (for example cubic-bezier(0.08, 0.82, 0.17, 1)) or an equivalent easing function; the exact measured curve overshoots slightly past its end value before resting, so a keyframed or script-driven ease is preferable for headline reveals. Use an intersection-observer or scroll-trigger system for reveals, splitting headlines into masked lines at runtime. Smooth scrolling with a 0.09 lerp is part of the feel; disable it for reduced-motion and touch. All imagery is labelled placeholder boxes with the scene described in the caption and an aspect ratio matching its slot (work cards roughly 4:3 or 16:10, team photo 16:9, badges square). Keep total custom script modest; no external assets.

## Verify

- Palette uses only the seven measured colours listed in §1; no additional hex values appear.
- Headline line reveals run 3700 ms with 110 ms stagger; button fill sweep runs 2500 ms in and 400 ms out; work-image hover settle runs 2000 ms with the specified cubic-bezier.
- Menu opens full-screen with staggered items, trigger icon rotates to its close state in 200 ms, closing fades in 700 ms.
- Header hides on scroll down and returns on scroll up over 500 ms.
- FAQ accordion opens one answer at a time with a 270 ms disclosure motion; "see more" reveals remaining questions.
- Layout verified at 1440×900 and 390×844 with no horizontal overflow and no overlapping floating badges.
- Reduced-motion mode removes line rises, marquee, canvas drift, and smooth scrolling.
- Every name, statistic, client, and place on the page is fictional; contact links use `.example` addresses; no consent banner exists anywhere in the build.
