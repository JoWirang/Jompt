---
title: Vantage Row People — Modular HR Platform with a Cycling Dashboard Stage
sourceUrl: https://www.normahr.ro/
siteType: Tech & SaaS
author: tole
tags: hr platform, saas landing, dashboard mockup, accordions, sticky stage
---

# Vantage Row People — Modular HR Platform with a Cycling Dashboard Stage

## Role

You are a senior front-end engineer rebuilding the homepage of a fictional modular human-resources platform, Vantage Row People. The product has two modules — recruitment tracking and people management — with AI-assisted screening shared across both. Every name, person, figure, integration and line of copy in the build is invented for this fictional page or is a generic placeholder; do not reproduce any real company, product, logo, job board, professional network, city or customer. Where this specification gives a measured timing or colour, use it exactly. Where it says a value was not recorded, keep that element static or instant and do not invent a precise-looking substitute.

## Goal

Build one long, warm, light marketing page. A sticky top bar carries a wordmark, four section links, a two-option language switch and a demo button. The hero pairs a large two-sentence headline and two calls to action with a tall sticky stage: a large rounded dashboard mockup with a sidebar, several module windows that cycle as the visitor scrolls (or when module tabs and side rail dots are chosen), floating notification chips and a small status pill, all over slow-drifting soft coloured glows. Below come two module sections with numbered feature accordions and sticky visual panels, a recruitment-integrations section, a shared-platform card grid, a modules overview with cards and previous/next arrows, five question accordions, a demo contact area and a large footer. The mood is friendly enterprise software: white and warm off-white grounds, near-black warm text, coral-orange for recruitment, teal for people management, pill buttons and generously rounded cards.

## Rules

- Fictionalise everything: the platform is Vantage Row People. Dashboard people, applicants, counts, percentages and the version string are invented demo data. The two integration sources are invented too — a professional-network source with a browser extension and a job-board source — shown as connected, never as real brands.
- One page only. Navigation, footer, module-card and integration links are inert placeholders; there is no sign-in, no working demo booking, no careers page and no second module page in the build.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No chat widget, announcement bar or newsletter prompt.
- No real photography, logos or screenshots. Every image area is a labelled placeholder media box: a flat tinted panel with a short caption such as "Placeholder: dashboard window" or "Placeholder: module screenshot". Dashboard content is drawn with text, rules and tinted panels, not image files.
- All links point at `.example` destinations such as `https://vantage-row.example/` paths or `#` anchors. The only contact address shown anywhere is `hello@vantage-row.example`.
- Use only the seven measured hex values in §1; every other tone is described in words and derived by opacity over those values. Do not invent extra hexes and present them as measured.
- Typography is described by character, never by proprietary family name: rounded geometric sans-serif headings, plain sans-serif body text, small uppercase eyebrow labels and compact dashboard text inside the mockup.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly.
- Respect `prefers-reduced-motion`: reveals rest in their final state, the drifting glows, pulsing dot and orbiting rings stop, and dashboard windows swap instantly. No content may depend on an animation finishing to be readable.
- The demo contact fields are presentational in spirit: if built as real inputs they must not submit anywhere, and success or failure messages never appear without a submission, which the build never performs.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Coral orange `#ff7043` — the recruitment accent and primary brand colour: primary buttons, recruitment highlights, active states in the hiring module.
- Deep coral `#c4502a` — the darker recruitment variant for text accents and hover depth.
- Pale coral wash `#fff0ec` — the lightest tinted ground behind recruitment panels and chips.
- Teal `#2fa89d` — the people-management accent: people-module highlights, status dots and secondary active states.
- Deep teal `#1b7a70` — the darker people variant for text accents.
- Warm near-black `#1c1917` — primary text and the darkest dashboard ink.
- Muted warm grey `#6b5f57` — secondary text, captions and quiet labels.

Described in words only, with no measured hex claimed: white and warm off-white page grounds, soft orange and teal washes behind panels, thin warm rules, and three slow hero glows in soft violet, sky and ember tones drifting behind the dashboard stage. Glassy translucent white panels sit over the glows in the hero and navigation.

Typography by character: rounded geometric sans-serif headings at large, tight sizes for the hero and section titles; a plain, neutral sans for body copy at a comfortable reading size; small uppercase eyebrow labels with wide tracking above section headings; and compact, dense text inside the dashboard mockup (sidebar entries, table rows, chips) so it reads as a real product surface. Buttons are fully pill-shaped. Cards and panels are generously rounded, the dashboard window most of all, with a visible sidebar column and layered screenshot panels inside module cards.

## §2 Navigation and hero

