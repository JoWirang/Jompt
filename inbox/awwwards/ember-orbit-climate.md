---
title: Ember Orbit Climate
sourceUrl: https://www.measuringcarbon.com/
siteType: Tech & SaaS
author: tole
tags: climate-data, dark-theme, gradient-typography, satellite-platform, one-page
---

# Ember Orbit Climate

## Role

You are a front-end developer building a one-page site for Ember Orbit Climate, a fictional climate-data company that turns satellite and geographic observations into open emissions insight. The page is a single scrolling column on a very dark ground: a fixed top bar with a colour logo and five uppercase anchor links, a centred hero with a gradient-emphasised headline over a muted looping visual layer, a mission section with partner graphics, a three-step approach, a four-card capabilities grid, a platform section, a six-person team list, a contact area with an inert message panel, and a simple footer. Every main section opens with a huge duplicated display heading — one copy gradient-filled, one copy plain, layered over each other. Add nothing beyond this specification: no blog, no pricing page, no case studies, no sign-up overlay, and no second page.

## Goal

One self-contained page that feels like a calm, instrument-grade climate observatory at night: near-black charcoal ground, off-white text, and a single mint-green through pale olive and warm gold to burnt-orange gradient doing all the expressive work — heading copies, navigation hover labels, card edges, and button hover fills. Copy is short, confident, and in English throughout. Every logo, partner mark, map, portrait, and background clip is a labelled placeholder panel described in words, because no real photography, video, or logos are embedded. Motion is recorded honestly in the motion table: rendered timings are used exactly where a row is marked rendered, measured script and stylesheet timings are labelled as such where they are built, and where nothing was measured the element rests in its final readable state or changes plainly with no invented timing. A rendered capture pass recorded 60 started animation events on desktop (1440×900) and 1 started event on mobile (390×844): people-row and footer-link colour and outline-width transitions at 300ms with ease and contact-link colour and outline-width transitions at 200ms with ease on desktop, and a mobile navigation transform transition at 600ms with ease. No other timing below is claimed as rendered; each row states its actual evidence. Load nothing external and play no audio or video.

## Rules

- Use only the fictional company name, people, partners, places, and copy written in this prompt. No real brand, institution, person, or place name appears anywhere in the build.
- Keep the palette to the seven measured hex values in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the values in the motion table. Rendered values, and measured script and stylesheet values where a row says to build them, are used exactly. Where a duration is marked not recorded, keep that element static or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled at once and still any looping visual layer.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@ember-orbit.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted looping satellite view of cloud bands over a dark coastline".
- The contact panel is inert labelled boxes only — build no working form, no input submission, and no sign-up overlay.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Very dark charcoal #222225: the page ground behind every section.
- Off-white #d9d9d9: the main text, plain heading copies, and navigation labels at rest.
- Mint teal #82babb: the opening stop of the signature gradient.
- Soft mint green #99cdac: the second gradient stop, and the tone of small step labels.
- Warm gold #d6b377: the later gradient stop where green gives way to ember tones.
- Burnt coral #cf7f66: the penultimate gradient stop, used sparingly on card edges.
- Ember orange #c56347: the closing gradient stop and the warmest accent on the page.

The gradient itself runs at a shallow diagonal, about 80 degrees, from mint teal through soft mint green and a pale olive middle tone — named in words only, never converted to a hex value — then warm gold, burnt coral, and ember orange. It fills one copy of every duplicated display heading, the hover copy of each navigation label, the edge accents on capability cards, and the hover fill of buttons. Everything else is colour in words only: muted grey secondary text, hairline dividers in dark grey, translucent black shadows under panels, and placeholder panels in flat named tones — deep slate, muted teal, dusty olive, warm sand, and soft terracotta — standing in for maps, portraits, partner graphics, and background clips. Do not convert any of those named tones into hex values.

