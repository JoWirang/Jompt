---
title: Quillmark Library — A Working Library for Careful Interface Design
sourceUrl: https://www.interfacecraft.dev/
siteType: Education
author: tole
tags: design library, course, editorial, serif, waitlist
---

# Quillmark Library — A Working Library for Careful Interface Design

## Role

You are a senior front-end engineer and editorial designer rebuilding a single marketing homepage for a fictional design library and course run by one author. You work from this specification alone. You do not fetch, copy, or imitate any real person's branding, copy, logos, customer names, employer names, product names, or legal text. Every name, person, company, quotation, figure, and contact detail in the build is invented for this fictional brand, Quillmark Library, or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead.

## Goal

Build one self-contained homepage that feels like a quiet, bookish, carefully made library for people who design software interfaces. The page is mostly plain white with black text, muted grey captions, pale blue-grey panels, one dark slate author band, and a pale blue footer. Large elegant serif headings carry the voice; small clean sans-serif body copy and small section labels keep everything calm and legible. The single loud visual moment is in the hero: a fanned stack of three preview cards, each shown in a light and a dark variant, rotated and offset so they overlap like cards spread on a desk. From there the page alternates short customer quotations with portrait placeholders, a description of the library with an email waitlist panel, an author biography with two silent demo-video placeholder cards, a reopening notice with a second identical waitlist panel, an eight-question FAQ, and a footer containing only a copyright line. The mood is unhurried and confident: generous white space, hairline dividers, rounded cards, pill buttons, and restrained motion — a springy card entrance, gentle fade-and-rise entrances, and small hover lifts — never a loader, never a gate, never anything that shouts.

## Rules

- Fictionalise everything: the brand is Quillmark Library; the author, quoters, employers, tools, and companies named below are invented. Never use a real company, product, publication, or social-network name as if it belonged to this brand. Generic words such as "library", "course", "waitlist", "open-source", and "design engineer" are fine.
- One page only: the homepage. Do not build a changelog page, a member area, a login flow, a checkout, or a working waitlist. Both email panels are static visuals; they must not submit anything, call an API, or store an address.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, or enter gate: the page loads straight into the hero.
- No real photography, logos, screenshots, or video files. Every image or video area is a labelled placeholder media box: a flat coloured rectangle with a short caption inside it describing what would sit there (for example "Placeholder: portrait photograph"). Never hotlink an image.
- All links are inert placeholders pointing at example destinations such as `https://quillmark.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@quillmark.example`. The word "Login" in the header is plain text, not a link.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; white, greys, pale panels, and the dark slate band are derived by opacity over the listed colours or by mixing them.
- Typography is described by character, not by proprietary family name: an elegant old-style serif for headings and a clean neutral sans for body text, both from system or open font stacks. A monospace stack may be used for tiny labels if needed.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, entrances and hover lifts are disabled and content is simply visible in its final position.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, sufficient contrast for body text, alt-style captions on placeholder boxes, and buttons that are real buttons, not clickable divs. The fanned cards must be reachable and understandable without hover.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for entrance reveals and the FAQ. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other brand hexes:

- Near-black `#010101` — headline and body text on light backgrounds, the darkest cell of the logo grid, and the base for the dark slate author band (lightened slightly by mixing with the dark blue below).
- Warm cream `#F6EBD9` — soft panel backgrounds, the cream cell of the logo grid, and text on the dark author band.
- Bubblegum pink `#FD73ED` — one logo-grid cell and small playful accents inside the preview-card placeholders only. Never body text, never a button background.
- Mint green `#53F399` — one logo-grid cell and tiny markers such as a status dot beside the reopening notice. Used sparingly.
- Sky blue `#00A1F1` — one logo-grid cell, link-like accents, and the tint from which the pale blue-grey panels and pale blue footer are derived by heavy dilution.
- Signal yellow `#FFD102` — one logo-grid cell and, at most, a single small highlight inside a preview card. It is not a second brand colour.
- Deep blue `#1D57F6` — the darkest logo-grid cell, the deep end of the author band, and the colour mixed with pink to suggest the eighth, orange-leaning logo cell without adding an eighth hex.

