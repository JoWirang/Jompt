---
title: Harborline Media Studio
sourceUrl: https://www.ankordmedia.com/
siteType: Agency & Studio
author: tole
tags: agency, dark, bronze, portfolio, marquee
---

# Harborline Media Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional integrated media studio called Harborline. The studio sells design, development, brand, video, podcast, writing, search, social, and accessibility work to young companies and established firms alike. Work as if handing over a polished, conversion-minded marketing site: semantic, accessible, responsive, dark and warm in tone, and busy with quiet looping motion. Every name, person, project, number, and sentence below is invented for this build; do not substitute any real company, client, or copy.

## Goal

Build one long, near-black, bronze-accented agency homepage that reads as a single scrolling proof sheet. A visitor should meet, in order: a slim fixed header; a centred hero headline with a blinking text cursor, two calls to action, and two counter-scrolling marquee rows of client-work tiles; a client-industries strip; a nine-card services marquee under a two-line section headline; an experience section pairing a short manifesto with animated proof numbers and a large grid of case-study cards; two counter-scrolling rows of testimonial cards; an eight-question accordion; and a closing call panel above a three-column footer. The page must feel premium and warm rather than techno: champagne gradients on headlines, hairline bronze borders, soft glows, rounded cards, and small mono labels. Nothing leaves the page except placeholder links.

## Rules

- Fictional content only. Use the invented names and copy in this specification. Contact addresses use the `.example` domain, for example `hello@harborline.example`. Links that leave the page point to `https://harborline.example/` placeholders or to in-page anchors.
- Media is never real photography or video. Every image or film area is a labelled placeholder box: a dark panel with a small mono caption such as `[ Case still — placeholder ]`, a subtle diagonal hatch or dot pattern, and the correct aspect ratio. No external image URLs, no stock libraries, no generated pictures, no embedded players.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind, even as decoration.
- Palette discipline: the seven measured values in §1 are the entire palette. Tints, glows, scrims, and hairlines are those same values at reduced opacity; do not introduce a new hue for charts, badges, or hover states.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; either leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop every marquee, blink, float, and sheen; keep all content fully visible and readable without animation, and never hide copy behind an entrance state.
- Keyboard and touch parity: navigation, service cards, case-study cards, the accordion, and both calls to action work by keyboard with a visible focus ring; nothing important is hover-only, and marquee content is duplicated for looping but exposed to assistive technology only once.
- One page only. Navigation items scroll to sections on this page; case-study, service, and article-style cards are links to in-page anchors, not separate routes.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Page background, every section: `#0a0a0a`
- Primary text on dark, button text on bronze: `#ffffff`
- Bronze accent — borders, eyebrows, icons, active states: `#b0794f`
- Pale champagne — headline gradient highlight, large numerals: `#e8c9a4`
- Warm tan — gradient mid-stop, secondary accent text: `#dfb38a`
- Off-white panel tint — light card fills and inverted chips at low opacity: `#ebeaea`
- Cool grey — muted captions, meta text, inactive marks: `#8c9095`

The page is dark end to end; there is no light section. Depth comes from opacity: cards are `#ffffff` at roughly 4–8% over `#0a0a0a`, hairlines are `#b0794f` at roughly 18–35% or `#ffffff` at roughly 8–14%, and glows are radial washes of `#b0794f` and `#e8c9a4` fading to transparent. Headlines carry a vertical champagne gradient running `#ffffff` through `#e8c9a4` to `#dfb38a`, clipped to the text. The primary button is a bronze-to-tan gradient pill with `#ffffff` text; the secondary button is transparent with a bronze hairline and `#ffffff` text, filling faintly on hover. Star ratings, check marks, and small proof icons are `#e8c9a4`; body copy sits at `#ffffff` around 70% opacity, captions at `#8c9095`.

Typography is described by character, not by named proprietary faces. Three voices:

1. **Display grotesque** — a geometric, slightly condensed grotesque sans with even stroke weight, used for the hero and section headlines. The hero headline is very large, fluid with viewport height, tight line-height near `1.02`, slight negative tracking, centred, and balanced across two to three lines. Section headlines step down to roughly `40px`–`56px` on desktop and `28px`–`34px` on mobile, same tight leading, sentence case, never uppercase.
2. **Body sans** — a neutral humanist sans for paragraphs, cards, and buttons. Hero supporting copy is `16px` with `1.5` line-height, capped near `640px` wide and centred. Card body text is `13px`–`15px`; testimonial copy `14px`–`15px`; footer links `13px`–`14px`. Paragraphs are short, two to four lines.
3. **Mono label** — a legible monospace for eyebrows, stat captions, card meta, and placeholder captions, usually uppercase with slight tracking, `10.5px`–`12.5px`. Eyebrows often sit inside a small pill outline with a breathing dot before the text.

Geometry: content is capped near `1440px`; horizontal page padding is `40px` on desktop and `20px` on mobile; section vertical padding is `40px`–`64px` desktop, `28px`–`48px` mobile. Corner radii are generous and consistent: cards `16px`–`24px`, media tiles `14px`–`20px`, chips and buttons fully round (`999px`), small icon tiles `6px`–`10px`. Borders are 1px hairlines. Shadows are soft and warm: a deep neutral drop shadow plus a faint bronze outer glow on hoverable cards. A very faint dot or pixel texture and two slow-drifting radial glows sit behind the hero and closing sections at low opacity.

## §2 Fixed header and navigation

A slim fixed header spans the full width at the top, above all content, on a translucent `#0a0a0a` backdrop with a blur and a bronze hairline along its bottom edge. Inside, a row capped at the content width: left, the wordmark — a small square bronze mark beside `Harborline` in the display grotesque with `Media` in tan; centre or right-of-centre, four text links — `Services`, `Resources`, `Pricing`, `Portfolio`; far right, a bronze gradient pill button labelled `Book a Call`. Header height is roughly `64px`–`72px` on desktop. A skip-to-content link is the first focusable element, visually hidden until focused.

`Services` and `Resources` open dropdown panels on hover and on keyboard focus: a dark rounded panel (`16px` radius, bronze hairline, deep shadow) listing grouped links with one-line descriptions. The services panel groups eleven entries under three headings — build and develop, brand and content, grow and reach — mirroring the footer columns in §10. The panel entrance is the measured menu motion in §8A. `Pricing` and `Portfolio` scroll to the proof and work sections. On mobile the text links collapse behind a menu button; the opened menu is a full-width dark panel under the header with the same links stacked at large touch size, the `Book a Call` pill full width at its foot, and the same measured entrance. The header never changes colour on scroll; only its backdrop opacity may deepen, and that change is not recorded, so keep it static if in doubt.

## §3 Hero

The hero is centred, full-viewport in spirit, on `#0a0a0a` with two radial bronze glows drifting very slowly behind the text and a faint pixel-dot texture. At the top, a small mono eyebrow pill: a breathing bronze dot, then `MEDIA STUDIO FOR FOUNDERS AND TEAMS`. Below it, the H1 in the champagne gradient display grotesque:

`Design and development for ambitious young companies`

A thin blinking text cursor — a `2px` wide, headline-height bar in `#e8c9a4` — sits at the end of the headline and blinks on the measured one-second step cycle in §8A; it is decorative and hidden from assistive technology. Under the headline, one centred paragraph at `16px`, maximum `640px` wide, `#ffffff` at about 70%:

`We shape memorable brand stories by blending considered design, careful development, writing, and film with search expertise — so your company looks established long before it feels that way.`

Then a row of two pill buttons: primary bronze gradient `Book a Call`, secondary outlined `View Our Work`, which scrolls to the case-study grid. Buttons lift slightly and deepen their glow on hover using the measured transform transition in §8A.

