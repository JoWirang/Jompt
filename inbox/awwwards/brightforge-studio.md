---
title: Brightforge Studio
sourceUrl: https://lamossa.framer.website/
siteType: Agency & Studio
author: tole
tags: agency, saas-design, pricing, portfolio-grid, pill-nav
---

# Brightforge Studio

## Role

You are a front-end developer building a one-page site for Brightforge Studio, a fictional product and web design agency for software companies. Build one long, light, centred marketing homepage: a floating white pill navigation bar, a centred hero with a large project panel below it, a bento-style impact statistics grid, an awards list, a client logo row, services, a four-step process, a six-project grid, three pricing cards inside a wide pale-grey rounded panel, testimonial statistics, a collapsed FAQ accordion, a contact form, three blog cards, and a dark footer. Add nothing beyond this specification: no separate pages, no case-study detail views, no team grid, and no checkout.

## Goal

One self-contained page that feels bright, calm, and conversion-focused: pale grey and white grounds, near-black bold sans-serif headlines, muted grey secondary text, black pill buttons, and one small red square as the recurring accent. Every photograph is a labelled grey placeholder panel, because no real imagery is embedded. Motion is measured and generous: the hero enters as a staggered 1530 ms sequence, sections reveal on scroll over 1000 ms, and headline words animate individually over 2850 ms, while the logo row rests static with no marquee. Where a duration is marked not recorded, the element rests in its final readable state and no timing is invented. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, client names, project titles, people, places, prices, statistics, and copy written in this prompt.
- Keep hex colours to the six measured values in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. White, pale grey, and black grounds are described in words and may be rendered with plain named colours only.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and fully opaque at once, with no fade, rise, marquee, or count-up.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@brightforge-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: dashboard redesign screenshot on a pale backdrop".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Dark slate #1f2937: headline text, the dark footer ground, and the darkest button surfaces.
- Slate #374151: body text on light grounds and secondary headings.
- Muted slate #4b5563: secondary text, captions, meta lines, and quiet labels.
- Deep red #b91c1c: the small red square accent beside the hero badge and section markers.
- Brick red #c53c33: a sparing secondary accent for small tags and markers.
- Dark brick #842a23: the deepest accent, used only where a red marker sits on a pale ground and needs weight.

Around those measured values, the page ground is pale light grey and white in words, cards are white, the pricing panel is a wide pale-grey rounded field, buttons are black or dark slate with white text, and placeholder panels are plain mid-grey fields with a muted label. Do not introduce green, blue, or purple hex values; any tonal variety in placeholders comes from grey fields at partial opacity and from the label text.

Typography by character only, never by name. Everything is a clean, bold, plain sans-serif for headings and buttons and a plain sans-serif for body text; there is no serif and no display face anywhere. The hero headline is very large, bold, tightly leaded, and centred across two or three lines. Section headings are large and bold, often paired with a quieter second line in muted grey. Eyebrow labels such as the logo-row label are small, uppercase, and letter-spaced. Statistics are large bold numerals with small muted captions. Corners are generously rounded: the navigation is a full pill, buttons are pills, and cards and panels carry large soft radii.

## Header

A floating white pill navigation bar sits near the top of the page with a soft shadow, inset from the page edges. At its left sits the wordmark "Brightforge" beside a small red square. In the centre sit four text items: "Company", "Projects" with a small "New" tag attached, "Blog", and "About us". At the right sits a dark pill button reading "Start a project". The items are plain in-page anchors; no dropdown menus open from them, and no search, language switcher, or social icons stand in the bar.

## Hero

A centred hero on the pale ground. First a small pill badge with a red square and the words "Open for work". Below it the large headline "Premium Product & Web Design for SaaS Teams", then the subtext "We shape conversion-minded websites and product surfaces that attract, engage, and convert." Below that two centred pill buttons, a dark "Start a project" and a light outlined "See projects", then a small reviewer element: a row of avatar placeholder circles, the words "You next?", and "From 1,800+ reviews". Everything is centred on one column with generous air above and below. On load the hero blocks enter one after another in the staggered sequence recorded in the motion table, settling into this final arrangement.

## Hero project panel

Directly below the hero, a large wide project panel: a labelled grey placeholder reading "Placeholder: analytics dashboard redesign, charts and tables on a pale backdrop", with the caption "Redesigning Northbeam" at one side, the metric "+38% engagement, -14% churn" beside it, and a pill button reading "View project". The panel has large rounded corners and spans most of the content width.

## Impact statistics

A bento-style grid headed "Brightforge keeps it simple, and delivers results." Four statistic cells of uneven sizes carry: "420+ Successful projects delivered", "46% Average lift in conversion rate", "$38M+ Seed and Series A funding raised by clients", and "12+ Design awards and mentions". Numerals are large and bold; captions are small and muted. The cells are white cards with soft radii on the pale ground.

