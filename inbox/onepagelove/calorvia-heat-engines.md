---
title: Calorvia Heat Engines
sourceUrl: https://encontech.nl/
siteType: Tech & SaaS
author: tole
tags: energy, engineering, heat recovery, landing page, research
---

# Calorvia Heat Engines

## Role

You are a front-end developer building a single long scrolling marketing page for a fictional deep-tech engineering company. The company turns low-grade waste heat into mechanical work, electricity, compression and cooling, and also develops a high-pressure reactor concept for chemical processing. The audience is industrial operators, research partners, investors and engineers who need to understand a complex technology quickly, trust the science behind it, and find a route to contact the team.

## Goal

Recreate the structure, rhythm and interaction feel of a research-led energy technology homepage: a confident hero, a short credibility introduction, a five-point "why us" argument, two flagship technologies, a long project record, a catalogue of industrial applications, an about and founder section, publications, news, and a clear contact ending. All copy, names, projects and partner marks in this specification are fictional placeholders. The finished page should feel bright, technical and spacious rather than dark or salesy, with blue as the working accent, a warm orange-red used sparingly for emphasis, and generous white and pale grey surfaces.

## Rules

- Build one page only. Navigation items scroll to sections on the same page; they do not open separate routes.
- Use fictional copy exactly as supplied in this specification. Do not substitute real company names, university names, project names, personal names, addresses or partner logos.
- Every photograph, diagram, portrait and logo is a labelled placeholder box with a short caption describing what belongs there. Do not fetch stock imagery and do not draw a fake technical diagram that implies real engineering data.
- Use only the measured palette in section 1. Do not introduce additional brand colours. Status, chart or decorative colours outside that palette are not part of this design.
- Describe type by character only and use a locally available sans-serif stack that matches that character. Do not load a named proprietary typeface.
- Motion must follow the measured table in section 8A. Where a duration is listed, use it. Where behaviour is described without a duration, its timing is not recorded and must not be presented as measured.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, pricing table, checkout, login, search overlay or testimonial carousel. None of those belong on this page.
- Links that would leave the page are inert placeholders. The only contact address shown is hello@calorvia.example.
- Keep the page readable with motion reduced: content must never depend on an animation completing in order to become visible or usable.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Signal blue `#2563eb` — primary accent: active navigation state, small round markers, links, key rules and the filled parts of interactive indicators.
- Ember orange-red `#eb4925` — sparing emphasis: short rules, small labels and the warm counterpoint to the blue in hero and section accents. Never use it as a large background field.
- Ink `#232323` — main heading and body text on light surfaces.
- Slate `#334155` — secondary text, captions, metadata and quieter navigation labels.
- Mist `#f2f5f7` — pale blue-grey section background and card fill.
- Paper grey `#f7f7f5` — warm off-white alternating section background.
- White `#ffffff` — page base, header surface, cards on tinted sections and text on blue.

Type character: headings use a geometric-humanist sans-serif with open apertures, even stroke weight and a slightly rounded, friendly-technical feel; set them large, tight and left-aligned, with sentence case rather than all caps except for small eyebrow labels. Body copy uses a neutral grotesque sans-serif with a tall x-height, comfortable line height and no decorative terminals, sized for long explanatory paragraphs. Eyebrows and metadata are small, letter-spaced and uppercase. Numbers in dates and project ranges use the same body face; do not use a monospace face anywhere on the page. Headings should wrap to two or three lines on desktop and must never be shrunk to fit one line on mobile.

Layout character: a centred content column with wide side margins on desktop, full-bleed tinted section bands, and large vertical padding between sections. Cards are flat with thin light borders and modest corner rounding; shadows, if used at all, are very soft and only lift a card slightly from its band. Imagery placeholders are wide rectangles with a centred label, never circles except for the small blue dot markers described in the motion section.

## Header and navigation

A white header sits at the top of the page. On the left is a compact wordmark placeholder: a small square mark box followed by the two-line fictional strapline "Calorvia / Heat Conversion Systems" in ink, with the second line smaller and in slate. To the right on desktop are six text navigation items in this order: "Why Calorvia", "Products and solutions", "Our projects", "Applications", "About us", "Publications", followed by "Our news" and a "Contact us" item treated as the final, slightly emphasised link. Navigation text is small, medium weight and slate, turning ink or blue on hover. There is no search icon, no language switcher, no account button and no filled call-to-action pill in the header.