The sticky top bar holds, left to right: the "Vantage Row People" wordmark as text, four section links in the spirit of "People", "Recruitment", "Modules" and "Questions", a two-option language switch rendered as a small pill with one option active, and a pill demo button in the spirit of "Book a demo". A translucent glass layer sits behind the bar and fades as the page scrolls (see §8A). On phone width the section links collapse behind a menu button at the right edge; the wordmark and demo action stay reachable.

The hero opens with a small status pill with a pulsing dot and an eyebrow naming the product in the spirit of "A modular people platform". The headline is two short sentences in the spirit of "Everything you need, for simpler people operations." Supporting text explains, in invented copy, that recruitment and people management live in one modular platform that adapts to the team's needs. Two calls to action follow: a primary coral pill in the spirit of "Book a demo" and a glassy secondary pill in the spirit of "See the modules", each with a small arrow icon that shifts diagonally on hover. Hero elements rise and fade in on load in a staggered sequence (see §8A). Two thin orbit rings with small satellite dots rotate very slowly near the hero copy, the satellites counter-rotating so they stay upright.

## §3 The dashboard stage

Below the hero copy, a tall sticky stage pins a large rounded dashboard mockup while the page scrolls through it. The mockup has a left sidebar with invented entries in the spirit of Dashboard, Organisation, Employees, Onboarding, Documents, Org Chart, Time Off, Recruitment, Jobs, Talent Pool, Reporting, Careers Site, Settings and Sign Out, plus a small invented version string in the sidebar footer. The main pane cycles through module windows — jobs pipeline, reporting, onboarding, employees, org chart, documents and time off — cross-fading and sliding as scroll progresses through the stage. Six module tabs in the spirit of Recruitment, Onboarding, Employee, Org Chart, Contracts & Documents and Leave let the visitor choose a window directly, with a soft blob indicator gliding behind the active tab. A slim rail of dots at the stage's right edge mirrors the current window and can be clicked to jump. Four floating glass notification chips pop in around the mockup with invented content in the spirit of a new applicant, an AI fit percentage, a leave approval and a document expiring; they reposition as windows change. Applicant rows inside the windows carry invented names, stage counts and fit percentages as demo data. On phone width the cycling stage, floating chips and background glows do not appear in the same form: the page is far shorter, the hero stacks, and the mockup treatment is simplified rather than pinned through a long scroll.

## §4 People module section

A two-column section: heading and supporting text in the spirit of "Employee data in one place", beside seven numbered feature accordion rows with a sticky visual panel showing a labelled placeholder of the employee file. The rows, in invented copy, cover: one profile per employee with tabbed personal, job, identification and address details edited by permission; documents and certifications with expiry dates; leave balances without manual calculations; a calendar of who is away and when; contracts and addenda; the current company org chart; and onboarding from a template. Opening a row expands it smoothly while its number badge and title shift colour, and the sticky panel's scene cards cross-fade to match the open row. The teal accent leads this section.

## §5 Recruitment module section

The mirror section, led by coral orange: heading and supporting text in the spirit of "Recruitment with the pipeline in view" and "Candidates from several sources in the same pipeline", beside six numbered accordion rows and a sticky visual panel with a labelled placeholder of the pipeline board. The rows cover: pipelines shaped to your process; one timeline per applicant; CV upload with fields completed automatically; scorecards and a talent pool; live reporting across the process; and a careers page connected to the tracker. Row behaviour matches §4 — smooth expansion, colour-shifting number badges, and scene cards in the sticky panel that fade and settle with per-card delays.

## §6 Integrations and shared platform

The integrations section carries a heading and supporting text in the spirit of "Recruitment integrations", explaining that the sources a team already uses are connected and every application lands in the job pipeline. Two source cards show the invented professional-network source (with a browser-extension note) and the invented job-board source, each marked connected with a small status dot, plus a link in the spirit of "See the integrations in a demo". Brand marks are labelled placeholder panels, never real logos.

The shared-platform section follows: heading and supporting text in the spirit of "The same accounts and the same rights across every module", explaining that recruitment and people management share users and data so activating a new module never means starting over. Six feature cards cover detailed role and per-job rights; several branches in one account; a dashboard arranged per person; notifications where work happens; one search across people, jobs and documents; and AI extraction and scoring with reasons. Cards lift quietly on hover and their layered screenshot placeholders shift.

## §7 Modules overview, questions, contact and footer

The modules overview presents a heading and supporting text in the spirit of "The modules in the platform" and "Two modules; open a page and see what each one does", with six module cards — recruitment tracking, AI features, careers page, integrations, a spreadsheet alternative for recruitment, and people management with its sub-features listed (employee file, documents and certifications, leave, contracts, org chart, onboarding) — plus previous and next arrows. Card screenshot placeholders are layered panels that scale and shift on hover while a link arrow slides.

