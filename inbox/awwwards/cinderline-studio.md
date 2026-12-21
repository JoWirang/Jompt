---
title: Cinderline Studio
sourceUrl: https://madebyporter.com/
siteType: Studio
author: tole
tags: design-engineering, dark-studio, case-studies, logo-wall, booking
---

# Cinderline Studio

## Role

You are a front-end developer building a one-page homepage for Cinderline Studio, a fictional design-engineering practice that designs and builds websites and apps for founders and service businesses. The page is long and dark: a fixed compact header with a dropdown navigation panel, a full-height hero with proof statistics, an audience introduction, a trusted-by logo wall, nine case-study rows with testimonials, a services accordion, a process section, a tool-stack grid, an FAQ list, three blog cards, a booking-calendar section, and a large footer. Build only this homepage; the studio's article library exists as a separate listing page and is represented here only by the three latest-article cards.

## Goal

One self-contained page that reads as a confident, near-black studio site: white and grey type on charcoal, a single coral-pink accent for calls to action and links, hairline dividers, rounded panels, and dense proof — statistics, client logos, case rows, named tools — rather than decoration. Motion is quiet and measured: logo tiles ease between greyscale and colour, process rows brighten their left border on hover, and navigation links change colour. Everything else rests in its final readable state; where a duration was not recorded, do not invent one.

## Rules

- Use only the fictional studio name, client names, project titles, people, and copy written in this prompt. Invent no real brands.
- Keep the palette to the six measured colours in the palette section; add no further hex values anywhere, including shadows, gradients, and placeholder fills. Photographic colour is described in words on placeholder labels.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled or change state plainly with no invented timing.
- Respect reduced-motion preferences: disable the logo, border, and link transitions and show every section settled at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@cinderline-studio.example.
- Media are labelled placeholder panels, for example "Placeholder: dark studio photograph, two designers reviewing a website on a large monitor". Client logos are named text tiles, never drawn logos.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind, and embed no third-party calendar frame: the booking panel is a static, inert placeholder.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Charcoal #1a1a1a: the page ground and panel fields.
- White #fff: primary text, headings, and hairlines at full strength.
- Coral pink #ff2c5a: primary buttons, links, and accent marks.
- Softer coral #fe446c: secondary accent, hover states, and small highlights.
- Slate grey #6a7282: secondary text, metadata, and quiet labels.
- Dark grey #404040: tile cells, dividers, and raised surfaces on the charcoal ground.

Most of the reference colour system is declared outside hex form, so treat these six as the complete permitted set and mix them at partial opacity for anything subtler — translucent white hairlines, dimmed logo tiles, shaded placeholder fields.

Typography by character only, never by name. Everything is set in a clean geometric sans-serif; there is no serif and no display face. The hero heading is very large and tight; section headings are large but plainly weighted; body copy is a comfortable reading size in white and grey. Small labels — category lines, metadata, footer column headings — are compact, often uppercase with calm tracking. A monospace character appears only for tiny technical labels if needed. Panels and tiles have modest rounded corners; buttons are fully rounded pills.

## Header and dropdown navigation

A fixed compact bar sits across the top: a small emblem-and-wordmark lockup at the left, a menu trigger, and a coral contact pill at the right. Beneath the bar hangs a dropdown navigation panel, hidden until the trigger is used, holding five stacked links — Work, Services, Process, Library, Contact — each full-width in its row. Navigation links change colour on hover at the measured 200 ms timing. The panel's own opening motion was not recorded, so it appears plainly. The header stays fixed while the long page scrolls beneath it.

## Hero

A full-height opening over a dark photographic ground, represented by a labelled placeholder panel. The studio name is the single top heading, set very large. Beneath it, one short positioning paragraph: a design-engineering studio that builds custom websites and apps for founders and service businesses, taking on only two clients at a time. One coral pill call to action invites the visitor to start a project. Along the bottom, a row of four proof statistics separated by hairlines: building since 2009, 90+ client projects shipped, a 5.0 average rating, and a 70% average lift in enquiries after relaunch. No scroll cue, badge, or secondary button competes with this.

## Audience introduction

A short section headed "Who we work with" in two columns: a large statement line on one side and two paragraphs on the other explaining the fit — founders who need a product site that converts, and service firms whose website must carry the whole sales conversation. Keep the copy plain and specific; three small audience chips name the groups: early-stage founders, professional services, and productised agencies.

