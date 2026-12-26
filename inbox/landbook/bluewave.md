---
title: Tidefield Energy — Solar and Storage on Working Land
sourceUrl: https://bluewave.energy/
siteType: Other
author: tole
tags: solar development, energy storage, landowners, community energy, project map
---

# Tidefield Energy — Solar and Storage on Working Land

## Role

You are a front-end developer rebuilding a single marketing homepage for a fictional clean-energy developer, Tidefield Energy. The company develops, owns, and operates solar generation and battery-storage projects, with a pitch aimed at farmers, rural property owners, municipalities, and local communities: energy projects that keep working land in use instead of taking it out of production. Build the page exactly as specified below — structure, copy, palette, type scale, spacing rhythm, and motion — using only the fictional brand, copy, and placeholder media given here. Do not fetch, copy, or hotlink any real logo, photograph, map, icon set, or text from elsewhere; every visual is a labelled placeholder box and every link points to a `.example` address.

## Goal

Produce one self-contained, responsive homepage that reads as a calm, trustworthy, corporate energy developer: a full-bleed photographic hero with a centred headline, a three-column solutions row, a short "custom fit" callout, a light-tinted credibility section, a dark project-map section, a five-question accordion FAQ, a dark contact call-to-action band, and a saturated blue footer. The page must feel spacious and plain-spoken rather than flashy — generous white space, one humanist sans-serif throughout, bold headings, pill-free rectangular buttons with modest corner rounding, and restrained fade-and-rise entrance motion. A visitor should be able to scan the whole offer in under a minute and land on one of three actions: explore solar development, explore energy storage, or start a conversation about their land.

## Rules

- Use only the fictional name Tidefield Energy, the fictional copy in this specification, and `.example` links and email addresses. No real company, person, place brand, certification body, or social network name appears anywhere in the build.
- Every photograph, logo, seal, icon, and the embedded map is a labelled placeholder box (a bordered, tinted rectangle with a short centred caption such as "Placeholder — aerial photograph of solar rows beside farmland"). Never substitute stock imagery or generated pictures.
- Colours come only from the measured palette in §1. Do not introduce additional hues, gradients beyond the hero overlay described in §3, or drop shadows beyond the subtle hero text shadow.
- Type is a single humanist sans-serif family in the character described in §1; do not load a display serif, a condensed grotesque, or a second family for headings.
- Motion is limited to the measured behaviours in §8A. Where §8A says "not recorded", keep the interaction functional but do not invent a duration or easing for it.
- No cookie banner, consent dialog, newsletter modal, chat widget, preloader, or pop-up of any kind.
- The FAQ accordion and the navigation dropdowns must work with keyboard focus as well as pointer input, expose expanded/collapsed state to assistive technology, and never trap focus.
- Keep the layout usable at 390 px wide without horizontal scrolling; the navigation collapses to a slide-in panel at tablet width and below.

## Replica Specification

The page is a single scrolling homepage in this exact order: (1) transparent header overlaid on the hero, with a wordmark at left and three dropdown groups plus a contact link at right; (2) full-bleed hero banner with centred headline, one supporting sentence, and one button; (3) "Discover our solutions" intro followed by three equal columns — solar development, energy storage, farmers and property owners — each with an image, heading, paragraph, and text link; (4) a centred callout for visitors who do not see what they need; (5) a pale-blue "Why partner with us" section with a long credibility paragraph, a button, and a wide photograph of panels in a field; (6) a deep-navy "Project map" section containing one wide embedded-map placeholder; (7) a five-item FAQ accordion under the heading "Common questions, answered"; (8) a deep-navy contact band with a heading and one white button; (9) a saturated blue footer with address, social placeholders, three link columns, certification-seal placeholders, and a legal line. Content sits in a centred container of at most 1170 px with 15 px side padding (20 px on small phones). Sections breathe with 80 px of vertical padding on desktop, 60 px on tablet, and 50 px on phones, except where a section below says otherwise.

## §1 Palette and type

Measured palette — use exactly these seven values and no others:

- Primary blue `#387cdf` — buttons, footer background, column headings, FAQ chevrons, link hover colour, mobile menu panel background.
- Deep navy `#141c34` — project-map and contact section backgrounds, heading hover colour, social icon hover colour.
- Pale blue `#e3ebfa` — light section background, button hover background, navigation link colour over the hero.
- Secondary blue `#4978be` — white-button text and border in the contact band, secondary hover fills.
- Secondary pale blue `#e4eaf6` — white-button hover background.
- Light grey `#e9e9e9` — FAQ accordion borders.
- Black `#000` — body text.

White is used as a plain colour word for text on blue and navy, card backgrounds, and the contact button fill. Transparent black overlays (roughly 30–50% opacity) appear only as the hero image gradient described in §3.

Typography: one humanist sans-serif with open apertures, a double-storey "a", and even stroke weight — the friendly, institutional character of a widely used open-source text sans. Weights in use: regular 400 for body copy, semi-bold 600 sparingly, bold 700 for headings, navigation, and buttons. Loaded range spans light 300 to extra-bold 800, but the visible page leans on 400 and 700. Desktop scale: H1 48 px, H2 36 px, H3 24 px, H4 20 px, H5 18 px, H6 16 px; body text 16 px base with 18 px and 20 px lead sizes, 24 px for the hero supporting sentence, 14 px for small print, 16 px bold for button labels. Line height is 1.3 for headings and 1.5 for body copy. Navigation labels are bold, uppercase, and letterspaced; footer column links are bold, uppercase, 20 px on desktop. Corner radii: 8 px on buttons, 14–16 px on large cards and image wrappers where rounded, 4 px on FAQ items, 50% only on the circular footer logo placeholder. Spacing rhythm is built from a small set of steps — 8, 12, 16, 20, 24, 30, 40, 60, 80, 100, 130 px — with 40 px between stacked content blocks and 30–50 px gutters between columns.

## §2 Header and navigation

The header is absolutely positioned over the hero, full width, transparent, with 30 px top padding and 10 px bottom padding, sitting above everything else on the page. Inside a container of at most 1274 px with 15 px side padding, the left side holds the wordmark placeholder: a horizontal logo box roughly 304 × 43 px at desktop size, labelled "Placeholder — Tidefield Energy wordmark", linking to `https://tidefield.example/`. The right side holds three dropdown groups and one plain link, all bold, uppercase, pale blue over the hero, each with generous 20 px padding:

- "Solutions" — opens a white dropdown panel 250 px wide with 15 px × 20 px padding and a hairline border, listing "Solar development" and "Energy storage".
- "Working with us" — a plain link, no dropdown.
- "Impact" — a plain link, no dropdown.
- "Resources" — dropdown listing "News and insights" and "FAQ".
- "Company" — dropdown listing "About us", "Team", and "Careers".
- "Contact" — a plain link at the far right.

Dropdown links are dark text on white; on hover a dropdown link shifts 10 px to the right and recolours toward the primary blue. Top-level links fade to half-strength white on hover. Dropdowns open on hover on desktop with no hover delay, and also on click or keyboard focus. At tablet width (991 px) and below, the inline menu disappears behind a burger button at the right; tapping it slides a 320 px wide primary-blue panel in from the left edge over the page (full width on small phones), containing the wordmark and a close (×) button at its top, then the same groups stacked vertically with white links, dropdowns expanded inline with 20 px left indent and no panel background. The slide-in uses the timing recorded in §8A. Closing returns focus to the burger button. A second, identical header exists in the page structure after the footer as a dormant duplicate; visually only one header is ever shown, so build one header only.

## §3 Hero banner

The hero is a full-bleed banner, minimum height 632 px on large desktop (532 px at mid widths, 470 px at tablet and below), with 180 px top padding and 200 px bottom padding on desktop (120 px / 70 px at tablet and below) so the overlaid header never collides with the headline. The background is a placeholder box filling the whole banner, labelled "Placeholder — aerial photograph of solar panel rows crossing green farmland at golden hour", object-fit cover, focal point near the top of the frame. Over it sits a pointer-transparent gradient overlay running from roughly 50% black at the top to fully transparent, guaranteeing the white header links and headline stay legible; on small screens the gradient direction flips to darken the lower portion instead.

