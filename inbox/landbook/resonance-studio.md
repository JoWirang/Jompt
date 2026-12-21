---
title: Solace Studio
sourceUrl: https://www.theresonance.studio
siteType: Agency & Studio
author: agot
tags: brand studio, dark green hero, sprint offers, testimonial chat, image flip
---

# Solace Studio

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Solace Studio, a fictional human creative studio for the age of intelligent tools. You reproduce layout, rhythm, colour, typography, and motion behaviour with measured precision, while every brand, person, client, project, and sentence of copy is invented for this build. Media is never a real photograph of a person and never a real client asset: every image and film is a labelled placeholder box with a short caption describing what belongs there, for example "Placeholder: founder portrait substitute, abstract shapes, square crop".

## Goal

Build one long, dark-green, confident homepage. A visitor lands on a full-viewport hero with a background film, a top navigation with dropdowns, and a huge headline declaring a human creative studio for a new era, followed by a one-line promise and a short paragraph. Scrolling continues through a statement section with three operating principles, three sprint offer cards (brand, product, venture), a selected-work index whose rows flip images on hover, a testimonial section styled as a chat thread with speech bubbles, and a closing call to action above a card-based footer. The feeling is deep green and pale lime, mono-spaced labels beside a warm grotesque, hairline grid columns visible behind sections, and motion built on one signature easing curve with clip-path reveals.

## Rules

- Fictionalise everything. The studio is Solace Studio. Clients, people, projects, and places are invented names written for this page. No real company, person, or place name appears anywhere in the build.
- No prices, fees, budgets, revenue figures, or funding amounts appear on the page at all. If a quantity is needed, write it as a plain count in words, such as three sprints or ninety days, never as money.
- Contact details are fictional. The only email address is hello@solace-studio.example and it must never sit at the end of a sentence. There is no telephone number anywhere.
- Every photograph and film is a labelled placeholder box. Never use a portrait of a real person, never hot-link stock imagery, and never leave an empty grey rectangle without its caption.
- Honour the measured values in this specification exactly: durations, delays, staggers, and easing curves are given in milliseconds and cubic-bezier form. Do not substitute vague words such as smooth or snappy for a measured value.
- Respect prefers-reduced-motion in full, as detailed in the motion table. The reference behaviour contains no reduced-motion rules, so the fallback in this specification is a requirement you add, not a behaviour you copy.
- States that could not be observed are labelled "not recorded" in the motion table. Build them to the stated values and do not invent extra choreography for them.
- Keep the page self-contained: one HTML document, embedded styles, embedded scripts, and no build step. A free animation library may be loaded from a public CDN, but the page must still read correctly if it fails.

# Replica Specification

## §1 Palette and type

Measured palette from the design tokens in the served stylesheet:

- Deep green-black `#0c1615` (neutral extra-extra-dark): hero and darkest section backgrounds. An inline hero background of `#061512` also appears; treat the two as one family and pick `#0c1615` for consistency, noting the hero may sit one step darker.
- Dark green `#112220` (neutral extra-dark): primary dark surface, text on light sections.
- Forest `#17312f` (neutral dark): secondary dark surface, card backgrounds on dark, hairlines at reduced opacity.
- Pale sage `#eef1ea` (neutral light): primary light surface and text on dark. Its transparent derivatives (`#eef1ea1a`, `#eef1ea29`, `#eef1ea80`, `#eef1eabf`) carry hairlines, scrims, and muted text on dark.
- Lime `#cbff54` (primary yellow in token naming, visually a chartreuse): the signature accent for highlights, active states, and call-to-action fills. A lighter step `#d8ff85` exists for hover.
- Pink `#f784e3` (primary pink): secondary accent, used sparingly for one offer card or highlight word.
- Supporting neutrals: tan `#777d67`, slate `#6a7a7f`, mid green-grey `#456764`, light grey `#dfe3da`, white `#ffffff`, black `#000000`.
- One hot orange `#ff4c24` appears in a handful of rules; reserve it for a single alert-style detail or omit it. Do not let it become a second identity colour.

Typography:

- Two families. Primary: a mono-spaced face (token name in the source is a mono family) used for labels, nav, buttons, and metadata. Secondary: a warm grotesque sans with Arial fallback used for headlines and body. In the build, pair a system mono stack (ui-monospace, SFMono, Menlo, monospace) with a grotesque stack (Inter, Helvetica Neue, Arial, sans-serif). The contrast between mono labels and large grotesque headlines is the identity; do not set headlines in mono.
- Type scale tokens (desktop): display 128px, then 80px, 64px, 56px, 48px, 40px, 32px, 24px for headings; paragraph large 18px, paragraph medium 16px. Heading weight 500, line-height 1.1, heading margin-bottom following the same token ladder (24px at display sizes, 16px at smaller).
- A fluid root: `--responsive-txt: 1.1111111111111112vw` scales the size tokens with viewport width on desktop. Reproduce with clamp-based fluid sizing so the 128px display size is reached near a 1440px viewport and shrinks proportionally below it.
- Spacing tokens: vertical padding small 24px, medium 80px, large 136px; horizontal padding small 24px, medium 40px, large 16px; gaps 40px. Sections breathe at the large step on desktop.
- A visible background grid: section wrappers carry left and right grid columns with inner and outer hairlines in pale sage at low opacity, framing the content column. Reproduce as fixed hairline rails inside each section, inset by the horizontal padding token.

## §2 Navigation and dropdowns

- Top bar over the hero: left, the wordmark "Solace Studio" as a text logo; centre or right, nav items Sprints, Work, Learn, and a Contact button. A small banner above or beside the nav reads "New — Join our creative community" with a lime "New" pill.
- Sprints opens a dropdown listing Brand Sprint ("Craft your brand foundation") and Product Sprint ("Prototype and validate a product"). Learn opens a dropdown listing Thoughts ("Fresh ideas from the studio") and Supply ("Shop studio-built tools and templates"). Dropdown panels reveal with `clip-path 800ms cubic-bezier(0.62, 0.05, 0.01, 0.99)` (CSS measured, same curve as the mobile menu). Panel content fades after the clip opens; exact content stagger not recorded, use 60ms per item.
- The logo itself transitions `transform 400ms cubic-bezier(0.62, 0.05, 0.01, 0.99)` and shifts slightly when the menu state changes.
- Nav links use an animated underline: a pseudo-element sweeping with `transform 735ms cubic-bezier(0.625, 0.05, 0, 1)`. The alternate variant runs a two-line swap: the first line collapses in 300ms while the second grows from 0ms delay, producing a rolling underline on hover (CSS measured: 735ms main sweep; alternate lines at 300ms and 0ms in each direction).
- Mobile menu: full-screen panel revealed by `clip-path 800ms cubic-bezier(0.62, 0.05, 0.01, 0.99)`, containing the same items at display size plus the sprint sub-items. Close control top-right. Escape closes; body scroll locks while open.

## §3 Buttons and character-roll labels

- Primary button: pill with a background layer that clip-path wipes on hover, `clip-path 600ms cubic-bezier(0.625, 0.05, 0, 1)` (CSS measured for the animated-character button background and its navigation-link variant).
- The label is split into per-character spans. On hover each character rolls upward and is replaced by a duplicate below, `transform 600ms cubic-bezier(0.625, 0.05, 0, 1)` with a small per-character stagger. The stagger step was not recorded; use 12ms per character, capped so the whole word finishes within the 600ms.
- Legacy button variant: clip-path wipe at `400ms cubic-bezier(0.62, 0.05, 0.01, 0.99)`.
- Call-to-action pill in the closing section transitions `all 550ms` (CSS measured; easing not stated in that rule, and CDP rendered 550ms transitions with cubic-bezier(0.62, 0.05, 0.01, 0.99) across the page, so use that curve).
- Toggle-style buttons transition background at `400ms cubic-bezier(0.62, 0.05, 0.01, 0.99)`. Small utility buttons (copy, slider, logo-wall) transition transform, background, and opacity at `350ms cubic-bezier(0.165, 0.84, 0.44, 1)`.

## §4 Hero