## Trusted-by logo wall

A section headed "Trusted by" holding thirty client logo tiles in a grid — five or six across on desktop, fewer on narrow screens. Each tile is a slightly lighter neutral cell with a fictional client name set as text: Northbeam Legal, Halloway Finance, Brightpath Clinics, Copperline Logistics, Fernway Architects, Alto Advisory, Meridian Dental, Stonebridge Capital, Willowmere Hotels, Kestrel Security, Harbourlight Media, Pinecrest Schools, Vantage Recruiting, Larkspur Beauty, Ironwood Construction, Bluefin Insurance, Cartwright Estates, Solace Therapy, Nimbus Software, Granite Fitness, Osprey Marine, Velvetine Retail, Ashford Accounting, Beacon Solar, Marlowe Interiors, Tidepool Travel, Quarry Lane Foods, Silverpine Clinics, Foxglove Events, and Amberfield Law. Tiles rest greyscale and muted; on hover a tile comes to full colour and full strength at the measured 300 ms timing.

## Case studies

A section headed "Work" with nine project rows. Each row carries a category line, a project name as heading, a two-sentence summary, a metadata line of company, year, place, and deliverable, a placeholder image panel, and a "View case" link. Rows alternate text and imagery sides, separated by hairlines. Three rows carry a testimonial block beneath the summary, with a short quote and an invented name and role. The nine fictional cases, in order:

1. Website redesign for Northbeam Legal, 2025, London, marketing site — a conveyancing firm whose enquiry form was rebuilt around three clear service paths.
2. Booking app for Brightpath Clinics, 2025, Manchester, web app — appointment booking with reminders, cutting phone bookings sharply. Testimonial from its operations lead.
3. E-commerce rebuild for Velvetine Retail, 2024, Bristol, online store — a fashion retailer's storefront rebuilt for speed and clearer sizing guidance.
4. Product site for Nimbus Software, 2026, remote, SaaS marketing site — a dashboard product explained with interactive-feeling feature panels.
5. Brand and site for Fernway Architects, 2024, Bath, portfolio site — large project imagery and a restrained enquiry path. Testimonial from a founding partner.
6. Client portal for Halloway Finance, 2023, Edinburgh, web app — document sharing and meeting booking for advisory clients.
7. Campaign pages for Beacon Solar, 2025, Leeds, landing pages — quote-estimate pages for rooftop solar installers.
8. Membership site for Granite Fitness, 2024, Glasgow, website and booking — class timetables and membership signup in one flow. Testimonial from the owner.
9. AI assistant setup for Alto Advisory, 2026, London, automation — an enquiry-triage assistant wired into the firm's existing tools.

## Services accordion

A section headed "Services" with three numbered rows, the first expanded and the other two closed, each row a large heading with a plus/minus marker. The services are: 01 Design engineering — websites and apps designed and built by the same small team; 02 Conversion rebuilds — existing sites reworked around one measurable enquiry goal; 03 AI agent setup — assistants for enquiry handling, booking, and internal busywork. The expanded row shows a paragraph and a short list of deliverables. Rows expand on click; the expansion timing was not recorded, so panels open plainly with no invented duration, and the first row renders open by default.

## Process

A section headed "How it works" listing the working process as stacked rows, each with a left border, a step number, a heading, and a short paragraph: discovery call, fixed-scope proposal, design in the browser, build and content load, launch and measure. On desktop, hovering a row brightens its left border from faint white to a stronger white at the measured 150 ms timing. This border change is a hover effect only; rows do not move or expand.

## Tool stack

A section headed "Stack" with a grid of twenty-five named tool tiles — invented or generic tool names only, such as Framewire, Codebase, Pixelforge, Deployline, Formstacker, Calendly-style scheduling described in words as "scheduling", analytics, payments, email, hosting, and similar categories. Each tile holds a small placeholder glyph box and the tool name. Keep the grid even and quiet; tiles have no hover motion recorded.

## FAQ

A section headed "Questions" with a list of six questions, each row expandable on click with the answer present in the page: how many clients are taken at once (two), typical timeline, fixed pricing, who writes the copy, what happens after launch, and whether existing sites can be taken over. Expansion timing was not recorded; answers open plainly. Render the first answer visible or all closed, but keep every answer readable without scripting tricks.

## From the blog