## Awards list

Below the statistics, a quiet awards list: plain hairline-divided rows with a year at one side and a short honour line at the other, for example "2025 — Studio of the Year shortlist" and "2024 — Best SaaS Website nominee". Keep the rows typographic only, with no badge images, and let them rest fully visible.

## Logo row

A label in small uppercase letters reads "TRUSTED BY TOP FOUNDERS", above a row of fictional client wordmarks set as plain text in varied weights: "Northbeam", "Quantia", "APEX Labs", "Celestia", and "and 60+ more". The row is centred, muted, and evenly spaced, resting as a static row; no looping marquee was recorded.

## Services

A section headed "From idea to scale." with the quieter second line "We master our craft." and a dark pill button reading "Start a project". Four service rows or cards follow, named only: "Web Design & UX/UI", "No-code Development", "MVP Prototyping", and "Ongoing Design Partner". Each carries a number or small red square marker; no long descriptions are added beyond a single short muted line if space allows.

## Process

A section headed "Proven & effective process." with the second line "That delivers results." Four numbered steps in a row or stacked grid: "01 Discovery & Strategy", "02 Design & Prototyping", "03 Development & Launch", and "04 Optimisation & Scale". A highlighted statistic cell within or beside the steps reads "+310% Monthly revenue". Steps are typographic, divided by hairlines or held in white cards.

## Projects

A section headed "Here's what the momentum looks like." A grid of six project cards, each a labelled grey placeholder panel with the project name below it: "Northbeam Technologies", "Finledger", "Orbital Bank", "Echo Analytics", "Nova Commerce", and "Studio Nine". Placeholder labels describe a product screenshot in words, for example "Placeholder: banking app screens on a pale backdrop". Below the grid, a centred pill button reads "View all projects". No card opens a case-study page in this build.

## Pricing

A section headed "Choose a plan." with the second line "That fits your needs." Three pricing cards stand inside one wide pale-grey rounded panel: "Product design — $ 1,900 one time", "Design partner — $ 6,800 / month", and "Custom — $ 8,500+ starts at". Each card carries its plan name, its price in large bold type, its billing note, and a pill button reading "Get started now". The middle card may be emphasised with a dark surface or a small tag. No feature lists are invented beyond the plan name, price, and button.

## Testimonials

A section headed "We're loved." with the second line "Just success stories." Six statistic cells carry final values: "58% increase in mobile traffic retention", "2.8× increase in qualified leads", "37% reduction in drop-off rate", "2.1× increase in lead conversion", "41% reduced bounce rate", and "3x faster MVP launch". No client names or quotation blocks are added; the numbers themselves are the section.

## FAQ

A section headed "Got a question?" with the second line "We've got answers." Eight collapsed accordion rows, each a question with a small plus marker: "What is included in each design engagement?", "Do we need technical skills to work with you?", "Can one engagement cover several products?", "Are the sites optimised for performance?", "Do you offer support after launch?", "Can you integrate third-party tools?", "Do you offer custom work beyond the plans?", and "Will our site receive updates?" Rows rest collapsed; expanding one reveals a short plain answer written in the same tone, with no invented guarantees.

## Contact

A section headed "Get in touch with the team." One side carries the contact details: hello@brightforge-studio.example, "+1 555 010 4471", "18 Lantern Row, 2nd Floor, Port Meridian", and "Available Monday to Friday, 9 AM - 6 PM". The other side carries a form with fields labelled "First Name", "Last Name", "Email", "Company Name", "Phone", "Country", "How can we help you?", a "Services" checkbox group, and a "Budget" dropdown, ending with a dark pill button reading "Send request". The form is presentational in this build and submits nowhere.

## Blog

A section headed "Fresh insights & ideas, from the team." Three blog cards, each with a labelled grey placeholder panel, a title, an author, a date, and a read time: "Why Motion Design Is the New Differentiator in SaaS" by Mara Ellison, Mar 4, 2026, 7 min; "The Psychology Behind High-Converting Landing Pages" by Jonas Feld, Feb 18, 2026, 9 min; and "Building an MVP That Doesn't Suck: 6 Rules to Follow" by Jonas Feld, Jan 27, 2026, 11 min. Cards are white with soft radii; no article pages open from them.

## Footer

