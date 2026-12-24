---
title: Tidal Rinse Atelier
sourceUrl: https://mouthwash.studio/
siteType: Agency & Studio
author: agot
tags: design-studio, editorial-grid, muted-palette, video-hero, motion-identity
---

# Tidal Rinse Atelier

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page design-studio homepage as a faithful structural and motion replica. Every brand, person, client, city, address, and sentence in this specification is fictional and must be used exactly as written. Do not substitute real studio names, real client names, or real places anywhere in the build.

## Goal

Build one long, quiet, editorial homepage for Tidal Rinse Atelier, a fictional design studio that builds creative systems for category-defining brands. The page reads top to bottom as: fixed header with expandable navigation, a full-viewport hero with a looping muted video placeholder and an oversized headline, a filterable selected-work index of eight projects, a practice statement, a capabilities list of five disciplines, an ecosystem section with three sibling ventures, a news list of three items, and a footer with two fictional office addresses and copy-to-clipboard email links. The visual character is restrained: warm off-white ground, near-black ink, one muted sage-grey used for secondary text, hairline rules, small mono labels, and large grotesque headlines. Motion is equally restrained: short opacity and color fades, one springy 880ms transform entrance, a two-step menu choreography, and slow ambient loops only inside small components. Nothing bounces, nothing parallaxes aggressively, and every animation must have a reduced-motion fallback that lands on the final state instantly.

## Rules

- Single page, semantic HTML, one stylesheet, one script. No build step is required, but a component framework is acceptable if the rendered output matches this specification.
- All media are labelled placeholder boxes: a neutral rectangle with a centered mono caption naming what belongs there, for example [VIDEO PLACEHOLDER: hero loop, 16:9]. Never hotlink stock photography or real project imagery.
- No currency symbols or currency codes anywhere. If a price-like figure is ever needed, write the amount in words.
- Every email address and outbound link uses the reserved example domain, for example hello@tidalrinse.example, and is never placed at the very end of a sentence followed by a full stop.
- No telephone numbers. No real brand names, no real client names, no real city names from any reference site.
- Durations, delays, and easings in section 8A are measured values, not suggestions. Implement them as written, including the odd ones such as 666ms and the 880ms spring curve.
- Respect prefers-reduced-motion: reduce everywhere; the fallback column in section 8A is part of the deliverable, not an optional extra.
- Keyboard focus must be visible on every interactive element, and the navigation must be fully operable without a pointer.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet, with roles assigned for the replica:

- Ground, warm off-white: #f7f7f7
- Panel, slightly deeper off-white: #f1f1f1 and #f0f0f0
- Hairline and divider grey: #e3e3e3, with #dcdcdc for stronger rules
- Secondary text, muted sage-grey: #9b9c96 (the single most-used color in the stylesheet, 56 declarations)
- Tertiary text grey: #767773
- Mid grey for captions and disabled states: #939393
- Ink, primary text: #1a1a1a
- Deep panel ink for dark sections and the footer: #1e1e1e, with #2d2d2e for raised dark surfaces and inputs
- Pure white for text on dark: #ffffff
- Rare accent, used once, for an error or live indicator only: #8a0000

Do not introduce saturated brand colors. The whole page is monochrome warm grey; project placeholder boxes may carry a very desaturated tint each, but the chrome of the page never does.

Type system, three families:

- Primary grotesque for headlines and body: a neo-grotesque in the Helvetica tradition. Use a licensed grotesque if available, otherwise the system stack Helvetica, Arial, sans-serif. Weights: light 300 for large display lines, regular 400 for body, medium 500 for emphasis, plus a medium italic for pull quotes.
- Serif secondary for occasional editorial accents: a transitional serif in the Times tradition, used sparingly for italic standfirsts and the ecosystem venture names.
- Mono for labels, eyebrows, index numbers, and metadata: a plain grotesque mono, uppercase, letter-spacing around 0.08em, 11px to 12px.

Scale: hero headline clamps from 42px on a 390px-wide phone (measured in the mobile capture pass) up to about 99px (6.2rem) on desktop, line-height 1.02, letter-spacing slightly negative. Section headlines sit near 48px to 64px. Body copy is 16px to 18px with line-height 1.5. Project titles in the work index are 28px to 36px. Mono labels never exceed 12px. The layout grid is twelve columns with 24px gutters on desktop, collapsing to four columns under 768px, page padding 24px on mobile and 48px on desktop.

## §2 Header and navigation

