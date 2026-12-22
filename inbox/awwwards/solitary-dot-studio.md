---
title: Solitary Dot Studio
sourceUrl: https://www.thelonelypixel.co.uk
siteType: Portfolio
author: tole
tags: portfolio, freelance, web-design, editorial, marquee
---

# Solitary Dot Studio

## Role

You are a senior front-end designer-developer building a single, very long, editorial portfolio homepage for a fictional one-person web studio. Work as if the page must win a client in the first screen and then keep proving the claim for many screens: selected work, a personal introduction, testimonials, capabilities, audiences, reasons to hire, a five-step process, recent writing, frequently asked questions, and a loud closing call to action above a dense footer. Everything on the page is invented for this build: the studio, the person, the clients, the projects, the testimonials, the prices, the dates, and every line of copy. Use labelled placeholder boxes wherever photography, project screenshots, logos, or video would appear; never hotlink real imagery and never leave an empty grey void without a caption saying what belongs there.

## Goal

Build one self-contained homepage that feels handcrafted rather than templated: oversized display type, a small blinking square motif that acts as the studio's punctuation mark, numbered navigation with counts in brackets, underline links that sweep in on hover, cards and rows that rise and fade as they enter the viewport, horizontally draggable card rails, an accordion of questions, and a closing marquee-style call to action whose rows slide in with a long, soft ease. The page should read as the work of one person who designs, builds, and supports everything herself, and it should make contacting her feel like the obvious next step. A visitor who only sees the hero should understand the offer, the starting price, and the availability; a visitor who scrolls to the end should have seen proof, process, writing, and answers to the obvious objections.

## Rules

- One homepage only. Navigation items may open large in-page panels or scroll to sections; do not build separate sub-pages, a blog index, a checkout, accounts, or a CMS.
- All names, places, projects, testimonials, prices, and copy are fictional. Contact details use `.example` addresses only, for example `hello@solitarydot.example`.
- Media is always a labelled placeholder box with a short caption, an aspect ratio, and a subtle tonal fill or pattern. No external images, no stock photography, no embedded third-party video players.
- Motion timings come only from the Motion Table in section 8A. Where a duration is marked "not recorded", choose a tasteful value yourself and do not present it as measured.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, reveals become instant, the blinking square stops, and draggable rails remain usable by ordinary scrolling.
- Keyboard access matters: navigation panels, the accordion, and the draggable rails must be operable and visibly focusable without a pointer.
- No pop-ups on load, no newsletter modal, no chat widget, no banner of any kind pinned over the content.
- Keep the page fast and semantic: one `h1`, section headings in order, lists for repeated items, buttons for controls, links for navigation.

# Replica Specification

## §1 Palette and type

The palette is a deep plum-black ink on an off-white paper ground, with a raspberry accent and a mint-teal secondary accent used sparingly for highlights, the blinking square, and hover states. Measured colours, and the only colours to use as hex values, are: deep plum `#280a31` for the darkest grounds and display ink; raspberry `#df4962` for primary accents, prices, and active states; mint teal `#2bcea7` for the square motif, availability dot, and underline sweeps; near-black `#1c1c1f` for body text on light grounds; paper `#fafafa` for the page background; muted grey `#6b7280` for secondary text, dates, and captions; and hairline grey `#e5e7eb` for rules, card borders, and dividers. Dark sections invert to plum or near-black grounds with paper text, keeping raspberry and teal as the only saturated notes. Do not introduce additional saturated hues for project placeholders; differentiate them with tonal steps of plum, grey, raspberry, and teal, plus pattern density.

Type is a three-voice system described by character, not by name. Display headings use a heavy, tight, geometric-humanist sans with very tight letter-spacing and a line-height close to 1.0–1.2, set at fluid sizes that reach roughly seven rem for the hero and four to five rem for section headings on wide screens. Body copy uses a friendly, open humanist sans at a comfortable reading size with a line-height around 1.6, never smaller than about fourteen units for real text. A third voice, an elegant high-contrast serif italic, appears only for accents: a word inside a heading, a testimonial pull-quote, or the closing call to action, so the contrast feels deliberate. Small labels, counts, dates, and eyebrow text use the body sans at eleven to fourteen units, often uppercase or bracketed, with generous tracking. Numbers in the process and question lists are large display figures, not small print.

