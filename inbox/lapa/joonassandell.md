---
title: Silas Vane
sourceUrl: https://joonassandell.com/
siteType: Portfolio
author: agot
tags: portfolio, designer developer, case studies, splash intro, smooth scroll
---

# Silas Vane

## Role

You are a senior front-end engineer and interaction designer building a personal portfolio for a fictional designer-developer named Silas Vane. You reproduce layout, typography, colour blocking, section order, and motion timing as specified below, with entirely fictional copy, project names, clients, and contact details. Where this specification says a value is not recorded, build the simplest behaviour consistent with the surrounding description and do not present invented timings as measured facts in code comments.

## Goal

Build a multi-page portfolio site whose home page opens with a short splash intro, presents a large statement headline, three featured case studies, an archive list, an experiments teaser, an about summary, a dated feed, and a grouped footer. Secondary pages cover about, work archive, feed, interface experiments, milestones, and contact. The visual character is restrained and editorial: near-white ground, deep navy ink, generous whitespace, hairline rules, small uppercase labels, large grotesque headlines, and one saturated colour field per featured project. Motion is slow and deliberate, dominated by a single easing curve, cubic-bezier(0.68, 0, 0.1, 1), at three speeds: 300 milliseconds, 600 milliseconds, and 1300 milliseconds.

## Rules

- Use only the fictional names, projects, clients, dates, and copy directions in this specification. No real person, studio, product, city, or social handle may appear anywhere in the build.
- Contact email, where shown, is hello@silasvane.example and it must always sit mid-sentence with words after it, never at the end of a sentence.
- Social and external links point to placeholder addresses under silasvane.example, for example a profile link written as silasvane.example/social inside a sentence of link text.
- No prices, rates, budgets, or currency amounts appear anywhere; the site sells nothing and quotes nothing.
- Every photograph of a person is a labelled placeholder block reading "Portrait placeholder" with the intended crop described in its caption; never use a stock face or a generated face.
- Project imagery is built from CSS shapes, gradients, and labelled placeholder panels describing the intended artwork; do not hotlink external images.
- Respect prefers-reduced-motion: disable the splash choreography, text reveals, beacon pulse, and smooth scrolling, and show all content in its final state immediately. No reduced-motion rules were measured on the reference, so this fallback is a build requirement, not a claim about the original.
- Keep one h1 per page. The home h1 is the statement headline; a visually duplicated responsive copy of that headline, if used, must be a plain div hidden from assistive technology.
- All interactive elements are keyboard reachable, the skip link is the first focusable element, and focus states use a visible outline in deep navy on light grounds and near-white on dark grounds.

# Replica Specification

## §1 Palette and type

Ground and ink: page ground #fbfbfb, panel grey #f3f3f3, hairline #e5e5e5, mid grey #999999, secondary text #666666, body ink #1a1a1a, near-black #050505, and the signature deep navy #001242. Dark project fields use a navy ramp: #00081f, #010b2a, #000e33, #001242, with primary blue #3377ff, muted blue-grey text #949eb8, and pale text #e0e3eb. Light navy-tinted panels use #f8f9fc, #f4f6fa, and #edf0f7 with text #263b73. The agency project field is a desaturated blue-grey: #c8d9e0 and #a7c2ce with text #506973. The archive section ground is sage grey #cccfc8 deepening to #bfc3ba with text #4d5147. The experiments section ground is warm sand #e1bca7 and #dbae94 with a deeper edge #d49f81 and text #573928. A near-black experiments panel uses #09090b with an inner box #0a0a0b and button ground #101013. Selection colour and focus ground follow the current section theme: navy on light sections, pale on dark sections.

Type: a single grotesque sans family in light, regular, and italic, falling back to system sans. Headlines are light-to-regular weight, tight leading near 1.05, slight negative letter spacing, sentence case, and very large: the home statement spans most of the viewport width on desktop and measures 43.9 pixels at a 390 pixel wide viewport. Section labels are small, uppercase, letter-spaced, and paired with a year range or index number. Body copy is 16 to 18 pixels with a maximum measure near 56 characters for prose blocks and 40 characters in narrow templates. A monospace stack is reserved for tiny technical labels and dates. Buttons are pill or softly rounded rectangles with a one-pixel border; default buttons invert between navy ground with pale text and transparent ground with navy text depending on section theme.

