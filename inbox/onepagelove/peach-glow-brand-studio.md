---
title: Peach Glow Brand Studio
sourceUrl: https://fieldofpractice.com/
siteType: Agency & Studio
author: tole
tags: branding, studio, portfolio, serif, marquee
---

# Peach Glow Brand Studio

## Role

You are a senior front-end developer and visual designer building a single-page marketing site for a fictional, women-led strategic branding studio. You care about editorial typography, warm restraint, generous whitespace, and small tactile hover responses rather than spectacle. Every image is a labelled placeholder box; you do not fetch, hotlink, or invent photography.

## Goal

Build one long, calm, confident homepage that sells purpose-led brand work through four proofs in sequence: a large serif promise, a grid of case-study tiles, a plain-spoken services list, and a long stream of studio news, client names, and partner testimonials. The page should feel like a printed annual report that happens to scroll: warm cream ground, near-black ink, peach accents used sparingly, thin black outlines around rounded image cards, and pill-shaped navigation. A visitor should understand within one screen that this studio builds brands for mission-driven organisations, then be able to browse work, scan services, read recognition, and end at a newsletter signup and a direct invitation to talk.

## Rules

- Fictional content only. The studio is called Peach Glow. Invent all client names, project titles, people, awards, publications, and testimonials. Never reuse real names, real organisations, real places, or real copy.
- Use only the four measured colours listed in §1. Do not introduce additional hex values anywhere, including shadows, borders, focus rings, and placeholder fills.
- Describe type by character only. Do not name proprietary or commercial typefaces. Use a locally available elegant serif for display, a clean humanist sans for body and navigation, and a heavy compact grotesque for tiny labels.
- Media are labelled placeholder boxes with a thin near-black outline and 25px corner radius. Each placeholder states what would sit there, for example "[Placeholder: case-study cover, warm abstract shapes]". No external images, no stock URLs, no generated imagery.
- Links and email addresses use the .example domain only, for example hello@peachglow.example. In-page anchors are fine.
- Do not build a cookie banner, consent dialog, age gate, newsletter pop-up, chat widget, or announcement bar. The newsletter is an ordinary in-page form.
- Motion must match §8A exactly. Where a duration is marked not recorded, implement the behaviour without claiming a measured timing, and keep it subtle.
- Respect prefers-reduced-motion: stop the marquees and the rotating badge, and remove hover translation while keeping colour changes.
- Keep the layout usable with keyboard alone: visible focus states that mirror hover states, a skip-to-content link, logical heading order, and labelled form inputs.

# Replica Specification

## §1 Palette and type

Measured palette, four colours only:

- Warm cream ground: #f2f2eb — the default page background, card overlay fill, and text colour on inverted pills.
- Near-black ink: #0d0c0c — body text, headings, 1px card outlines, pill borders, and the inverted navigation fill.
- Soft peach wash: #f0cbb0 — the accent band behind marquees, the growing highlight behind inline links, and soft section washes.
- Bright peach glow: #ffcca6 — used almost exclusively as the soft outer glow shadow on hovered cards and carousel arrows. It should read as warmth radiating from a card, never as a flat fill for large areas.

The overall impression is cream and ink with peach as a highlight, like a risograph print. Most sections sit on cream. A few bands use the peach wash. One or two sections may invert to near-black with cream text for contrast near the testimonials or footer, but the page must never feel dark overall. Borders are always 1px solid near-black; there are no grey hairlines and no drop shadows at rest.

Type character:

- Display serif: an elegant, high-contrast serif with delicate thin strokes, old-style proportions, and a true italic. It carries the hero promise, section headings, case-study titles, testimonial quotes, and the mobile menu links. Weight is regular only; size and italic do the expressive work. Letter-spacing is tight, around -0.01em to -0.025em, line-height 1.1 for the largest headings and 1.2 below that. Headings use balanced text wrapping.
- Body sans: a clean, slightly warm humanist sans, regular weight, letter-spacing about 0.015em, line-height 1.3. It carries paragraphs, navigation, buttons, captions, and form labels.
- Label grotesque: a very heavy, compact grotesque used in small sizes for eyebrow labels and footer microcopy, creating a deliberate contrast with the fine serif. Keep it rare.
- Light sans italic accents may appear in large supporting lines, set in an extra-light weight of the body sans family character.