Content is centred in a column: the H1 "Building proven solar and storage projects that preserve land and power communities" in white, bold, 48 px desktop, centred, with a very subtle dark text shadow (4 px offset, 4 px blur, 10% black). Beneath it, one supporting sentence at 24 px, white, centred, line height 1.5: "Tidefield Energy prioritises solar and storage solutions that protect working land while delivering energy resilience to local communities." Beneath that, a single white button labelled "Learn more", linking to `https://tidefield.example/solutions` — white fill, 1 px solid secondary-blue border, secondary-blue bold label, 8 px radius, 12 px × 20 px padding, centred text; on hover its fill becomes secondary pale blue. The primary button style used elsewhere on the page is the inverse: primary-blue fill and border, white bold 16 px label, same radius and padding; on hover the fill and border become pale blue and the label becomes primary blue. Headline, sentence, and button each enter with the fade-and-rise described in §8A.

## §4 Discover our solutions

A white section with 80 px top padding and no bottom padding (the following callout supplies the separation). Centred intro block, maximum width 834 px: H2 "Discover our solutions" in black, then an 18–20 px paragraph: "Tidefield Energy develops, owns, and operates solar and energy storage projects that deliver clean energy generation alongside responsible land use and long-term community value."

Below, three equal columns with 30–50 px gutters. Each column is a vertical stack: an image placeholder 310 px tall (260 px at tablet) with hidden overflow, labelled for its subject; an H3-style heading in primary blue, bold, 24 px, which darkens to deep navy on hover; a body paragraph; and a primary button with an arrow-free label. The columns are:

1. Image placeholder "Placeholder — ground-mounted solar rows with grazing land between them". Heading "Solar development". Copy: "Tidefield Energy develops, owns, and operates solar projects in coordination with landowners, farmers, communities, and municipalities — projects that preserve working land, support continued use, and deliver economic and clean-energy benefits." Link "Explore solar development" to `https://tidefield.example/solar-development`.
2. Image placeholder "Placeholder — white battery-storage enclosures beside a solar field". Heading "Energy storage". Copy: "Tidefield Energy integrates energy storage into solar projects and standalone applications to enhance grid resilience, reduce energy price volatility, and support local energy needs." Link "Explore energy storage" to `https://tidefield.example/energy-storage`.
3. Image placeholder "Placeholder — farmer walking a field edge beside panel rows". Heading "Farmers and property owners". Copy: "We partner with property owners to assess land for solar development, including dual-use and community solar options, and energy storage projects that support predictable revenue and resilient local energy infrastructure." Link "Property owners" to `https://tidefield.example/working-with-us`.

The whole image and the heading are also links to the same destination as the button. Hovering a column image scales it to 1.05 inside its clipped wrapper with the timing in §8A. Columns stack full-width at tablet width and below, image height returning to 310 px on phones.

## §5 Custom-fit callout

A plain white section, standard 80 px vertical padding, centred content at most 834 px wide. H3 heading: "Don't see what you're looking for?" One paragraph beneath: "Clean energy development is not a one-size-fits-all solution. At Tidefield Energy, we want to collaborate on creating a project that works best for you and your property." Then a primary button "Discover your options" linking to `https://tidefield.example/contact`. Nothing else lives in this section — no image, no cards, no form. Its job is a quiet pause between the solutions grid and the credibility section, so keep the white space generous and the text centred.

## §6 Why partner with us

A pale-blue section (`#e3ebfa` background) with standard vertical padding. Centred intro block, maximum width 834 px: H2 "Why partner with us", then a long paragraph at 18 px: "With more than a decade of experience, Tidefield Energy is a trusted developer and long-term owner-operator of proven solar and energy storage solutions, committed to lasting partnerships across the communities we serve. Our team brings deep expertise across development, siting, and operations, with a distinct focus on projects that preserve land, support energy affordability and resilience, and deliver lasting value. We take a community-focused approach to every project, remaining engaged well beyond construction to ensure reliable performance and shared success." Below the paragraph, a primary button "Learn more about us" (a lined hover variant whose border stays primary blue on hover) linking to `https://tidefield.example/about`.