Typography by character only, never by name. One light, modern grotesque sans-serif with a tall x-height and slightly condensed proportions carries everything: headlines in a light weight with bold emphasis words, body text in a regular weight, and small labels in spaced uppercase. The duplicated display headings are huge, around 8rem on wide screens; the hero headline is about 4.5rem; second-level headings about 3.5rem; third-level headings about 3rem; fourth-level headings and large lead text about 2rem; body text about 1.5rem; navigation labels about 1.25rem. Corners are gently rounded, about half a rem on panels and cards, barely rounded on small elements, fully round on pill buttons, and circular on team portraits. Sections sit in a wide centred container with generous horizontal padding and tall vertical breathing room, so the dark ground reads as one continuous night field from hero to footer.

## Fixed top bar

A fixed top bar with a tall minimum height sits over the page: a colour logo at the left — a small gradient mark beside the words "Ember Orbit" set as styled text, since no real logo is embedded — and five uppercase anchor links at the right, in order: Mission, Approach, Platform, Team, Contact. Each label is duplicated: the resting off-white copy and a hidden gradient copy layered over it, so hovering a link reveals the gradient version of the word. The timing of that hover reveal is not recorded, so the change is instant with no transition. The bar stays fixed while the page scrolls beneath it, its ground blending into the dark page so the hero visual layer shows through around it. Nothing else stands in the bar — no search, no social icons, no sign-up button.

## Hero

The hero fills the first viewport. Behind the text sits a muted looping visual layer — rendered in the build as a still labelled placeholder panel, for example "Placeholder: slow satellite drift over dark terrain with faint emissions plumes" — overlaid with a subtle cross-pattern decoration of fine lines and small plus marks scattered across the dark field. Centred in front: a large headline in light type with bold emphasis, written in this spirit, for example "Tracking emissions across space and time toward a net-zero future", with the key phrase filled by the mint-to-ember gradient. Beneath it, one short supporting line explaining that satellite, geographic, activity, and socioeconomic data are combined and visualised to enable global carbon insight. Beneath that, one pill-shaped platform button labelled "Open Platform", off-white text on a dark fill with a thin border at rest, gaining a gradient fill on hover at the measured stylesheet timing in the motion table. The headline, supporting line, and button were observed fading and rising into place on load, but that timing is not recorded, so they rest settled and fully readable. No scroll indicator, badge, or secondary call to action is built.

## Mission

The mission section opens with the duplicated display heading "Mission" — the gradient copy absolutely overlaid on the plain off-white copy, both at poster scale — followed by a subheading in the spirit of "Making carbon analysis simpler for climate action" and one paragraph explaining that satellite-based carbon data is made accessible to policymakers, practitioners, and researchers, supported by advanced machine-learning tools. Below the paragraph, a partner row: a small uppercase label in the spirit of "Working with leading institutions", then a cluster of four layered partner graphics rendered as labelled placeholder panels in named tones, for example "Placeholder: partner institution mark in muted teal on dark slate", with a quiet caption line beneath in the spirit of "Brought to you by our research partners". No real institution name or logo appears; the panels are abstract marks only. The section copy was observed revealing on scroll; that timing is not recorded, so it rests in its final state.

## Approach

The approach section opens with the duplicated display heading "Approach" and three numbered steps, each carrying a small uppercase step label, a subheading, a short paragraph, and a visual panel. Steps alternate text and visual sides down the page, and a muted background visual layer sits behind the section as a still labelled placeholder. The three fictionalised steps, in order:

1. Step 01 — Data Collection. Subheading in the spirit of "Comprehensive satellite intelligence". Paragraph: orbital measurements of carbon dioxide are integrated and linked to land use, fire activity, and other observable factors. Placeholder: layered orbital tracks over a dark map in muted teal and slate.
2. Step 02 — Analysis Tools. Subheading in the spirit of "Insights without the technical barrier". Paragraph: a no-code interface lets users identify trends and visualise insight without specialist expertise. Placeholder: a calm data dashboard panel with gradient chart lines on deep slate.
3. Step 03 — Public Surveys. Subheading in the spirit of "Transparency in action". Paragraph: transparent, independent verification of carbon measurements at national level supports informed climate action. Placeholder: a choropleth-style map panel in dusty olive, gold, and terracotta tones.