Layout constants: a maximum content width around 1400px, generous side margins that shrink on small screens, section padding that is large on desktop (well over 100px vertically) and roughly halved on mobile, hairline rules between list rows, modest corner radii on cards (around 12px) and fully rounded pill shapes for badges and primary buttons. Buttons are pills with a label and a small arrow glyph; text links carry an animated underline rather than a permanent one.

## Header and navigation

A slim fixed header sits above everything: the studio wordmark on the left (the name set in the display sans with the small square motif after it), a centred or right-aligned row of navigation items, a sound-style toggle labelled "Sound" as a playful extra, a light/dark mode switch, an enquiries email link, a prominent pill "Contact" button, and a "Menu" button that only appears on narrow screens. Three navigation items carry bracketed counts, in the form "Services [4]", "Work [20]", and "Writing [20]"; the others are plain labels such as "About", "Pricing", and "Contact". Items that open panels behave as buttons; items that jump to a section behave as links, but visually they are identical: small text, an underline that sweeps in from the left on hover, and a colour shift timed at 220ms (see Motion Table).

Opening "Services", "Work", or "Writing" reveals a large panel beneath the header listing entries in rows or columns: for services, four entries each with a title and a one-line promise; for work, a long list of project names with a month and year and a one-line description; for writing, article titles with dates and short standfirsts, ending in a "View all" link. The panel is a light sheet with hairline dividers, generous padding, and a close affordance; only one panel is open at a time, Escape closes it, and focus returns to the button that opened it. The exact panel opening animation was not isolated in measurement, so keep it quick and quiet and mark it not recorded in your own notes. On mobile the header collapses to wordmark, contact pill, and a "Menu" button that opens a full-height sheet with the same destinations stacked large.

## Hero

The hero fills the first viewport. At the top, a small pill badge announces availability with a pulsing-feeling dot and invented text such as "Available for new projects · From 2,400 credits + tax". The headline is enormous display type across two or three lines, for example "Handcrafted websites. Built for growth." with one word or phrase switched into the serif italic or coloured raspberry. A short square motif blinks beside or inside the headline on a 2400ms stepped loop, visible for roughly seventy percent of each cycle and hidden for the rest, like a cursor that refuses to hurry. Above or below the headline, a small eyebrow line reads like "It starts with a dot" and a role line repeats the job title in a marquee-ish or stacked treatment.

Beneath the headline sits a paragraph introducing the fictional designer, Mara Venn, in first person: fifteen invented years of turning underperforming sites into fast, accessible ones built to last. Two calls to action follow: a primary pill button "Get an instant price" with an arrow, and a quieter underlined link "See recent work". A footnote row gives invented credentials in small text: "Est. 2012 · Working across the region and remotely". The hero elements arrive with the staggered rise-and-fade described in the Motion Table; a portrait placeholder box labelled "Portrait of the designer at her desk" may sit to one side on wide screens and stack below the copy on narrow ones. Keep the hero mostly paper-coloured with ink type; the accents do the talking.

## Latest work

A section headed "Some of my latest work" presents six featured projects. On desktop this is an editorial grid or a horizontally scrolling strip of large cards; each card holds a labelled screenshot placeholder (16:10 or 4:3), the project name in display type, and a one-line invented description such as "An unforgettable site for unforgettable evening classes" for a fictional cookery school, "A sharp new site for the people who place tomorrow's head teachers" for a fictional recruitment firm, "World flavours under one roof" for a fictional restaurant group, "A memorable home for a remarkable stage actor", "Movement, memory, and a website that keeps up" for a fictional dance company, and "An accessible site for a beloved concert hall". Cards rise and fade in with the standard reveal; images inside cards may scale very slightly on hover, but that hover zoom timing is not recorded, so keep it subtle. A "View all work" underlined link with an arrow closes the section. Project names, sectors, and descriptions must all be invented; do not reuse real client names.

## About and trust

Next, a two-column introduction headed along the lines of "A trusted and experienced designer and developer", with a date range such as "2012 to 2026" as a large display figure or eyebrow. The copy is warm and plain-spoken: Mara describes herself, her invented years of experience, the range from local start-ups to national brands, and how accessibility and low-carbon design shape the work from first sketch to final line of code. The section ends with a self-deprecating punchline in the spirit of "…and most importantly, not rubbish." A portrait placeholder and a small stack of credential chips (years, projects shipped, average load time, carbon per page view — all invented) support the text. An "About me" link follows. This section may sit on a tinted ground to break the rhythm, and its heading and paragraphs use the standard scroll reveal.