Layout rhythm: a wide outer margin that grows with viewport, a twelve-column feel with headlines starting at the left margin and imagery offset to the right, full-bleed colour fields for featured projects, and hairline dividers between list rows. Breakpoints measured in the stylesheet are at 30em, 37.5em, 48em, 56.25em, 64em, 71.25em, 95.5em, 105em, 120em, and 160em, with complementary max-width queries just below 37.5em, 48em, 56.25em, and 64em. Hover styles are gated behind a hover-capable media query, and pointer coarse versus fine queries adjust target sizing.

## Splash intro

On first load a full-viewport splash layer covers the page. Two lines of large text enter with a rising, un-skewing motion: from opacity 0, translateY(100 percent), and skewX(-50 degrees) to opacity 1, translateY(0), and skewX(0), over 1000 milliseconds. A thin loader bar beneath or beside the text reveals by clip-path, ending at inset(0 -33.333 percent 0 0), running 1000 milliseconds in four discrete steps after a 1000 millisecond delay, looping while the splash persists, and its opacity also transitions over 300 milliseconds with the signature easing. At 700 milliseconds the whole splash layer begins leaving through a clip-path wipe from a full rectangle polygon to a collapsed top-edge polygon, over 800 milliseconds with cubic-bezier(0.76, 0, 0.18, 1), while opacity settles to 1 during the wipe. The splash must never trap the user: it removes itself from the accessibility tree and pointer flow when finished, and content beneath is present in the document from the start. Exact splash wording is not recorded; use the fictional name and the words "Designer and developer" as the two lines.

## Header and navigation

A sticky header sits above all sections. Left: the wordmark "Silas Vane" followed by an em dash and the current section word, for example "Silas Vane — Work" on the home page. Right: text links About, Feed, UI Lab, Milestones, and Contact, plus a circular menu button with an arrow or burger icon and a "Skip to content" link that appears on focus, fading by opacity over 300 milliseconds with the signature easing. Link text uses a rolling-character hover treatment: characters shift vertically in sequence while colour and opacity transition over 300 milliseconds, and an underline layer on underlined roll links fades over the slow 1300 millisecond curve. Plain links transition colour and opacity over 300 milliseconds. The menu button has a background disc that slides vertically: opening runs translateY(77 percent) to translateY(0) over 600 milliseconds; the default icon exits by scaling vertically to scaleY(6) while translating down 3rem, and the close icon enters to scaleY(1) at translateY(0), both 600 milliseconds with the signature easing and fill both. Closing reverses more slowly over 1300 milliseconds: background returns to translateY(77 percent), the default icon re-enters from scaleY(6) translateY(3rem), and the close icon exits to scaleY(6) translateY(-3rem). The arrow inside the header button transitions over 600 milliseconds; the exact property is not recorded, so animate transform. The open menu is a full-screen mask panel with large nav items that rise from translateY(3rem) or 2rem with opacity 0, staggered by 30 milliseconds per child in both open and close directions, with zero delay before the first child. Mask nav items transition border-radius over 300 milliseconds, and mask nav link pseudo-element borders transition border-color over 1300 milliseconds. Smooth scrolling is active site-wide through a lenis-style scroller; its friction parameters are not recorded, so use a gentle default and disable it inside the open menu panel, which scrolls natively. Whether the menu button was operated in live observation is recorded honestly: it was not, so open and close choreography rests on measured stylesheet and script values, not on a witnessed run.

## Hero

Below the header, the hero occupies roughly a full viewport. The h1 reads, in fictionalised form, "I design and build interfaces, products, and the spaces between them." Five inner text spans reveal on load, each a web-animation of 1000 milliseconds with cubic-bezier(0.4, 0, 0.28, 1) and no delay; build this as masked line or word reveals rising into place, with the exact from-offset not recorded. Supporting copy introduces Silas Vane as a designer and front-end developer crafting considered digital experiences, followed by a pill "Scroll" button that smooth-scrolls to the selected works. A large pale line-art globe or wireframe cube graphic sits low and to the right, with a smaller line-cube accent; in live observation the hero was essentially static, with one changed sampled pixel out of 18432 over about three and a half seconds, so the graphic must not loop, spin, or drift. There is no hero video and no canvas. A small badge with a beacon dot may appear near the hero or header: the beacon fades to opacity 0.2 at the midpoint and back to 1 over 1300 milliseconds, linear, infinite.

