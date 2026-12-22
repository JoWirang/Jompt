---
title: Peoplewise Studio — Human-Centred Design Agency
sourceUrl: https://indicius.com/
siteType: Agency & Studio
author: tole
tags: agency, branding, human-centred, editorial, yellow
---

# Peoplewise Studio — Human-Centred Design Agency

## Role

You are a senior front-end designer-developer building a faithful, self-contained replica of a warm, human-centred design-agency homepage. Work from this specification alone. Every brand, person, client, article, place, and address named here is fictional and must stay fictional in the build.

## Goal

Produce one long, scrollable homepage for "Peoplewise Studio", a fictional branding and digital-product studio, that feels like a friendly manifesto rather than a sales funnel: a huge two-line statement hero, a values strip, two large case-study cards, a saturated yellow services band, three article cards, a team invitation with drifting circular portraits, a contact call to action, and a generous footer with a newsletter field. The page should read as optimistic, plain-spoken, and people-first, with motion that is slow, soft, and deliberate rather than snappy.

## Rules

- Use only the fictional names, copy, and placeholder media described here. Do not introduce any real company, client, publication, person, or place.
- Media are labelled placeholder boxes: flat colour fields with a centred caption such as "Placeholder — team workshop photograph". Never hot-link imagery and never leave an empty grey void without a label.
- Email addresses and outbound links, where shown, use the `.example` suffix only, for example `hello@peoplewise.example` and `https://social.example/peoplewise`.
- Do not add a cookie banner, consent bar, pop-up, chat widget, pricing table, testimonial carousel, client-logo wall, statistics counter, or video player. None of those belong on this page.
- Keep the palette to the measured colours in §1. Do not invent additional brand colours; tints for placeholder art should be mixed from those colours only.
- Type is described by character, not by typeface name. Choose freely licensed faces that match the character notes.
- Motion must follow §8A exactly. Where a timing is marked "not recorded", do not invent a duration; either omit that motion or use an instant state change.
- Respect `prefers-reduced-motion`: disable the drifting circles, the progress-bar loop, and scroll reveals, leaving all content visible.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours to use:

- Signal yellow `#FFCC00` — the services band, hover fills, the highlighted word in the hero, progress-bar fill, and small accents. This is the dominant brand colour; use it boldly in large flat areas, never as body text on white.
- Midnight navy `#082C4E` — primary text on light grounds, header wordmark, icon strokes, and the footer ground.
- Near-black indigo `#05051E` — text sitting on the yellow band and the deepest heading colour.
- White `#FFFFFF` — page ground, card grounds, and text on navy.
- Sky blue `#3098F3` — one of the values-strip tiles and small link accents.
- Watermelon pink `#FE6571` — a second values-strip tile and occasional card hover tint.
- Warm cream `#F2EAE2` — article-card grounds and soft section washes.

Type character: headings use a sturdy, slightly condensed grotesque sans with tight letter-spacing (about -0.02em at display size, -0.01em at section size) and a confident, almost poster-like weight. Body copy and interface text use a friendly humanist sans with open apertures, set at 18px with generous line-height (about 1.5) on desktop. Measured sizes: display heading 40px on small screens rising to 56px at 1024px and above; section headings 34px rising to 42px; card titles 24px rising to 32px; body 18px; small labels and footer text 14–16px; eyebrow labels 12–14px, uppercase, letter-spaced. Buttons are 18px, medium weight, sentence case, with an arrow glyph after the label.

Layout constants: content column max-width 1120px, centred, with 16px side padding on small screens growing at wider breakpoints. Corner radius is mostly square or near-square (cards about 5–8px), pills are fully rounded (100px radius), and portrait/media circles are true circles (50% radius). Section vertical padding is generous, roughly 56–96px.

## §2 Header and navigation

A slim top bar sits over the hero, transparent at rest and gaining a solid white ground with slightly reduced padding once the page scrolls. Left: the wordmark "peoplewise" in lowercase navy, with a small yellow dot or asterisk-like mark. Centre-right on desktop: five text links — Work, Services, About, Culture, Contact — in navy at 16–18px, each with an invisible underline/border that colours in on hover over 300ms. Far right: a language pair "EN / ES" as small text links, the active one bold. Social icons are not in the desktop header; they live in the mobile menu and footer.

On mobile the links collapse behind a hamburger toggler at the top right (two or three stacked lines). Opening it reveals a full-height navy menu panel with large white links stacked with wide spacing, the language pair, and a row of social icons. The toggler lines morph into a close cross over 300ms; the panel fades/slides in over 300ms. Menu links are large (about 40px) and left-aligned with comfortable tap targets.