## Testimonials

A section headed "What my clients say about working with me" opens with a wry standfirst admitting it is not just imposter syndrome and promising the quotes are not made up — inside this fictional build, of course, they are invented and must stay that way. Present five or six testimonial cards in a masonry-like grid or a draggable rail: each card has a quote in body or serif-italic type, an invented name and role such as "Priya F., Operations Lead, fictional restaurant group", and a small avatar placeholder circle with initials. Two cards may be video-testimonial placeholders: a 16:9 box labelled "Video testimonial placeholder" with a play glyph and a caption naming the fictional speaker; clicking does nothing beyond a polite note, because no real video exists. Cards reveal with the standard rise-and-fade, staggered by position. Keep quotes specific and believable: long relationships, headless builds, calm creative energy, lightweight pages, vague briefs turned into something better than expected.

## Capabilities

A "Capabilities" section states the offer in one sentence — designing and building fast, accessible, low-carbon websites from first sketch to launch and long after — then presents five capability cards in a horizontally draggable rail with a "Drag to explore" hint: "Web Design and UX" (design that earns trust in seconds), "Website Development" (hand-coded for speed and built to scale), "E-commerce" (more sales, fewer abandoned baskets), "Care Plans" (monitoring, improving, keeping the site working as the business grows), and "UX Audits" (finding the friction that costs conversions). Each card has a number, a title, two lines of copy, and a small list of deliverables. The rail supports pointer drag, touch scroll, and keyboard scrolling, with visible overflow so visitors understand there is more. The rail container itself fades in over 300ms (see Motion Table); card hover lift timing is not recorded.

## Who I work with

Three audience cards — "Start-ups", "Companies", and "Agencies" — each with a short paragraph: a web partner who grows with you rather than a supplier who disappears; tailor-made sites that showcase a brand and connect with its audience; white-label design and development that fits an agency's workflow for one project or as a long-term partner. The cards sit in a row on desktop and stack on mobile, revealing with the standard stagger. A standfirst sets the tone: working with start-ups, agencies, and growing businesses to build websites that would make your mum proud — keep that warmth, with invented wording.

## Why work with me

Three reason blocks with display headings: "One person, from start to finish" (you speak to the person who designs, builds, and supports the site), "Designed around your business" (every project starts with understanding the business, its customers, and what makes it different), and "Still here after launch" (some clients have stayed for almost a decade; support does not stop at go-live). Present these as large numbered rows divided by hairlines, or as three columns with oversized numerals. The standfirst promises no hand-offs, no account managers, and support that does not stop at launch. Rows reveal on scroll with the standard timing; numerals may be raspberry or teal.

## Process

"How a project runs" presents five steps in a second draggable rail, again with a "Drag to explore" hint. Each step card carries a duration label, a large number, a title, and two lines of copy: "01 Intro call — Free, 30 minutes — a no-pressure chat about your business, your customers, and what your current site is not doing for you"; "02 Proposal — Within two working days — a fixed price, a clear scope, and a timeline, in writing"; "03 Design — Two to three weeks — structure first, then full designs for key pages, refined with you"; "04 Build — Two to four weeks — hand-coded, tested on real devices, with a content system you can update yourself"; "05 Launch and support — Ongoing — go live, a walkthrough of the new site, then updates and advice whenever you need them". All durations and prices are invented. Cards reveal with the standard stagger as the rail enters the viewport.

## Recent writing

A "Recent posts" section, standfirst "Notes from the desk", lists five invented articles as full-width rows divided by hairlines: a large index number, the title in display type, and a date. Invented examples: "How to write a website brief (with a free template)", "Fifteen questions to ask a designer before you hire one", "Website builder vs designer: which is right for your business?", "What website care actually costs each month", and "Why I put my prices on my website". On mobile the title text transitions over 400ms for opacity and 600ms for transform as rows reveal; underlined title links sweep their background underline over 350ms and shift colour over 220ms (see Motion Table). An "All posts" link closes the section. Do not link to real articles; rows may be inert links to `#` with invented slugs in the href fragment only if needed, or plain list items styled as links.

## Frequently asked questions