## Selected works introduction

A section label "Selected Works" with an index, a short paragraph saying these are the projects he is proudest of and inviting the visitor to look closer or get in touch, and generous whitespace before the first project. Reveal behaviour for section headings on scroll is driven by script with the shared presets described in the motion table; per-element scroll triggers beyond the hero are not recorded, so use a single intersection-observer reveal per block with the 1000 millisecond secondary easing and no invented stagger beyond the recorded menu stagger.

## Featured project one: Verdant Ledger, 2023

Index 01, year 2023. A fictional software service that calculates the footprint of food products. Copy explains, in two or three sentences, that Silas contributed to both the marketing site and the digital product. The visual field is the deep navy ramp with primary blue #3377ff accents: a large labelled placeholder panel describing an extreme close-up of an eye with a pale blue iris, beside a pale blue-white card mock showing a sign-in form with the words "Log in" and "Join the waitlist" as static, non-functional decoration. A circular figure icon in this section transitions border-color over 1300 milliseconds with the signature easing on hover. Links: "Case Study" and "Visit Site", the latter pointing to a placeholder address under silasvane.example written mid-sentence in its accessible description.

## Featured project two: Flowform, 2016

A fictional maker of kitchen and bathroom fittings. Copy describes building a web experience for exploring the product range and the company sustainability story. The visual is a warm orange tiled field with two modern mixer taps drawn as simple CSS or inline SVG shapes on labelled placeholder panels; no photographic product shots. Links: "Case Study" and "Visit Site". Hover states on the panel image, if any, are not recorded; keep imagery static and let only the links and buttons animate at the recorded 300 millisecond speed.

## Featured project three: Signalworks, 2020

A fictional digital agency. Copy describes a case study about building the agency site with a strong visual identity. The visual field is blue-grey #c8d9e0 with a geometric ribbon letterform built from CSS shapes over a deeper blue panel and small interface text fragments as decoration. Link: "Case Study" only; there is no visit-site link for this project, and that absence is deliberate.

## More work archive

Heading "More Work" on the sage grey ground #cccfc8, copy noting further interesting projects, and a list of rows, each row a project name and year with a hairline divider: Northbeam Pantry, 2024 to present; Driftline Audio, 2024; Signalworks, 2020; Talentbridge, 2019; The Corner Bookshop, 2016; Flowform, 2016; City of Aldermere, 2013; and a final "View all" row linking to the work archive page. Rows transition background-color over 300 milliseconds with the signature easing on hover, matching the measured table-row rule. Years are right-aligned in monospace or tabular figures. No thumbnails in this list; it is a typographic index.

## Sandbox teaser

Heading "Sandbox" on the warm sand ground #e1bca7, copy describing a space for experiments, ideas, and learning, and a dark rounded panel mock containing small toggle-like controls and the word "Sandbox" as a component specimen. Link: "Explore Sandbox" to the experiments page. On the experiments page itself, block-like pieces rotate over 600 milliseconds and translate over 600 milliseconds with a 100 millisecond delay, both on the signature easing; the teaser panel on the home page is static.

## About summary

Section label "About me" with the range 2016 to 2025 and a link "About". Headline: "I am a designer and developer with a keen eye for detail", fictionalised in wording but equivalent in meaning. Copy summarises more than fifteen years of design engineering, design and code as twin cornerstones, and five-plus years with a fictional product company, Driftline. A labelled portrait placeholder with a tall crop sits beside the text. Link: "View Resume" to a placeholder document address under silasvane.example, described mid-sentence so the address never ends a sentence.

## Feed summary