Beneath the buttons, a collage band of client-work tiles: two or three staggered rows of rounded media placeholder boxes at mixed aspect ratios (roughly `4:3`, `3:2`, and `1:1`), each captioned in mono, for example `[ Brand film — placeholder ]`, `[ Website still — placeholder ]`, `[ Podcast artwork — placeholder ]`. The collage is two marquee rows travelling in opposite directions on very slow measured cycles — the leftward row at 110 seconds, the rightward row at 95 seconds, both linear and infinite — so movement is barely perceptible at a glance; tiles fade in on first view. Edge tiles are clipped by the viewport and faded with a `#0a0a0a` gradient mask on both sides. On mobile the collage compresses to two columns, tiles shrink, and both rows keep their measured pace. Below the collage, a centred mono caption: `OUR CLIENTS COME FROM A VARIETY OF INDUSTRIES`, followed by a quiet row of fictional industry words separated by bronze dots — `Health · Finance · Property · Media · Retail · Nonprofit · Legal · Hospitality` — in `#8c9095`.

## §4 Services marquee

Section headline, left-aligned or centred, two lines, display grotesque with the second line in tan:

`When your company`
`needs an unusual mix of creative skills`

Below it, a horizontally scrolling marquee of nine service cards, duplicated once so the loop is seamless, travelling left on the measured 100-second linear cycle in §8A and pausing on hover or keyboard focus within. Each card is roughly `320px`–`360px` wide, dark fill at low white opacity, bronze hairline, `20px` radius, with: a small icon tile in bronze outline at top; the service name in two stacked display lines; a one-sentence description in muted body text; a four-item mono or small-sans capability list with bronze tick marks; and an `Explore` link with a small arrow that nudges right on hover. The nine fictionalised services, in order:

1. **Visual Design** — `Brand systems that translate cleanly across every touchpoint.` List: Identity systems; Style guides; Iconography; Print collateral.
2. **Website Development** — `Fast, durable sites built to convert and to scale.` List: Modern frameworks; CMS integration; E-commerce; Performance audits.
3. **Brand Creation** — `Positioning, naming, and identity — the full launch stack.` List: Brand strategy; Naming; Logo design; Guidelines.
4. **Podcast Services** — `Launch and grow a show that builds your audience.` List: Recording; Editing; Distribution; Show artwork.
5. **Video Services** — `Story-driven film for brand, marketing, and training.` List: Brand films; Launch videos; Animation; Editing.
6. **Social Media** — `Always-on content that compounds across every platform.` List: Content strategy; Creative production; Community; Analytics.
7. **Ghost Writing** — `Long-form thought leadership written in your voice.` List: Books; Opinion pieces; Whitepapers; Editing.
8. **Search Services** — `Qualified search traffic with a programme built in.` List: Search audit; Keyword research; On-page work; Technical fixes.
9. **Accessibility and Privacy** — `Accessible, lawful sites — without the headache.` List: Accessibility audits; Privacy checks; Compliance fixes; Consent tooling.

Cards brighten their border and lift a few pixels on hover with the measured card transition; the marquee itself never speeds up or reverses. On mobile the cards narrow to about `280px`, the loop keeps the same duration, and a swipe may nudge the track, after which the loop resumes; if that resume behaviour cannot be matched exactly, keep the pure CSS loop and say so in a code comment, since the swipe behaviour is not recorded.

## §5 Experience and proof numbers

Headline: `Our experience and reviews`, display grotesque, followed by a short paragraph, maximum `720px`:

`With a fondness for stories that land and a commitment to measurable results, we have worked with businesses, nonprofits, and thought leaders to inspire their audiences and grow their revenue.`

Under it, a proof band: a row or loose grid of stat blocks separated by bronze hairlines, each with a very large champagne numeral, a short caption, and a small supporting visual. Invented figures, in order:

- `27` — `sites scoring a perfect 100 across all four quality categories.` Supporting visual: four small score rings labelled Performance, Accessibility, Best practices, Search, each showing `100`, rings drawing in on first view.
- `557` — `keywords in the top three results for one clinic client, up from 9 in May.` Supporting visual: a tiny two-point line rising from `May` to `Nov`, drawn on first view.
- `18` — `sites at a perfect health score in independent audits.` Link beneath: `See the work`.
- `20+` — `websites launched this year.` Link beneath: `See plans`.
- `12` — `clients on monthly growth plans.`