Under the text block, one wide image placeholder spanning the container width, labelled "Placeholder — solar panels in an open field under a clear sky", object-fit cover. There are no statistic counters, logo walls, testimonial cards, or team portraits in this section — credibility is carried by the paragraph and the photograph alone.

## §7 Project map

A deep-navy section (`#141c34` background) with standard vertical padding. Centred H2 in white: "Project map". Beneath it, one wide embedded-map placeholder filling the container width, labelled "Placeholder — interactive map of project locations across the Northeast", with hidden overflow and no border. The live map loads lazily only when the section approaches the viewport (it begins loading when the wrapper is within about 300 px of view); reproduce that behaviour with an intersection observer so the placeholder caption shows first and the map area is swapped in on approach — in this rebuild the swapped-in content is simply a second labelled placeholder box reading "Placeholder — map tiles with project markers", since no real map service may be called. No legend, filter controls, search box, or project list accompanies the map. The heading enters with the standard fade-and-rise.

## §8 Common questions, answered

A white section with standard vertical padding. Centred H2 "Common questions, answered", then a vertical stack of five accordion items with 16 px gaps, each item a white box with a 1 px light-grey border and 4 px radius. Each item's header row is a full-width button with 16 px × 24 px padding: the question in bold 20 px text (16 px on phones), left-aligned, occupying about 90% of the row, and a chevron placeholder at the right in primary blue, roughly 20 × 20 px. Expanding an item reveals its answer paragraph inside the same bordered box; the chevron rotates to point up. Only the answer text below is shown — no icons, dates, or category tags. The five items, in order:

1. "Is my property a good fit for solar or energy storage?" — "Tidefield Energy evaluates each property based on site conditions, grid needs, and public policy priorities. Our team conducts detailed assessments to understand the land and surrounding energy infrastructure before determining whether solar, energy storage, or a dual-use approach is a strong fit. There is no cost to evaluate your property."
2. "Can I continue farming if I host a solar project?" — "Yes. Tidefield Energy's agriculture-compatible design approach allows land to remain agriculturally productive. Projects are designed to work with the land and equipment so farmers can maintain agricultural use while benefiting from clean energy development."
3. "What does it mean to partner with Tidefield Energy?" — "Tidefield Energy is a developer, owner, and operator. We guide projects from early evaluation and permitting through construction and long-term operation. Property owners benefit from predictable lease revenue while Tidefield Energy manages development, community engagement, permitting, interconnection, and ongoing performance."
4. "How do solar and storage projects benefit local communities?" — "Tidefield Energy projects are designed to create lasting value. They support local energy reliability, generate new revenue streams for landowners and communities, contribute to local tax bases, and strengthen long-term economic stability. Our community-first approach ensures projects are responsibly sited and deliver local benefits."
5. "Why include energy storage with solar?" — "Energy storage captures electricity when demand is lower and the sun is shining, and delivers it during peak demand or when prices are high, driving prices down during those most costly hours. When paired with solar, storage allows for additional solar production and can shift the output of solar to the most beneficial times. Standalone storage helps manage demand, improve grid stability, and enhance grid resilience during extreme weather events."

Below the accordion, a centred primary button "Learn more" to `https://tidefield.example/contact`. Items start collapsed. Whether opening one item closes the others, and the exact expand/collapse timing, were not recorded — implement independent toggling with a smooth height transition of your choosing, clearly a functional choice rather than a measured value.

## §9 Get in touch band

A deep-navy section (`#141c34`) with standard vertical padding and centred content: white H2 "Get in touch with us", then one white button labelled "Let's talk" linking to `https://tidefield.example/contact`. The white button variant: white fill, 1 px solid secondary-blue border, secondary-blue bold label, 8 px radius, same padding as the primary button; on hover its fill becomes secondary pale blue. No form fields, phone number, or email address appear in this band. Heading and button enter with the standard fade-and-rise.

## §10 Footer

A primary-blue footer (`#387cdf` background), 40 px vertical padding on desktop (section padding at smaller widths), white text throughout. Inside the 1170 px container, a flex row with a 60 px gap splits into a left column (maximum 302 px) and a right column (maximum 644 px).

