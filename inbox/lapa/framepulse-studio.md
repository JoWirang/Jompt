---
title: Framepulse — Video Automation Studio
sourceUrl: https://algo.tv/
siteType: Agency & Studio
author: tole
tags: video automation, data visualisation, motion toolkit, studio portfolio, generative campaigns
---

# Framepulse — Video Automation Studio

## Role

You are a front-end developer and motion designer building a single, very long scrolling homepage for a fictional data-visualisation studio that specialises in automated video. Work from this specification alone. Every brand, client, project, person, place, price, and line of copy named here is fictional and must be used as written; do not substitute real companies, real publications, real software products, or real contact details anywhere in the build.

## Goal

Recreate the feeling of a confident, editorial studio homepage that sells one idea — data turned into video at scale — through sheer accumulation: a numbered top navigation, a huge plain-spoken hero statement, a dense wall of project tiles with looping placeholder motion, a numbered manifesto of three offers, a rolling client-name sentence, a giant animated counter of videos produced, a categorised project index, an eight-step process split into a creative phase and a technical phase, a wall of capability keywords, a newsletter block, and a footer with contact details and a book-a-call action. The page should feel like a portfolio, a sales argument, and a machine demonstration at the same time. Motion is central: text arrives in staggered character and line reveals, tiles fade and settle as they enter, digits roll, and long linear loops keep hero media breathing. Nothing should feel like a generic SaaS landing page; it is a studio showing off volume.

## Rules

- Use only the fictional names, projects, clients, and copy in this specification. Invented contact details must use the `.example` domain, for example `hello@framepulse.example`.
- Media is represented by labelled placeholder boxes only. Each placeholder states what would play there, such as "Placeholder video: animated bar chart racing across a dark panel, 16:9". Never hotlink, embed, or imitate real client footage, logos, or artwork.
- Use at most the seven measured colours listed in §1. Do not introduce additional accent hues, gradients with new colours, or stock illustration palettes.
- Type is described by character, not by proprietary family name. Use a clean geometric-humanist sans for display and body, with a neutral grotesque sans for small labels if needed; do not load or name commercial typefaces.
- Motion timings come only from §8A. Where a timing is marked "not recorded", choose a tasteful equivalent without claiming it was measured, and keep it subtle.
- No cookie banner, consent dialog, age gate, newsletter pop-up, chat widget, or preloader may appear at any point.
- The page must remain fully readable with JavaScript disabled or with reduced-motion preferences enabled: all copy visible, counters showing their final value, placeholders labelled.
- Keep the layout single-column in reading order even where tiles form a grid; heading order must make sense to a screen reader.
- Do not add pricing tables, testimonials, team portraits, blog cards, or a contact form; none of those exist on this page.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Paper white `#FFFFFF` — the dominant page background and reversed text on dark or coloured panels.
- Ink black `#000000` — primary text, the dark counter and footer-adjacent panels, and hairline rules.
- Signal teal `#33AE9C` — the studio accent: highlighted words, category markers, hover states, and selected project tags. This is by far the most-used accent.
- Vermilion `#E74627` — sparing hot accent for one or two project tiles, small markers, and the occasional underlined keyword.
- Marigold `#F3B53F` — sparing warm accent for tile backgrounds and small glyphs.
- Violet `#7964E2` — sparing cool accent for tile backgrounds and category symbols.
- Electric blue `#0099FF` — sparing accent for links-in-text moments and a small number of tile details.

Neutrals between white and black (soft greys for secondary text and hairlines) are described in words only: use a mid grey for secondary labels and a pale grey for dividers, derived by mixing black into white, rather than adding new hues. Tile artwork placeholders may use flat fields of the accents above, black, or white, with simple chart-like bars, circles, and lines drawn in a contrasting measured colour. No photographic gradients.

Type character: a friendly geometric-humanist sans with a large x-height, open apertures, and slightly rounded terminals carries everything from the hero statement to project titles. A light weight is used for the largest statements so the page feels airy despite its size; regular and medium weights carry body copy and labels. Small navigation and index labels may use a tighter neutral grotesque character. Measured sizes on the homepage cluster strongly: body and tile-title text around 27–30px on desktop, section statements around 45–60px, and the largest hero and counter figures around 80–85px, with small labels near 17–20px. Line-height is tight for display (roughly 1.0–1.15) and comfortable for paragraphs. Letter-spacing is near zero for display, slightly open for small uppercase-style labels. Numerals in the counter and index should be tabular so rolling digits do not shift layout. Corners: most tiles and panels are square or nearly square (0px radius is the most common measured value), while pills, chips, and a few feature shapes use fully rounded ends (100px and above) and one family of arch-topped shapes uses a very large top radius with a smaller bottom radius. Keep that contrast: sharp editorial rectangles against occasional pill and arch shapes.