Section label "Feed" with the range 2025 to 2026 and a link "Feed". Headline "From the feed". Copy mentions recent project releases, site launches, work updates, and milestones. Four dated entries, fictionalised: "Shipped the Driftline mobile app" dated the first of August 2025; "Shipped the Driftline web app" dated the first of April 2025; "Joined Driftline as senior product designer" dated the first of January 2025; "Reached seven hundred thousand listens on Driftline Sessions" dated the first of April 2024, with the count written in words. Links: "View All" to the feed page and "Explore Milestones" to the milestones page. Entry rows use the same 300 millisecond background hover as archive rows.

## Footer

A large closing block: headline "Let us work together" and copy saying he is always happy to hear about new projects and opportunities and inviting the visitor not to be a stranger. The contact route is the contact page plus the email hello@silasvane.example placed mid-sentence with following words. Below, grouped link columns: Me (About, Resume, Approach, Contact), Projects (Work, Feed), New (UI Lab, Milestones), Case Studies (Verdant Ledger, Flowform, Signalworks, More Work, Sandbox), and Socials (six fictional profile links labelled by network type only, all pointing under silasvane.example paths). A bottom row carries "Silas Vane", the roles "Interface Designer" and "Front-end Developer", a copyright line with the year 2026, a "Last updated" date link, and a "View source" link, both placeholder addresses under silasvane.example paths. Footer ground follows the light blue-grey panel #f4f6fa in the default theme.

## About page

Title pattern "Silas Vane — About". One h1, fictionalised: "I am a designer and creative developer with a keen eye for good design and attention to detail". A large "Hello" greeting area with a big labelled portrait placeholder, line-cube and line-ball wireframe graphics, and a summary stating more than fifteen years of design engineering experience and the ability to build high-quality sites and products and help clients with practical business challenges. A paragraph introduces Silas as an interface designer, front-end developer, and occasional music producer currently working on Driftline. Interests and tools are described generically: interface design tools, typed scripting, component frameworks, and stylesheet preprocessors, without real product names. Links: "View Resume" and "My Approach". A skills section in four groups: design (art direction, visual design, web design and development, product design, app design and development); code (markup, stylesheets, typed scripting, component frameworks, state libraries, motion libraries, server runtimes, query languages); other (content systems, databases, cloud hosting, bundlers, shell tooling); tools (design systems, prototyping tools, image editors, layout tools, animation tools, component catalogues). A client list of fictional names only: Alder and Alder; plus Verdant Ledger, Harbor Books, Caverley, City of Aldermere, Coxley, Dahlia Group, and Ekholm. A closing line about enthusiasm for creating things. A milestones table of nine rows, fictionalised: shipped the Driftline mobile app, first of August 2025; shipped the Driftline web app, first of April 2025; joined Driftline as senior product designer, first of January 2025; reached seven hundred thousand listens, first of April 2024; reached the top spot on a fictional progressive chart and the top twenty of its main chart, twenty-seventh of October 2020; featured on a fictional radio show, twenty-fifth of July 2020; launched the Flowform website, sixth of July 2016; launched the Corner Bookshop website, seventh of March 2016; launched the City of Aldermere website, fourteenth of May 2013. Table rows hover with the 300 millisecond background transition.

## Work, feed, experiments, milestones, and contact pages

These routes exist in navigation but their interiors were not opened in live observation, so their detailed layouts are not recorded. Build them consistently from the home system: work page as the full typographic archive with the three featured projects first; feed page as the full dated entry list; experiments page as a grid of small interactive specimens including the rotating and translating blocks timed at 600 milliseconds with a 100 millisecond delay on the pieces; milestones page as a vertical timeline whose line tooltips translate over 500 milliseconds with easing not recorded, so use the signature easing and note the substitution in a code comment; contact page as a short invitation, the mid-sentence email address, social placeholder links, and no form fields, because no form was observed. Do not invent awards, testimonials, pricing, availability calendars, or booking widgets for any of these pages.

## §8A Motion Table