The header itself transitions its top offset, padding, and background colour over 600ms with a standard ease when the scrolled state toggles, so it settles rather than snaps.

## §3 Hero — the statement

The hero is a tall, mostly empty white field. Near the vertical centre, a two-line display statement in midnight navy, left-aligned inside the content column:

Line one: "Designing for a kinder, more human world."
Line two, indented or on its own line with emphasis: "Together."

The word "Together." (or the final word) starts white/invisible against the ground and warms to signal yellow `#FFCC00` over 1500ms with an ease-in-out curve, after a 600ms delay, holding its final colour. This is the single most recognisable moment on the page; do not add other hero animation competing with it.

Beneath the statement, a thin progress track spans part of the column width with a yellow fill that grows from 0 to full width over 15000ms, linear, looping indefinitely. It reads as a slow reading/ambient progress line, not a loading spinner; keep it thin (about 3–4px) and quiet.

There is no hero photograph, no hero button, and no sub-headline paragraph. The emptiness is the design. A scroll hint is optional; if included, keep it to a small text label, since no bouncing-arrow motion was recorded.

## §4 Who we are — intro and values strip

Directly under the hero, an intro paragraph at large body size (about 24–32px, navy): "We are a team of humans with the strategy, tools, and talent to build outstanding brands and digital products." Keep it to two or three lines inside the column.

Below it, a row of three value tiles (stacked on mobile, three across from 768px). Each tile is a flat colour block with a simple line icon, a one-word heading, and one sentence:

1. "Humans" on sky blue `#3098F3` — "Notably improving people's lives, experience, and wellbeing."
2. "Strategy" on watermelon pink `#FE6571` — "Choosing the best processes and tools for the task at hand."
3. "Tools" on signal yellow `#FFCC00` — "Workshops, current online tools, and best practices, always."

Text on the coloured tiles is white on blue and pink, near-black indigo on yellow. On hover (desktop), a tile's icon container grows and its background deepens over 600ms after a 400ms delay, while the tile's text block fades over 600ms — a slow, deliberate swell, not a lift-and-shadow card trick. Tiles have near-square corners.

## §5 Selected work — two case studies

A section with two large case-study cards, alternating or stacked full-column width, each dominated by a big labelled placeholder image area (aspect roughly 16:10) with a soft cream or tinted ground. Under or overlaid at the lower edge: a small client name, a card title at 24–32px, and a "View case study →" text link.

Fictional entries:

1. Client "Northloop Payroll" — title "Minimalist branding for authority in the payroll sphere".
2. Client "The Operators' Circle" — title "Bringing together senior operators with an elegant, people-focused brand".

Placeholder captions: "Placeholder — payroll brand identity spread" and "Placeholder — community brand photography". On hover, the placeholder image cross-fades its overlay (opacity over 500ms, ease, after a 250ms delay) and the card title/link colour shifts over 300ms; the arrow nudges right over 300ms. Image opacity itself settles over 250ms linear when it loads/reveals.

Below the cards, a centred "View all case studies →" link with generous top margin (about 56px on desktop).

## §6 Services — the yellow band

A full-bleed signal-yellow `#FFCC00` band with near-black indigo `#05051E` text, padding about 56px top and 64px bottom. Inside the column, three service blocks, each headed by a large word with a full stop, followed by the shared closing word:

- "Design Sprint." — "Solve tough problems in a single week through a structured, step-by-step workshop used by innovative teams everywhere."
- "Branding." — "Create a visual identity for your company, and an overall brand experience between you and your customers."
- "Digital Products." — "A solid, people-centred research and design process for outstanding product interfaces."
- Closing line, large: "Together."

On desktop the three blocks sit in a row or a staggered grid with the headings at section size (34–42px); on mobile they stack. Headings may reveal with a slow transform/opacity settle over 1000ms ease as they enter the viewport (see §8A). A single link under the band or inside it, "Discover our services and processes →", in indigo with a 300ms colour hover. No prices, no feature checklists, no icons beyond perhaps a small arrow.

## §7 Articles — "We have a lot to say"

A white section headed "We have a lot to say" with the standfirst "Articles about human-centred design by members of the Peoplewise team." Three article cards in a row on desktop (stacked on mobile), each on a warm cream `#F2EAE2` ground with near-square corners:

1. Eyebrow "Work culture" — title "What every company can learn from a slower work culture" — "Read this article →".
2. Eyebrow "Design" — title "Unblock your creativity: mastering the art of idea generation" — "Read this article →".
3. Eyebrow "Design" — title "How to build real brands" — "Read this article →".