## Header and numbered navigation

A slim fixed or sticky header sits at the top on white. At the left is the fictional wordmark "Framepulse" set in the display sans, medium weight, black, with a small teal dot or asterisk-like glyph. Across the right, navigation items are numbered in pairs: "00 Home", "01 Tech", "02 Toolkit", "03 API", "04 Demos", then a separated ". Contact" item and a pill-shaped "hire us" action in black with white text (or teal on hover). Numbers are smaller, raised or muted grey, sitting just before each word. The current item, "00 Home", is visually marked, for example with the teal accent or an underline. On narrower widths the middle items collapse away first, leaving the wordmark, a contact action, and a compact menu affordance; the exact collapsed behaviour beyond that is not recorded, so keep it simple and accessible. Header height is modest, roughly 90px on desktop, with generous side padding aligned to the page grid. Hovering a nav item shifts its colour toward teal; the transition timing for that colour shift is not recorded.

## Hero statement

Directly under the header, the hero is typographic, not photographic. A very large light-weight statement spans most of the viewport width in black on white, reading, in fictional copy: "Framepulse is a data-visualisation studio specialising in video automation. We build creative tools that turn data into videos, at scale." Key phrases — "data-visualisation", "video automation", "at scale" — may carry the teal accent or a hand-drawn-feeling underline in vermilion. The statement wraps over three to five lines at desktop size (80–85px class) and is left-aligned with a ragged right edge. Beneath or beside it sits a wide placeholder video panel, 16:9 or wider, labelled "Placeholder video: showreel montage of charts, maps, and scoreboards animating in sequence", using flat black, teal, and white chart shapes. Small caption text under the panel reads "Showreel — selected automated campaigns, 2023–2026" in muted grey. The hero text arrives with the staggered span reveal described in §8A; the panel fades and settles with the long container reveal. No call-to-action button competes with the statement; the header's "hire us" pill is the only conversion action above the fold.

## First project wall

Immediately after the hero, a dense grid of project tiles begins and continues, with interruptions, for much of the page. Tiles are mostly landscape rectangles with square corners, tight gutters, and a title line beneath or overlaid at the bottom: a fictional client name, an em dash, and a short descriptor, for example "Northwind Society — Dataviz Language", "Harbour Transit — Generative Tool", "Ondine Finance — Motion System and Tool", "Typebrook — A new demo running on our toolkit", "Aurel Markets — Data-viz Generator", "Chora and Wren — Installation", and "Elastic Meadow Co — Keynote Video". Some titles carry a small superscript-style "AI" marker. Each tile contains a labelled placeholder: "Placeholder video: looping chart animation for Northwind Society" and so on, drawn as flat colour fields with simple bars, lines, dots, or map-like shapes in the measured palette. Tile sizes vary: most span one column, a few span two, and occasional portrait tiles break the rhythm. Titles are set around 27–30px, black on white below the media or white on the media where the field is dark. Hovering a tile may lift its title colour to teal and slightly scale the placeholder artwork; the exact hover timing is not recorded beyond the general transitions in §8A. Tiles enter with fade-and-settle reveals as they scroll into view. There is no filter bar above this first wall; filtering language appears later in the index section.

## Manifesto of three offers

After the first run of tiles, a large statement block interrupts the grid. It opens "We create" and then lists three numbered offers inline, using circled numerals ① ② ③ as part of the sentence flow: "① motion toolkits, generative systems and other tailor-made tools that empower teams to create videos effortlessly ② wrapped campaigns with a unique film for every one of your users ③ fully autonomous video campaigns that track the evolution of a constantly evolving phenomenon (like sports, finance, weather, politics). In short, anything that connects motion + data." The text is set at statement size (45–60px class), light weight, black, with the circled numerals and the words "motion + data" in teal. The block spans most of the page width with generous vertical padding, acting as a manifesto between portfolio walls. Words or lines reveal in stagger on scroll; use the span-reveal timing from §8A.

## Second project wall and client sentence