- Full-viewport dark section. Background: a muted, looping, autoplaying film placeholder (sixteen-by-nine, cover crop) under a deep-green scrim, with a loading placeholder layer that fades out at `opacity 300ms linear` together with `visibility 300ms linear` when the film is ready (CSS measured; CDP rendered eight instances of exactly this 300ms linear pair on the loading layer, plus the placeholder layer once).
- A load grid overlays the first paint: a row of vertical columns (some hidden on mobile) that wipe away as the page settles. Its timing was not recorded; build columns scaling down from the top over 700ms cubic-bezier(0.62, 0.05, 0.01, 0.99) with a 50ms stagger, then remove the overlay from the accessibility tree.
- Headline, set at display size with selected words emphasised in italic or lime: "The human creative studio for the AI era." The word "human" and the phrase "AI era" carry the emphasis. Beneath: the sub-headline "We help humans solve creative problems with AI." then a paragraph: "Solace partners with startups to transform vision into reality, combining deep creative and AI expertise to build faster, smarter, and with more impact." A "Learn More" button with the character-roll treatment follows.
- A row of three discipline tags — Brand, Product, AI — sits at the hero foot, mono-spaced, separated by hairlines.
- Headline entrance is script-driven with split-text tooling (a split-text script is loaded by the reference). Exact per-line values were not recorded; build lines rising from a clipped mask, translateY 110% to 0, 900ms cubic-bezier(0.625, 0.05, 0, 1), stagger 90ms per line, starting after the load grid clears. Label this not recorded in your notes and do not add bounce.
- Video-in-code check: four video elements on the homepage, all background-film placeholders in the reference pattern (preload auto, muted, plays-inline, 1920 by 1080 attributes), streamed rather than file-linked. No canvas element on the homepage.

## §5 Model statement and principles

- Light or dark statement section: headline "A new kind of model built to accelerate." at the 80px step, with "new kind" and "accelerate" emphasised.
- Three principle blocks in a row, each a heading and a short paragraph: "Operated like founders" (experiment-led discovery from hypothesis to revenue, without bureaucracy), "Built to scale" (not an agency handing over deliverables, not a consultancy handing over frameworks; a studio that builds, ships, and scales with you), and "Accelerated with AI" (a community giving founders practical resources to work faster and smarter). Write the paragraphs fresh in that voice; do not copy reference sentences beyond the short headings given here, which are generic.
- Reveal on scroll entry: blocks fade and rise 24px. Exact values not recorded; use 700ms cubic-bezier(0.62, 0.05, 0.01, 0.99), stagger 100ms, once only.

## §6 Sprint offers

- Three large offer cards stacked or gridded, each with an eyebrow, a headline, a three-item deliverable list, and a call to action:
  - Brand Sprint — "Launch a brand people remember." Deliverables: Brand Strategy; AI-powered identity guidelines and assets; Web design and development. Action: "Learn More".
  - Product Sprint — "Launch an AI-powered product." Deliverables: Product Strategy; Rapid prototype and product validation; Web and mobile app development. Action: "Learn More".
  - Venture — "We partner to create AI-powered startups." Deliverables: Creative venture capital; Embedded team; Network-driven opportunities. Action: "Apply".
- Card hover (CSS measured): the card slot lifts with `transform 400ms cubic-bezier(0.62, 0.05, 0.01, 0.99)` while its contents cross-fade with `opacity 900ms ease`. Directional hover tiles elsewhere use `transform 500ms cubic-bezier(0.16, 1, 0.3, 1)`.
- One card may carry the pink `#f784e3` accent and one the lime `#cbff54`; the third stays deep green with pale text. Keep text contrast at or above four-and-a-half to one on every card.

## §7 Selected work index with image flip

- Section heading "All Work" with a "View Work" link. Rows list fictional projects with a discipline tag: for example "Northloop Data — Brand Sprint", "Endless Commerce — Brand Sprint", "Harbour Energy — Brand Sprint". Invent at least six rows in that pattern; every project and client name is fictional.
- Signature interaction: as the visitor moves down the rows, a floating preview image flips to the hovered project. Measured behaviour: the preview image wrapper and its text label cross-fade with opacity and background-color at 550ms cubic-bezier(0.62, 0.05, 0.01, 0.99), delay 0ms — CDP rendered thirty-one instances of this pair (sixteen activating, fifteen deactivating) during a scroll pass, which is the strongest rendered signal on the page. The follower container also has a measured inner treatment: `opacity 100ms ease` with `transform 600ms cubic-bezier(0.65, 0.1, 0, 1)` for the label and inner wrapper as the preview tracks the pointer.
- Row contents fade at `opacity 300ms ease` (CSS measured for preview item columns). The active row label gains a lime background; inactive labels return to transparent, both at the 550ms curve above.
- On touch devices the flip preview is disabled; each row shows a static thumbnail placeholder above its title instead. Keyboard focus on a row activates the same preview state as hover.