No step opens a detail page, and no popup visual is built; each panel is a flat labelled placeholder that rests static.

## Features

The features section opens with the duplicated display heading "Features", a subheading in the spirit of "Platform capabilities", and a two-by-two grid of four capability cards. Each card carries a large statistic in light type, a short descriptor beneath it in muted grey, and a gradient edge accent along one side. The four fictionalised cards, in order:

1. "140+ Countries Covered" — comprehensive global coverage.
2. "6+ Data Sources" — diverse and integrated datasets.
3. "5+ Years of Data" — extensive historical datasets.
4. "High-Resolution Monitoring" — detailed spatial and temporal data.

Cards shift under the pointer only at the measured stylesheet timing in the motion table. No card is a link and no card opens anything.

## Explore the platform

The explore section opens with the duplicated display heading "Explore" over a second muted background visual layer, again a still labelled placeholder, for example "Placeholder: glowing emissions map of a continent at night in mint, gold, and ember tones". A subheading names the fictional platform, in the spirit of "The Ember Flow Platform", followed by a paragraph explaining that carbon dioxide data can be accessed from anywhere, that the open, no-code platform visualises satellite concentration measurements comprehensively, and a quiet cost note stating it is currently available at no cost to support global climate initiatives. One pill button labelled "View Carbon Data" closes the section, styled like the hero button, gaining a gradient fill on hover at the measured stylesheet timing, and pointing to an in-page anchor or a .example address. No embedded map, chart, or live data widget is built.

## People

The people section opens with the duplicated display heading "People", a subheading in the spirit of "Founding team and staff", and six full-width linked team rows. Each row is a strip with a circular portrait placeholder at the left, the person's name in large light type, their role in muted grey, and a small arrow at the right edge. The six fictional people, in order:

1. Mara Ellison — Product and People. Placeholder: circular portrait against a deep slate backdrop.
2. Devika Rao — Geologist and Climate Researcher. Placeholder: circular portrait against a muted teal backdrop.
3. Tomas Lindqvist — Chief Science Officer. Placeholder: circular portrait against a dusty olive backdrop.
4. Adaeze Okafor — Data Science. Placeholder: circular portrait against a warm sand backdrop.
5. Priya Nandakumar — Platform Development. Placeholder: circular portrait against a soft terracotta backdrop.
6. Yusuf Haddad — Machine Learning and AI Solutions. Placeholder: circular portrait against a dark charcoal backdrop.

Rows link only to in-page anchors or .example addresses; no row leaves the page. On desktop the rows' colour and outline-width transitions were rendered at 300ms with ease, as recorded in the motion table; the end colours are not recorded, so no new hover colour is invented.

## Contact

The contact section opens with the duplicated display heading "Contact", a subheading in the spirit of "Get in touch", and one invitation line about learning how emissions are measured. Beside the invitation sits an inert message panel: three labelled boxes reading Name, Email, and Message, and a submit label, all rendered as styled static boxes with no form element, no input behaviour, and no submission. The submit label gains a gradient fill on hover at the measured stylesheet timing in the motion table, but activating it does nothing. Below, a follow row with one quiet social label pointing to a .example address, and the contact address hello@ember-orbit.example in off-white type. On desktop the contact link group's colour and outline-width transitions were rendered at 200ms with ease, as recorded in the motion table; the end colours are not recorded. No map, phone number, or office address is built.

## Footer

The footer stacks a short menu of anchor links — Home, Mission, Approach, Team — a pill platform button labelled "Explore Platform", and repeated logo artwork: the gradient mark and wordmark shown again at larger scale as styled text and named-colour shapes, two or three copies layered as a quiet graphic band. Footer links brighten to white on hover; on desktop their colour and outline-width transitions were rendered at 300ms with ease, as recorded in the motion table. A bottom row carries a fictional copyright line for Ember Orbit Climate with the year 2026 and a fictional studio credit in the spirit of "Website: Northlight Studio". Hairline dividers in dark grey separate the footer bands. No newsletter field, social wall, or legal link farm is built.