Measured type scale (desktop): hero heading about 64pt (roughly 85px) serif at 110% line-height; second-level headings about 40pt; third-level about 30pt; heavy labels about 14pt; large supporting text about 18pt extra-light; body text about 14pt (roughly 18–19px) at 130% line-height. Navigation text is just under 1rem. Marquee text is large serif, roughly double body size. On small screens the scale compresses sharply: hero about 36px, second-level about 30px, third-level about 24px, large text about 18px, body about 16px, small text about 14px, code-like microcopy about 12px. These mobile sizes are measured; intermediate tablet sizes were not separately verified, so interpolate smoothly between the two states rather than inventing a third scale.

Shape language: image cards and grid tiles have a 25px radius with a 1px ink outline and hidden overflow. Navigation links and buttons are full pills with a 30px radius, 1px ink outline, and transparent fill at rest. Form inputs are square-cornered outlines with a stronger bottom edge. Text blocks themselves have square corners. Nothing on the page uses a small 4–8px radius; shapes are either fully square or generously rounded.

## Header and navigation

A fixed header sits over the cream ground. Left: the studio wordmark as a small serif logotype placeholder, "Peach Glow", with a tiny circular badge mark beside it. Right on desktop: four pill links — Work, About, Journal, Contact — each with 1px ink border, about 0.25em vertical and 1.25em horizontal padding, body-sans text just under 1rem, letter-spacing about 0.025em. The current page pill is filled near-black with cream text. On hover or focus, a pill fills near-black, its text turns cream, and it nudges down 2px; see §8A for the 350ms timing. A small cart-like counter is not needed; keep the header to wordmark plus four pills.

The header shrinks slightly once the page scrolls: vertical padding and the wordmark scale ease down over 140ms ease-in-out, then stay compact. It does not hide, change colour, or gain a shadow.

On mobile the pills collapse into a burger button at the top right, two horizontal bars. Tapping it opens a full-screen cream menu: four large serif links at about 40px, each separated by a 1px ink rule, with generous vertical padding around 5vh, and a small circular badge centred below the list. The two burger bars rotate into a close cross. Menu open and close use the measured 600ms transform/visibility easing and 400ms opacity easing in §8A. Focus moves into the menu on open and returns to the burger on close; Escape closes it.

## Hero

The first section is mostly empty cream space. A single huge serif sentence, balanced across two or three lines, states the promise in fictional words, for example: "We build brands people recognise, remember, and rally behind." One word may be set in italic serif for emphasis. Below it, a short body-sans paragraph of two or three lines explains that Peach Glow is a strategic design studio for purpose-driven teams ready to grow their presence and deepen connection. A final short line, larger and extra-light or italic serif, lands the stance, for example "We design for change." Keep the hero text left-aligned within a wide content column with large side margins; do not centre it, do not add a hero image, badge row, client logos, or call-to-action buttons here. The restraint is the point: type first, work second.

A small circular rotating badge placeholder, at most 150px across, may sit near the hero or beside the services heading as a decorative seal with curved fictional text such as "PEACH GLOW STUDIO • EST. 2021 •". It rotates slowly and continuously; timing is in §8A. It is decorative and hidden from assistive technology.

## Selected work grid

Directly after the hero, a grid of twelve case-study tiles in a wide content column. Desktop shows two columns of large tiles with uneven rhythm: alternate tiles are offset vertically so the grid feels editorial rather than mechanical, and tile aspect ratios vary between landscape and near-square. Each tile is a placeholder image box with 25px radius, 1px ink outline, and hidden overflow, followed below by the project name in serif at third-level size and a one-line descriptor in body sans. Four of the twelve tiles are marked "Coming soon" in place of the descriptor and are not links. The other eight are links to fictional case-study anchors.