Left column: a circular logo placeholder 77 × 77 px, labelled "Placeholder — circular Tidefield Energy emblem", linking home; beneath it the address in white body text, three lines: "214 Harborline Avenue", "Suite 480", "Portland, ME 04101"; beneath that a row of three social placeholder boxes, each 40 × 40 px, labelled "Placeholder — professional network icon", "Placeholder — microblog icon", and "Placeholder — social network icon", linking to `https://social.example/tidefield`, `https://microblog.example/tidefield`, and `https://community.example/tidefield`. Social placeholders turn deep navy on hover.

Right column: three link groups side by side with wide gutters. Group one, headed by the bold uppercase link "Solutions", then smaller links "Impact" and "Project portfolio". Group two, headed "Resources", then "News and insights" and "FAQ". Group three, headed "Company", then "About us", "Team", and "Contact". Group headings are bold, uppercase, 20 px; sub-links are regular white text. All footer links fade to half-strength white on hover and point to matching `https://tidefield.example/…` addresses. Two certification-seal placeholders sit in the footer as small labelled boxes — "Placeholder — certified social-enterprise seal" and "Placeholder — business accreditation seal" — linking to `https://seals.example/social-enterprise` and `https://seals.example/accreditation`.

Bottom legal row, small white text: "© Copyright 2026. All rights reserved." followed by "All references to 'Tidefield Energy' refer to the Tidefield Energy family of companies." and a credit line "Web development by Harborline Studio" linking to `https://harborline.example/`. On tablet and below the footer columns wrap, the social row moves to its own line at 30 × 30 px icon size, and text aligns left.

## §8A Motion Table

Motion is quiet and uniform. Entrance animations share one pattern in the stylesheet: at desktop widths (992 px and up) animated elements start at opacity 0, translated 15 px downward, and are meant to settle to full opacity at their natural position on load or on entering the viewport; below that width elements are simply present. In rendered capture, however, no entrance opacity or transform transition was actually observed — content was present at full opacity — so entrance timing is honestly "not recorded" below rather than invented. Hover and menu timings, by contrast, were observed rendering and agree with the measured stylesheet and markup values. Durations are labelled by source throughout.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline, supporting sentence, button | Starts at opacity 0, 15 px low (desktop widths); settles to full opacity in place | not recorded | not recorded | initial state measured in stylesheet; no rendered entrance transition was observed in capture, so timing is honestly not recorded |
| Scroll into view | Section headings, intro paragraphs, solution columns, callout, partner block, map heading, FAQ items, contact heading and button | Starts at opacity 0, 15 px low (desktop widths); settles to full opacity in place | not recorded | not recorded | initial state measured in stylesheet; rendered timing not recorded — implement a gentle fade-and-rise of your choosing, clearly a functional choice |
| Hover | Primary and white buttons | Fill, border, and label colour cross-fade | 350 ms | ease | rendered observation, agreeing with measured stylesheet transition |
| Hover | Any text link, column heading, footer link, social placeholder | Colour cross-fade | 350 ms | ease | rendered observation, agreeing with measured stylesheet transition |
| Hover | Solution column image | Scales to 1.05 inside clipped wrapper | 350 ms | ease | rendered observation, agreeing with measured stylesheet transition |
| Hover | Navigation dropdown link | Shifts 10 px right, recolours | not recorded | not recorded | measured stylesheet hover state; timing not recorded |
| Hover / focus | Navigation dropdown panel | Fades in | 500 ms | default (not recorded) | measured stylesheet transition on the dropdown container; rendered fade not separately observed |
| Tap burger / close | Mobile menu panel | Slides in from the left edge over the page | 400 ms | ease | rendered observation, agreeing with measured markup attributes |
| Click | FAQ accordion item | Answer expands, chevron rotates | not recorded | not recorded | not recorded |
| Scroll near section | Project map | Map content lazy-loads when wrapper is within ~300 px of viewport | n/a | n/a | measured script behaviour |

There is no parallax, no scroll-jacking, no marquee, no autoplaying carousel, no counter animation, and no looping ambient animation anywhere on the page. A map loading ring may appear briefly while the embedded map loads; it is a loading artifact, not part of the design — do not replicate it, and do not add any other spinner.

## Responsive