More tiles follow in the same system: "Techtalia Vale — Motion Identity", "The Morning Ledger — River Data Viz", "Polka Dot Rail — Billboards", "Family Vault — Wallet Wrapped", "Storico — Motion Toolkit", "Revolta Radio — Slide Deck", each with its labelled placeholder video. Then a full-width sentence in spaced, letterspaced display type lists fictional clients: "We have worked for — Northwind, The Morning Ledger, Globex, Apricot, Pinboard, Elastic Meadow Co, Aurel, Ondine, Polka Dot Rail, Johnsfield University, Medics Without Maps (fictional), Cocoa Lane Foods, Serie Alta, Meadow Music Group, Wolff and Daughters, Bakken and Baeck Studio, Will, Northwind Society." Render every name as plain text in the sentence, never as logos. The sentence may scroll or reveal word by word; a slow horizontal drift is acceptable using the long linear loop timing in §8A, but it must pause or stop under reduced-motion settings and must never hide text from assistive technology. Further tiles continue below: "Ledger Podcasts — Audiograms", "Zephyr Health — In-App Animations", "The AI-powered Newsroom", "A Tram for Bellona — Communication Campaign", "with Wolff and Daughters — Motion Toolkit", "Ledger — Coal Countdown", "Trendline Polls — Electoral Tools".

## The rolling counter

A dark or white full-width band holds an enormous rolling-digit counter. Digits sit in individual columns, each column showing a vertical strip of numerals 0–9 that rolls to its final digit, forming a large fictional total such as 504,884,354. Beneath or beside it, a caption reads "number of videos created with Framepulse in the last 12 months". The digits are set at counter size (80–85px class or larger, tabular, light-to-regular weight), black on white or white on black depending on the band; keep contrast absolute. Columns roll with staggered delays so the total settles digit by digit rather than all at once; the measured stagger pattern for span reveals (300ms steps of roughly 180ms) is the model, and the counter's own exact duration is not recorded, so keep the whole settle under a few seconds and show the final value immediately for reduced-motion users. Small supporting tiles flank or follow the counter: "Waveform and Transcript Tool for Podcasters", "Ledger — Charting Futures", "Volta Digital Billboards — Air Quality", each a labelled placeholder.

## "What can you do" prompt and further tiles

A playful section asks, at statement size, "What can you do with Framepulse?" followed by a smaller line such as "another one, all ideas" suggesting a shuffle or random-project interaction. If implemented, a button labelled "another one" swaps the featured placeholder tile below for another fictional project from the index; the swap timing is not recorded. Surrounding tiles continue the wall: "Johnsfield — Daily Fever Tracker", "Slipstream Audio — Music Reels", "Olympiad Desk — Medal Tracker", and an "All Projects" tile that acts as a doorway to the index. Keep the tone light but the layout in the same strict grid.

## Categorised project index

The index organises the portfolio into four fictional categories, each headed by a symbol glyph and a label: "✺ Fintech + Digital", "◎ Editorial + Corporate", "✦ Sustainability + Social Good", and "☉ Entertainment". Under each heading, project names list in columns or stacked rows at 27–30px, for example under Fintech + Digital: "Nextatlas Maps, Property Plain, Family Vault Wrapped, Zephyr Health In-App Animations, The Newsroom, Ledger Futures, Aurel Data-viz Generator, Ondine Finance"; under Editorial + Corporate: "Ledger Podcasts, Fever Tracker for Johnsfield, Ledger Futures, Harbour Transit, Northwind Society, Wolff and Daughters Toolkit, Storico Motion Toolkit"; under Sustainability + Social Good: "The Morning Ledger, Volta Billboards, Medics Without Maps, Fever Tracker, Coal Countdown, Revolta Radio"; under Entertainment: "Chora and Wren, Techtalia Vale, Tool for Podcasters, Olympiad Desk, Slipstream Audio, Serie Alta, Meadow Music (soon)". An "All Projects" heading tops the index. Rows are text only, separated by hairlines or generous leading, with hover colour shifting to teal. This index is the page's sitemap-in-miniature; keep every name fictional and consistent with tiles above.

## Process: creative phase