A fixed header, height about 64px, transparent over the hero and gaining the ground color #f7f7f7 with a hairline bottom rule once the page scrolls. Left: the wordmark "TR.A" in medium grotesque, followed by the full name Tidal Rinse Atelier in smaller text on wide screens. Center or right: three top-level items, Work, Studio, and Research, each opening a dropdown panel. Right edge: a "Get In Touch" link and a menu button on narrow screens.

Dropdown contents, fictional and fixed. Work lists: All Work, Architecture, Art and Culture, Consumer Products, Fashion, Finance, Health, Sport, Technology. Studio lists: Studio, Capabilities, Impact, Team, Careers, News. Research lists: All Research, Essays, Experiments, Tools, plus three venture links named Fieldnotes Lab, Rinse Quarterly, and Cafe Bruma. Panels open on hover for pointer users and on click or Enter for keyboard users; only one panel is open at a time, and Escape closes it and returns focus to its trigger.

The header also carries two email links in its expanded state, hello@tidalrinse.example and careers@tidalrinse.example, each with a small copy button. Activating copy writes the address to the clipboard and swaps the button label to "Copied" for about two seconds. A "Pause Animations" toggle sits in the header utility area; when active it adds a class to the root that sets every animation and transition on the page to none, mirroring the reduced-motion fallback. A skip-to-content link is the first focusable element.

## §3 Hero

Full viewport height, minimum 640px. Behind everything, a looping muted inline video placeholder covering the hero, labelled [VIDEO PLACEHOLDER: hero loop, muted, looping, 16:9], with a poster frame of flat #e3e3e3. Over it, bottom-left aligned, the headline in three lines: "Tidal Rinse Atelier develops creative systems for industry-defining brands." Set at the display size from section 1, light weight, ink color, max-width about 14 words per line. Above the headline, a mono eyebrow reading "Design studio, est. 2016" and the current year. A thin scroll cue line sits at the bottom edge. The hero header block fades in on load (section 8A row 2), and two headline line wrappers rise with the 880ms spring transform (row 3) at 25ms and 50ms delays. No call-to-action button in the hero; the headline is the whole statement.

## §4 Selected work index

Section header row: mono eyebrow "Selected Work" left, and an industry filter right. The filter is a row of text buttons: All Industries, Architecture, Art and Culture, Consumer Products, Fashion, Finance, Health, Sport, Technology. Selecting one filters the list below with a 350ms opacity crossfade; the active button is ink, the rest are #9b9c96. On mobile the filter collapses behind a single "Industries" disclosure.

Eight fictional projects, each a full-width row: index number in mono, project name in 28px to 36px grotesque, a comma-free stack of discipline tags in secondary grey, and a media placeholder box on the right at 4:3 or 1:1. Rows are separated by hairlines #e3e3e3. The eight projects and their disciplines:

1. Brinefield — Brand Strategy, Creative Direction, Verbal Identity, Visual Identity. Media: [VIDEO PLACEHOLDER: project loop, 1:1].
2. Fernloop Athletics — Brand Strategy, Creative Coding, Motion Identity, Visual Identity. Media: [IMAGE PLACEHOLDER: campaign still, 4:5].
3. Pollen Bank — Brand Strategy, Creative Direction, Motion Identity, Visual Identity. Media: [VIDEO PLACEHOLDER: project loop, 4:5].
4. Marigold Optics — Brand Strategy, Creative Direction, Visual Identity, Web Design. Media: [IMAGE PLACEHOLDER: product still, 4:5].
5. Nightrun Collective — Creative Coding, Creative Direction, Web Design, Web Development. Media: [VIDEO PLACEHOLDER: project loop, 4:5].
6. Alto Carbon — Creative Direction, Visual Identity, Web Design, Web Development. Media: [IMAGE PLACEHOLDER: facility still, 4:3].
7. Ledgerline AI — Creative Coding, Motion Identity, Visual Identity, Web Design. Media: [VIDEO PLACEHOLDER: interface loop, 16:9].
8. Summit Supply Co — Brand Strategy, Creative Coding, Creative Direction, Verbal Identity. Media: [IMAGE PLACEHOLDER: expedition still, 4:5].

Hovering a row shifts the project name 8px right and darkens the tags from #9b9c96 to ink over 250ms; the media box scales its inner placeholder from 1 to 1.03 over 666ms. Rows reveal on scroll with the 500ms section fade. Assign each project one or two industries so every filter returns at least one row; filtering never leaves an empty list.

## §5 Practice statement and capabilities