Card hover: the whole card background warms/deepens over 300ms ease, text colour follows over 300ms, and the arrow's margin/right offset shifts over 300ms so it slides slightly. Eyebrows are small uppercase labels. Below, a centred "Discover all the articles →" link. No dates, no author avatars, no read-time badges — the cards stay typographic.

## §8 Team invitation and contact call to action

A section headed "Meet the humans of Peoplewise" with the line "We believe innovation happens when both our team and our clients can grow and thrive." and a pill button "Get to know us →" (navy ground, white text, or yellow ground with indigo text; background colour transitions over 600ms ease on hover).

Around or beside the heading, a cluster of five or six circular placeholder portraits (true circles, labelled "Placeholder — team member portrait" with fictional first names such as Mara, Tomás, June, Priya, Leo, Ana). The circles drift/settle with a slow transform transition of 1000ms ease when the section enters or is hovered; keep the movement gentle and non-looping in the build, since only the transition duration was observed, not a continuous float loop.

Then a contact block: heading "We want to hear about what you're building", a large "Let's chat →" link or pill button, the line "From our studio to the world", and the email `hello@peoplewise.example` as a mailto link. Keep this block airy, on white or cream, with the heading at section size.

## §8A Motion Table

Reconciled from rendered observation first, then measured stylesheet values. Durations are milliseconds. Anything not observed is marked "not recorded" and must not be invented.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
|---|---------|---------|--------|----------|-------|--------|----------|
| 1 | Page load | Hero closing word "Together." | Text colour warms from white to signal yellow, holds final colour | 1500ms | 600ms | ease-in-out | Rendered, both viewports |
| 2 | Page load, loops | Thin progress bar under hero statement | Fill width grows 0 → 100%, repeats indefinitely | 15000ms | 0ms | linear | Rendered, both viewports |
| 3 | Scroll into view | Intro block (scroll-reveal element) | Opacity fade-in | 600ms | 0ms | ease | Rendered + stylesheet |
| 4 | Scroll / state change | Header bar | Top offset, padding, background colour settle into scrolled state | 600ms | 0ms | ease | Rendered, both viewports |
| 5 | Hover | Header nav links | Border/underline and text colour change | 300ms | 0ms | ease | Rendered |
| 6 | Hover | Values tiles (icon container) | Width, height, and background colour swell | 600ms | 400ms | ease | Rendered (desktop) |
| 7 | Hover | Values tiles (text content) | Opacity fade | 600ms | 0ms | ease | Rendered (desktop) |
| 8 | Hover / reveal | Case-study placeholder image overlay | Opacity cross-fade | 500ms | 250ms | ease | Rendered, both viewports |
| 9 | Load / reveal | Case-study image itself | Opacity settle | 250ms | 0ms | linear | Rendered, both viewports |
| 10 | Scroll into view | Services headings and large words | Transform + opacity settle, including stacking-order change | 1000ms | 0ms | ease | Rendered, both viewports |
| 11 | Scroll into view | Section heading (services/team area) | Opacity fade | 600ms | 0ms | ease | Rendered (desktop) |
| 12 | Hover | Article cards | Background colour and text colour warm; arrow offset slides | 300ms | 0ms | ease | Rendered, both viewports |
| 13 | Hover | Inline arrow links | Arrow margin/right offset shift; link colour change | 300ms | 0ms | ease | Rendered, both viewports |
| 14 | Hover | Pill buttons ("Get to know us", "Let's chat") | Background colour change | 600ms | 0ms | ease | Rendered, both viewports |
| 15 | Scroll into view / hover | Team portrait circles | Transform drift/settle | 1000ms | 0ms | ease | Rendered, both viewports |
| 16 | Hover | Social / line icons | Fill and stroke colour change | 300ms | 0ms | ease | Rendered |
| 17 | Tap (mobile) | Hamburger toggler lines | Lines rotate/shift into close cross; middle line fades | 300ms | 0ms | ease | Rendered (mobile) |
| 18 | Tap (mobile) | Mobile menu panel | Opacity/visibility fade-in | 300ms | 0ms | ease | Rendered (mobile) |
| 19 | Hover | Decorative arrow/chevron graphic | Slow transform sweep | 1300ms | 0ms | ease | Rendered, both viewports |
| 20 | Hover | Small inline label/span accents | Opacity fade | 200ms | 100ms | ease | Rendered, both viewports |
| 21 | Stylesheet only | Side-nudge keyframes (elements not identified in render) | Horizontal shift of 15px and back, looping | 1000ms | 0ms | ease-in | Measured stylesheet; element not recorded |
| 22 | — | Page-load intro sequence beyond rows 1–2 | — | not recorded | not recorded | not recorded | Not observed |
| 23 | — | Parallax on scroll | — | not recorded | not recorded | not recorded | Not observed |
| 24 | — | Cursor-follow or magnetic effects | — | not recorded | not recorded | not recorded | Not observed |