The questions section has a heading in the spirit of "Frequently asked questions", a short supporting line, and five accordions covering what the product is, whether both modules are needed, how the AI is used (extraction and explained scoring, decision stays human), data protection, and implementation time — all in invented copy.

The demo contact area closes the content: heading and supporting text in the spirit of "Let's talk" and "Book a demo and see the platform on your own process rather than a generic scenario", with name, email, optional company and message fields, a terms acceptance line, and the contact address `hello@vantage-row.example`. The fields never submit anywhere in the build.

The footer carries a closing line in the spirit of "Recruitment and employees in the same platform", product, resource and company link columns, a copyright line with an invented city, legal links (privacy, terms, cookies as inert labels) and the language switch again.

## §8A Motion Table

Evidence key: "captured" means the animation started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width, including scroll, hover and click passes; "measured" means the value was read from the reference stylesheet for an element present on the page. Anything else is not recorded and must stay static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Hero elements fade and rise | Page load | Status pill, headline lines, supporting text, calls to action | 900ms opacity, 1100ms transform | 0ms, 110ms, 220ms, 330ms, 440ms in sequence | cubic-bezier(0.22, 1, 0.36, 1) | Captured on desktop |
| 2 | Dashboard windows cycle | Scrolling through the sticky stage, choosing a module tab, or clicking a rail dot | Module windows in the pinned mockup | 850ms transform, 600ms opacity, visibility flips after 600ms | 0ms | cubic-bezier(0.32, 0.72, 0, 1) transform, ease opacity | Captured on desktop through scroll and rail-dot clicks |
| 3 | Floating chips pop in | Page load | Four glass notification chips around the mockup | 700ms | 150ms, 240ms, 330ms, 420ms | cubic-bezier(0.22, 1, 0.36, 1) | Captured on desktop |
| 4 | Background glows drift | Page load, continuous | Three soft violet, sky and ember light fields behind the hero | 15000ms, 18000ms, 22000ms, alternating direction | 0ms | ease-in-out | Captured on desktop; not present on phone |
| 5 | Status pill dot pulses | Page load, continuous | Small dot in the hero status pill | 2200ms, repeating | 0ms | ease-out | Captured on desktop and phone |
| 6 | Orbit rings rotate, satellites counter-rotate | Page load, continuous | Two thin rings and their satellite dots near the hero | 60000ms and 95000ms, repeating | 0ms | linear | Captured on desktop and phone |
| 7 | Accordion rows expand and collapse | Clicking a numbered feature row or question row | Row body height; number badge and title colour | 550ms expansion; 400ms colour, background and border | 0ms | cubic-bezier(0.22, 1, 0.36, 1) expansion, ease colour | Captured on desktop through scrolling and row activation; one row opened on phone |
| 8 | Sticky scene cards change with the open row | Opening a feature row | Scene cards and back panels in the sticky visual panel | 1000ms transform, 700ms opacity | 150ms, 290ms, 430ms per card; back panels 0ms | cubic-bezier(0.22, 1, 0.36, 1) transform, ease opacity | Captured on desktop |
| 9 | Module tab blob glides | Choosing a module tab or scrolling the stage | Soft indicator behind the active tab | 600ms width and transform | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | Captured on desktop |
| 10 | Buttons lift on hover | Hover on primary or glass buttons | Button transform; arrow icon shifts diagonally | 300ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Captured on phone-width hover pass and measured in stylesheet |
| 11 | Card screenshots shift on hover | Hover on a module or feature card | Two layered screenshot placeholder panels | 450ms transform | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Captured on phone width; measured in stylesheet |
| 12 | Navigation glass fades; bar settles | Scrolling | Translucent layer behind the top bar; the bar itself | 450ms opacity; 500ms transform | 0ms; 600ms | cubic-bezier(0.16, 1, 0.3, 1); ease | Captured on desktop and phone |
| 13 | Rail dots and active states tint | Scrolling the stage or clicking a dot | Side rail opacity; active label colour | 350ms opacity; 300ms colour | 0ms | ease | Captured on desktop |
| 14 | Language pill slides | Switching language option | Pill indicator in the language switch | 380ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | Measured in stylesheet; the switch was not operated in capture |
| 15 | Section reveals below the hero | Scrolling a section into view | Reveal elements | 900ms opacity, 1100ms transform | 110ms per step index | cubic-bezier(0.22, 1, 0.36, 1) | Measured in stylesheet; hero instance captured, below-fold instances not separately isolated |
| 16 | Sticky panels hold while text scrolls | Scrolling module sections | Sticky visual panels and hero stage | Not recorded | Not recorded | Not recorded | Layout behaviour from sticky positioning; no duration exists to record |
| 17 | Contact form submission feedback | Submitting the demo form | Success and failure messages | Not recorded | Not recorded | Not recorded | Never submitted; messages exist as copy only and are not built as behaviour |