Invent twelve fictional projects across sectors, for example: an arts foundation rebrand, a film collective identity, a research consultancy launch, a streaming series title design, a design lab identity, a coffee start-up brand, a friendly dental group rebrand, a bilingual wholesaler identity, a healing community platform, a literacy charity, a climate fund, and a museum programme. Descriptors follow the pattern of a short benefit phrase, such as "A soulful brand for a spirited coffee start-up" rewritten in your own fictional words.

Hover and focus behaviour is the signature interaction of the page: the whole tile lifts up 5px and gains a soft bright-peach outer glow, while the placeholder image inside scales to 1.05 and fades slightly to 0.95 opacity. Leaving the tile reverses this, with the image settling back much more slowly than it grew. Exact timings are in §8A; the asymmetry matters and must be preserved.

Below the grid, a centred large serif link "View all work" with the growing peach highlight treatment described under inline links.

## Services

A section headed by a small heavy-grotesque eyebrow with a diagonal arrow, "↘ Services", followed by a short paragraph in large text explaining that the team is multidisciplinary and builds useful tools and beautiful systems for teams who want to go farther, faster. Then the services themselves are set as one flowing serif statement at second- or third-level size, comma-separated, wrapping across several lines like a manifesto rather than a card grid: naming and brand strategy, visual identity, print and packaging, content strategy, web design, campaign development, creative consulting and production, workshop facilitation. Individual service phrases may be italicised alternately for rhythm. End the section with a pill or highlighted link "About us". No icons, no numbered list, no accordion.

## News marquee and recognition list

A full-bleed peach-wash band carries an endlessly scrolling marquee in large serif: "NEWS FROM THE STUDIO ↘" repeated, moving horizontally at a steady pace, pausing or not according to §8A notes. The band has square corners and modest vertical padding around 1% of its width. Text is near-black on the peach wash.

Below it, a long recognition list of about twenty-one items. Each item is a row: a small placeholder thumbnail with 25px radius and ink outline on one side, a serif headline naming a fictional honour, talk, publication, or milestone, and a short highlighted text link such as "Read the feature", "See the winners", "Listen in", or "Order the issue". Rows are separated by whitespace rather than rules. On desktop the list may run in two columns; headlines stay serif at roughly third-level size. Invent all items: award shortlists, conference talks, podcast appearances, magazine features, anniversary celebrations, jury invitations, and site-of-the-day mentions, spread across several fictional years. Thumbnails share the work-tile hover: lift 5px, peach glow, image scale 1.05.

This list is deliberately long. Its length is the proof of momentum; do not truncate it to three cards or hide it behind a "load more" button.

## Select clients

An eyebrow "↘ Select clients" and a large serif sentence: "We partner with changemakers and table-shakers of all shapes and sizes, from diverse spheres and sectors." — rewritten in fictional words with the same warmth. Below, a quiet grid of fictional client wordmarks as text placeholders in varied type characters (serif, heavy grotesque, light sans, italic) at modest size, ink on cream, no boxes or borders. Around twelve to eighteen names. They do not link anywhere and do not animate on hover beyond, at most, the inline highlight. Keep this section airy; it is a pause between the news list and the testimonials.

## Testimonials

An eyebrow "↘ Word from our partners" introduces a carousel or stacked sequence of six long testimonials. Each quote is set in large serif, first-person, specific and emotional, naming fictional collaborators and fictional organisations, followed by an attribution line in body sans: name, role, organisation. Quotes should praise listening, research, clarity, and the feeling of being seen, each in different words. If built as a carousel, previous and next controls are large circular outline buttons about 80px across on desktop and 60px on mobile, containing a simple horizontal arrow; on hover they shift 3px toward their direction and gain a peach glow. Slide change timing was not recorded; keep it gentle and do not autoplay. If built as a stack, separate quotes with generous whitespace and a small peach rule. Either way, all six quotes must be reachable by keyboard and readable without JavaScript.

## Newsletter