## §8A Motion Table

Rendered capture was completed at a desktop viewport of 1440×900 and a mobile viewport of 390×844, scrolling and hovering through the page. Desktop recorded 60 started animation events (and 4 cancelled): people-row colour transitions 26 times and outline-width transitions 18 times at 300ms with ease, plus two interrupted people-row reversals shortened to about 11.53ms and about 103.89ms for colour and outline-width together; footer-link colour 4 times and outline-width 4 times at 300ms with ease; and contact-link colour 2 times and outline-width 2 times at 200ms with ease. Mobile recorded 1 started event: a navigation-menu transform transition at 600ms with ease. All rendered transitions had 0ms delay and one iteration. No hero, heading, scroll-reveal, navigation-label, button, card, or submit-label animation event was recorded in either rendered pass, so those timings are not claimed as rendered.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero headline, supporting line, and call to action fade and rise into place | Page load | Hero text block and platform button | not recorded | not recorded | not recorded | Observed on load in the reference specification; fetched initial states offset these elements downward by about 1rem, but the timing sits in external interaction scripts that were not measured, and no such event appeared in the rendered capture (60 desktop and 1 mobile started events, all accounted for below). Render settled and fully readable |
| 2 | Section display headings reveal letter by letter in random order | Scroll into view, heading reaching about 70% of viewport height | Duplicated display headings for the six main sections, twelve heading elements in all | 50ms per letter | 400ms total random stagger | power1.out | Measured script timeline in the reference specification: each character fades from transparent over 50ms with a 400ms random stagger. Not confirmed by rendered capture, which recorded no heading event on either viewport; because the trigger is script-driven, render the headings settled rather than rebuilding the stagger |
| 3 | Navigation labels gain a gradient copy on hover | Hover | Five navigation links in the fixed top bar | not recorded | not recorded | not recorded | Each label carries a hidden gradient duplicate in the fetched markup, but no navigation-label transition was recorded in the rendered capture and no measured transition timing maps to the reveal. Render as an instant hover change with no transition |
| 4 | Section copy, cards, and panels reveal on scroll | Scroll into view | Mission, approach, features, platform, people, and contact content | not recorded | not recorded | not recorded | Observed while scrolling in the reference specification; fetched initial states offset many blocks downward, but the reveal timing was not measured and no scroll-reveal event appeared in the rendered capture. Render settled |
| 5 | Anchor navigation glides smoothly to the target section | Click | Navigation and footer anchor links | not recorded | not recorded | not recorded | Smooth anchor scrolling was observed; the measured smooth-scroll configuration uses a lerp factor of 0.5 and a wheel multiplier of 0.7, which are not durations. Render with ordinary anchor jumps |
| 6 | Background clips play and loop behind the hero, approach, and platform sections | Page load, continuous | Three muted background visual layers | not recorded | not recorded | not recorded | The fetched page carries three muted autoplaying looping background clips whose playback timing is not a measured duration. Render as still labelled placeholder panels; play nothing |
| 7 | People-row colour and outline-width change | Hover pass, desktop | Six people rows | 300ms | 0ms | ease | Rendered: colour transition started 26 times and outline-width 18 times at exactly 300ms with ease on desktop; two interrupted reversals were shortened to about 11.53ms and about 103.89ms. Build the 300ms colour and outline-width transition; end colours are not recorded, so invent no new hover colour |
| 8 | Footer-link colour and outline-width change; links brighten toward white | Hover pass, desktop | Footer menu links | 300ms | 0ms | ease | Rendered: colour transition started 4 times and outline-width 4 times at exactly 300ms with ease on desktop. Build the 300ms colour and outline-width transition |
| 9 | Contact-link colour and outline-width change | Hover pass, desktop | Contact link group in the contact section | 200ms | 0ms | ease | Rendered: colour transition started 2 times and outline-width 2 times at exactly 200ms with ease on desktop — not the 300ms used by people rows and footer links. Build the 200ms colour and outline-width transition; end colours are not recorded |
| 10 | Buttons and submit label gain a gradient hover fill; capability cards shift on hover | Hover | Platform buttons, inert submit label, four capability cards | 300ms | 0ms | default easing, none declared | Measured stylesheet all-property transition at 300ms on these element classes, with gradient hover backgrounds on buttons. Labelled measured, not rendered: no button, card, or submit-label event appeared in the rendered capture, so this timing was not isolated in a rendered pass |
| 11 | Mobile navigation menu transform | Menu control on narrow screens | Collapsed navigation menu | 600ms | 0ms | ease | Rendered: the single mobile started event was a transform transition on the navigation menu at exactly 600ms with ease, matching the 600ms menu duration attribute in the fetched markup. Build the menu opening and closing with a 600ms ease transform; the transform endpoints are not recorded |