On mobile the navigation collapses behind a two-line hamburger mark at the right of the header. Opening it reveals the same items stacked vertically in a white panel below the header; choosing an item closes the panel and scrolls to that section. The two hamburger lines are short horizontal bars offset above and below centre, and they move toward each other when the menu state changes, using the measured mobile timing in section 8A.

Anchor navigation scrolls smoothly rather than jumping. The measured script literal for that scroll is a three-second tween; keep the scroll eased and interruptible, and respect reduced-motion preferences by jumping instantly instead.

## Hero

The hero is a bright, full-width opening band on white with a large photographic placeholder occupying much of the visual field: label it "Placeholder: wide photograph of a pilot heat-engine hall with pipework and a containerised test rig". Over or beside it, depending on viewport width, sits the headline "Energy of the Future!" in very large ink type, followed by one supporting sentence: "We develop revolutionary technologies for energy conversion and offer unique products and solutions for your business." A short ember rule or small blue marker introduces the headline block. There is no email capture, no pair of competing buttons and no statistics strip in the hero; a single quiet scroll cue or section link may sit below the supporting sentence.

Decorative soft-edged blob shapes in pale tints drift behind parts of the hero and later section headers. They are abstract, low-contrast and non-interactive, clipped by their containers, and they must never sit above text. Their entrance uses the measured transform timing in section 8A; any continuous drifting beyond that entrance is not recorded.

Headline and supporting words reveal line by line or word by word on first view: each unit starts slightly lower and transparent, then rises into place while fading in, using the paired measured transform and opacity timings in section 8A. The reveal is a one-time entrance, not a loop, and text must be fully readable if the animation is disabled.

## Introduction: research spin-off

Directly below the hero, a two-column introduction on white. The left column carries the heading "Calorvia is a university spin-off, founded in 2009" and a paragraph explaining the focus: "Our focus is on externally heated engines and compression chemical reactors. Our expertise lies in the fusion of engineering skills and scientific knowledge, positioning us as leaders in heat-to-mechanical energy conversion." The right column is a labelled placeholder for a laboratory photograph, captioned "Placeholder: engineers beside a bench-scale heat engine". A small blue dot marker and a thin vertical progress-like rule may accompany the section heading, growing in height as the section enters view, using the measured height timing in section 8A.

Keep this section short. It establishes origin and specialism only; it does not list awards, headcount, funding or customer logos.

## Why Calorvia

A tinted mist band headed "Why Calorvia" presents five argument blocks. On desktop they form an uneven editorial grid rather than five identical columns: the first block is wider, and the remaining four sit in two rows of two, each with a small numbered or dotted marker, a short heading and two to four sentences. The five fictionalised arguments are:

1. "Advanced scientific knowledge" — fundamental research in fluid mechanics and heat and mass transfer, carried out with two partner universities, one domestic and one abroad.
2. "Unique engineering solutions" — exploring unusual ways to save energy and developing products intended to change practice across industries.
3. "Flexible solutions" — an individual approach to each client, developing the configuration that best fits that client's process.
4. "Environmental responsibility" — lower carbon emissions and a credible contribution to climate goals, which also matters to customers and investors.
5. "Leadership opportunity" — early cooperation gives a company access to cutting-edge technology and a visible role in its industry.

Cards are white on the mist band with thin borders. Hovering a card may lift it very slightly and deepen its border; the exact hover timing beyond the generic measured transition in section 8A is not recorded. No icons are required; if small glyph placeholders are used, label them as placeholders and keep them monochrome blue.

## Products and solutions

A white section headed "Our Products and Solutions" opens with a summary paragraph: more than twenty years of research and development produced a constant-pressure expansion technology that addresses the cost problem of low-temperature heat engines, plus a pulsed-compression chemical reactor concept. Below the summary are two large technology blocks, alternating image and text sides on desktop and stacking on mobile.

The first block is headed "Constant-Pressure Expansion Technology". Its copy explains that it converts heat to mechanical energy or electricity with high efficiency while removing the costly, complex expansion stages of conventional heat engines; that the resulting engines are simple, reliable and cost-effective, with lower thermal and mechanical losses; that output arrives in a convenient hydraulic or pneumatic form convertible to other energy forms; and that laboratory engines have run on hot water as the heat source and tap water as the heat sink, driving pumps, compressors and generators. A text link "Learn more about technology" closes the block. Its visual is a labelled placeholder: "Placeholder: cutaway-style diagram box for a constant-pressure expansion engine — diagram to be supplied".