A fine-print mono line under the band: `MEASURED WITH INDEPENDENT AUDITS AND KEYWORD HISTORY; FIGURES ARE ILLUSTRATIVE.` Numerals count up when the band first enters the viewport; the count-up duration is not recorded, so either present the final figures immediately or reuse the nearest measured entrance row and note the substitution in a code comment. The score rings and the rising line use the measured draw timings in §8A. On mobile the band stacks two blocks per row, numerals stepping down to roughly `40px`.

## §6 Case-study grid

Directly under the proof band, a large grid of case-study cards — twenty-four cards is a faithful count — three columns on desktop, two on tablet, one on mobile, gap roughly `20px`–`24px`. Each card: a media placeholder box at roughly `4:3` with a mono caption such as `[ Case still — placeholder ]` and a slow ken-burns scale drift inside its frame; below it, the fictional client name in display type at about `20px`–`24px`; a one-line descriptor in muted text; and a `View case study` link with an arrow. The whole card is one link to `#work`. On hover the card lifts, its bronze border brightens, the placeholder scales a touch further, and the arrow nudges — all on the measured card transition. Cards fade and rise in with a short stagger as rows enter the viewport.

Fictional clients and descriptors, in order: `Alder Clinic — Website for a dermatology practice`; `Northbeam Health — Website and booking flow for a surgery practice`; `Mednote — Website and app prototype for a clinical records tool`; `Ledgerline — Website and film for a newsroom software team`; `Fernway Goods — Online store for a botanical retailer`; `The Quiet Page — Website and film for an anonymous stories site`; `Cortex Labs — Website for a neuroimaging company`; `Solstice Skin — Store for a clinical skincare line`; `Consentkit — Privacy and accessibility tooling`; `Harbour Dental — Website for a cosmetic dentistry practice`; `The Atelier — Website for a jewellery salon`; `Wren Therapy — Website for a therapy practice`; `Plaintext Capital — Minimal site for a venture firm`; `Helix Genomics — Brand and website for a genomics startup`; `Orbital Imaging — Website for a medical imaging company`; `Ephemera Beauty — Online store for clinical skincare`; `Foundry Assistant — Website for a small-business marketing tool`; `Deckforge — Website and brand for a pitch-deck builder`; `Brightbridge Lending — Website for a property lender`; `Archive of Stars — Website for an art archive`; `Hartwood Bows — Website for a bow maker`; `Gripworks — Online store for an industrial tool retailer`; `Kindred Fund — Website for a nonprofit fundraising platform`; `Fieldnotes Film — Website and film for a documentary producer`.

Beneath the grid, a centred outlined pill button: `View Our Work`. No filter bar, no pagination, no load-more spinner exists on this page.

## §7 Testimonials

Headline, two lines: `Trusted by` / `many clients`, second line in tan. Beneath it, two horizontal marquee rows of testimonial cards travelling in opposite directions, each row duplicated for a seamless loop, pausing on hover or focus. Row timings follow the measured marquee rows in §8A; the second row reuses the measured 100-second cycle in reverse, noted as a substitution in a code comment. Each card is roughly `380px`–`440px` wide: a row of five champagne stars; the quote in `14px`–`15px` body text, three to five lines, ending cleanly rather than truncated mid-word; then an avatar placeholder disc with initials, the person's invented name, and their role in mono grey. Ten invented testimonials, five per row:

Row one: `Maya Hart, Chief Executive at Deckforge — “They rebuilt our site and went well beyond the brief, even adding an interactive quiz that brought in new leads. The compliments on the experience and the animation have not stopped.”`; `Daniel Osei, Loan Officer at Brightbridge Lending — “Professional, knowledgeable, and genuinely invested in our growth. Their search work lifted our visibility and brought a steady stream of enquiries.”`; `Priya Nair, Chief Executive at Plaintext Capital — “Quite simply the best design partner we have worked with. They understood the business immediately and made the brand feel world class.”`; `Tomás Rivera, Director at Fieldnotes Film — “Their designers have excellent taste. Our new site looks better than I imagined, which is rare in this industry.”`; `Elena Brooks, Founder at The Atelier — “They turned a vague vision into something real, then improved it past what I had pictured. My first call for future work and for referrals.”`

Row two: `James Whitfield, Chief Executive at Hartwood Bows — “An excellent experience from start to finish. They took time to understand our history and delivered a redesign that breathes new life into our presence.”`; `Ruth Callahan, Chief Executive at Gripworks — “They rebuilt our old site into something that finally feels like us — practical, plain-spoken, and proud of the trade we serve.”`; `Noah Lindqvist, Chief Executive at Ledgerline — “We trust them with all of our major design needs. When growth demanded the best, they exceeded very specific feedback.”`; `Grace Adeyemi, Course Director — “A phenomenal job on a unique project: slides, animation, and film for an online certificate programme, all handled with care.”`; `Sam Whitaker, Chief Executive at Kindred Fund — “Delivered on time, conscientious about doing good work, and quick with adjustments. Promises made, promises kept.”`

On mobile the rows keep travelling, cards narrow to about `300px`, and quotes clamp to four lines with the full text still available to assistive technology.

## §8 Frequently asked questions

Headline: `Frequently asked questions`, with a muted sub-line: `Still have questions? We have answers.` Eight accordion rows, each a full-width hairline-separated button with the question in display type at about `18px`–`22px` and a `+` mark at the right that rotates to a `×` when open. Only one row open at a time; the panel expands with the measured accordion transition in §8A, and the answer is two to four sentences of muted body text. Questions and invented answers:

1. `What services does a modern creative studio provide?` — Brand strategy and identity, website design and development, film, podcast production, social content, search optimisation, ghost writing, and accessibility work, offered as one joined-up team rather than separate vendors.
2. `Which companies benefit most from outsourced creative production?` — Companies at inflection points: preparing a first pitch, launching from an accelerator, refreshing positioning, or building a founder's public profile.
3. `Why outsource instead of building internal capability?` — Specialist depth, faster turnaround, and an outside perspective, without the hiring and training burden of a full in-house team.
4. `How do you measure success in creative work?` — Investor perception, customer acquisition, search visibility, thought-leadership recognition, and operational efficiency, reviewed against agreed baselines.
5. `What is a typical timeline?` — Identity and website work usually runs six to twelve weeks; film four to eight; a podcast launch three to four; search impact typically shows within ninety days.
6. `How do you approach different business stages?` — Early-stage founders get speed and investor impact first; established firms get differentiation, consistency, and measurable refinement.
7. `When is the right time to invest?` — Before fundraising, a market launch, or a push against well-resourced competitors — waiting usually costs more than starting.
8. `What makes a creative partner trustworthy?` — Proven portfolio work, transparent process, measurable results, and deep sector experience, all visible before any contract is signed.

## §8A Motion Table

Reconciled in this order: rendered behaviour first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded and must not be given an invented timing.