Colour behaviour: the page itself is plain white — treat white as the neutral canvas, not a brand colour — with near-black text and muted grey captions made from near-black at reduced opacity. Pale blue-grey panels and the pale blue footer are the sky blue at very low opacity over white. The author band is the one dark passage: near-black deepened with deep blue, carrying cream text. Bright colour lives almost entirely inside the eight-cell logo grid and inside the preview-card placeholders, which may show colourful abstract interface sketches built from the palette above. Buttons on the email panels are white with dark text and a hairline border, so the page never develops a loud call-to-action colour.

Typography, by character:

- Headings: a large, elegant old-style serif with moderate contrast, regular weight, tight-but-not-cramped line-height, and sentence-case setting. The hero title is the largest type on the page; section headings are clearly smaller but still unmistakably serif display type. Headings are centred in the hero and in the quotation passages, and may be centred or left-aligned in the library, author, reopening, and questions sections — pick one alignment per section and keep it consistent.
- Body: a regular-weight neutral sans at a small, comfortable reading size (about 15–17px), line-height around 1.55, near-black at full or slightly reduced opacity. Paragraphs are short — two to four sentences — and the measure is narrow, roughly 560–680px, so the page reads like a well-set essay rather than a dashboard.
- Labels: small section labels and captions in the same sans, some set in small uppercase with letter-spacing. Captions under portraits and demo cards are muted grey and smaller than body copy.
- Buttons: pill-shaped, semibold sans, sentence-case labels. The waitlist button is white with dark text; there are no other prominent buttons on the page.
- Quotations: set larger than body copy, in the serif, with the quoter's name in semibold sans and their role in muted grey beneath a small round portrait placeholder.

Layout rhythm: a single centred column with wide side margins on desktop, very generous vertical padding between sections, hairline dividers only where they help separate quotations, and rounded corners on cards and panels (roughly 12–20px radius) with very soft shadows. The email panel is a single rounded bar: an email field on the left and the pill button on the right, inside one hairline outline. Nothing is sharp-cornered except the full-bleed author band and footer.

## §2 Header

A fixed header sits at the top of the page over the white background. On the left, a small pixel-grid logo: eight colour cells in a two-column by four-row grid, about 32 by 32 pixels overall, with rounded outer corners, linking back to the top of the page. The cells use the palette in §1 — near-black, cream, pink, mint, sky blue, yellow, deep blue, and one orange-leaning cell mixed from pink and yellow. On the right, a single quiet text item reading "Login", rendered as plain text rather than a link. There are no other navigation items: no About, no Resources, no menu button. The header stays compact, with horizontal padding matching the content column, and gains at most a hairline divider once the page scrolls. It must never cover section headings when anchor links are used; add scroll margin to sections.

## §3 Hero

The hero opens with the brand name, "Quillmark Library", set as the large serif title, followed by a one-line tagline in the same serif at a smaller size, along the lines of "A working library for people who design interfaces with unusual care." Below the tagline, two short introductory paragraphs in sans body copy. The first observes, in invented words, that software has become easier to make yet most of it is forgettable within a week. The second answers that the library exists for the opposite ambition: interfaces people remember fondly, details that age well, and experiences that seem to greet the reader and anticipate what they need next. Keep both paragraphs warm and plain-spoken; do not borrow phrasing from any real site.

Beneath the text sits the fanned stack of three preview cards. Each card is a rounded-corner placeholder panel showing an abstract interface sketch, and each exists in a light variant and a dark variant, so six placeholder faces in total. The three cards are rotated and offset so they fan out from a shared centre — roughly minus six degrees, upright, and plus six degrees, with horizontal offsets — overlapping one another like a hand of cards. Invent three card titles in the spirit of a design curriculum, for example "Finding a Wider Range of Ideas", "Refining a Generative Graphic", and "Refining a Task App Interface", shown as small captions on or under each card. On hover, a card shifts and tilts slightly; clicking or tapping a card brings it to the front of the stack. The exact hover and click timing was not recorded (see §8A), so keep the movement small, smooth, and obviously generic, and make sure keyboard focus can also bring a card forward. The entrance of the stack, however, is measured and springy (see §8A rows 1 and 2): cards arrive faded, slightly small, and offset, then settle into their fanned positions with a short stagger. There is no loader before the hero and nothing blocks scrolling.