An accordion headed "FAQs — questions I get asked a lot" with eight numbered questions, each expanding to a paragraph or two of invented, helpful copy: what a freelance web designer actually does; how a freelancer differs from an agency; what a website costs, answered honestly with an invented starting figure and what moves the number; the payment schedule, split into two halves; how long a project takes, with an invented week-by-week breakdown for a typical brochure site; whether the site will be search-engine friendly; which content system is used and why; and why the studio has its name, answered with a short invented story about wanting a brand rather than a surname and a long search for a name that stuck. Only one answer open at a time is acceptable, or several; either way the buttons must expose expanded state to assistive technology. The accordion open/close timing was not isolated in measurement — mark it not recorded and keep it snappy. A closing line offers "Still got a question? Ask me" as an underlined link to the contact area.

## Closing call to action

The page ends its argument with a full-bleed dark section, plum or near-black, carrying a huge two-line statement in display type with a serif-italic row mixed in, along the lines of "If you've scrolled this far… we should probably talk." The rows slide and fade in over 1100ms with a 120ms delay and a long soft ease, while the supporting body copy translates and fades over 800ms after a 620ms delay (see Motion Table) — this is the slowest, most theatrical moment on the page, so give it room. Supporting copy admits it was a long way down, notes that new projects are being booked, and offers a primary pill button "Get in touch" plus the `.example` email address as an underlined link. A small availability line and the starting-price reminder may repeat here.

## Footer

A dense footer on the dark ground or paper ground contains four columns: "Navigation" (Home, About, Work, Writing, Contact), "Services" (Web Design, Web Development, Care Plans, Sustainable Web Design), "Contact" (the `.example` email and a fictional town and region), and "Social" (three invented profile links using `.example` destinations). Below, a legal row carries an invented copyright line with a year range, a fictional company number clearly presented as invented, and Privacy and Terms links that go nowhere real. A final playful line may invite the visitor to "Draw me a picture" above a small canvas placeholder box with a caption saying the good ones go in a hall of fame; the canvas need not function, but if it does, keep it self-contained and erasable. A fixed "Get instant price" pill may follow the visitor on mobile only, above the footer, and must not cover content permanently.

## §8A Motion Table

Timings below are reconciled from rendered observation first, then measured styles, then script literals. Fractional durations produced by interrupted transitions are reported at their nominal values. Anything not observed is marked not recorded and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load, looping | Small square motif beside the hero headline | Stepped blink: visible about 70% of the cycle, hidden for the rest | 2400ms, infinite | linear with stepped keyframes |
| Scroll into view | Section headings, paragraphs, cards, list rows | Rise and fade in, staggered by position | opacity 450ms; transform 550ms | opacity ease; transform cubic-bezier(0.22, 0.8, 0.2, 1); delays staggered roughly 0–360ms in 40ms steps |
| Scroll into view | Whole sections (about, testimonials, capabilities, process, writing, closing) | Section-level fade | 450ms | ease |
| Scroll into view | Capabilities card rail container | Fade in | 300ms | ease |
| Scroll into view | Writing-list row titles (mobile) | Fade and settle | opacity 400ms; transform 600ms | opacity ease; transform cubic-bezier(0.22, 0.8, 0.2, 1) |
| Hover / focus | Header navigation items | Colour shift | 220ms | ease |
| Hover / focus | Underlined text links | Underline background sweep, plus colour shift | background-size 350ms; colour 220ms | cubic-bezier(0.22, 0.8, 0.2, 1); colour ease |
| Hover | Arrow glyphs in pill buttons and arrow links | Small directional shift | 300ms | cubic-bezier(0.22, 0.8, 0.2, 1) |
| Pointer movement over hero / page | Decorative canvas particle layer | Particle opacity decay | 220ms | ease-out |
| Scroll | Top fade overlay at viewport edge | Opacity change | 350ms | ease |
| Scroll into view | Closing call-to-action display rows | Slide and fade in | 1100ms | cubic-bezier(0.22, 1, 0.36, 1), 120ms delay |
| Scroll into view | Closing call-to-action body copy | Translate and fade in | 800ms | cubic-bezier(0.22, 1, 0.36, 1), 620ms delay |
| Scroll into view | A stepped clip reveal on a highlighted element | Clip-path wipe in discrete steps | 700ms | steps(14), 250ms delay |
| Click | Header panels (Services / Work / Writing) opening and closing | Panel reveal | not recorded | not recorded |
| Click | Mobile menu sheet | Sheet reveal | not recorded | not recorded |
| Click | FAQ accordion expand / collapse | Height and fade | not recorded | not recorded |
| Hover | Project card imagery | Slight scale | not recorded | not recorded |
| Drag | Capabilities and process rails | Pointer-follow horizontal scroll with momentum | not recorded | not recorded |
| Click | Sound toggle and light/dark switch | State change feedback | not recorded | not recorded |