A large statement paragraph at 32px to 44px, light weight, spanning eight columns: "Our practice is a globally recognised leader in strategy, design, and technology, leveraging unique and exceptional taste to give bold teams with great ideas a world of their own." Below it, a capabilities intro: heading "Capabilities", paragraph "Bringing expansive skillsets into one overlapping conversation, our team has spent a decade redefining the last era of branding. Now, we are building the next one." and an "Explore Capabilities" text link with an arrow.

Five capability rows, each a hairline-separated row with a title left and one sentence right, expanding on hover or focus to reveal a small media placeholder:

- Design — We create visual identities, packaging, websites, and design systems.
- Strategy — We research audiences and define a brand positioning, name, and voice.
- Creative Technology — We build custom tools, prototypes, and interactive experiences.
- Direction — We guide how a brand appears in imagery, film, and digital experiences.
- Operations — We manage budgets, timelines, production, and launches.

Row expansion animates grid-template-columns over 350ms with the house ease cubic-bezier(0.23, 1, 0.32, 1), so the media column grows from zero to one third of the row width while the text column compresses. On touch devices the rows are simply stacked with the media visible.

## §6 Ecosystem

Heading "Ecosystem" with the standfirst: "Alongside the design studio, Tidal Rinse operates as a research lab, print publication, and cafe-bar with offices in Port Sable and Kelmarsh." Three venture cards in a row on desktop, stacked on mobile, each with a media placeholder, a serif venture name, one sentence, and an explore link:

- Fieldnotes Lab — A dedicated space for cultural observation, creative experimentation, and new ideas. Link text: Explore Fieldnotes Lab.
- Rinse Quarterly — An exhibition in print for contemporary culture, art, and photography. Link text: Explore Rinse Quarterly.
- Cafe Bruma — An all-day cafe-bar in Kelmarsh inspired by the rhythm of coastal market towns. Link text: Explore Cafe Bruma.

Cards lift 4px and their placeholder scales to 1.02 on hover over 350ms. The serif venture names are the one place the secondary serif appears at display size, about 32px italic.

## §7 News and footer

News section: mono eyebrow "News and Features", three items, each with a headline, one sentence, and a mono date label, separated by hairlines:

- Tidal Rinse Atelier at Studio Evenings — We took the stage at the Harborlight Theatre for the inaugural Kelmarsh edition of Studio Evenings.
- Front and Center Podcast — Partners Mara Voss and Daniel Ibarra discuss building Tidal Rinse Atelier, challenging industry conventions, and expanding our practice beyond design.
- Tidal Rinse Atelier at Common Ground — Co-founder Mara Voss reflects on two centuries of creative disruption and what it means for creative and cultural breakthroughs today.

A "View All News" link closes the section. News rows fade their headline color from ink to #767773 on hover over 250ms, the inverse of the work rows.

Footer on deep ink #1e1e1e with white and #9b9c96 text. Top row: the wordmark large, the three venture links, and the current year. Middle: two office blocks, "14 Quayside Row, Suite 103, Kelmarsh" and "220 Meridian Lane, Suite 3645, Port Sable", each with a small media placeholder above it. Bottom row: hello@tidalrinse.example and careers@tidalrinse.example with copy buttons, a copyright line "Tidal Rinse Atelier, 2026", and utility links Privacy, Accessibility, and Pause Animations. A small pulsing dot beside the office names uses the ambient pulse loop from section 8A row 12, suggesting a live studio clock; label it with the fictional local time in mono.

## §8A Motion Table