| # | Trigger | Element/property | From → to | Duration/delay/stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Splash text lines, opacity and transform | opacity 0, translateY(100%), skewX(-50deg) → opacity 1, translateY(0), skewX(0) | 1000 / 0 | cubic-bezier(0.68, 0, 0.1, 1) in stylesheet; rendered capture reported linear | CDP rendered |
| 2 | Page load, slow network | Splash loader, clip-path | inset(0 0 0 0) → inset(0 -33.333% 0 0), looping | 1000 / delay 1000 | steps(4) in stylesheet; rendered capture reported linear | CDP rendered |
| 3 | Splash exit | Splash layer, clip-path polygon | full rectangle → collapsed top edge, opacity to 1 | 800 / delay 700 | cubic-bezier(0.76, 0, 0.18, 1) | CDP rendered |
| 4 | Page load | Hero headline inner spans, five of them, masked reveal | offset not recorded → resting position | 1000 / 0 | cubic-bezier(0.4, 0, 0.28, 1) | CDP rendered |
| 5 | Continuous | Badge beacon dot, opacity | 1 → 0.2 at midpoint → 1, infinite | 1300 / 0 | linear | CDP rendered |
| 6 | Splash state change | Splash loader, opacity | visible → faded | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CDP rendered |
| 7 | Hover or focus | Default button background-color, color, border-color, box-shadow | theme colours → inverted theme colours | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 8 | Hover or focus | Plain link color and opacity | resting → hover state | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 9 | Hover or focus | Rolling link color and opacity, characters roll | resting → rolled | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 10 | Hover or focus | Underlined rolling link character underline, opacity | hidden → shown | 1300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 11 | Keyboard focus | Skip link, opacity | hidden → visible | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 12 | Menu button state | Header button background, transform | translateY(77%) resting disc → hover or active position | 600 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 13 | Menu button state | Header button arrow icon, property not recorded | resting → shifted | 600 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 14 | Menu open | Header button background keyframes | translateY(77%) → translateY(0), fill both | 600 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 15 | Menu open | Default icon keyframes | resting → scaleY(6) translateY(3rem), fill both | 600 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 16 | Menu open | Close icon keyframes | hidden → scaleY(1) translateY(0), fill both | 600 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 17 | Menu close | Header button background keyframes | translateY(0) → translateY(77%), fill both | 1300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 18 | Menu close | Default icon keyframes | scaleY(6) translateY(3rem) → scaleY(1) translateY(0), fill both | 1300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 19 | Menu close | Close icon keyframes | scaleY(1) translateY(0) → scaleY(6) translateY(-3rem), fill both | 1300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 20 | Menu open or close | Mask nav items, transform and opacity | translateY(2rem to 3rem), opacity 0 → resting, opacity 1 | duration not recorded / stagger 30 per child, delayChildren 0 | not recorded | JS literal |
| 21 | Menu open or close | Mask nav item, border-radius | resting radius → state radius | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 22 | Hover | Mask nav link pseudo-element borders, border-color | resting → hover | 1300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 23 | Hover | Archive and table rows, background-color | transparent → tinted | 300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 24 | Hover | Featured project figure icon, border-color | resting → highlighted | 1300 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 25 | Experiments interaction | Experiment blocks container, rotate | resting → rotated | 600 / 0 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 26 | Experiments interaction | Experiment block pieces, transform | resting → shifted | 600 / delay 100 | cubic-bezier(0.68, 0, 0.1, 1) | CSS measured |
| 27 | Milestones hover | Timeline line tooltip, translate | resting → offset | 500 / 0 | not recorded | CSS measured |
| 28 | Script presets | Shared transition presets, three speeds | any property | 1300, 600, and 300 | cubic-bezier(0.68, 0, 0.1, 1) as array 0.68, 0, 0.1, 1 | JS literal |
| 29 | Script presets | Secondary transition presets | any property | 1300, 1000, and 300 | cubic-bezier(0.4, 0, 0.28, 1) | JS literal |
| 30 | Script preset | Clip preset | clip-path or transform | 1000 | cubic-bezier(0.76, 0, 0.18, 1) | JS literal |
| 31 | Script springs | Fast spring preset | spring physics | stiffness 450, damping 28 | spring | JS literal |
| 32 | Script springs | Medium spring preset | spring physics | stiffness 200, damping 20 | spring | JS literal |
| 33 | Scroll | Whole page smooth scrolling | native scroll → eased scroll | parameters not recorded | not recorded | JS literal |
| 34 | Idle hero | Wireframe globe graphic | static; one sampled pixel changed of 18432 over about 3460 ms | no loop | none | live |
| 35 | Scroll reveal | Section blocks below hero | hidden → shown | not recorded per element | not recorded | live |