| Element / trigger | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Hero text cursor, continuous | Opacity blink, hard on/off | 1000ms | steps(2, end) | Infinite; decorative |
| Hero eyebrow dot, continuous | Soft breathing pulse | 5000ms | ease-in-out | Infinite |
| Hero eyebrow pill trace, continuous | Border light travels the pill | 4500ms | linear | Infinite |
| Hero collage row one, continuous | Marquee track travels left, duplicated tiles | 110000ms | linear | Infinite |
| Hero collage row two, continuous | Marquee track travels right, duplicated tiles | 95000ms | linear | Infinite, counter to row one |
| Hero collage tiles, first view | Fade and rise, small stagger | 650ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Stagger step 70ms per tile |
| Services marquee, continuous | Track travels left, duplicated content | 100000ms | linear | Infinite; pauses on hover/focus |
| Service and case cards, hover | Lift, border brighten, shadow deepen | 300ms–450ms | cubic-bezier(0.22, 1, 0.36, 1) | Transform, border, shadow together |
| Card arrow links, hover | Arrow nudges right, colour warms | 250ms | cubic-bezier(0.16, 1, 0.3, 1) | Colour leg 200ms |
| Buttons, hover | Lift and glow deepen | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Script literal agrees: transform 200ms on small controls |
| Header dropdown / mobile menu, open | Fade in, rise 6px, scale from 0.985 | 240ms | cubic-bezier(0.16, 1, 0.3, 1) | Both fill mode |
| Proof score rings, first view | Ring stroke fills | 1400ms | cubic-bezier(0.22, 1, 0.36, 1) | End dot pulses 2400ms ease-out after 2600ms delay, infinite |
| Proof rising line, first view | Line draws left to right | 600ms | ease-out | 300ms delay |
| Proof numerals, first view | Count up to final figure | not recorded | not recorded | Present final figures if unsure |
| Case placeholder, continuous | Slow scale drift inside frame | 18000ms | ease-in-out | Alternate direction, scale to 1.1 |
| Case cards, scroll into view | Fade and rise, row stagger | 550ms | cubic-bezier(0.22, 1, 0.36, 1) | Opacity and transform together |
| Testimonial rows, continuous | Counter-scrolling marquees | 100000ms | linear | Reuse of measured marquee cycle; note substitution |
| Headline words, scroll into view | Word jumps with a glow pass | 740ms / 1050ms | cubic-bezier(0.16, 1, 0.3, 1) / ease-in-out | Glow leg delayed 220ms, stagger 38ms per word |
| Media captions, first view | Caption fades in | 300ms | ease | Per tile |
| Accordion panel, open/close | Height expand, answer fades | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | Plus mark rotates on the same curve |
| Section headlines, scroll into view | Masked line reveal, rise | 900ms–1100ms | cubic-bezier(0.22, 1, 0.36, 1) | Clip-path and transform legs |
| Body text colour, theme-level | Colour ease | 450ms | ease | Whole-page transition |
| Modal-style pop, if used | Fade 180ms, scale pop 220ms | 180ms / 220ms | ease-out / cubic-bezier(0.16, 1, 0.3, 1) | Only if a dialog is added; none is required |
| Page-load hero entrance | Headline and copy settle in | not recorded | not recorded | Keep content visible without it |
| Scroll-linked parallax beyond collage | — | not recorded | not recorded | Do not invent |

Global easing character: entrances use a long, soft overshoot-free curve, cubic-bezier(0.22, 1, 0.36, 1), or the snappier cubic-bezier(0.16, 1, 0.3, 1) for small controls; playful pops use cubic-bezier(0.34, 1.56, 0.64, 1); loops are linear for marquees and ease-in-out for breathing, drifting, and floating. Under `prefers-reduced-motion`, every loop stops and every entrance resolves to its final state immediately.

## §9 Closing call panel

A wide rounded panel (`24px` radius), bronze hairline, radial champagne glow rising from its lower edge, centred text. Headline: `Have a project in mind?` Paragraph: `Book a thirty-minute call to talk through your project, timeline, and budget — no obligation, and you will leave with a clear next step either way.` Two pill buttons: primary `Book a Call`, secondary `View Pricing` scrolling to the proof band. A small mono line beneath: `REPLIES WITHIN ONE BUSINESS DAY · HELLO@HARBORLINE.EXAMPLE`. The glow breathes slowly on the measured six-second ease-in-out cycle; the panel itself does not move. On mobile the buttons stack full width.

## §10 Footer

