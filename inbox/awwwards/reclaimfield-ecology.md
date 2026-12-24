---
title: "Reclaimfield Ecology"
sourceUrl: "https://inversa.com/"
siteType: "Tech & SaaS"
author: tole
tags: ecology, field-operations, dashboard, restoration, climate-tech
---

# Reclaimfield Ecology

## Role

You are a senior front-end engineer and interaction designer building a single-page marketing site for a fictional ecological field-operations company. Work from this specification only. The result should feel like a field instrument crossed with an editorial poster: cream paper, near-black ink, acid-yellow signal colour, monospace telemetry labels, oversized grotesque headlines, hard rectangular panels, dashed survey lines, crosshair marks, and small blinking status markers. Every name, person, place, organisation, product, quotation, and figure in the build is fictional and comes from this document.

## Goal

Build one self-contained page that explains, in order: (1) fast-spreading ecological damage, (2) a digital command platform that directs trained field crews to priority zones, (3) habitat recovery once pressure is removed, (4) the economic, ecological, and efficiency logic behind the model, (5) three field tools — body cameras, predictive heatmaps, and a crew app — (6) three short endorsements, and (7) a contact footer. The visitor should leave understanding the company as a measurable, technology-led restoration operator, not a charity and not a generic software vendor. The primary call to action throughout is to explore the fictional platform, Terraline; the secondary call to action is to get in touch.

## Rules

- Fictional content only: use the brand, product, people, places, and copy given here. Do not import real company names, real testimonials, real agency names, or real contact details from anywhere else.
- Measured colour only: use exactly the seven hex values listed in §1 and no others. Tints, shades, and transparencies must be derived from those seven values with opacity, never by introducing a new hex.
- Type by character: a neutral grotesque sans for display and body text, and a monospace for labels, telemetry, counters, and buttons. Do not name or load a proprietary typeface; use system stacks or a freely licensed equivalent with the same character.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or marketing overlay of any kind.
- Media are labelled placeholder boxes with descriptive captions (for example, "Placeholder: aerial photograph of a reed marsh at dawn"). Do not hotlink external photography, video, maps, or icon fonts. Draw crosses, dashes, arrows, and simple diagrams with inline SVG or CSS.
- Links use fictional destinations: in-page anchors, `mailto:hello@reclaimfield.example`, and `https://reclaimfield.example/...` paths. Never link to a real domain.
- Motion honesty: implement only the timings in §8A. Where §8A says "not recorded", either leave the element static or use a plain, unadorned state change; do not invent a duration and present it as observed.
- Accessibility: visible focus states, real buttons for interactive controls, sufficient contrast for body text on cream, `prefers-reduced-motion` support that disables blinking and looping animation, and alt-style captions for every placeholder.
- The page must work without a build step and without network access.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used as follows:

- Cream paper `#f4f3e8` — page background, light panels, text on dark panels.
- Near-black ink `#13140e` — primary text, dark panels, borders, footer field.
- Warm grey `#595a51` — secondary text, captions, dashed rules on cream.
- Acid signal yellow `#ebfc72` — primary accent: active markers, highlighted words, button fills on dark, heatmap hotspots, the blinking status square.
- Moss chartreuse `#bacd31` — secondary accent: chart fills, progress segments, map vegetation zones, hover underlines.
- Signal coral `#f1664d` — sparing alert accent: hotspot warnings, the "damaged" state, small flags. Never body text.
- Pale instrument grey `#b0b3b4` — hairlines on dark panels, inactive ticks, disabled labels, placeholder box borders on cream.

Type system:

- Display grotesque: tight letter-spacing, weight 500–700, sentence case for headlines with occasional full-caps wordmarks. Hero headline roughly 64–96px on desktop, section headlines 40–64px, card titles 24–32px. Line-height near 1.0 for display, 1.35–1.5 for body.
- Monospace: 11–13px, uppercase, letter-spacing around 0.08em, for telemetry ("PHASE 0%", "FREQ 16HZ" style readouts), section indices ("001 ·"), button labels, table-like rows, and footer meta.
- Body text: grotesque, 16–19px, maximum measure about 62 characters, warm grey on cream for supporting copy, cream on near-black for dark sections.
- Numerals are tabular wherever counters, percentages, or coordinates appear, so digits do not jitter as values change.