A simple newsletter block on cream: a serif heading naming the fictional journal, one sentence describing it as a mostly-monthly letter about creativity, community, and better living by design, an email input with a visible label "Email address", and a pill submit button "Subscribe". A second, shorter variant of the same block may appear again near the footer with the button labelled "Sign up"; if you include both, they must be independent forms with unique input ids. On submit, show an inline thank-you message in place of the form; do not navigate away. Validation errors are announced politely and shown in ink text, not colour alone. The block fades in gently when it enters the viewport; see §8A.

## Closing call to action and footer

The closing section asks, in large serif, "Have a project in mind? Let's talk about it." with the email address hello@peachglow.example as a highlighted inline link and, optionally, a pill button "Start a conversation". Below, a second full-bleed peach marquee repeats three fictional facts separated by diagonal arrows, for example "Women-led ↘ Based in Alder City and Santa Loma ↘" followed by a short invented motto about meeting beyond right and wrong, then repeats. The footer proper is minimal: the wordmark, the four navigation links as plain text, the email address, and a copyright line with the current year and the fictional studio name. No social icon row is required; if included, use text labels only. No legal-link farm, no sitemap columns.

Inline link treatment, used for news links, the email address, and text links inside paragraphs: the link carries a peach-wash highlight that starts as a thin underline band at the bottom and grows to fill the full text height on hover or focus, with a matching soft peach halo around the glyphs, while the text stays near-black. This is the second signature interaction; timing is in §8A.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured unless marked not recorded. Do not invent additional timings.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus-visible | Work tile, news thumbnail, image card | Lifts translateY(-5px), gains soft bright-peach outer glow shadow | 250ms | ease-out |
| Hover / focus-visible | Image inside tile or card | Scales to 1.05, opacity to 0.95 | 250ms | ease-out |
| Pointer leave / blur | Image inside tile or card | Returns to scale 1, opacity 1, settling slowly | 1500ms | ease-out |
| Pointer leave / blur | Tile or card frame | Returns to rest position, glow fades | 250ms | ease-out |
| Hover / focus-visible | Header navigation pill | Fills near-black, text turns cream, nudges translateY(2px) | 350ms | ease |
| Hover / focus-visible | Inline highlighted link | Peach highlight grows from underline band to full text height; halo appears with a 100ms delay on the shadow | 150ms | ease-in-out |
| Always, looping | Rotating circular badge (max 150px) | Rotates 0deg to 360deg, linear, infinite; where supported it may instead be driven by scroll position | 20000ms | linear |
| Always, looping | News marquee band | Continuous horizontal scroll of repeated serif text, steady pace, direction left or right per band | not recorded | linear (script-driven, frame by frame) |
| Always, looping | Footer facts marquee band | Continuous horizontal scroll of repeated phrases with diagonal arrows | not recorded | linear (script-driven, frame by frame) |
| Scroll | Header | Shrinks vertical padding and wordmark slightly once scrolling begins | 140ms | ease-in-out |
| Tap burger (mobile) | Full-screen menu | Slides/fades in; visibility toggles with the transform | 600ms transform and visibility, 400ms opacity | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus-visible | Testimonial carousel arrow (80px desktop, 60px mobile) | Shifts 3px toward its direction, peach glow appears | 250ms | ease-out |
| Enter viewport | Newsletter block | Fades in from transparent | 200ms to 300ms | ease-out / ease |
| Hover / focus-visible | Pagination-style text link, if used | Scales to 1.02 and shifts slightly; arrow icon slides 0.25em with a 100ms delay | 200ms link, 250ms icon | ease-in-out |
| Page load / scroll | Headings, paragraphs, tiles | No dramatic entrance choreography; content is simply present. Any fade must be opacity-only and finish quickly | not recorded | not recorded |

Notes: the marquee speed is driven by script at a fractional speed setting rather than a CSS duration, so no millisecond value is claimed; implement a slow, readable drift and pause it under prefers-reduced-motion. Form submit spinners and success-check animations exist in the underlying platform but are not part of this design; use a plain inline thank-you message instead. There is no parallax, no scroll-jacking, no pinned section, and no cursor follower.

## Responsive