The second block is headed "Pulsed Compression Technology". Its copy explains chemical transformations at extreme temperatures and pressures unattainable by other methods, with potential to produce liquid fuels from natural gas and to make ethylene from methane. It also closes with a "Learn more about technology" text link, and its visual placeholder is labelled "Placeholder: reactor vessel photograph or diagram box — artwork to be supplied".

The two blocks are separated by generous whitespace and a hairline rule. Do not add specification tables, efficiency percentages, pricing or downloadable datasheets; none are part of this page.

## Our projects

A paper-grey band headed "Our projects" begins with a sentence noting cooperation with industrial companies, research centres and universities, and a line stating that the company has participated and continues to participate in national and international energy projects. Partner marks appear as a horizontally scrolling marquee of labelled placeholder boxes — "Partner logo placeholder" repeated with fictional partner names such as "Northfield Energy", "Harbourline Shipping", "Institute of Thermal Studies" and "Meridian Chemicals". The marquee loops continuously using the measured marquee timing in section 8A, moving steadily in one direction with a duplicated track so the loop has no visible jump. It pauses or becomes static under reduced-motion preferences, and the logos are never links.

Below the marquee, projects are listed in two groups. "Current projects" lists five fictional entries, each as a row with the project name in medium ink type and its date range in slate: "Harbour Drive" (November 2021 – April 2026), "Low-Heat Grid" (June 2022 – November 2025), "Warm District" (November 2024 – October 2032), "Cold-to-Power" (January 2025 – July 2027) and "Air-Cooled Engines" (July 2025 – July 2028). "Completed projects" lists five more rows in the same style: "Thermal Mechanical Refrigeration with Low-Grade Heat" (June 2019 – December 2022), "Compact Reactor II" (January 2019 – June 2023), "Stored Heat Exchange" (April 2018 – March 2023), "Solar-Powered Water Pump for Desalination" (February 2016 – February 2019) and "First Pulse Reactor" (January 2016 – October 2016). Rows are separated by hairlines. There are no project thumbnails, filters, search or detail pages.

## Applications

A white section headed "Application" opens with the line "Our company is ready to show the possibilities and usefulness of our technologies in your industry", followed by two short paragraphs: the expansion technology suits anyone with waste heat who wants to convert it into mechanical energy or electricity while cutting emissions, and it answers the cost problem that makes low-temperature heat hard to use. A lead-in line, "Examples of promising applications include:", introduces seven application blocks. On desktop these sit in a two-column editorial layout with a sticky or repeated section label on one side; on mobile they stack. Each block has a heading and a short paragraph:

- "Ship engines" — fuel dominates ship operating cost, so converting waste heat from diesel engines or fuel cells into usable energy is attractive, aided by ready seawater cooling.
- "Geothermal energy" — an enormous, effectively unlimited source that remains uneconomic except where heat is readily available for direct heating.
- "Food processing" — high-pressure processing is a successful non-thermal preservation method, and waste-heat engines can remove the electricity cost of compression and other mechanical steps.
- "Chemical, petrochemical, metallurgical, cement and glass industries" — energy-intensive plants reject large amounts of low-grade heat while running pumps, compressors and hydraulic or pneumatic equipment on electric motors; waste-heat engines can power that equipment directly.
- "Water desalination" — an engine-pump can generate very high pressure from ultra-low-grade heat for reverse osmosis, eliminating electricity consumption, with salt water as the heat sink.
- "Computer data centres" — rising electricity use produces large amounts of heat at roughly sixty to seventy degrees, which expansion engines can convert back into mechanical energy or electricity.
- "Regasification of liquefied natural gas" — at cryogenic temperatures engine efficiency can rise substantially for the same temperature difference, so regasification cold is a strong opportunity.

A second part of the section covers the reactor technology: a paragraph stating that pulsed compression enables chemical transformations at extreme temperatures and pressures, followed by a plain bulleted list of applications — synthesis gas production from hydrocarbons; direct conversion of natural gas to ethylene, acetylene, hydrogen and carbon black; olefin production by dehydrogenation; direct synthesis of nitric oxide and hydrogen cyanide; controlled production of ceramic, metallic and amorphous nanoparticles; thermal destruction of industrial exhaust impurities; high-pressure polymerisation and hydrogenation; processing of difficult feeds such as coal powder, slurries, oil residues and biomass liquids; and synthetic liquid-fuel synthesis. The list uses small blue markers, not checkmarks, and carries no links.