Layout grammar: a 12-column-feeling grid with generous cream margins, hairline rules between chapters, panels with square corners (radius 0–2px maximum), 1px borders in ink or pale grey, dashed "survey" lines connecting labels to diagrams, and small crosshair "+" marks at panel corners. Nothing is pill-shaped except, at most, tiny status dots. Shadows are absent; depth comes from colour blocking and overlap.

## Header and telemetry bar

A slim fixed header, cream at the top of the page and readable over dark chapters (switch text colour or keep a cream strip — either is acceptable if legible). Left: the wordmark "RECLAIMFIELD" in bold grotesque caps. Centre or left-of-centre, in monospace: two live-feeling readouts, "PHASE 0%" and "FREQ 16HZ", separated by a hairline; these are decorative telemetry and may update slowly or stay static — their update cadence is not recorded. Right: a "Menu" button in monospace caps with a small cross/plus glyph. Activating Menu opens a full-height panel (cream or near-black) listing Home, Platform, Field Tools, Results, and Contact as large grotesque links with monospace indices; the panel's opening timing is not recorded, so use an instant or plainly faded state change. The header must never cover the hero headline; reserve top padding equal to header height.

## Hero — "Damage moves fast. Move faster."

The hero fills the first viewport. Background: a large placeholder box labelled "Placeholder: full-bleed aerial photograph of a flooded reed plain, channels cutting through green-gold vegetation", treated as a duotone in cream and near-black with acid-yellow survey markers overlaid. A second, offset placeholder panel overlaps the lower right, labelled "Placeholder: field specialist in waders holding a tracking antenna at first light", creating a collage of landscape plus operator.

Headline, grotesque, two lines: "Damage moves fast." then "Be faster." — with "faster" optionally underlined by a hand-drawn-feeling acid-yellow stroke. Above the headline, a monospace eyebrow: "ECOLOGICAL FIELD OPERATIONS — EST. 2019". Below, one supporting sentence: "Reclaimfield pairs a live command platform with trained local crews to remove invasive pressure from wetlands, forests, and coastlines — and proves the recovery in public numbers." Two actions: a solid near-black button "Explore Terraline" with cream monospace label, and a text link "See the field tools ↓". Buttons use the measured clip-path hover reveal described in §8A.

In a corner, a small instrument cluster: a blinking acid-yellow square beside "LIVE SURVEY", a row of tick marks, and coordinates in monospace ("29.41° N / 81.02° W" — fictional). The blink uses the measured 1000ms stepped loop in §8A. A scroll cue at the bottom edge reads "SCROLL — CHAPTER 01" in monospace with a dashed vertical line.

## Chapter 01 — Three states of a landscape

A triptych of three tall panels, each with a monospace index, a blinking title marker, a placeholder image area, a title, and two to three sentences. On desktop the three panels sit side by side with hairline dividers; the middle panel may be raised or colour-inverted to mark it as the intervention.

1. "Damaged Ecosystems" — coral flag. Placeholder: "choked waterway, invasive reeds wall to wall". Copy: "Invasive species overwhelm native wildlife and the water systems people depend on, driving ecological and economic decline that compounds every season it is ignored."
2. "One-Click Field Management" — acid-yellow flag, dark panel. Placeholder: "command map with priority zones outlined in yellow". Copy: "Terraline, our digital command centre, deploys field specialists and management tools to priority zones with precision, restoring balance and delivering measurable ecological and economic impact." Action link: "Explore Terraline".
3. "Restoration" — chartreuse flag. Placeholder: "open marsh with returning wading birds". Copy: "With invasives controlled, habitats rebound. Wildlife thrives, land regenerates, and communities gain lasting resilience — plus measurable returns on every hectare treated."

Each panel title carries the small blinking square marker (1000ms stepped, §8A). Panel hover behaviour beyond the button clip-path reveal is not recorded; keep panels static or use a plain border-colour change.

## Chapter 02 — Where economics, ecology, and efficiency meet