Reduced-motion visitors receive none of the looping or reveal motion: content appears in its final state immediately.

## Responsive

Both a wide desktop viewport (1440×900) and a narrow mobile viewport (390×844) were observed, and the layout must work at both. Breakpoints cluster around 480px, 760–768px, 900px, 1024px, and 1200px; use them as guides rather than law. On desktop the header shows the full navigation row, the hero type reaches its largest fluid size, work and testimonial grids use multiple columns, and the draggable rails show a card and a half to invite dragging. On mobile the header collapses to wordmark, contact pill, and a Menu button opening a full-height sheet; hero type scales down but stays dominant; grids stack to one column; rails become swipeable strips with the same drag hint; the writing list keeps its numbers but shrinks titles; the closing statement wraps to more lines while keeping its slow reveal. Touch targets stay at least about 44px. Intermediate widths between the two observed viewports were not separately verified, so interpolate sensibly and test at 768px and 1024px yourself. The page is very long on both viewports; keep the fixed header slim so it never eats the reading area, and ensure anchor jumps land below it.

## What does not exist

There is no shop, cart, checkout, account system, login, search, comment section, newsletter signup, chat widget, or booking calendar. There are no separate service, work, writing, pricing, or contact pages to build; panels and sections on this homepage stand in for them. There is no real photography, no real client logo, no playable video, and no working contact form backend — a contact overlay or section may show invented fields (name, email, project type, budget band, message) with a submit button that confirms politely in-page, but nothing is sent anywhere. The sound toggle and light/dark switch are decorative state toggles; the drawing canvas in the footer is a placeholder unless you choose to make it drawable locally. Prices, dates, testimonials, and statistics are invented illustration, not claims.

## Build

Build a single self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the header panels, mobile menu, accordion, scroll reveals, draggable rails, blinking square, and decorative canvas particles. Use CSS custom properties for the seven palette colours and fluid type with `clamp()` for display sizes. Reveal-on-scroll should use an intersection observer adding a class that transitions opacity over 450ms and transform over 550ms with the cubic-bezier(0.22, 0.8, 0.2, 1) ease and per-item stagger delays in 40ms steps up to about 360ms. The blinking square is a 2400ms infinite stepped animation, visible for the first seventy percent of the cycle. Underlines sweep via background-size over 350ms; navigation colour shifts over 220ms; arrows shift over 300ms. The closing section uses the 1100ms row reveal with 120ms delay and the 800ms body reveal with 620ms delay, both on cubic-bezier(0.22, 1, 0.36, 1). Placeholder boxes get captions, aspect ratios, tonal fills, and a dashed or hairline border so the layout reads as finished even without imagery. Honour `prefers-reduced-motion` by disabling loops and reveals. Keep everything in one file or a small static bundle with no external requests.

## Verify

Check the finished page against this list before calling it done. The hero states the offer, availability, and starting price within the first viewport on both desktop and mobile widths, and the square motif blinks on its 2400ms stepped loop. Header panels open one at a time, close on Escape, and return focus; the mobile menu works by touch and keyboard. Every section reveals with the 450ms/550ms rise-and-fade and stagger, the capabilities rail container fades over 300ms, writing rows use the 400ms/600ms mobile timing, underlines sweep over 350ms, navigation colour shifts over 220ms, and the closing rows and body use the 1100ms/800ms long-ease reveals with their delays. Draggable rails work by pointer, touch, and keyboard. The accordion exposes expanded state. Only the seven listed hex colours appear as hex values anywhere in the build, type is described and implemented by character without proprietary font names, all contact details use `.example`, all media are labelled placeholders, and no real person, client, place, or brand is named anywhere. Finally, scroll the whole page at 1440×900 and 390×844 with reduced motion on and off, confirming nothing is hidden, overlapped by the fixed header, or dependent on hover to be understood.