A dark footer on the dark slate ground with light text. A large heading reads "Trusted by 1,100+ founders. Turning ideas into bold brands." Below it three pill buttons: "Book a call", "View plans", and "Join our newsletter". The bottom line carries "© 2026", "Built by Brightforge Studio", "Privacy policy", and "Terms of service", set small and muted, divided from the heading block by a hairline.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 307 started animations and the mobile capture at 390 by 844 recorded 243, on a long scrolling page, with no errors and no infinitely looping animation in either capture; every started animation ran exactly once. This overturns any static reading of the page: the hero enters as a staggered sequence, sections reveal on scroll, and headline words animate individually, while the logo row has no looping marquee. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. Several easings were recorded as long sampled linear curves, the signature of a spring sampled into keyframes; reproduce those as a gentle spring-like ease-out with the measured duration and delay rather than copying a sampled curve literally.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero blocks (badge, headline, subtext, buttons, reviewer element, project panel) | Staggered entrance: blocks fade and settle into place one after another, delays stepping through 0, 600, 800, 900, 1000, 1400, 1600, and 1800 ms | 1530 ms | sampled spring curve, recorded as linear keyframes |
| Load | Hero companion layers | A shorter companion settle runs alongside several hero blocks at the same staggered delays | 1400 ms | sampled spring curve |
| Load | Hero headline block | One headline layer settles over a slightly shorter span after a 400 ms delay | 1060 ms | linear |
| Load | Small hero elements | Two small elements fade in promptly at load | 600 ms | cubic-bezier(0.62, 0, 0.41, 1) |
| Scroll | Section blocks and cards | Blocks fade and rise into place as they enter the viewport; fifty-eight such reveals on desktop, fifty on mobile | 1000 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Scroll | Headline word spans | Individual words of large headings animate in as separate spans after a 600 ms delay; sixty-two spans at each captured size | 2850 ms | sampled spring curve |
| Hover / scroll | Cards and link blocks | Short settle on cards and link containers | 400 ms | cubic-bezier(0.6, 0, 0.4, 1.01) |
| Hover | Links and buttons | Quick opacity or colour response on links | 300 ms | cubic-bezier(0.25, 0.1, 0.35, 1) |
| Hover / scroll | Link cards | Slower settle on a subset of link cards | 700 ms | sampled spring curve |
| Loop | Logo row | No looping animation was recorded at either size; the logo row rests as a static row | not recorded | not recorded |
| Scroll | Statistic numerals | No count-up was isolated in capture; numerals arrive with their section reveal and rest at final values | not recorded | not recorded |
| Click | FAQ accordion | Opening behaviour was not isolated in capture; rows expand plainly or stay collapsed with no invented timing | not recorded | not recorded |
| Click | Contact form submit | No submission behaviour recorded; the form is presentational | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the page is a long scroll at each size, taller on mobile as grids stack. The layout is a centred single column of sections with a maximum content width on wide screens. The floating pill navigation keeps the wordmark at the left and the dark button at the right at every width, with the centre items collapsing or wrapping gracefully on narrow screens rather than overflowing. The hero headline scales down while staying centred, the two hero buttons stack if needed, and the reviewer element stays beneath them. The bento statistics, services, process steps, project grid, pricing cards, testimonial statistics, and blog cards all collapse from multi-column grids to a single column on narrow screens, with the pricing panel keeping its pale rounded field. The contact details stack above the form. Nothing scrolls sideways, and every control remains reachable by keyboard. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No separate pages, case-study detail views, team grid, checkout, or article pages.
- No dropdown menus in the navigation, and no search or language switcher.
- No invented feature lists inside the pricing cards beyond plan name, price, billing note, and button.
- No client names or quotation blocks in the testimonials section beyond the six statistics.
- No form submission behaviour; the contact form is presentational.
- No addresses other than .example addresses, and no real brand, people, or place names.

## Build

One self-contained page with semantic landmarks: a header holding the floating pill navigation, a main column holding the hero, hero project panel, impact statistics, awards list, logo row, services, process, projects, pricing, testimonials, FAQ, contact, and blog sections in that order, and a dark footer. Custom properties for the six measured colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly. The FAQ rows are real buttons with expanded state, the form fields carry real labels, every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because every section is present in its final state.

## Verify

Check the finished page against this prompt: a floating white pill navigation with the "Brightforge" wordmark, "Company", "Projects" with its "New" tag, "Blog", "About us", and the dark "Start a project" button; a centred hero with the "Open for work" badge, the headline, subtext, two buttons, and reviewer element; the large hero project panel with its caption, metric, and button; the bento impact statistics with the four values; the awards list and the "TRUSTED BY TOP FOUNDERS" logo row; services, the four process steps with the revenue statistic, and the six-project grid; three pricing cards inside the wide pale-grey rounded panel with the three prices; the six testimonial statistics; eight collapsed FAQ rows; the contact details and labelled form ending in "Send request"; three blog cards with their titles, authors, dates, and read times; the dark footer with its heading, three buttons, and bottom line; only the six measured hex values anywhere; motion exactly as the motion table records, with nothing invented where it says not recorded; no external media, no real names, and no addresses other than .example; and reduced-motion mode showing everything settled.