Sources are labelled per row. CDP means the value was recorded from the rendered page by a headless browser capture with the Animation domain enabled, scrolling through the page; CSS means measured from the served stylesheet declarations; JS means a literal found in the served script chunks. Where CDP and CSS disagree, CDP rendered values win and the disagreement is noted. The capture ran with a domcontentloaded wait because the full load event timed out at sixty seconds under headless conditions; thirteen genuine animation events were recorded. States that the capture never triggered are CSS-measured and marked as such. No live interactive browser session was used, so hover and menu states below are stylesheet values, not observed ones.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Whole page wrapper, opacity | 0 to 1 | 500ms, delay 0ms, one variant delay 60ms | ease (default) | None | Plain CSS keyframes; no library needed | Instant, opacity 1 | CSS |
| 2 | Page load and scroll into view | Hero header and section headers, opacity | 0 to 1 | 500ms, delay 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | IntersectionObserver reveal, once | Plain CSS transition plus IntersectionObserver; free alternative is the same, no dependency | Instant, opacity 1 | CDP |
| 3 | Page load | Two hero headline line wrappers, transform translateY | 110 percent to 0, with opacity 0 to 1 over 340ms | 880ms, delays 25ms and 50ms, stagger 25ms | linear spring curve with overshoot to 1.0282 at 58 percent, settling to 1 | None | Plain CSS transition with a linear() easing; free alternative GSAP CustomEase if a library is preferred | Instant, final position | CDP |
| 4 | Header state change on load and scroll | Header bar, opacity; nav links and email link, color | Opacity 0 to 1; color #9b9c96 to #1a1a1a | 500ms for the bar, 250ms for links, delay 0ms | Bar cubic-bezier(0.25, 0.46, 0.45, 0.94); links ease | Header gains ground color after scrolling past the hero | Plain CSS transitions | Instant | CDP |
| 5 | Carousel appears | Carousel thumbnail strip, opacity | 0 to 1 | 350ms, delay 0ms | cubic-bezier(0, 0.01, 0.38, 0.95) | Reveal on scroll into view | Plain CSS transition | Instant | CDP |
| 6 | Hover or focus | Text links everywhere, color and text-decoration-color | #9b9c96 to #1a1a1a | 250ms | ease (declared as the 250ms default duration token with no timing keyword, so ease) | None | Plain CSS | Instant color swap | CSS |
| 7 | Hover or focus | Work row title, transform; row tags, color | translateX 0 to 8px; #9b9c96 to #1a1a1a | 250ms | ease | None | Plain CSS | No shift, color swap only | CSS |
| 8 | Hover | Work row media placeholder inner, transform scale | 1 to 1.03 | 666ms | cubic-bezier(0.23, 1, 0.32, 1) | None | Plain CSS | No scale | CSS |
| 9 | Filter selection | Work list rows, opacity | 1 to 0 to 1 crossfade | 350ms out and in | cubic-bezier(0, 0.01, 0.38, 0.95) | None | Plain CSS class toggle | Instant swap | CSS |
| 10 | Hover or focus | Capability row columns, grid-template-columns | Media column 0fr to 1fr | 350ms | cubic-bezier(0.23, 1, 0.32, 1) | None | Plain CSS grid transition | Media column always open | CSS |
| 11 | Menu open | Dropdown panel, translate then rotate and scale in two steps | Step one translate over 250ms, step two rotate and scale over 350ms after a 250ms delay | 250ms plus 350ms, total 600ms | Step one cubic-bezier(0.42, 0, 0, 1); step two cubic-bezier(0.23, 1, 0.32, 1) | None; panel is fixed under the header | Plain CSS transitions on independent transform properties | Instant open | CSS |
| 12 | Ambient, always running | Footer office pulse dot, opacity | 1 with brief dips to 0 at 3, 7, 17, and 21 percent of the cycle | 8000ms, infinite | ease-in-out | None | Plain CSS keyframes | Static dot at opacity 1 | CSS |
| 13 | Carousel autoplay | Carousel progress dot fill, custom property 0 to 1 | 0 to 1 linear fill | 5000ms or 8000ms depending on slide, both, not infinite | linear | Pauses when off-screen | Plain CSS keyframes animating a registered custom property; free alternative requestAnimationFrame | Static full dot, no autoplay advance | CSS |
| 14 | Press | Research and venture buttons, transform scale and background-color | Scale 1 to 0.98; background shift | Transform 160ms; background 250ms | cubic-bezier(0.23, 1, 0.32, 1) for transform; ease for background | None | Plain CSS | Instant | CSS |
| 15 | Disclosure open | Mobile filter and accordion panels, max-height and opacity | max-height 0 to content height; opacity 0 to 1 | max-height 300ms; opacity 200ms | max-height cubic-bezier(0.25, 0.46, 0.45, 0.94); opacity ease-out | None | Plain CSS; free alternative the native details element | Instant open | CSS |
| 16 | Route or panel change | Research title lines, transform translateY and opacity | In: 100 percent to 0; out: 0 to minus 100 percent | 350ms, both | cubic-bezier(0.23, 1, 0.32, 1) | None | Plain CSS keyframes | Instant swap | CSS |
| 17 | Ambient in components | Listening bars and live indicator | Wave level oscillates between 35 percent and 115 percent of rest; live dot opacity 1 to 0.4 and scale 1 to 0.8 | Bars 700ms alternate infinite; live dot 2400ms infinite | ease-in-out both | None | Plain CSS keyframes | Static bars and dot | CSS |
| 18 | Overlay close button enters | Close button, translate and opacity | translateY minus 120px to 0; opacity 0 to 1 | 800ms in, 450ms reverse out | cubic-bezier(0.23, 1, 0.32, 1) | None | Plain CSS keyframes | Instant | CSS |