## §4 First quotation

Directly after the hero, a centred quotation passage. A short invented quotation — two or three sentences — from a fellow design engineer praising how few people think about interface details at the author's depth, and how the library makes that thinking usable. Beneath it, a small round portrait placeholder captioned "Placeholder: portrait photograph", the quoter's invented name in semibold sans, for example "Lena Ortiz", and their role in muted grey, for example "Design Engineer, Northloop Studio". No star rating, no company logo, no link. The passage is separated from its neighbours by white space alone, or by one hairline divider.

## §5 The Library

A small uppercase section label or a serif heading reading "The Library", followed by a paragraph describing the library as a container for everything the author knows about design, organised into thematic collections on a custom reading platform. State the scale in invented but plausible terms: more than forty in-depth pieces, spanning articles, references, skill files, interactive videos, guided walkthroughs, and custom tools. A second short sentence may note that new pieces are added over time and that members keep access to everything published while they belong.

Below the paragraph, the first email waitlist panel: a rounded bar containing a static email field showing the placeholder text "you@quillmark.example" and a white pill button labelled along the lines of "Get three free lessons". A quiet caption under the panel explains that joining the waitlist sends three sample lessons and first notice when enrolment reopens, and that no other mail is sent. The panel is a static visual: the field is not a working form, the button submits nothing, and no confirmation state is built. Its shadow and button press treatments are measured in the stylesheet but were not observed in motion (see §8A rows 7 and 8); if you implement them, use exactly those values and no others.

## §6 Second quotation

A second centred quotation passage in the same format as §4. This invented quotation praises the author for going far beyond what anyone would reasonably do — polishing details most people would never notice, and explaining the reasoning so others can learn it. Portrait placeholder, invented name such as "Tomas Lindqvist", and a role such as "Staff Design Engineer, Fieldset". Keep the rhythm identical to the first quotation so the page feels like alternating essay and testimony.

## §7 The Author

This section sits on the dark slate author band — the one dark passage on the page — with cream text. A serif heading reading "About the Author" introduces a biography paragraph about the invented author, for example "Mara Ellison": almost twenty years designing and building products, early-stage advising for dozens of founders as they built their first products, creating widely used open-source design resources, and mentoring hundreds of designers who now work at well-known companies. All employer and company names, if mentioned at all, must be invented; it is safer to describe them generically ("a large consumer finance company", "a file-sharing company", "several young, fast-growing startups").

Below the biography, two demo-video cards side by side on wide screens. Each card is a plain rectangular placeholder panel with a caption describing a silent looping demonstration of one of the author's invented open-source resources, for example "Placeholder: silent looping demo of Tunebox, a panel for adjusting interface values" and "Placeholder: silent looping demo of Pigment Lab, a tool for exploring colour". The resource names appear as plain text beneath each card with a one-line description. On the original page these are silent autoplaying loops; in this build they are still panels, and no video element, play button, or timeline is included. Hovering a card lifts it very slightly — a scale to about 1.02 with a deepening shadow — over the measured timing in §8A row 5. The cards stack vertically on narrow screens.

## §8 Third quotation and reopening notice

Back on white, a third centred quotation passage in the same format, this one praising the author's unusual mixture of deep knowledge and clear teaching — the sense that complicated ideas become obvious without becoming shallow. Portrait placeholder, invented name such as "Priya Nair", role such as "Principal Design Engineer, Hearthside".

Then the reopening section: a serif heading along the lines of "The library reopens in early 2027", and a short paragraph explaining that the library is currently closed while it undergoes major renovations, and that joining the waitlist sends three free lessons now plus first notice when doors reopen. A small mint status dot may sit beside a quiet line such as "Currently closed for renovations". Below, the second instance of the email waitlist panel, identical to the one in §5: static field with the same placeholder, same white pill button, same caption. Reuse the exact component; do not redesign it.