A dark footer separated by a bronze hairline, four areas: left, the wordmark, a one-line descriptor — `An integrated design, development, brand, and media studio.` — and the `.example` contact address; then three link columns with mono uppercase headings. `Build and develop`: Design and Development; AI Automation; Accessibility and Privacy. `Brand and content`: Brand Creation; Video Services; Podcast Services; Ghost Writing. `Grow and reach`: Search Services; PR and Marketing; Social Media; Accelerators. A fourth column, `Company`: Pricing; Portfolio; Team; Blog; Contact. All links are `#` anchors or `https://harborline.example/` placeholders. Bottom row, small grey text: `© 2026 Harborline Media Studio` left; right, `Privacy · Terms · Cookies Policy · Accessibility` as plain placeholder links — text links only, never a banner. Footer links warm to `#e8c9a4` on hover over 200ms–300ms. On mobile the columns wrap two per row, then stack, with the bottom row centred.

## Responsive

Breakpoints are measured at `768px` and `1024px`, with small-height and landscape adjustments. Desktop (1024px and up): content capped near `1440px`, `40px` page padding, three-column case grid, full header links, hero headline at its largest fluid size. Tablet (768px–1023px): two-column case grid, header links may compress, marquee cards slightly narrower, proof band two blocks per row. Mobile (below 768px): `20px` page padding, one-column case grid, hamburger menu, hero headline roughly `34px`–`40px`, buttons may stack, collage two columns, testimonial cards about `300px`, accordion questions about `17px`–`18px`, footer columns wrap. Short landscape viewports shrink hero type and spacing so the headline, copy, and buttons remain visible together. Nothing scrolls horizontally except the intentional marquee tracks, which are clipped by their sections; duplicated marquee content is hidden from assistive technology and from keyboard focus.

## What does not exist

- No cookie banner, consent bar, privacy pop-up, or preferences dialog of any kind.
- No light theme, theme toggle, or light section; the page is dark throughout.
- No real photography, video, audio, embedded players, or external media URLs — placeholder boxes only.
- No pricing table, checkout, cart, or payment flow; pricing is a link, not a section.
- No blog cards, newsletter form, chat widget, search box, or language switcher on this page.
- No filter bar, sorting, pagination, or load-more control on the case-study grid.
- No team grid, client logo wall of real marks, map, or contact form; contact is a call button and an `.example` address.
- No scroll-jacking, pinned chapters, horizontal scroll sections, custom cursor, or preloader.
- No invented motion: anything marked not recorded in §8A stays static or reuses a measured row with a code comment.

## Build

Build a single static page with semantic landmarks — header, main, section per numbered block, footer — and one `h1`. Use CSS custom properties for the seven palette values and derive every tint, glow, and hairline from them with opacity. Implement marquees as duplicated tracks translated by exactly half their width on the measured linear cycle, pausing on hover and focus-within, with the duplicate marked aria-hidden and its links removed from tab order. Implement the accordion with real buttons, `aria-expanded`, and a height transition on the measured curve; the dropdowns with hover plus focus-within and Escape to close. Entrance reveals use an intersection observer adding a class once; content must be visible if scripting fails. Placeholder media are divs with the specified aspect ratios, hatch or dot texture, and mono captions. Keep the whole page self-contained: no external fonts, images, scripts, or trackers; system font stacks approximating the three voices in §1.

## Verify

Check, in order: the seven palette values are the only colours in the file, tints aside; the hero headline, cursor blink, and both buttons sit centred with the collage clipped and masked at both edges; the services marquee loops seamlessly with nine unique cards and pauses on hover and keyboard focus; proof numerals, rings, and the rising line render their final states with scripting disabled; the case grid shows twenty-four fictional cards, three columns on desktop and one on mobile, with no horizontal page scroll; both testimonial rows travel in opposite directions and pause on hover; the accordion opens one panel at a time by mouse, touch, and keyboard, with the plus mark rotating; the closing panel and footer match §9 and §10, with only `.example` addresses and placeholder links; every duration and easing on the page appears in §8A, and anything not recorded has no invented timing; with reduced motion enabled, all loops stop and all copy is visible; at 390px wide nothing overlaps, the menu opens and closes cleanly, and focus rings are visible on every interactive element.