Declared versus rendered notes. The stylesheet declares four duration tokens used through custom properties with fallbacks: short 100ms, default 250ms, long 350ms, longer 666ms. The capture confirmed the 250ms and 350ms tokens rendering exactly. The 500ms section fade renders with cubic-bezier(0.25, 0.46, 0.45, 0.94), the same curve the stylesheet pairs with its 300ms max-height disclosure; treat the 500ms pairing as the rendered truth for reveals. The 880ms headline rise uses a 37-stop linear() spring approximation that overshoots to 1.0282; reproduce it with a linear() easing listing those stops or with a spring solver tuned to the same overshoot, and keep the 25ms stagger. Script chunks contain only a handful of duration literals (150ms, 200ms, 280ms, 400ms, 500ms) for small interface tweens; no scroll-jacking library was detected, and native scrolling with IntersectionObserver reveals is the correct model. The stylesheet also carries 17 prefers-reduced-motion: reduce blocks and 2 no-preference blocks; reduced-motion rules must win over every row above. Video elements in the reference are muted, looping, inline, and lazy with poster frames; the placeholders in this build must keep those attributes in spirit, meaning no audio, no controls, and no layout shift when media loads.

## Responsive

Breakpoints measured from the stylesheet: 767px and 767.98px for phones (the dominant pair, 165 media blocks combined), 1179.98px for small laptops and tablets in landscape, 1439.98px for large desktops, plus min-width steps at 768px, 820px, 1180px, and 1280px. Hover styles are gated behind hover:hover media queries, 83 blocks, so touch devices never get stuck hover states; replicate that gating. Under 768px: header collapses to wordmark plus menu button, hero headline is about 42px (measured at 390px wide with no horizontal overflow), work rows stack with the media placeholder full-width above the title, capability rows show media permanently, ecosystem cards stack, footer offices stack. Between 768px and 1180px the work media column narrows and the filter wraps to two lines. Above 1440px the page padding grows and the statement paragraph caps at a readable measure. The mobile capture pass rendered without horizontal overflow; treat that as the acceptance bar at 390px.

## What does not exist

- No pricing, no rate card, no booking or checkout flow of any kind.
- No contact form; contact is two copy-to-clipboard email links only.
- No blog index on this page; news is three headlines and a view-all link.
- No team grid, no portraits, no client logo wall beyond the project names in the work index.
- No search, no account, no sign-in, no newsletter field.
- No cookie banner in this replica, and no chat widget.
- No parallax scrolling, no scroll-jacking, no custom cursor, no preloader beyond the 500ms page fade.
- No dark-mode toggle; the footer is dark by design, the rest of the page is not.

## Build

Structure the page as header, main with hero, work, practice, capabilities, ecosystem, and news sections, then footer. Use CSS custom properties for the four duration tokens (100ms, 250ms, 350ms, 666ms) and the two house easings, cubic-bezier(0.23, 1, 0.32, 1) and cubic-bezier(0, 0.01, 0.38, 0.95), so the motion table stays auditable in one place. Reveal-on-scroll uses one IntersectionObserver with a 0.15 threshold, adding a visible class once per element. The work filter is plain button state plus a data attribute per row; filtering toggles a hidden class after the 350ms fade. Dropdowns use button triggers with aria-expanded, panels with role menu, and a single open panel at a time. Copy buttons use the clipboard API with a fallback that selects the address text. The Pause Animations toggle and the reduced-motion media query share one root class that neutralises animation and transition. Placeholder boxes are divs with a dashed hairline border, the panel color #f1f1f1, and a centered mono caption; video placeholders additionally show a small triangle glyph and the words muted loop. Keep total script under a few hundred lines; no animation library is required, and if one is used it must reproduce the measured values rather than its own defaults.

## Verify

- Header, hero, work index with eight projects, practice statement, five capabilities, three ventures, three news items, and footer all render with the fictional copy exactly as specified.
- Filtering by each industry returns at least one project and crossfades in 350ms; All Industries restores all eight.
- Hero headline lines rise over 880ms with 25ms stagger and a visible slight overshoot; section headers fade over 500ms with cubic-bezier(0.25, 0.46, 0.45, 0.94).
- Dropdown panels open in the two-step 250ms plus 350ms choreography, close on Escape, and only one is open at a time.
- Copy buttons place the example-domain address on the clipboard and show Copied feedback.
- Pause Animations and prefers-reduced-motion both land every element in its final state with no movement.
- At 390px wide there is no horizontal overflow, the hero headline is near 42px, and hover-only expansions are fully visible without hover.
- No currency symbols, no telephone numbers, no real brand or city names anywhere in the rendered page.