A dark near-black chapter. Headline in cream grotesque: "Reclaimfield is where economics, ecology, and efficiency meet." A monospace side label reads "HOTSPOT / FIELD SPECIALIST" beside a placeholder diagram: a stylised map panel with dashed contour lines, three coral hotspot dots, acid-yellow route lines, and a legend (Hotspot, Crew route, Cleared zone) in monospace. The map is drawn with inline SVG using only palette colours.

Below the headline, three columns, each with a blinking marker, a title, a paragraph, and a small link:

- "Economics" — "Our management model uses private capital to reduce public cost and maximise conservation impact. We build markets for removed invasive biomass through our materials partner, Field & Fibre: cutting costs, creating local jobs, and making restoration an investable strategy with proven returns." Link: "Field & Fibre".
- "Ecology" — "Terraline applies ecological science — habitat data, species trends, and critical density thresholds — to guide precise action. By folding invasion and biological patterns into programmatic strategy, we help agencies protect wildlife, safeguard land, and restore ecosystems proactively." Link: "Case study: reed-bed programme".
- "Efficiency" — "Impact happens in the field; planning and execution happen through software. Terraline supports specialists in real time, giving teams digital and physical tools to maximise effectiveness on every shift." Link: "Explore Terraline".

A thin progress-style rule under the columns shows three segments (coral, acid yellow, chartreuse) labelled "PRESSURE / INTERVENTION / RECOVERY". Any fill animation for these segments is not recorded; render them at rest.

## Chapter 03 — Creating the modern field workforce

Cream chapter. Headline: "Creating the modern restoration workforce." Supporting line: "We arm field crews with the tools to restore ecosystems at scale." Then three large numbered tool rows. Each row: monospace index and title on the left, description in the middle, and an instrument-style placeholder panel on the right with its own mini-UI drawn in CSS/SVG. Rows separated by hairlines; alternating panel alignment is acceptable.

### 001 · Body Cams

Description: "Document fieldwork and verify removals for programme transparency and safety, removing perverse incentives." Panel: a dark video-placeholder box labelled "Placeholder: body-camera still, crew member lifting a trap at dawn", with overlay chrome: "REC" with a blinking coral dot (1000ms stepped), a running timecode in monospace, "Model R-77" label, an "AI CONFIRMATION" readout with a percentage and a thin confidence bar in chartreuse, and a "SCAN" button outline. The confidence value may sit at a fixed fictional figure such as 98%; any counting animation is not recorded.

### 002 · Predictive Heatmaps

Description: "Identify likely invasive hotspots using AI-driven habitat and predicted-density models, then assign missions before damage spreads." Panel: a map placeholder with a heat gradient built from palette colours only (chartreuse → acid yellow → coral), dashed survey grid, and a legend listing data sources in monospace: "DATA SOURCES — SATELLITES / DRONES / TRAPS". Hotspot dots may pulse only if reduced-motion is off; pulse timing is not recorded, so a static dot with a ring is equally acceptable.

### 003 · Field App

Description: "Guides field specialists to priority zones, logs captures, and syncs data instantly with operations." Panel: a phone-shaped placeholder (tall rectangle, square-ish corners, hairline border) showing a simplified app UI: "NOTIFICATION — New mission: Sector 7 reed bed", a mini map, a checklist with two items ticked in chartreuse, and a bottom action bar "LOG CAPTURE". Caption under the panel: "Mobile app — offline-first, syncs on reconnect."

## Chapter 04 — Endorsements

A testimonial carousel or stacked sequence of three quotations, presented one at a time with a monospace counter "001 / 003" and previous/next arrow buttons. Large grotesque quote text (28–40px), attribution in monospace below. Fictional quotations:

1. "Reclaimfield's partnership supercharged removals across the Marlow Fen. The new programme cleared more in a single July than in the entire year before." — Dana Whitlock, Governor, Northmere Province.
2. "I want to thank the Reclaimfield team for handling an age-old problem with engineering and technology. Since they took over, removals have tripled." — Tomas Reyes, Executive Director, Fenland Wildlife Commission.
3. "Their techniques are effective and their delivery efficient. They proved to me that economics are the most important factor in scaling restoration." — Priya Nair, Federal Contract Lead, Coastal Resilience Office.