Notes: no consent, spinner, or preloader motion was counted; none was observed. Repeated hover entries during observation are the same transitions re-triggering, not separate animations — implement each row once. The 15-second progress loop and the 1.5-second hero colour warm are the only keyframed animations to build; everything else is a transition.

## §9 Footer

A midnight-navy `#082C4E` footer with white text. Columns or stacked groups: wordmark and the line "Designing for a more human world. Together."; navigation links Home, Work, Services, About, Contact, Culture, Blog; a newsletter block headed "Peoplewise updates. No spam" with an email input and submit arrow, plus the two fictional feedback strings "Yay! You're subscribed!" and "Oops — that email doesn't look valid." shown only after a submit attempt in the replica's local validation; a row of social icons linking to `https://social.example/peoplewise`; and a bottom line "© Peoplewise Studio 2026" with a small "Verified studio" badge placeholder. Footer link hovers colour-shift over 300ms ease. The newsletter form must not send anything anywhere; validate locally only.

## Responsive

Breakpoints measured in the stylesheet: 375px (small-phone tweaks), 768px (tablet: values tiles and article cards go multi-column, case-study spacing grows), 1024px (desktop: display type steps up to 56px, section headings to 42px, card titles to 32px, full header nav replaces the hamburger), 1200px and 1440px (wider gutters/container refinements). The content column caps at 1120px.

Mobile (around 390px wide): single column throughout; hero statement at 40px; hamburger menu; values tiles, services, and articles stacked; case-study placeholders full width; team circles smaller and wrapped; footer stacked with the newsletter field full width. The hero colour-warm (1500ms, 600ms delay) and progress loop (15000ms linear) run identically on mobile.

Tablet behaviour between 768px and 1023px is inferred from the measured breakpoints rather than directly observed: two-column article/value arrangements and the hamburger or condensed nav may apply there; state this honestly in the build if a reviewer asks. Desktop and mobile were both directly observed; no separate tablet observation exists.

Touch devices: hover-only effects (tile swell, card warming, arrow slide) simply do not trigger; ensure no content is hidden behind hover and tap targets are at least 44px.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No hero image, hero video, or hero call-to-action button.
- No client-logo wall, statistics counters, awards strip, or testimonial section.
- No pricing, plans, or service packages with figures.
- No blog dates, author bylines, tags, or search box on the homepage.
- No chat widget, back-to-top button, or sticky call-to-action bar.
- No dark-mode toggle; the navy footer and yellow band provide the contrast.
- No form other than the footer newsletter field; the contact invitation is a link, not an embedded form.

## Build

Build a single self-contained page (one HTML file with embedded styles and a small script, or a single component file if the host framework requires it). Structure it as: header/nav with mobile menu, hero statement with progress line, intro + values tiles, case studies, yellow services band, articles, team invitation with portrait circles, contact block, footer with newsletter. Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), real heading order (one `h1` for the hero statement, `h2` per section, `h3` for cards), alt text or aria-labels on every placeholder, visible focus styles in signal yellow or sky blue, and keyboard-operable menu toggle with `aria-expanded`. Scroll reveals use an intersection observer adding a class; content must be visible if scripting fails. Keep all copy exactly as fictionalised above, links pointing to `#` anchors or `.example` addresses, and the palette limited to §1.

## Verify

Check before finishing: (1) the hero word warms to yellow over about 1.5 seconds after a short delay and stays yellow; (2) the progress fill loops slowly and linearly; (3) header settles over about 600ms on scroll and nav hovers take about 300ms; (4) values tiles swell slowly on desktop hover and stack cleanly on mobile; (5) the yellow band, cream article cards, and navy footer match the §1 hex values; (6) mobile menu opens/closes with the 300ms line morph and contains nav, language pair, and social icons; (7) at 390px nothing overflows horizontally and at 1440px the column caps near 1120px; (8) reduced-motion disables loops and reveals; (9) no real brand, person, place, or non-`.example` address appears anywhere; (10) no cookie banner or other "does not exist" item has crept in.