## Responsive

Rendered capture completed at a wide desktop viewport (1440×900, 60 started events) and a narrow phone viewport (390×844, 1 started event — the 600ms ease navigation-menu transform); both passes loaded the page. That capture verifies those animation timings, not every narrow-layout detail, and this specification does not claim otherwise. Layout knowledge otherwise comes from the measured stylesheet, which declares breakpoints at max-width 991px, 767px, and 479px, plus min-width 768px, and from the reference observation at one desktop size only. Build accordingly: on wide screens hold the fixed top bar, centred hero, alternating approach steps, two-by-two capability grid, full-width people rows, and side-by-side contact panel as described; toward the measured tablet and phone breakpoints, collapse the navigation behind a menu control whose menu transforms over 600ms with ease as rendered on mobile, stack approach steps and the contact panel into one column, reduce the capability grid toward one column, shrink the duplicated display headings and hero headline fluidly, and keep every section readable in a single column. Intermediate widths are not verified; scale type and spacing fluidly between sizes without presenting any narrow layout as observed fact.

## What does not exist

No second page, blog, news section, pricing, case-study pages, sign-up overlay, working form, embedded map or chart, live data widget, audio, playing video, canvas effect, award badge, chat widget, or consent or cookie banner of any kind. No real brand, institution, person, partner logo, portrait, or social profile appears; every name and contact detail is fictional and every outbound address ends in .example.

## Build

Build one self-contained page with no external requests: inline styles only, and no script is required, because the one measured script timeline is rendered settled. Use the seven measured hex values and named colours elsewhere, type by character with generic families, gently rounded panels, pill buttons, and circular portrait placeholders. Placeholder panels are flat named-colour blocks with short labels; the background visual layers are still panels and nothing plays. Implement the built motion rows exactly: rendered 300ms ease colour and outline-width transitions on people rows and footer links, rendered 200ms ease colour and outline-width transitions on the contact link group, the rendered 600ms ease mobile navigation-menu transform, and the measured-stylesheet 300ms all-property hover transitions on buttons, the inert submit label, and capability cards. Everything marked not recorded stays static, settled, or changes plainly, and the display headings render settled despite their measured letter-reveal timing. Honour reduced-motion preferences by settling all content at once.

## Verify

Check that the fixed top bar shows the styled logo and five uppercase anchor links with instant gradient hover copies; the centred hero headline, supporting line, and platform button sit over a labelled placeholder visual layer with cross-pattern decoration; mission, approach with three alternating steps, features with four statistic cards, explore, people with six portrait rows, contact with its inert panel, and the footer all appear in order, each main section opening with the huge duplicated gradient-and-plain display heading, rendered settled. Confirm only the seven measured hex values occur anywhere in the file, every contact address ends in .example, no real name or institution appears, no banner of any kind is present, people-row and footer-link colour and outline-width transitions run at a rendered 300ms with ease, contact-link transitions at a rendered 200ms with ease, the mobile navigation menu transforms at a rendered 600ms with ease, and button, card, and submit-label hover transitions run at the measured-stylesheet 300ms, everything marked not recorded rests settled or changes plainly, and the layout stacks readably from wide screens down to a narrow phone width without claiming any narrow layout was observed.