Carousel transition timing is not recorded: switch quotes with an instant change or a plain crossfade you do not describe as measured. Keep the counter in sync, support keyboard arrows when the carousel is focused, and never auto-advance faster than a reader can finish a quote; auto-advance itself is optional.

## Contact and footer

A dark near-black closing chapter. Left: monospace eyebrow "CONTACT", the email `hello@reclaimfield.example` in large grotesque, and a solid acid-yellow button "Get in touch" with near-black monospace label. Centre: a panel for the materials partner — "Terraline powers Field & Fibre" with a "Learn more" link to `https://reclaimfield.example/field-and-fibre`. Right: "CONNECT" column with Instagram and LinkedIn text links (fictional `https://reclaimfield.example/social/...` destinations), and a "SUBSCRIBE" column with an email input and submit button labelled "Subscribe"; submitting shows a plain inline confirmation, "Thanks — you're on the list." No real submission occurs.

Footer bar, separated by a hairline in pale grey: "© 2025 Reclaimfield" left; "Privacy Policy" and "Security" links centre; "Crafted by Studio Northlight" right. All in monospace, pale grey on near-black. The giant wordmark "RECLAIMFIELD" may repeat across the footer at very large size, cropped by the viewport edge, in cream at low opacity — a poster-like sign-off.

## Custom cursor (desktop only)

On fine-pointer devices, a small custom cursor element (crosshair ring or labelled dot) may follow the pointer, fading in and out with the measured 200ms linear opacity transition in §8A. It must never hide the native cursor in a way that harms usability, must disappear on touch devices, and must not intercept clicks. If in doubt, omit it — the page must remain fully usable without it.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration. Loader/spinner artefacts are excluded from this table.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Status squares beside panel and column titles ("blinker" markers) | Stepped flash/blink loop, opacity toggling at keyframe offsets 0% / 50% / 100% | 1000ms, infinite | steps(1, start) per keyframe; effect easing linear | Rendered capture, desktop and mobile |
| Title markers in the three-state triptych and three-column chapter | Stepped blink loop, same keyframe offsets | 1000ms, infinite | steps(1, start); linear | Rendered capture, desktop and mobile |
| Primary buttons, hover in/out | Clip-path reveal of the button fill/label layer | 250ms | ease-out | Rendered capture, desktop (repeated on hover pass) |
| Custom cursor element, appear/disappear | Opacity fade | 200ms | linear | Rendered capture, desktop |
| Menu cross/plus icon, on menu toggle | Transform (rotation of the cross glyph) | 250ms | linear | Rendered capture, desktop and mobile |
| Menu panel backdrop/pseudo-element, on toggle | Opacity fade | 1000ms | ease-in-out | Rendered capture, desktop and mobile |
| Flicker accents in stylesheet (decorative text flicker) | Stepped flicker loop | 5000ms, infinite | step-start | Measured stylesheet only; not confirmed in rendered capture |
| Panel/card transform transitions in stylesheet | Transform | 500ms | cubic-bezier(1, 0, 0, 1) | Measured stylesheet only |
| Link colour transitions in stylesheet | Colour change | 250ms | linear | Measured stylesheet only |
| Width/height meter transitions in stylesheet | Width or height change | 1000ms | ease-in-out | Measured stylesheet only |
| Slow transform drift in stylesheet | Transform | 5000ms | linear | Measured stylesheet only |
| Hero entrance sequence | — | not recorded | not recorded | Not observed as a discrete timed sequence |
| Scroll-driven chapter transitions / pinning | — | not recorded | not recorded | Capture observed a single-viewport-height page; internal scroll choreography not recorded |
| Testimonial carousel change | — | not recorded | not recorded | Not triggered as a timed transition in capture |
| Heatmap pulse, confidence counter, telemetry updates | — | not recorded | not recorded | Decorative; keep static or plain |
| Menu panel slide distance / stagger | — | not recorded | not recorded | Only icon transform and backdrop fade were timed |

Implementation notes: the blink/flash loops are hard stepped toggles, not smooth fades — use `steps(1, start)` keyframes so markers snap on and off like instrument lights. The button clip-path hover is the signature micro-interaction: a fill layer clipped from one edge sweeping across in 250ms ease-out, reversing on mouse-leave. Respect `prefers-reduced-motion`: disable blink, flash, and flicker loops entirely and make hover reveals instant.