Library guidance: the reference behaviour matches a component framework with a motion library supporting variants, staggerChildren, springs, and web animations, plus a lenis-style smooth scroller. Free alternatives that cover every row: the open-source Motion library for React or its vanilla package, GSAP with ScrollTrigger for reveals, and Lenis itself, which is free. Plain CSS transitions plus the Web Animations API can also reproduce rows one to twenty-seven without any library; springs in rows thirty-one and thirty-two need a small spring integrator if no library is used. Intersection observation drives reveals; thresholds and root margins are not recorded.

## Responsive

At 390 pixels wide the home h1 measures 43.9 pixels, document scroll width equals viewport width with no horizontal overflow, and total page height is about 3866 pixels in the rendered capture. Below 64em the duplicated headline copy switches visibility, featured project imagery stacks under copy, archive rows keep name left and year right with smaller type, footer columns wrap to two per row then one, and header text links collapse behind the circular menu button. Below 48em section label ranges move under their labels, the portrait placeholder becomes full width with a four-to-five crop, and buttons stretch to comfortable touch height under the coarse-pointer query. Between 95.5em and 160em margins and headline size keep growing in steps rather than fluidly, so the composition stays editorial on very wide screens. The splash text scales down so both lines fit without wrapping mid-word. No horizontal scrolling at any width; the wireframe hero graphic is cropped by the section, never by the viewport edge in a way that creates overflow.

## What does not exist

No video element anywhere in the served home page, no canvas, no hero loop, no autoplay media, and no audio. No prices, rate card, shop, cart, checkout, or booking flow. No contact form was observed; do not add one. No email address or telephone number is displayed on the home or about page; the only contact routes are the contact page and social profiles, fictionalised here. No testimonials, client logos wall, awards strip, newsletter signup, cookie banner, chat widget, search, filter, pagination control, dark-mode toggle, or language switcher was observed. No reduced-motion stylesheet rules were measured. The interiors of the work, feed, experiments, milestones, and contact pages, the resume document, and all social destinations were not opened; anything beyond navigation labels for those routes is not recorded. The menu button, scroll button, and project links were not operated in live observation, so their destinations rest on verified link targets and measured styles only.

## Build

Build a static or component-framework site with routes for home, about, work, feed, experiments, milestones, contact, and three case-study pages. Implement the splash as a fixed overlay that animates out by clip-path and then unmounts, never blocking content if scripts fail. Implement text reveals with masked spans and the Web Animations API or a motion library using the exact durations and easings in the motion table. Define three CSS custom properties for the transition speeds, 300, 600, and 1300 milliseconds, each paired with cubic-bezier(0.68, 0, 0.1, 1), and reuse them everywhere instead of hard-coding. Theme each section with custom properties for ground, text, button, and selection colours using the hex values in section one. Use inline SVG for the wireframe globe, cubes, ribbon letterform, taps, and beacon; labelled placeholder panels for the eye artwork, portrait, and any photographic content. Add the smooth scroller with a native-scroll fallback and a reduced-motion kill switch. Keep the whole home page free of video and canvas elements.

## Verify

Check that the splash text rises and un-skews over 1000 milliseconds, the loader steps in four increments after a 1000 millisecond delay on a throttled connection, and the splash wipes away starting at 700 milliseconds over 800 milliseconds. Confirm five hero headline spans reveal over 1000 milliseconds with cubic-bezier(0.4, 0, 0.28, 1) and that the hero graphic is motionless over a five-second idle watch. Hover every button and link and confirm 300 millisecond colour and opacity changes, the 1300 millisecond underline fade, and 300 millisecond row backgrounds. Open and close the menu and confirm 600 millisecond open choreography, 1300 millisecond close choreography, and 30 millisecond item stagger. Resize to 390 by 844 and confirm the h1 is about 43.9 pixels with no horizontal overflow. Tab from the top and confirm the skip link appears first. Enable reduced motion and confirm no splash, no reveals, no beacon pulse, and native scrolling. Search the build output for any real name, real project, real city, currency symbol, or non-placeholder address and confirm zero matches.