## §9 Questions

A serif heading reading "Questions", above a list of eight questions with short answers, presented as an accordion or as a simple stacked list with hairline dividers. The eight topics, each answered in two to four plain sentences written for this fictional library, are:

1. Who the library is for — working interface designers and design engineers who want depth rather than tips.
2. How much experience is needed — a year or two of practice helps, but curious beginners are welcome; nothing assumes a specific tool.
3. How often the library is updated — new pieces and revisions arrive throughout the year, with a changelog members can browse.
4. Purchasing power parity — pricing adjusts by region so the library stays reachable where incomes differ.
5. An educational discount — students and teachers can request a reduced rate with proof of enrolment or employment.
6. Gift memberships — a membership can be bought for someone else and delivered on a chosen date.
7. Bulk discounts for teams — small teams buying several seats together pay less per seat.
8. Access on mobile — everything reads comfortably on a phone, though interactive pieces are best on a larger screen.

If an accordion is used, only one answer needs to open at a time, rows must work with a keyboard, and expanded state must be announced. The expand timing was not recorded; use a simple height or fade treatment without claiming a measured value. Contact for anything unanswered is `hello@quillmark.example`.

## §10 Footer

The footer sits on the pale blue tint derived in §1 and contains only a centred copyright line for the fictional brand, for example "© 2026 Quillmark Library, a fictional studio". No link columns, no social icons, no newsletter field, no large logo. Its restraint is part of the design: the page ends as quietly as it began.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values from rendered capture first, then from the measured stylesheet; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value. Where desktop and mobile captures differ, both are given — implement the desktop values at wide widths and the mobile values at narrow widths, or use the desktop values throughout and note the simplification.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Fanned card entrance, mobile capture | Page load | The preview cards in the hero stack, arriving one after another | 450ms each | Staggered 300ms, 350ms, 400ms, 450ms, 500ms across the arriving faces | A spring-like sampled curve (fast start, gentle settle, no visible overshoot in the sampled values) | Cards start transparent, scaled to about 0.9, and offset down and to the side, then settle into their fanned rotations. Fill both, so the starting state holds during each delay. Disabled under reduced motion, where cards sit in final position. |
| 2 | Hero content and card entrance, desktop capture | Page load | The hero content wrapper and the card stack | 400ms for the content wrapper; 300ms for the card faces | 500ms for the content wrapper on desktop, 300ms on mobile; 0ms for the desktop card faces | ease-out for the content wrapper; the same spring-like sampled curve for the cards | The content wrapper starts transparent, scaled to about 0.8 on desktop (0.9 on mobile), and translated down about 120px on desktop (about 40px on mobile), then fades and rises into place. Fill both. No loader precedes it. |
| 3 | Section heading size transition | Observed during the capture pass; the exact trigger was not isolated | Large serif section headings | 400ms, font-size and line-height together | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) | A slightly springy easing on heading size changes. Implement it as a transition on heading font-size and line-height so responsive or state-driven size changes settle with that character; do not add a separate heading entrance animation on top of it. |
| 4 | Fanned card hover tilt and click-to-front | Hover on a card; click, tap, or keyboard focus brings a card forward | The three preview cards in the hero | Not recorded | Not recorded | Not recorded | The shift, tilt, and bring-to-front behaviour is observed, but no measured duration could be tied to the hover or click itself; the measured card timings above belong to the entrance. Keep the movement small and generic, preserve the minus-six, zero, plus-six degree fan, and never present an invented timing as measured. |
| 5 | Demo card hover lift | Hover or focus | The two demo-video placeholder cards in the author section | 200ms, scale and box-shadow together | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | The card scales to about 1.02 and its shadow deepens from small to medium. This is the only hover lift on the page; quotation passages and text blocks do not move on hover. |
| 6 | Scroll-linked section fade | Scrolling into view | Page sections below the hero | Not recorded | Not recorded | Not recorded | Sections were observed fading in gently as they entered view, but no measured value could be tied to a specific section element, so no duration is claimed. Either render sections in their final state, or use an obviously generic fade-and-rise reveal; do not present any timing as measured, and disable it under reduced motion. |
| 7 | Waitlist panel shadow | Focus within the panel (stylesheet value; motion not observed) | The email waitlist panel, both instances | 150ms, box-shadow | 0ms | Not recorded | A measured stylesheet value on an element that exists on the page. If implemented, the shadow deepens gently when the field is focused; the panel otherwise stays still. |
| 8 | Waitlist button press | Pressing the button (stylesheet value; motion not observed) | The white pill button in each waitlist panel | 150ms, transform | 0ms | Not recorded | The button scales to about 0.96 while pressed. The button submits nothing; this is a tactile detail only. |
| 9 | Logo cell colour change | Not recorded (stylesheet value; no colour change observed) | The eight cells of the header logo grid | 180ms, background-color | 0ms | ease | Each cell carries this transition in its inline style. No trigger was observed, so the logo may simply render statically; if cells ever change colour, they do so over exactly this timing. |
| 10 | Demo video loops | Page load | The two demo cards in the author section | Not recorded | Not recorded | Not recorded | On the original page these are silent autoplaying loops with no duration in the page files. In this build they are still placeholder panels; do not add a video element or an animated substitute. |
| 11 | Waitlist submission | Submitting the email panel | Both waitlist panels | Not recorded | Not recorded | Not recorded | The panels were not used and have no working behaviour in this build. No success message, error state, or confirmation animation is built. |
| 12 | FAQ expand and collapse | Click or keyboard activation on a question | The eight question rows | Not recorded | Not recorded | Not recorded | Use a simple, accessible expand treatment, or render all answers open in a stacked list. Do not present any duration as measured. |