Breakpoints measured in the stylesheet: 1440 px and 1920 px (large-desktop refinements), 1280 px, 991 px (tablet), 767 px (large phone), and 479 px (small phone). Type steps down with width: H1 48 px desktop, 38 px at tablet, 28 px at phone; H2 36 / 28 / 24 px; H3 24 / 24 / 22 px; hero supporting sentence 24 / 20 / 18 px; body lead text 20 px desktop, 18 px phone; button label 16 px, then 14 px on phones. Section padding steps 80 px → 60 px → 50 px. The solutions columns go three-across → stacked full-width at tablet, with image height 310 px → 260 px → 310 px. The header menu collapses to the slide-in panel at 991 px and below (320 px wide, then full width at 479 px). The hero minimum height steps 632 px → 470 px with reduced top and bottom padding, and its darkening gradient flips to the lower half on small screens. Primary buttons stretch full width on small phones. The footer wraps its columns, shrinks social placeholders to 30 px, and left-aligns. Both desktop (1440 × 900) and mobile (390 × 844) rendered captures completed without a gate or checkpoint; the mobile page is substantially taller than desktop (roughly 6,180 px versus 4,870 px) because every multi-column row stacks, and the slide-in menu was observed working at mobile width.

## What does not exist

- No pricing table, tariff calculator, savings estimator, or quote form.
- No statistic counters, capacity figures, or project-count badges.
- No testimonials, client logos, press mentions, or awards row.
- No team portraits, staff names, or biography cards on the homepage.
- No blog cards, news list, or article teasers — resources are only a navigation link.
- No video, audio, carousel, slider, tabs, or lightbox.
- No search box, language switcher, or account/login link.
- No newsletter signup, email capture field, or contact form on the homepage itself.
- No cookie banner, consent dialog, chat bubble, back-to-top button, or sticky call-to-action bar.
- No map legend, map filters, or project list beside the map.
- No dark-mode toggle; the navy sections are fixed design bands, not a theme.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script for dropdowns, accordion, mobile menu, entrance observer, and lazy map swap). Use header, nav, main, section, and footer landmarks; one H1 only; heading order H1 → H2 → H3 without skipping. Placeholder boxes are divs with a dashed or solid hairline border, pale tint fill, centred caption text at 14 px, and an accessible label matching the caption. Buttons are real links; accordion headers are real buttons with aria-expanded and aria-controls; dropdown toggles expose aria-haspopup and aria-expanded. Entrance animation: an intersection observer adds a visible class that transitions opacity and translateY from the §8A initial state; respect prefers-reduced-motion by showing content immediately with no transform. The mobile menu locks body scroll while open and closes on Escape. All links use the `.example` addresses given; the only email address anywhere, if one is needed for a mailto in the footer legal row, is `hello@tidefield.example`. Keep total page weight light: no webfont heavier than one family in two weights, no JavaScript framework required.

## Verify

- Header overlays the hero transparently; wordmark left, three dropdown groups plus Working with us, Impact, and Contact right; dropdown panels are white, 250 px, and links shift 10 px on hover.
- Hero fills the viewport width, minimum 632 px tall on desktop, centred white H1, 24 px supporting sentence, one primary button; gradient darkens the top.
- Solutions section shows exactly three columns with 310 px image placeholders, primary-blue headings, and the specified copy and links; images scale to 1.05 on hover over 350 ms.
- Callout, why-partner (pale blue), project map (navy, lazy placeholder swap), five-item FAQ accordion, navy contact band with white button, and primary-blue footer appear in that order with the specified copy.
- Palette audit: only the seven measured hex values from §1 appear in the stylesheet, plus white and transparent black overlays.
- Motion audit: entrances fade-and-rise 15 px; button/link/image hovers run 350 ms; dropdown fade 500 ms; mobile panel slides in over 400 ms with ease; no other animation loops or autoplays.
- At 390 px wide: single column throughout, burger menu opens a full-width blue panel, H1 is 28 px, buttons are full width, nothing scrolls horizontally, and the footer stacks with 30 px social placeholders.
- Keyboard pass: every link, dropdown, accordion header, and the burger/close buttons are reachable and operable, with visible focus and correct expanded states.
- No real brand, person, seal, social network, map provider, or non-`.example` link appears anywhere in the build.