A section headed "From the blog" with three article cards — placeholder image panel, date, title, one-line summary — and a "View all posts" link. Fictional articles: "What a homepage has to prove in eight seconds", "Booking flows that respect people's time", and "The two-client rule, one year on". Dates sit in the recent past. The full library listing is a separate page and is not built here.

## Booking

A closing section headed "Let's talk" with a short invitation paragraph and a large rounded panel where a booking calendar would load. The panel is static and inert: a centred label reading "Loading calendar" over a faint placeholder grid of day cells, with no embedded frame, no form, and no working date picker. Beside or beneath it, the contact address hello@cinderline-studio.example appears as a plain link for anyone who prefers email.

## Footer

A large pure-dark footer. At the top, the studio name set very large. Below, three link columns — Services, Resources, Connect — with quiet grey links that brighten on hover, plus a short studio blurb and the contact address. A bottom hairline row carries a copyright line for the fictional studio and two small legal links. No newsletter field, no social icon row beyond text links in the Connect column.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Logo tile greyscale-to-colour / visibility transition | Hover (desktop) and scroll into view | Thirty trusted-by logo images | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture: thirty started transitions at both captured sizes |
| 2 | Process row left-border brightening | Hover | Process list rows | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture on desktop; not observed on mobile |
| 3 | Navigation link colour change | Hover | Five dropdown navigation links | 200ms | not recorded | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet value; did not fire in rendered capture |
| 4 | Section and card fade/rise reveal | Scroll into view | Page sections and cards | not recorded | not recorded | not recorded | Observed impression only; no rendered opacity or transform change sampled |
| 5 | Accordion panel expansion | Click | Services and FAQ rows | not recorded | not recorded | not recorded | Behaviour observed; no timing measured |
| 6 | Booking calendar loading state | Page load / scroll to booking | Calendar host panel | not recorded | not recorded | not recorded | Embed loads at runtime on the reference; static panel here |
| 7 | Dropdown panel opening | Click on menu trigger | Header navigation panel | not recorded | not recorded | not recorded | Panel exists hidden beneath the header; opening timing unmeasured |

No looping, spinning, or pulsing animation runs anywhere on the page, and no element was sampled changing opacity or transform during capture: the page's motion is exactly the three measured transitions above.

## Responsive

Captured at 1440×900 desktop and 390×844 mobile, and only those two sizes are claimed. At desktop width the page is a very long scroll (roughly seventeen viewport heights) with multi-column grids for logos, stack, and footer, alternating case rows, and the process border hover active. At mobile width the same content stacks into a single column over roughly twenty-four viewport heights: hero statistics wrap, logo and stack grids narrow to two or three columns, case rows put imagery above text, and footer columns stack. The logo transition fires at both sizes; the process border hover was observed on desktop only. Intermediate widths were not captured and are not claimed beyond sensible stacking between the two captured layouts.

## What does not exist

No consent or cookie banner of any kind. No embedded calendar frame, form, input field, video, canvas, or audio. No newsletter signup, chat widget, award badge, or popup. No team page, pricing table, or separate article pages — the blog library is a different page and only its three latest cards appear here. No real client logos, photographs, or brand marks; every visual is a labelled placeholder or a named text tile. No looping or ambient animation.

## Build

Build one self-contained static page with the sections in the order given: fixed header with dropdown panel, hero with four statistics, audience introduction, thirty-tile logo wall, nine case rows with three testimonials, three-row services accordion with the first row open, process rows, twenty-five-tile stack grid, six-question FAQ, three blog cards, static booking panel, and large footer. Declare exactly the three measured transitions — logo tiles 300 ms, process borders 150 ms, navigation links 200 ms, all with cubic-bezier(0.4, 0, 0.2, 1) — and no other animation or transition declarations. Use only the six measured hex colours, a generic geometric sans-serif stack, placeholder media panels with descriptive labels, and .example or in-page links throughout.

## Verify

Check that the header stays fixed and the dropdown opens with five links; that the hero shows one heading, one call to action, and four statistics; that the logo wall holds exactly thirty named tiles easing to colour on hover over 300 ms; that nine case rows appear with three testimonials; that the services accordion renders its first row open; that process row borders brighten on desktop hover over 150 ms; that the stack grid holds twenty-five tiles; that the booking panel is static with its loading label and no frame or form; that no hex value appears beyond the six measured colours; that no real brand name appears anywhere; and that at 390 px wide everything stacks into one readable column with no horizontal scroll.