A process section opens with a spaced display sentence: "Every project starts with our creative and tech teams building a tailor-made video template and a dedicated project dashboard on our platform. After setup, clients use the dashboard to control the robot and create videos in the blink of an eye. Framepulse runs motion-design software in the cloud." Then a "Creative Phase" heading introduces four numbered steps, each with a number, a title at 30px class, and two or three lines of body text: "01 Brief and Data Analysis — What's the project about and what data will we use in input? What will trigger the creation of videos? Where will the videos be published in output?" "02 Data Storyboard and Dashboard Mockup — We streamline every scene of the video with sketches, highlighting the variable data in each scene. Then, we design a mockup of the interface you'll use to launch videos." "03 Design — We define the style of the video through moodboards and style-frames. Then, we design the video, taking data-visualisation and data variability into consideration." "04 Animation and Video Pilot — We complete the creative phase by adding animation, music and sound. We then create, still completely manually, two or three versions of the video customised with real-life data. We call these Video Pilots." Steps stack vertically with hairline dividers or sit in a two-column arrangement on wide screens; numbers are teal or muted grey. A small labelled placeholder beside each step may show a sketch, storyboard, style-frame, or pilot frame.

## Process: technical phase

A "Technical Phase" heading continues the numbering: "05 Dashboard Dev and Data Integration — We kick off the technical phase by creating and giving you access to the dashboard, integrating all the data in input and developing the video delivery in output." "06 Video Automation — It's time to code the video pilot and transform it into a template that speaks with the data and can be easily customised by our platform." "07 Cloud Setup and Testing — We set up the dashboard and template in our cloud infrastructure and start rendering videos. Both our team and the client test the solution to find and solve bugs." "08 Go Live — Your automated video campaign is live! Your team can now create videos every day. During the whole live period, we're reachable to make sure the campaign runs smoothly." A closing line, "Let's try them", acts as a soft call to action linking to the contact footer. Keep the same step styling as the creative phase so the eight steps read as one continuous method.

## Capability keyword wall

A dense wall of capability phrases follows, set at statement or large label size, separated by spaces, dots, or line breaks, mixing filled and outlined text if desired: "Automated Videos, Data-driven Videos, Editorial Projects, Motion Design, Web Experiences, AI-Driven Videos, Data Visualization, Generative Branding, Motion Toolkits, Year-in-Reviews, Creative Development, Infographics, Marketing Automation, Personalised Videos". A small filled circle glyph "●" punctuates the list. Words may highlight in teal, vermilion, marigold, or violet on hover or in a slow sequence; any sequencing timing beyond §8A is not recorded. The wall should feel like a poster, filling the width edge to edge with tight leading.

## Newsletter block

A simple block invites subscription: "Sign up for our newsletter to get updates on projects, technologies, data-viz and automation." Below it, an email input with placeholder "you@studio.example" and a pill-shaped submit button labelled "Sign up". The form is decorative in this replica: submitting shows an inline confirmation such as "Thanks — you're on the list." without sending anything anywhere. Keep the block on white with a hairline top border, left-aligned, at body-to-statement scale. No pop-up, modal, or exit-intent behaviour.

## Footer

The footer restates the studio in one line — "Framepulse is a data-viz studio, specialising in video automation." — followed by fictional contact details: `hello@framepulse.example` and a fictional phone number such as +39 011 000 0000 presented as plain text. Social links are text abbreviations in a row: "Insta, X, Be, Linkedin" plus "Newsletter" and "Ideas" links, all pointing to `.example` destinations. A line reads "Check out our sister studio, framepulse-sister.example" as a fictional sibling reference. Legal links "Privacy Policy | Terms" sit at the very bottom, alongside "login" and a pill-shaped "book a call" action. The footer may close by repeating "00 Home" with decorative asterisk glyphs "✺ ✺" as a sign-off. Background is white or black with reversed text; keep it typographic, with no logo wall, map, or address block beyond the contact line. Every link must be fictional and use the `.example` domain where a domain is shown.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured homepage CSS, then script literals, then impression. Unobserved items are marked "not recorded" and must not be presented as measured. Consent, spinner, and preloader artifacts: none were observed in the genuine counts below; a single 0ms artifact event per viewport was excluded. The long 10000ms linear container loop is retained as genuine ambient motion.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / scroll into view | Headline and statement text spans | Staggered span reveal (fade/translate per span) | 2000ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture, both viewports, the dominant transition |
| Page load / scroll into view | Word/character spans in display lines | Short staggered reveal, delays stepping by about 180ms (0, 180, 360 … up to about 2340ms) | 300ms each | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered capture, both viewports |
| Page load | Hero and feature containers | Long sampled keyframe reveal, some delayed | 1670ms, delay 0 or 700ms | linear at effect level, per-keyframe easing sampled | Rendered capture, both viewports |
| Scroll into view | Feature containers | Sampled ease-out reveal | 1550ms, delay 0 or 700ms | sampled linear() ease-out curve | Rendered capture, both viewports |
| Scroll / hover settle | Small containers | Spring-like overshoot settle | 600ms | sampled linear() curve with slight overshoot past 1.0 | Rendered capture, both viewports |
| Ambient | Hero container | Very long linear loop/drift | 10000ms | linear | Rendered capture, both viewports, one instance each |
| Mobile scroll | Mobile containers | Quick fade/settle | 200ms | linear | Rendered capture, mobile only |
| Hover / state change | Opacity-bearing elements | Opacity fade | 350ms | cubic-bezier(0.77, 0, 0.175, 1) | Measured homepage CSS transition |
| Counter roll | Digit columns | Rolling numerals to final total | not recorded | not recorded | Observed in page structure; timing unmeasured |
| Tile hover | Project tiles | Colour/scale emphasis | not recorded | not recorded | Impression only |
| Nav hover | Header links | Colour shift to accent | not recorded | not recorded | Impression only |
| Keyword wall sequence | Capability words | Highlight cycling | not recorded | not recorded | Impression only |