One measured breakpoint dominates: at or below 767px the layout is mobile; at 768px and above it is desktop. A secondary measured threshold at 500px affects only an optional image ticker, and form layouts tighten below about 600px. No other breakpoint behaviour was verified, so do not claim tablet-specific layouts; let the desktop layout compress fluidly between 768px and large screens, with the content column wide and side margins growing.

Mobile behaviour: navigation becomes the burger and full-screen serif menu described above. The hero heading drops to about 36px, second-level headings to about 30px, third-level to about 24px, body text to about 16px. The work grid becomes a single column of full-width tiles with the name and descriptor below each; the vertical offset rhythm is removed. The news list becomes a single column with thumbnails above headlines. Client wordmarks wrap into two or three columns. Testimonial arrows shrink to about 60px. Marquees keep scrolling at the same character size relative to body text and must not cause horizontal page overflow; clip them within their bands. The newsletter input and button stack full-width. Touch targets stay at least 44px tall. Hover-only effects must not hide content on touch devices: tile names, descriptors, and links are always visible without hovering.

Desktop behaviour: two-column work grid with offset rhythm, wide content column, pill navigation visible, carousel arrows at 80px. The page is long — roughly ten thousand pixels at desktop height and longer on mobile — and that length is intentional.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No hero image, hero video, background photograph, or gradient hero.
- No pricing table, service packages, or rate card.
- No team grid with headshots on this page; people are named only inside testimonials.
- No blog post cards with dates and excerpts; the journal is represented by the newsletter block and news list only.
- No search, filtering, or sorting on the work grid.
- No chat widget, live support, or booking calendar.
- No social media icon row, follower counts, or embedded feeds.
- No dark mode toggle; the cream and ink scheme is fixed.
- No loading screen, intro gate, or splash animation.
- No parallax, pinned scroll scenes, horizontal scroll sections, or cursor effects.
- No grey text: secondary text is ink at full strength, differentiated by size and type character.

## Build

Build a single self-contained page with semantic HTML: header, main, one section per part above in order, footer. Use CSS custom properties for the four colours, the type scale, the 25px card radius, and the 30px pill radius. Implement the work grid with CSS grid and per-tile margin offsets on desktop only. Implement marquees with a duplicated track translated by script or CSS animation, clipped by overflow hidden on the band, with the duplicate hidden from assistive technology. Implement the rotating badge as inline SVG text on a circular path inside a placeholder seal, rotating with a 20000ms linear infinite animation, disabled under prefers-reduced-motion. Implement the mobile menu with a button toggling aria-expanded, focus management, and Escape to close. Implement the testimonial carousel, if used, with buttons and aria-live polite announcements, or render all quotes stacked. Newsletter forms validate email format client-side and swap to a thank-you message. All placeholder media are divs with role="img" and an aria-label describing the intended image, plus visible bracketed label text. Keep JavaScript minimal and progressive: the page must read correctly with scripts disabled, apart from the menu toggle, carousel, and marquee motion.

## Verify

- Only the four measured hex values appear in the stylesheet; search the file and confirm no other hex codes exist.
- No real studio, client, person, publication, or place names appear anywhere; all copy is fictional and the only email domain used is .example.
- Header pills fill ink and nudge down 2px on hover and focus over 350ms; the active pill starts filled.
- Work and news tiles lift 5px with a peach glow over 250ms ease-out; inner images scale to 1.05 quickly and settle back over 1500ms.
- Inline links grow their peach highlight over 150ms ease-in-out.
- The badge completes one rotation in 20000ms linear; both marquees drift continuously without horizontal page overflow.
- At 767px and below: burger menu works with keyboard, type scale matches the measured mobile sizes, grid is one column, arrows are about 60px.
- At 768px and above: pill navigation visible, two-column offset work grid, arrows about 80px.
- With prefers-reduced-motion enabled, marquees and badge are still and hover translation is removed.
- Newsletter forms submit to an inline thank-you, errors are announced, and every input has a visible label.
- No cookie banner, pop-up, chat widget, or external image requests exist on the page.