General motion character: entrances are quick and springy rather than slow and cinematic — a few hundred milliseconds, staggered by tens of milliseconds — and everything settles without bouncing past its resting place in any obvious way. Hovers are small: a two-percent scale, a deepening shadow, a slight tilt. There is no parallax, no scroll-jacking, no pinned sequence, no cursor follower, no marquee, and no animated background. Several stylesheet animations exist that could not be tied to any element on the rendered page — a slow blur fade, an arrow nudge, twinkling sparkles, pulse and spin utilities, and a family of small transitions belonging to an embedded tool interface that is not part of this homepage. None of those are built; listing them here is a record of exclusion, not a shopping list.

## Responsive

The page was rendered at two sizes: a desktop viewport of 1440×900 and a phone viewport of 390×844, and it produced a full-length page at both. Design fluidly between and beyond them, but do not claim other sizes were checked in detail.

- At 1440×900: a narrow centred column with wide margins, the hero title at its largest, the three preview cards fanned with clear overlap, quotation passages centred, the two demo cards side by side on the dark band, the waitlist panel as a single horizontal bar, and the questions list at reading width.
- At 390×844: everything stacks into a single column. The serif title scales down while keeping its line-height character. The fanned cards remain fanned but smaller, still overlapping, with the entrance using the mobile timings in §8A row 1. The demo cards stack one above the other. The waitlist bar may wrap so the button sits below the field at full width, keeping both at least 44px tall. Quotation passages, biography, and questions remain single-column at a comfortable measure.
- Between those sizes, use fluid type scaling and sensible breakpoints in the spirit of the measured stylesheet, which defines steps at 40rem, 48rem, 64rem, 80rem, and 96rem. As a structural choice, the demo cards stack below about 64rem; treat intermediate behaviours as sensible engineering, not verified observation.
- Touch targets on the phone layout are at least 44px tall. The fixed header must not cover section headings when anchor links are used; add scroll margin. No horizontal scrollbar at either rendered size; the fanned cards are clipped by their container if their rotation would otherwise overflow.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, funding banner, or promotional ribbon above the header.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No navigation menu beyond the logo and the plain-text "Login" item; no About or Resources links, no dropdown, no mega-menu.
- No resources section, lesson list, or star rating anywhere on the page.
- No working waitlist form, login form, checkout, member area, or changelog page.
- No real logos, photographs, avatars, screenshots, or video elements; placeholder media boxes only.
- No chat widget, support bubble, newsletter pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, cursor effects, marquees, or animated gradient backgrounds.
- No sparkle, arrow-nudge, pulse, or spin decorations, and no embedded tool interface with its own controls.
- No real person, company, employer, product, or social-network names; no real registration numbers, addresses, or legal text.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header with the pixel-grid logo and the plain-text "Login" item, a main element containing the hero, first quotation, library, second quotation, author band, third quotation, reopening notice, and questions as sections with labelled headings, and a footer with only the copyright line. Style with embedded CSS using custom properties for the seven measured hex values from §1. Build the logo as a two-by-four grid of coloured cells with rounded outer corners. Build the fanned stack from three absolutely positioned cards rotated minus six, zero, and plus six degrees with horizontal offsets, each card showing a light face with its dark variant peeking behind or beside it; implement the measured entrance from §8A rows 1 and 2 with CSS keyframes or the Web Animations API, fill both, and disable it under `prefers-reduced-motion`. Implement bring-to-front on click, tap, and keyboard focus by raising the chosen card's stacking order, with only a small generic transition. Implement the demo-card hover lift at exactly 200ms with cubic-bezier(0.4, 0, 0.2, 1) to a scale of about 1.02, the heading size transition at 400ms with cubic-bezier(0.34, 1.56, 0.64, 1), and — if used — the waitlist shadow and button press at 150ms and the logo-cell colour transition at 180ms ease. Sections below the hero render in their final state, or reveal with an obviously generic fade that claims no measured timing; content must be visible if JavaScript fails, so apply any hidden state from script rather than from CSS alone. The FAQ uses small vanilla JavaScript with proper button semantics and `aria-expanded` where appropriate, or renders fully open. All placeholder media boxes are divs with a flat fill from the palette at low opacity, a hairline border, and a centred caption. The waitlist panels are static divs styled as a rounded bar, not form elements. All links point to `#` anchors or `https://quillmark.example/` paths; the only email shown is `hello@quillmark.example`, with `you@quillmark.example` as the field placeholder. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the hero with no loader, banner, or gate, and the fanned cards and hero content arrive with the measured entrances: cards at 450ms with 50ms stagger steps on narrow screens, content wrapper fading and rising over 400ms after its delay.
- The three preview cards rest at minus six, zero, and plus six degrees, each with light and dark placeholder faces, and clicking, tapping, or focusing a card brings it to the front.
- With `prefers-reduced-motion` set, all content is simply visible in its final position and nothing moves.
- Only the seven measured hex values from §1 appear as brand colours; white, greys, pale panels, and the dark band are derived from them by opacity or mixing.
- Headings are large elegant serif; body copy is small clean sans at a narrow measure; labels and captions are smaller and muted.
- The header contains only the eight-cell pixel-grid logo and the plain-text "Login" item.
- Both waitlist panels are identical static bars with the same placeholder and button label, and neither submits anything.
- The author band is the single dark passage, with two still demo placeholder cards that lift to about 1.02 scale over 200ms on hover or focus, and no video element anywhere.
- Exactly three quotation passages appear, each with a portrait placeholder, an invented name, and a role; no star ratings.
- The questions section contains eight questions covering audience, experience, update frequency, regional pricing, education discount, gifting, team pricing, and mobile access.
- Every image area is a captioned placeholder box; there are no external image, font, script, or stylesheet requests.
- No real brand, person, employer, product, or social names appear anywhere; the fictional brand is Quillmark Library throughout, and contacts use `.example`.
- At 1440×900 the centred column, fanned stack, and side-by-side demo cards hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px.
- Keyboard users can reach the logo link, the fanned cards, the demo cards, and every FAQ row, with a visible focus state, and the FAQ announces its expanded state.
- The footer contains only the centred copyright line, and there is no cookie banner, announcement bar, chat widget, pop-up, or dropdown menu anywhere in the build.