Genuine started animation events in capture: desktop 229, mobile 395 (raw events including cancellations: desktop 429, mobile 761). The desktop page height measured about 22361px and mobile about 25186px, confirming the very long single-scroll structure. Reproduce the character of the motion — slow 2000ms span reveals against quick 300ms staggered words, long 1550–1670ms container settles, a 600ms spring settle, and 350ms opacity fades — rather than animating everything at one speed. Respect reduced-motion preferences by disabling reveals, loops, and the counter roll while keeping final states visible.

## Responsive

Measured homepage breakpoints: up to 499.98px, 500–809.98px, 810–1199.98px, 1200–1399.98px, and 1400px and above. Rendered capture verified desktop at 1440×900 and mobile at 390×844; tablet behaviour is breakpoint-inferred, not directly captured, and should be stated as such if described. On desktop, the project wall uses multiple columns with occasional double-width tiles, the index spreads into columns, and process steps may pair up. On mobile, everything stacks to a single column: hero statement at reduced size (roughly 45–55px class), tiles full-width with titles below, index categories stacked, process steps stacked, keyword wall wrapping tightly, and the counter digits shrinking to fit one line or wrapping by thousands groups. The header sheds middle navigation items on narrow widths, keeping wordmark, contact, and hire action reachable. Side padding tightens from generous desktop margins to about 20px on mobile. No horizontal scrolling at any width; the client sentence and keyword wall wrap rather than overflow.

## What does not exist

No pricing, plans, or rate card. No testimonials, quotes, or client logos — clients appear only as names in a sentence and index. No team page, portraits, or biographies. No blog, news list, or article cards. No contact form beyond the newsletter email field. No search, filter bar with working facets, or pagination — the index is a static categorised list. No map, office address block, or opening hours. No cookie banner, consent dialog, chat widget, pop-up, or preloader. No dark-mode toggle. No real client footage, logos, or artwork; every visual is a labelled placeholder in the measured palette.

## Build

Build a single static page (semantic HTML, CSS, and a small amount of JavaScript for reveals, the counter, the optional "another one" shuffle, and the newsletter confirmation). Structure it as header, main with hero, project walls, manifesto, client sentence, counter, prompt section, index, process, keyword wall, and newsletter sections in the order specified, then footer. Use CSS custom properties for the seven measured colours and the type scale. Implement reveals with an intersection observer adding a visible class; span-splitting for headlines must preserve accessible text via aria-labels or visually hidden full text. Placeholder media are divs with role="img" and descriptive aria-labels matching their visible labels, decorated with simple inline SVG bars, lines, and circles in palette colours. The counter builds digit columns from the final fictional total and rolls them once when first visible. All links use `.example` destinations or in-page anchors. No external fonts, images, videos, analytics, or third-party scripts.

## Verify

Check that: the header shows numbered items 00–04 plus contact and hire action; the hero statement, manifesto with circled numerals, client sentence, counter with caption, four-category index, eight process steps in two phases, keyword wall, newsletter block, and footer with `.example` contact details all appear in order; only the seven measured colours are used; every media area is a labelled placeholder and no real brand, client, publication, software product, or contact detail appears anywhere; motion matches §8A durations and easings where recorded and reduced-motion users see final states immediately; the page works at 1440×900 and 390×844 without horizontal scrolling, with tablet widths following the inferred breakpoints; keyboard focus is visible on every link, button, and input; and no cookie banner, pop-up, preloader, pricing, testimonial, or contact form exists.