## Responsive

Desktop capture was taken at a wide viewport and mobile at a narrow phone viewport; both rendered the same chapters with the blinking markers, menu toggle, and backdrop fade intact. The captured page height equalled the viewport height in both cases, which suggests a pinned or internally-scrolled chapter presentation on the original; the exact scroll mechanism and any per-chapter pinning are not recorded, so this specification describes a conventional vertically scrolling page that preserves chapter order and content. That substitution must be honest in the build: do not claim scroll-jacking behaviour you have not implemented.

Breakpoints to implement: above roughly 1024px, triptych and three-column chapters sit in three columns, tool rows use side-by-side text and panels, hero placeholder collage overlaps. Between roughly 640px and 1024px, columns may drop to two with the third wrapping full-width, and hero type scales down. Below roughly 640px, everything stacks in a single column in reading order — headline, supporting copy, actions, then panels — the telemetry readouts may hide except the wordmark and Menu button, tool panels go full-width under their descriptions, the testimonial counter stays visible, and footer columns stack with the giant wordmark still cropped at the edge. Tap targets at least 44px. No horizontal scrolling at any width; the cropped footer wordmark must be clipped by its container, not the page.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No real photography, video files, live map tiles, or external embeds — labelled placeholders and inline SVG only.
- No working account system, login, dashboard, checkout, or real form submission; the subscribe and contact actions are front-end only.
- No blog, news index, careers page, or multi-page navigation beyond the single page and its fictional links.
- No chat widget, no autoplaying sound, no background music.
- No additional brand colours beyond the seven measured hex values, and no gradients that introduce new hues (palette-only gradients for the heatmap excepted).
- No invented animation timings presented as observed; unrecorded motion stays plain or static.
- No real people, agencies, places, or quotations; every name here is fictional.

## Build

Deliver a single self-contained HTML file (inline CSS and JavaScript, no external assets) implementing, in order: fixed header with telemetry and menu panel; hero collage with headline, actions, and blinking live-survey marker; three-state triptych; dark economics/ecology/efficiency chapter with SVG map diagram; workforce chapter with the three numbered tool rows and their instrument panels; testimonial carousel with counter and arrow controls; dark contact/footer chapter with subscribe form and cropped giant wordmark. Use semantic landmarks (`header`, `main`, `section`, `footer`), real `button` elements for Menu, carousel arrows, and form submission, and anchor links for navigation. JavaScript is limited to: menu open/close toggling (with the 250ms linear cross-icon transform and 1000ms ease-in-out backdrop fade), carousel index/counter updates, subscribe confirmation message, and the optional desktop custom cursor with its 200ms linear opacity fade. Everything else — blink loops, button clip-path hovers, link colour transitions — is CSS using the §8A values. Keep the file readable and commented by chapter.

## Verify

Before finishing, check each of the following and fix any failure:

1. Only the seven §1 hex values appear in the stylesheet; search the file for `#` colour codes and confirm the set matches exactly.
2. No real brand, person, agency, place, domain, or email appears anywhere; all links are anchors, `.example` addresses, or fictional paths.
3. Blinking markers snap with stepped timing at 1000ms and stop under `prefers-reduced-motion`.
4. Button hover fill sweeps via clip-path in 250ms ease-out and reverses cleanly; keyboard focus shows an equivalent visible state.
5. Menu opens and closes with the cross icon rotating over 250ms linear and the backdrop fading over 1000ms ease-in-out; Escape closes it and focus returns to the Menu button.
6. Carousel counter reads 001 / 003 through 003 / 003 correctly, arrows and keyboard both work, and quotes are the three fictional ones given here.
7. At phone width there is no horizontal scroll, chapters stack in order, and tap targets are at least 44px.
8. Every media area is a labelled placeholder; the page makes zero network requests.
9. No cookie banner, pop-up, or chat widget exists in the DOM.
10. Headline hierarchy is one `h1` (hero) with chapter headlines as `h2` and card/tool titles as `h3`.