## §8 Testimonials as a chat thread

- Eyebrow "Testimonial". Headline: "When visionary brands need their story to land, they call us." Supporting paragraph about helping founders and leaders create brands and products that drive real results, with a "Learn more" link.
- The testimonials render as a messaging thread. Client messages are speech bubbles aligned left with the client first name above; studio replies are bubbles aligned right, labelled with the studio name, in lime or pale sage. Measured: the client bubble transitions background-color and color at 550ms cubic-bezier(0.62, 0.05, 0.01, 0.99) (CDP rendered), consistent with an active-state highlight as the thread scrolls.
- Five fictional exchanges, each closing with an attribution line in square brackets, for example "[ Maya Chen ] Founder of Northloop". Invent all names, roles, and companies. Keep the voice: clients describe a complex business made clear, a vision realised exactly as imagined, a product taken to market quickly; the studio replies warmly and briefly. No revenue figures, no amounts, no percentages tied to money. A duration in words such as ninety days is allowed.
- Bubbles reveal on scroll entry rising 16px and fading in; exact values not recorded, use 600ms cubic-bezier(0.62, 0.05, 0.01, 0.99), stagger 120ms per bubble, once only. The thread must read correctly with script disabled: all bubbles visible in order.

## §9 Closing call to action and footer

- Closing section: eyebrow "Work with us", headline "Find your solace." — write a fresh headline in that spirit, for example "Build the thing people remember." Paragraph: delivery in weeks not months, direct access to experts rather than layers of junior staff, world-class design blended with AI expertise. Primary button "Book a sprint" with the character-roll treatment and the 550ms pill transition.
- Footer: a grid of link cards. Card groups labelled in brackets: [ Studio ] with brand sprint and product sprint links; [ AI ] with AI upskill and labs; [ Learn ] with thoughts and supply; [ Subscribe ] with an email field and a note offering an AI summary of the page. Footer cards transition `background-color 700ms cubic-bezier(0.62, 0.05, 0.01, 0.99)` and `border-color 400ms cubic-bezier(0.62, 0.05, 0.01, 0.99)` on hover (CSS measured) — the slowest colour motion on the page, deliberately.
- Bottom row: copyright line with the year as a numeral only, the studio name, Privacy Policy and Sitemap links separated by vertical bars. The subscribe form is client-side only with an inline confirmation; a small loading-dot animation exists in the reference for form submission (CDP rendered three dots at 1400ms linear with delays of minus 320ms, minus 160ms, and 0ms — a classic bounce-delay pattern). Reproduce that pattern on the subscribe button while pending, then show confirmation.
- An "AI summary" affordance exists in the footer area; its button fades at `opacity 150ms ease` (CSS measured). In the build it toggles a short plain-language summary panel of the page; no external service is called.

## §8A Motion Table