Motion rules: the only continuous motions are the drifting glows, the pulsing dot and the slow orbit rings; everything else is a one-shot reveal, a scroll-driven window change or a short hover response. Nothing bounces. Under `prefers-reduced-motion`, reveals rest final, continuous motions stop, and window changes become instant swaps.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440×900) and phone width (390×844). At desktop width the page is very tall, dominated by the pinned dashboard stage that cycles windows through a long scroll, with sticky visual panels beside the accordion columns. At phone width the page is far shorter: the navigation collapses behind a menu button, the hero stacks with full-width pill calls to action, the cycling dashboard stage with its floating chips and background glows does not appear in the same pinned form, module sections stack into a single column with tappable accordion rows, and card screenshot panels still shift at the measured 450ms. The pulsing status dot and orbit rings persist on phone. Intermediate widths between the two captured viewports were not separately verified; the build should stack the two-column module sections, collapse the navigation and simplify the dashboard stage at narrow widths following the phone behaviour above, without claiming a checked reproduction at every size.

## What does not exist

- No cookie, consent or privacy banner or dialog, in any language.
- No pricing table, testimonial strip or client-logo wall anywhere on the page.
- No sign-in, working demo booking, careers page or second module page; every link is inert.
- No real brand names, logos, job boards, professional networks, people, cities or photographs; all marks are labelled placeholders and all data is invented.
- No playing video or audio, no music player and no sound toggle.
- No chat widget, announcement bar, newsletter prompt or exit-intent dialog.
- No form submission, success state or spam-protection frame in the build.

## Build

Single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure: sticky navigation with glass layer, wordmark, four section links, language pill and demo button; hero with status pill, eyebrow, two-sentence headline, supporting text, two pill calls to action and orbit rings over three drifting glow fields; the tall sticky dashboard stage with sidebar, cycling module windows, six module tabs with gliding blob, side rail dots and four floating chips; people section with seven numbered accordion rows and a sticky scene panel; recruitment section with six rows and its sticky panel; integrations with two connected source cards; shared-platform six-card grid; modules overview with six cards and previous/next arrows; five question accordions; demo contact area with four fields, terms line and the `.example` contact address; and the footer with closing line, three link columns, legal labels and language switch. JavaScript covers only the scroll-driven window cycling with tab and rail-dot selection, accordion expansion with scene-card changes, and reveal-on-scroll, using exactly the §8A timings; the page remains complete and readable with JavaScript disabled, showing one dashboard window and expanded accordion content. No external requests of any kind: no fonts, images, scripts, stylesheets or trackers. Colours come only from the seven measured hexes in §1, with glows and washes in words-described tones derived by opacity. Type uses a generic sans-serif stack described by character. All links point at `.example` destinations or `#` anchors and do nothing.

## Verify

- The top bar shows wordmark, four section links, language pill and demo button over a glass layer that fades on scroll; at phone width a menu button replaces the links.
- Hero elements rise over 900ms opacity and 1100ms transform at 0/110/220/330/440ms delays; the status dot pulses at 2200ms and the orbit rings turn at 60000ms and 95000ms with counter-rotating satellites.
- Scrolling the pinned stage cycles dashboard windows at 850ms transform and 600ms opacity; tabs glide their blob over 600ms, rail dots jump windows, and four chips pop in at 700ms with 150/240/330/420ms delays over glows drifting at 15000/18000/22000ms.
- People section has seven numbered rows and recruitment six; rows expand over 550ms, badges tint over 400ms, and sticky scene cards settle over 1000ms transform and 700ms opacity at 150/290/430ms delays.
- Integrations show two invented connected sources; shared platform shows six cards; modules overview shows six cards with arrows; questions number five; contact fields never submit.
- Buttons lift over 300ms and card screenshot placeholders shift over 450ms on hover; nothing else moves except the continuous glows, dot and rings, and reduced motion stills all of it.
- At 390px wide the page stacks, the pinned stage and floating chips are absent in their desktop form, accordions remain tappable, and nothing overlaps.
- No cookie or consent dialog appears, no video or audio plays, no link leaves the page, and no real name, logo or photograph appears anywhere.
- Only the seven hexes from §1 appear in the CSS; all other colour is opacity over those values or words-described tones.