## About us and founder

A mist band carries the heading "We are a cutting-edge spin-off company, established in 2009" and two paragraphs: the team are recognised experts in constant-pressure expansion, a breakthrough heat-to-mechanical conversion process; and the company runs a unique pilot plant for testing process equipment, co-designed with an industrial partner and built inside a container as an autonomous laboratory, alongside in-house heat engines converting heat to mechanical energy at up to one hundred kilowatts. A wide labelled placeholder shows the pilot plant: "Placeholder: containerised pilot plant exterior".

Below, a founder block headed "Our founder" pairs a portrait placeholder ("Placeholder: founder portrait") with the fictional name "Dr. Mara Veldhuis", the role "Founder and managing director", and a biography paragraph describing expertise in fluid mechanics, chemical reaction engineering and process development, two doctorates, around eighty scientific papers, dozens of reports, a co-authored book, and supervision of master's and doctoral researchers, closing with a sentence about belief that industry and society will recognise the value of the technologies. Do not add social links, a full team grid or an organisational chart.

## Publications

A white section headed "Media and our publications" contains one paragraph explaining that technical journals and media have featured the reactor and expansion technologies in numerous publications and television programmes, and inviting visitors to stay updated with relevant publications, products and services. Two quiet text links labelled "Learn more" sit beneath it. There is no publication database, filter, PDF list or press-logo wall in this section.

## Our news

A paper-grey band headed "Our News" lists three dated items as rows or simple cards, newest first, each with a date in slate, a headline in ink and one summary sentence:

- 5 November 2023 — "New expansion engine for the Harbour Drive project" — a hydraulics partner has completed production of the engine developed for the project.
- 24 September 2023 — "New publication in an energy journal" — a paper on expansion engines as multistage vapour-driven compressors.
- 13 September 2023 — "New expansion engine for the Low-Heat Grid project" — a machine-building partner has completed the engine components.

Items are not linked to article pages in this build, and there is no archive button, category filter or newsletter signup.

## Contact and footer

The closing section is headed "Contact Us" with the subheading "Let's get in touch" and a short paragraph inviting contact about products and solutions, energy efficiency and sustainable development. Contact details are presented as plain text lines: the fictional company name "Calorvia B.V.", "Located on a university campus", "Innovation Drive 3, 7500 AA, Example City, The Netherlands" and the address hello@calorvia.example. A single professional-network text link labelled "Connect on a professional network" may appear; it is an inert placeholder. There is no contact form, map embed, phone number or opening-hours block.

The footer repeats a compact navigation column — "Why Calorvia", "Products and solutions", "Projects", "Applications", "About us", "Publications", "News" — above a bottom row with "Calorvia B.V. © 2023. All rights reserved.", text links "Privacy Policy" and "Imprint", and a small credit line "Designed by Studio Example, 2023". The footer background is white or the palest grey with a hairline top border, and its text is small and slate.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Only measured timings are listed with numbers. Anything not observed is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Section or headline enters view | Word and line spans in headings and body blocks | Rise from a small downward offset into place | 500 ms | ease-out | Rendered capture, both viewports |
| Section or headline enters view | Same word and line spans | Fade from transparent to opaque, paired with the rise | 250 ms | ease-in | Rendered capture, both viewports |
| Section heading enters view | Small blue round marker beside headings | Height grows to its full marker size | 150 ms desktop; 250 ms mobile | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Section heading enters view | Blue round marker | Opacity fades in | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop |
| Decorative blob group enters view | Pale abstract blob container | Transform settles from a slightly scaled, offset state | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop |
| Content block enters view | Block wrapper | Opacity fades in | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop |
| Mobile menu state change | Two hamburger bars | Bars translate vertically toward or away from centre | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile |
| Continuous loop | Partner logo marquee track | Steady horizontal translation across one full track width, duplicated track for a seamless loop | 10000 ms per loop, infinite | linear | Measured stylesheet keyframes |
| Hover and state changes generally | Links, cards and controls using the generic transition utility | Colour, background, border, opacity, shadow, transform and filter transitions | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Navigation anchor selected | Whole page scroll position | Smooth eased scroll to the target section | 3000 ms | not recorded | Script literal |
| Scrolling through long sections | Pinned section behaviour observed in script | Sections may pin briefly while the next section arrives, scrubbed to scroll position | not recorded | not recorded | Script literal, scrubbed |
| Hover on cards and links | Card lift, link colour | Subtle state change only | not recorded beyond the generic 150 ms transition above | not recorded | Not separately observed |