Trust order used for every row: CDP rendered capture first, then CSS measured in the served stylesheets, then JS literal values, then live impression. Library facts verified from the served markup: a GSAP-style animation library with scroll-trigger and custom-ease plugins is loaded (two versions of the core library are present in the reference; load one), a split-text helper script, a smooth-scroll module (Lenis-style, version pinned in the source), a slider library stylesheet, and an HLS player for background film. The custom script bundle is compiled; no duration literals were extractable from inline script, so script-driven rows are labelled not recorded rather than guessed. CDP capture rendered eighty-seven animation events on this page. No source map was advertised for the custom bundle.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Scroll / hover through work rows | Preview image wrapper opacity | 0 → 1 and 1 → 0 | 550ms, delay 0ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CDP rendered (31 instances) | Instant swap |
| 2 | Scroll / hover through work rows | Preview text label background-color | transparent → lime and back | 550ms, delay 0ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CDP rendered | Instant |
| 3 | Background film ready | Loading layer opacity and visibility | visible → hidden | 300ms, delay 0ms | linear | CDP rendered (8 instances) + CSS measured | Hidden immediately |
| 4 | Background film ready | Placeholder layer opacity and visibility | visible → hidden | 300ms, delay 0ms | linear | CDP rendered + CSS measured | Hidden immediately |
| 5 | Scroll into testimonials | Client speech bubble background and colour | resting → highlighted | 550ms, delay 0ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CDP rendered | Instant |
| 6 | Subscribe submit pending | Three loading dots bounce | translateY bounce, staggered | 1400ms, delays −320ms / −160ms / 0ms | linear | CDP rendered | Static dots or text only |
| 7 | Open dropdown or mobile menu | Panel clip-path reveal | clipped shut → open | 800ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CSS measured | Panel appears instantly |
| 8 | Menu state change | Logo transform shift | rest → shifted | 400ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CSS measured | No shift |
| 9 | Hover nav link | Underline sweep | scaleX 0 → 1 | 735ms | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured | Underline appears instantly |
| 10 | Hover alternate link | Rolling underline, two lines | line one collapses, line two grows | 300ms and 0ms phases | cubic-bezier(0.625, 0.05, 0, 1) family | CSS measured | Static underline |
| 11 | Hover primary button | Button background clip-path wipe | clipped → full | 600ms | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured | Instant fill |
| 12 | Hover primary button | Label characters roll | translateY 0 → −100%, per character | 600ms, stagger 12ms per character | cubic-bezier(0.625, 0.05, 0, 1) | CSS measured (stagger not recorded) | Label unchanged |
| 13 | Hover legacy button | Background clip-path wipe | clipped → full | 400ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CSS measured | Instant fill |
| 14 | Hover offer card | Card slot lift; contents cross-fade | translateY 0 → −8px; opacity swap | 400ms; 900ms | cubic-bezier(0.62, 0.05, 0.01, 0.99); ease | CSS measured | No lift, instant fade |
| 15 | Pointer moves over work index | Preview follower inner and label | follows pointer with lag | opacity 100ms; transform 600ms | ease; cubic-bezier(0.65, 0.1, 0, 1) | CSS measured | Preview fixed, no tracking |
| 16 | Hover directional tile | Tile transform | rest → offset toward pointer side | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured | No movement |
| 17 | Hover footer card | Card background and border colour | resting → highlighted | 700ms; 400ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CSS measured | Instant |
| 18 | Hover closing pill | Pill colours | resting → inverted | 550ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CSS measured + CDP curve agreement | Instant |
| 19 | Hover small utility button | Transform, background, opacity | rest → raised | 350ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured | Instant |
| 20 | Page load | Load-grid columns wipe away | scaleY 1 → 0 from top | 700ms, stagger 50ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | not recorded | No overlay |
| 21 | Page load | Hero headline lines rise from mask | translateY 110% → 0 | 900ms, stagger 90ms per line | cubic-bezier(0.625, 0.05, 0, 1) | not recorded (split-text tooling verified) | Headline visible immediately |
| 22 | Scroll entry | Principle blocks and testimonial bubbles reveal | translateY 24px / 16px, opacity 0 → rest | 700ms / 600ms, stagger 100ms / 120ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | not recorded | Visible immediately |
| 23 | Scroll, continuous | Smooth scrolling of the page | native → eased wheel smoothing | continuous | library default | JS literal (smooth-scroll module loaded) | Native scrolling |
| 24 | Hover banner | Meta banner underline fade | opacity 0 → 1 | 300ms | cubic-bezier(0.62, 0.05, 0.01, 0.99) | CSS measured | Instant |

Filled rows: 24 of 24 rows carry a duration; rows 20, 21, and 22 are labelled not recorded for exact choreography. The signature curve cubic-bezier(0.62, 0.05, 0.01, 0.99) accounts for the majority of measured transitions, with cubic-bezier(0.625, 0.05, 0, 1) reserved for underlines and button character rolls. The 550ms step is the rendered heartbeat of the work index and testimonial highlight.

## Responsive

Measured breakpoints: max-width 479px, 767px, 991px, and 1440px; min-width 768px, 992px, and 1680px; hover-capable fine-pointer queries gate hover treatments. Behaviour:

- At or below 991px: nav collapses to the menu toggle with the 800ms clip-path panel; offer cards stack; principle blocks stack; footer card grid drops to two columns, then one.
- At or below 767px: display type steps down through the token ladder (the 128px step no longer applies), section vertical padding drops from 136px toward 80px and 24px, work rows show static thumbnails, testimonial bubbles widen to near full width while keeping left and right alignment.
- At or below 479px: horizontal padding is 24px, discipline tags wrap, dropdown content becomes part of the mobile menu rather than a floating panel, load-grid columns marked hide-on-mobile are removed.
- At or above 1680px: type and spacing scale with the fluid root; the content column stays framed by the hairline rails.
- Capture check: at 390 by 844 the hero headline rendered 32px with no horizontal overflow. Your build must pass the same check: no sideways scroll at 390px, headline wraps cleanly, chat bubbles never clip their attribution lines.

## What does not exist

- No pricing table, sprint fee, retainer, or rate anywhere. No currency symbol, no amount, no revenue claim in testimonials.
- No telephone number, no street address, no map embed.
- No portrait photography and no client logo images. People appear only as invented names in text; projects are placeholder boxes.
- No blog index, search, cart, checkout, account, or login on the homepage. Thoughts and Supply are nav destinations, not homepage sections.
- No cookie banner in the captured markup and no chat widget. The testimonial thread is a design metaphor, not a live chat.
- No dark-mode or light-mode toggle. The dark green system is fixed; light sections are design choices within it.
- No carousel on the homepage despite a slider stylesheet being loaded for inner pages. Work is an index list; testimonials are a thread.
- No reduced-motion rules in the reference. The fallbacks in §8A are additions you must implement, not behaviour you copy.
- No canvas or WebGL on the homepage. Background motion is film, and film is a placeholder in the build.

## Build

- One self-contained HTML file. Embedded CSS in the head, embedded script at the end of the body. No build step, no framework requirement.
- Animation library: a GSAP-style library with scroll-trigger and custom-ease plugins plus split-text tooling is what the reference loads; the free alternative is the Web Animations API plus IntersectionObserver, sufficient for every row in §8A. Register the two signature curves as named easings and reuse them; do not approximate with ease-out.
- Smooth scrolling, if implemented, must be disabled under reduced motion and must never hijack keyboard scrolling. Load only one copy of any library.
- Films are placeholder boxes with captions and a muted-loop affordance; the loading layer fade (300ms linear) still runs when the placeholder is marked ready. Do not hot-link any real video host.
- Work preview: one absolutely positioned preview element whose image placeholder and label swap per row, driven by hover and focus; disabled on touch in favour of static thumbnails.
- Forms: subscribe and summary toggle are client-side only, inline confirmation, no network request. Loading dots use the measured 1400ms bounce-delay pattern.
- Accessibility: semantic landmarks (header, nav, main, section, footer), one h1 (the hero headline), visible focus mirroring hover, aria-expanded on dropdown and menu toggles, Escape closes panels, alt text on every placeholder describing its intended image, and text contrast at or above four-and-a-half to one on lime and pink surfaces (use deep green text on both).

## Verify

- Header check: dropdowns and mobile menu reveal with clip-path at 800ms cubic-bezier(0.62, 0.05, 0.01, 0.99); nav underline sweeps at 735ms cubic-bezier(0.625, 0.05, 0, 1); logo shifts at 400ms on menu state change.
- Hero check: background placeholder loading layer fades at 300ms linear; headline at the 128px display step on desktop and roughly 32px at 390px wide, with no horizontal overflow.
- Palette check: surfaces use `#0c1615`, `#112220`, `#17312f`, and `#eef1ea`; accents are `#cbff54` and `#f784e3` only, with tan `#777d67` and slate `#6a7a7f` for muted text.
- Motion check: sample a work-row flip (550ms opacity and background, cubic-bezier(0.62, 0.05, 0.01, 0.99)), a button character roll (600ms, cubic-bezier(0.625, 0.05, 0, 1)), an offer-card hover (400ms lift, 900ms content fade), and a footer card hover (700ms background, 400ms border). Each must match §8A within a frame.
- Testimonial check: five fictional exchanges in chat form, client left and studio right, attribution in square brackets, highlight transition at 550ms, no amounts anywhere.
- Content check: every name, client, and project is fictional; the only email ends in .example and never ends a sentence; no telephone number; no amount of money in any form; every image and film is a captioned placeholder.
- Reduced-motion check: with prefers-reduced-motion set, no load grid, no headline mask animation, no smooth scrolling, no pointer tracking, panels appear instantly, and all content is visible without scrolling animations.