Notes for the builder: the paired rise-and-fade is the signature entrance and should be applied consistently to headings and short paragraphs as they enter the viewport, once only. The blue marker growth is a small accent, not a progress bar. The marquee is the only infinite animation on the page. There is no loader, spinner, page-transition curtain, parallax hero video or cursor follower. Under reduced-motion preferences, disable the marquee loop, the rise-and-fade entrances and the smooth anchor scroll, and show all content in its final state immediately.

## Responsive

Desktop evidence is a 1440 by 900 viewport; mobile evidence is a 390 by 844 viewport, and both rendered successfully, so the responsive description below is based on observed behaviour at those two sizes. Intermediate tablet widths were not separately verified; interpolate the stacking rules sensibly and do not claim a specific tablet layout.

On desktop the header shows the full navigation row, the introduction and technology blocks use two columns, the five "why" arguments form an uneven grid, applications use a two-column editorial arrangement, and project and news rows spread name and date across the content width. On mobile the header collapses to wordmark plus hamburger, every multi-column block stacks into one column in reading order, technology images sit above their text, project rows place the date under the project name, and the footer navigation becomes a single stacked list. Headline type scales down but stays left-aligned and multi-line. The partner marquee keeps looping at mobile width with smaller placeholder boxes. Touch targets for navigation and text links must remain comfortably tappable, and no horizontal scrolling may occur at either size; decorative blobs are clipped by their sections.

## What does not exist

There is no pricing, no product catalogue with prices, no cart or checkout, no login or account area, no search, no blog index beyond the three news rows, no contact form, no map, no chat widget, no newsletter capture, no testimonial or review section, no statistics counter strip, no video player, no downloadable datasheet, no language switcher, no dark mode toggle and no cookie or consent banner to replicate. Partner logos, photographs, diagrams and the founder portrait are placeholders only. Efficiency figures, customer names and certification badges must not be invented to fill space.

## Build

Build a single static page with semantic sections in the order specified: header, hero, introduction, why, products and solutions, projects, applications, about and founder, publications, news, contact, footer. Use one stylesheet built from the palette and type character in section 1, and a small script for three behaviours only: entrance reveals as sections enter view, the mobile menu toggle, and smooth anchor scrolling. The marquee is a stylesheet loop with a duplicated track. Placeholder boxes carry visible labels and accessible names describing the intended artwork. All interactive elements are real links or buttons with visible focus states in signal blue. Images that are placeholders must not be given empty alternative text that hides their placeholder status from assistive technology.

Keep the fictional copy intact, including dates and project names as written here. Do not add analytics, tracking pixels, external fonts, external scripts or third-party embeds. The page must work with scripts disabled: navigation anchors still jump to sections, the mobile menu content remains reachable, and all copy is visible without any entrance animation having run.

## Verify

Check the finished page against this list before calling it done. Header shows wordmark, strapline and the eight navigation items, collapsing to a hamburger on mobile. Hero headline, supporting sentence and labelled photographic placeholder are present with no signup form. Introduction, five why arguments, two technology blocks, partner marquee, five current and five completed project rows, seven application blocks plus the reactor application list, about and founder block, publications, three news items, contact details with hello@calorvia.example, and the footer with its repeated navigation all appear in order. Only the seven palette values from section 1 are used. Entrance rise is 500 ms ease-out with a paired 250 ms ease-in fade, blue markers grow in 150 ms on desktop and 250 ms on mobile, hamburger bars move in 300 ms, the marquee loops in 10000 ms linear, generic transitions are 150 ms, and anchor scrolling takes 3000 ms unless reduced motion is preferred. No cookie banner, pop-up, pricing, form, map or invented statistic appears anywhere. At 390 pixels wide there is no horizontal scroll and every section stacks in reading order; at 1440 pixels wide the two-column blocks and uneven why-grid are intact.
